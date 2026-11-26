// Mã OTP khi đăng ký và quên mật khẩu (chế độ thử OTP_PROVIDER=log: mã đọc trong bộ nhớ, không gửi tin thật).
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-otp-"));
process.env.AQUORA_DATA_DIR = dir;
process.env.MONGODB_URI = "";
process.env.OTP_PROVIDER = "log";
for (const k of ["GEMINI_API_KEY", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_PROFILE", "AI_PROVIDER"]) process.env[k] = "";
const { default: app } = await import("../server.js");
const { lastTestCode, sendOtp, verifyOtp, MAX_SENDS_PER_DAY } = await import("../src/otp.js");
const { store } = await import("../src/store.js");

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

const post = async (url, body) => {
  const r = await fetch(base + url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return { status: r.status, d: await r.json() };
};
const wrong = (code) => String((Number(code) + 1) % 1_000_000).padStart(6, "0");

test("đăng ký cần mã OTP: không có mã, mã sai thì từ chối; mã đúng thì tạo tài khoản; mã chỉ dùng một lần", async () => {
  const phone = "0911000001";
  assert.equal((await post("/api/auth/register", { phone, password: "matkhau1" })).status, 400, "chưa xin mã");
  const sent = await post("/api/auth/otp", { phone, purpose: "register" });
  assert.equal(sent.status, 200, JSON.stringify(sent.d));
  assert.equal(sent.d.resendIn, 60);
  const code = lastTestCode("register", phone);
  assert.match(code, /^\d{6}$/);
  const bad = await post("/api/auth/register", { phone, password: "matkhau1", otp: wrong(code) });
  assert.equal(bad.status, 400);
  assert.match(bad.d.error, /Còn 4 lần thử/);
  assert.equal(bad.d.otp, true, "app biết lỗi nằm ở mã để hiện dưới ô nhập mã");
  const ok = await post("/api/auth/register", { phone, password: "matkhau1", name: "Chị Năm", otp: code });
  assert.equal(ok.status, 200, JSON.stringify(ok.d));
  assert.ok(ok.d.token);
  assert.equal(ok.d.user.name, "Chị Năm");
  const reuse = await post("/api/auth/register", { phone: "0911000001", password: "matkhau1", otp: code });
  assert.equal(reuse.status, 400, "mã đã dùng");
  const raw = JSON.stringify(await store.list("otp"));
  assert.ok(!raw.includes(code) && !raw.includes(phone), "kho không lưu mã gốc và số điện thoại");
});

test("gửi mã: số sai, số đã có tài khoản (đăng ký) / chưa có (quên mật khẩu) thì báo; chờ 60 giây mới gửi lại", async () => {
  assert.equal((await post("/api/auth/otp", { phone: "123", purpose: "register" })).status, 400);
  assert.equal((await post("/api/auth/otp", { phone: "0911000002", purpose: "khac" })).status, 400);
  assert.match((await post("/api/auth/otp", { phone: "0911000001", purpose: "register" })).d.error, /đã có tài khoản/);
  assert.match((await post("/api/auth/otp", { phone: "0911000009", purpose: "reset" })).d.error, /chưa có tài khoản/);
  assert.equal((await post("/api/auth/otp", { phone: "0911000002", purpose: "register" })).status, 200);
  const again = await post("/api/auth/otp", { phone: "0911000002", purpose: "register" });
  assert.equal(again.status, 429);
  assert.match(again.d.error, /chờ \d+ giây/);
});

test("nhập sai 5 lần thì khoá mã, phải gửi lại; mã hết hạn sau 5 phút", async () => {
  const t0 = Date.now();
  assert.ok((await sendOtp("0911000003", "register", t0)).resendIn);
  const code = lastTestCode("register", "0911000003");
  for (let i = 0; i < 5; i++) assert.ok((await verifyOtp("0911000003", "register", wrong(code), t0)).error);
  assert.match((await verifyOtp("0911000003", "register", code, t0)).error, /sai quá nhiều lần/, "đúng mã cũng không nhận nữa");

  assert.ok((await sendOtp("0911000003", "register", t0 + 61_000)).resendIn, "gửi lại sau 60 giây");
  const fresh = lastTestCode("register", "0911000003");
  assert.match((await verifyOtp("0911000003", "register", fresh, t0 + 61_000 + 5 * 60_000 + 1)).error, /hết hạn/);
});

test("mỗi số chỉ nhận tối đa 5 mã trong 24 giờ (mỗi tin thật đều tốn tiền)", async () => {
  const t0 = Date.now();
  for (let i = 0; i < MAX_SENDS_PER_DAY; i++) assert.ok((await sendOtp("0911000004", "register", t0 + i * 61_000)).resendIn);
  const over = await sendOtp("0911000004", "register", t0 + MAX_SENDS_PER_DAY * 61_000);
  assert.equal(over.status, 429);
  assert.match(over.error, /quá nhiều mã trong 24 giờ/);
  assert.ok((await sendOtp("0911000004", "register", t0 + 24 * 3600_000 + 1)).resendIn, "qua ngày thì gửi được");
});

test("quên mật khẩu: mã OTP đúng thì đặt mật khẩu mới, đăng xuất máy cũ, bỏ cờ mật khẩu tạm", async () => {
  const phone = "0911000001";
  const login1 = await post("/api/auth/login", { phone, password: "matkhau1" });
  assert.equal(login1.status, 200);
  await store.update("users", login1.d.user.id, (u) => (u.mustChangePassword = true)); // như chuyên gia đặt mật khẩu tạm
  assert.equal((await post("/api/auth/otp", { phone, purpose: "reset" })).status, 200);
  const code = lastTestCode("reset", phone);
  assert.equal((await post("/api/auth/reset", { phone, password: "123", otp: code })).status, 400, "mật khẩu ngắn");
  assert.equal((await post("/api/auth/reset", { phone, password: "matkhaumoi", otp: wrong(code) })).status, 400);
  const r = await post("/api/auth/reset", { phone, password: "matkhaumoi", otp: code });
  assert.equal(r.status, 200, JSON.stringify(r.d));
  assert.ok(r.d.token);
  assert.equal(r.d.user.mustChangePassword, undefined);
  const old = await fetch(base + "/api/me", { headers: { Authorization: `Bearer ${login1.d.token}` } });
  assert.equal(old.status, 401, "phiên cũ bị đăng xuất");
  assert.equal((await post("/api/auth/login", { phone, password: "matkhau1" })).status, 401);
  assert.equal((await post("/api/auth/login", { phone, password: "matkhaumoi" })).status, 200);
});

test("chưa cấu hình dịch vụ gửi tin thật thì báo lỗi rõ, không âm thầm coi như đã gửi", async () => {
  process.env.OTP_PROVIDER = "zalo";
  try {
    const r = await post("/api/auth/otp", { phone: "0911000005", purpose: "register" });
    assert.equal(r.status, 503);
    assert.match(r.d.error, /Chưa cấu hình dịch vụ gửi mã/);
  } finally {
    process.env.OTP_PROVIDER = "log";
  }
});

test("OTP_FIXED_CODE (chỉ cho test tự động) bị bỏ qua trên máy chủ thật", async () => {
  process.env.OTP_FIXED_CODE = "246810";
  try {
    await sendOtp("0911000006", "register", Date.now());
    assert.equal(lastTestCode("register", "0911000006"), "246810");
    process.env.NODE_ENV = "production";
    await sendOtp("0911000007", "register", Date.now());
    assert.notEqual(lastTestCode("register", "0911000007"), "246810");
  } finally {
    delete process.env.OTP_FIXED_CODE;
    delete process.env.NODE_ENV;
  }
});
