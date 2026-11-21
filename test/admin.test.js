// Đăng nhập quản trị bằng số điện thoại: thiết lập quản trị chính, cấp / thu hồi quyền, nhật ký ghi đúng người.
// Chạy server thật trên cổng ngẫu nhiên, dữ liệu ghi vào thư mục tạm.
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-admin-"));
process.env.AQUORA_DATA_DIR = dir;
process.env.ADMIN_PASSWORD = "mat-khau-chung-thu";
process.env.VERCEL = "1"; // không tự listen, test tự mở cổng
process.env.AI_PROVIDER = "demo";
for (const k of ["UPSTASH_REDIS_REST_URL", "KV_REST_API_URL", "REDIS_URL", "GEMINI_API_KEY", "ANTHROPIC_API_KEY"]) delete process.env[k];
const { default: app } = await import("../server.js");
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

const call = async (method, url, { body, token, key } = {}) => {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (key) headers["x-admin-key"] = key;
  const r = await fetch(base + url, { method, headers, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, d: await r.json().catch(() => ({})) };
};

let ownerToken, staffToken;

test("chưa có quản trị chính: mật khẩu chung vẫn mở được (chuyển tiếp)", async () => {
  assert.equal((await call("GET", "/api/admin/status")).d.ownerExists, false);
  assert.equal((await call("GET", "/api/admin/leads", { key: "mat-khau-chung-thu" })).status, 200);
  assert.equal((await call("GET", "/api/admin/leads", { key: "sai" })).status, 401);
});

test("thiết lập quản trị chính cần đúng mật khẩu chung", async () => {
  const bad = await call("POST", "/api/admin/setup", { body: { key: "sai", phone: "0901234567", password: "chu-123456", name: "Chủ" } });
  assert.equal(bad.status, 401);
  const ok = await call("POST", "/api/admin/setup", { body: { key: "mat-khau-chung-thu", phone: "0901234567", password: "chu-123456", name: "Chủ" } });
  assert.equal(ok.status, 200, JSON.stringify(ok.d));
  assert.equal(ok.d.user.role, "owner");
  ownerToken = ok.d.token;
  assert.equal((await call("GET", "/api/admin/status")).d.ownerExists, true);
});

test("đã có quản trị chính: mật khẩu chung không mở trang quản trị nữa, không chiếm được quyền chủ", async () => {
  assert.equal((await call("GET", "/api/admin/leads", { key: "mat-khau-chung-thu" })).status, 401);
  const grab = await call("POST", "/api/admin/setup", { body: { key: "mat-khau-chung-thu", phone: "0987654321", password: "khac-123456" } });
  assert.equal(grab.status, 409);
});

test("tài khoản thường không đăng nhập được trang quản trị cho đến khi được cấp quyền", async () => {
  const reg = await call("POST", "/api/auth/register", { body: { phone: "0912345678", password: "nv-123456", name: "Kỹ sư Lan" } });
  assert.equal(reg.status, 200);
  assert.equal((await call("GET", "/api/admin/leads", { token: reg.d.token })).status, 403, "token người dùng app không vào được");
  assert.equal((await call("POST", "/api/admin/login", { body: { phone: "0912345678", password: "nv-123456" } })).status, 403);

  const grant = await call("POST", "/api/admin/staff", { token: ownerToken, body: { phone: "0912345678", role: "admin" } });
  assert.equal(grant.status, 200, JSON.stringify(grant.d));
  const login = await call("POST", "/api/admin/login", { body: { phone: "0912345678", password: "nv-123456" } });
  assert.equal(login.status, 200);
  assert.equal(login.d.user.role, "admin");
  staffToken = login.d.token;
});

test("quản trị viên không cấp quyền được; chỉ quản trị chính xem danh sách", async () => {
  assert.equal((await call("GET", "/api/admin/staff", { token: staffToken })).status, 403);
  assert.equal((await call("POST", "/api/admin/staff", { token: staffToken, body: { phone: "0912345678", role: null } })).status, 403);
  const list = await call("GET", "/api/admin/staff", { token: ownerToken });
  assert.deepEqual(list.d.map((u) => u.role), ["owner", "admin"]);
  assert.ok(!JSON.stringify(list.d).includes("passHash"));
});

test("nhật ký ghi tên người đăng nhập, không lấy tên tự khai trong body", async () => {
  await store.add("leads", { id: "CA-THU", createdAt: new Date().toISOString(), type: "chan-doan", phone: "0900000000", status: "moi", log: [] });
  const r = await call("PATCH", "/api/admin/leads/CA-THU", { token: staffToken, body: { status: "da-lien-he", actor: "Mạo danh" } });
  assert.equal(r.status, 200);
  const lead = (await store.list("leads")).find((x) => x.id === "CA-THU");
  assert.equal(lead.log.at(-1).by, "Kỹ sư Lan (0912345678)");
});

test("thu hồi quyền có hiệu lực ngay; không thu hồi được quản trị chính", async () => {
  assert.equal((await call("POST", "/api/admin/staff", { token: ownerToken, body: { phone: "0912345678", role: null } })).status, 200);
  assert.equal((await call("GET", "/api/admin/leads", { token: staffToken })).status, 403);
  assert.equal((await call("POST", "/api/admin/staff", { token: ownerToken, body: { phone: "0901234567", role: null } })).status, 400);
  assert.equal((await call("POST", "/api/admin/staff", { token: ownerToken, body: { phone: "0999999999", role: "admin" } })).status, 400, "số chưa đăng ký");
});

test("quản trị chính quên mật khẩu: đặt lại bằng mật khẩu chung, phiên cũ bị huỷ", async () => {
  const r = await call("POST", "/api/admin/setup", { body: { key: "mat-khau-chung-thu", phone: "0901234567", password: "moi-12345678" } });
  assert.equal(r.status, 200);
  assert.equal((await call("GET", "/api/admin/me", { token: ownerToken })).status, 401, "phiên cũ hết hiệu lực");
  assert.equal((await call("GET", "/api/admin/me", { token: r.d.token })).d.user.role, "owner");
  assert.equal((await call("POST", "/api/admin/login", { body: { phone: "0901234567", password: "chu-123456" } })).status, 401);
});
