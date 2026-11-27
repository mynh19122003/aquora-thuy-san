// Tài khoản người dùng. Ghi vào một thư mục tạm riêng, không đụng data/ thật.
import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-test-"));
process.env.AQUORA_DATA_DIR = dir;
delete process.env.MONGODB_URI;
const { register, login, logout, userFromRequest } = await import("../src/accounts.js");
after(() => fs.rmSync(dir, { recursive: true, force: true }));

const req = (token) => ({ get: (h) => (h.toLowerCase() === "authorization" && token ? `Bearer ${token}` : undefined) });

test("đăng ký, rồi dùng token để biết người dùng", async () => {
  const r = await register({ phone: "0911 111 111", password: "matkhau123", name: " Chị A " });
  assert.equal(r.error, undefined);
  assert.equal(r.user.phone, "0911111111", "chuẩn hoá số điện thoại");
  assert.equal(r.user.name, "Chị A");
  assert.equal(r.token.length, 64);
  assert.equal((await userFromRequest(req(r.token))).id, r.user.id);
});

test("không lưu mật khẩu dạng chữ thường, không lưu token gốc", async () => {
  const raw = fs.readFileSync(path.join(dir, "users.json"), "utf8") + fs.readFileSync(path.join(dir, "sessions.json"), "utf8");
  assert.ok(!raw.includes("matkhau123"));
  const { token } = await login({ phone: "0911111111", password: "matkhau123" });
  assert.ok(!fs.readFileSync(path.join(dir, "sessions.json"), "utf8").includes(token));
});

test("từ chối số trùng, số sai, mật khẩu ngắn", async () => {
  assert.match((await register({ phone: "0911111111", password: "khac123456" })).error, /đã có tài khoản/);
  assert.ok((await register({ phone: "12345", password: "matkhau123" })).error);
  assert.ok((await register({ phone: "0922222222", password: "123" })).error);
});

test("sai mật khẩu và số chưa đăng ký báo cùng một câu (không lộ số đã đăng ký)", async () => {
  const a = await login({ phone: "0911111111", password: "sai-mat-khau" });
  const b = await login({ phone: "0999999999", password: "sai-mat-khau" });
  assert.equal(a.error, b.error);
  assert.equal(a.token, undefined);
});

test("khoá tạm sau 5 lần sai liên tiếp", async () => {
  await register({ phone: "0933333333", password: "dung123456" });
  for (let i = 0; i < 5; i++) await login({ phone: "0933333333", password: "sai" });
  const r = await login({ phone: "0933333333", password: "dung123456" });
  assert.equal(r.locked, true, "đúng mật khẩu vẫn bị chặn khi đang khoá");
});

test("đăng xuất thì token không dùng được nữa; token giả bị từ chối", async () => {
  const { token } = await login({ phone: "0911111111", password: "matkhau123" });
  assert.ok(await userFromRequest(req(token)));
  await logout(req(token));
  assert.equal(await userFromRequest(req(token)), null);
  assert.equal(await userFromRequest(req("a".repeat(64))), null);
  assert.equal(await userFromRequest(req("không-phải-token")), null);
  assert.equal(await userFromRequest(req(null)), null);
});

test("khoá đăng nhập sai lưu trong kho dữ liệu (mọi tiến trình máy chủ dùng chung), không chứa số điện thoại", async () => {
  const { store } = await import("../src/store.js");
  await register({ phone: "0944444444", password: "dung123456" });
  for (let i = 0; i < 5; i++) await login({ phone: "0944444444", password: "sai" });
  const recs = await store.list("login-fails");
  const rec = recs.find((r) => r.count >= 5);
  assert.ok(rec && rec.until > Date.now(), "bản ghi khoá có hạn mở khoá");
  assert.ok(!JSON.stringify(recs).includes("0944444444"), "chỉ lưu mã băm của số điện thoại");
  // Tiến trình khác đọc cùng kho: giả lập bằng cách đặt lại hạn khoá trong kho rồi đăng nhập đúng.
  await store.update("login-fails", rec.id, (x) => (x.until = Date.now() - 1));
  assert.ok((await login({ phone: "0944444444", password: "dung123456" })).token, "hết hạn khoá trong kho thì đăng nhập được");
  assert.equal((await store.get("login-fails", rec.id)).count, 0, "đăng nhập đúng thì xoá đếm");
});

test("phiên người nuôi: 60 ngày không dùng thì hết hạn, còn dùng thì tự gia hạn", async () => {
  const { store } = await import("../src/store.js");
  const crypto = await import("node:crypto");
  const id = (t) => crypto.createHash("sha256").update(t).digest("hex");
  await register({ phone: "0955555555", password: "dung123456" });
  const { token } = await login({ phone: "0955555555", password: "dung123456" });
  const day = 864e5, iso = (ms) => new Date(ms).toISOString();
  // 30 ngày trước mở app lần cuối: vẫn vào được, hạn dời ra 60 ngày kể từ hôm nay.
  await store.update("sessions", id(token), (s) => Object.assign(s, { lastUsedAt: iso(Date.now() - 30 * day), expiresAt: iso(Date.now() + 30 * day) }));
  assert.ok(await userFromRequest(req(token)));
  const s = await store.get("sessions", id(token));
  assert.ok(Date.parse(s.expiresAt) > Date.now() + 59 * day);
  await store.update("sessions", id(token), (x) => (x.expiresAt = iso(Date.now() - 1000)));
  assert.equal(await userFromRequest(req(token)), null, "quá hạn");
});

test("phiên quản trị: 12 giờ không dùng hoặc quá 7 ngày từ lúc đăng nhập thì phải đăng nhập lại", async () => {
  const { store } = await import("../src/store.js");
  const crypto = await import("node:crypto");
  const id = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const r = await register({ phone: "0966666666", password: "quantri-123" });
  await store.update("users", r.user.id, (u) => (u.role = "admin"));
  const hour = 3600_000, iso = (ms) => new Date(ms).toISOString();
  const { token } = await login({ phone: "0966666666", password: "quantri-123" });
  assert.ok(await userFromRequest(req(token)));
  await store.update("sessions", id(token), (s) => (s.lastUsedAt = iso(Date.now() - 13 * hour)));
  assert.equal(await userFromRequest(req(token)), null, "13 giờ không dùng");

  const t2 = (await login({ phone: "0966666666", password: "quantri-123" })).token;
  await store.update("sessions", id(t2), (s) => Object.assign(s, { createdAt: iso(Date.now() - 8 * 24 * hour), lastUsedAt: iso(Date.now() - hour) }));
  assert.equal(await userFromRequest(req(t2)), null, "quá 7 ngày dù vẫn dùng đều");
});

test("số +84 và 0 là cùng một tài khoản", async () => {
  await register({ phone: "+84 977 123 456", password: "matkhau123" });
  assert.match((await register({ phone: "0977123456", password: "khac123456" })).error, /đã có tài khoản/);
  assert.ok((await login({ phone: "0977.123.456", password: "matkhau123" })).token);
  assert.ok((await login({ phone: "84977123456", password: "matkhau123" })).token);
});

test("OTP: số gửi dịch vụ ở dạng +84, nội dung tin có mã 6 số tách riêng (Android/iPhone tự điền được)", async () => {
  const { toE164, smsText } = await import("../src/otp.js");
  assert.equal(toE164("0912345678"), "+84912345678");
  const t = smsText("042917");
  assert.match(t, /(?<!\d)042917(?!\d)/);
  assert.ok(/^[\x20-\x7E]+$/.test(t), "không dấu để tin SMS không tính gấp đôi");
  assert.ok(t.length <= 160, "vừa một tin SMS");
});
