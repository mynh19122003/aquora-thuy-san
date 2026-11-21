// Tài khoản người dùng. Ghi vào một thư mục tạm riêng, không đụng data/ thật.
import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-test-"));
process.env.AQUORA_DATA_DIR = dir;
delete process.env.UPSTASH_REDIS_REST_URL;
delete process.env.KV_REST_API_URL;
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
