// Giới hạn số lần gọi: chẩn đoán theo số điện thoại và IP, đăng ký, liên hệ. RATE_LIMIT_SCALE=0.1 thu nhỏ các mức để test nhanh.
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-limit-"));
process.env.AQUORA_DATA_DIR = dir;
process.env.RATE_LIMIT_SCALE = "0.1";
process.env.MONGODB_URI = "";
for (const k of ["GEMINI_API_KEY", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_PROFILE", "AI_PROVIDER"]) process.env[k] = "";
const { default: app } = await import("../server.js");
const { createLimiter } = await import("../src/http/rate-limit.js");
const { lastTestCode } = await import("../src/otp.js");

let server, base;
before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
  server.close();
  fs.rmSync(dir, { recursive: true, force: true });
});

const post = (url, body) =>
  fetch(base + url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const diagnose = (phone) => {
  const f = new FormData();
  f.append("phone", phone);
  f.append("species", "tom-the");
  f.append("description", "Tôm bỏ ăn, gan tuỵ nhạt màu, ruột rỗng");
  return fetch(`${base}/api/diagnose`, { method: "POST", body: f });
};

test("bộ đếm: vượt mức thì báo số giây phải chờ, hết cửa sổ thì cho gọi lại", () => {
  let t = 0;
  const l = createLimiter({ limit: 20, windowMs: 60_000, now: () => t }); // × 0,1 = 2 lần/phút
  assert.equal(l.hit("a"), 0);
  assert.equal(l.hit("a"), 0);
  t = 15_000;
  assert.equal(l.hit("a"), 45, "chờ tới khi lượt đầu ra khỏi cửa sổ");
  assert.equal(l.hit("b"), 0, "khoá khác không bị ảnh hưởng");
  t = 60_001;
  assert.equal(l.hit("a"), 0);
});

test("chẩn đoán: mỗi số điện thoại bị giới hạn riêng, có Retry-After", async () => {
  // diagnosePhone 20/giờ × 0,1 = 2
  assert.equal((await diagnose("0911000001")).status, 200);
  assert.equal((await diagnose("0911000001")).status, 200);
  const r = await diagnose("0911000001");
  assert.equal(r.status, 429);
  assert.ok(Number(r.headers.get("retry-after")) > 0);
  assert.match((await r.json()).error, /thử lại sau/);
  assert.equal((await diagnose("0911000002")).status, 200, "số khác vẫn gửi được");
});

test("chẩn đoán: giới hạn chung theo IP chặn đổi số liên tục", async () => {
  // diagnoseIp 120/giờ × 0,1 = 12 (đã dùng 4 lượt ở test trước, tính cả lượt bị chặn theo số điện thoại)
  const codes = [];
  for (let i = 0; i < 12; i++) codes.push((await diagnose(`09120000${String(i).padStart(2, "0")}`)).status);
  assert.ok(codes.includes(429), `phải bị chặn theo IP: ${codes.join(",")}`);
});

test("đăng ký và liên hệ cũng có giới hạn", async () => {
  // register 20 × 0,1 = 2; otp 20 × 0,1 = 2; contact 30 × 0,1 = 3
  const otp = [];
  for (let i = 0; i < 3; i++) otp.push((await post("/api/auth/otp", { phone: `093300000${i}`, purpose: "register" })).status);
  assert.deepEqual(otp, [200, 200, 429], "gửi mã OTP cũng giới hạn theo IP");
  const reg = [];
  for (let i = 0; i < 3; i++)
    reg.push((await post("/api/auth/register", { phone: `093300000${i}`, password: "matkhau123", otp: lastTestCode("register", `093300000${i}`) })).status);
  assert.deepEqual(reg, [200, 200, 429]);
  const contact = [];
  for (let i = 0; i < 4; i++) contact.push((await post("/api/contact", { phone: "0933000009", message: "gọi giúp" })).status);
  assert.deepEqual(contact, [200, 200, 200, 429]);
});
