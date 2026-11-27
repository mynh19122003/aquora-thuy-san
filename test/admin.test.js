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
process.env.AI_PROVIDER = "demo";
// Đặt rỗng (không xoá): dotenv không ghi đè biến đã có, nên test không dùng khoá AI thật trong .env.
// MONGODB_URI: giữ nếu test/mongo/* đã đặt (chạy với MongoDB thử), không thì để trống để KHÔNG ghi vào
// cơ sở dữ liệu chạy trên máy ghi trong .env.
process.env.MONGODB_URI ??= "";
for (const k of ["GEMINI_API_KEY", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_PROFILE"]) process.env[k] = "";
const { default: app } = await import("../server.js");
const { store } = await import("../src/store.js");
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
  await call("POST", "/api/auth/otp", { body: { phone: "0912345678", purpose: "register" } });
  const reg = await call("POST", "/api/auth/register", {
    body: { phone: "0912345678", password: "nv-123456", name: "Kỹ sư Lan", otp: lastTestCode("register", "0912345678") },
  });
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

test("tự đổi họ tên: nhật ký từ nay ghi tên mới", async () => {
  const login = await call("POST", "/api/admin/login", { body: { phone: "0901234567", password: "moi-12345678" } });
  ownerToken = login.d.token;
  assert.equal((await call("PATCH", "/api/admin/account", { token: ownerToken, body: { name: "x" } })).status, 400);
  const r = await call("PATCH", "/api/admin/account", { token: ownerToken, body: { name: "Anh Minh" } });
  assert.equal(r.d.user.name, "Anh Minh");
  await call("PATCH", "/api/admin/leads/CA-THU", { token: ownerToken, body: { note: "Đã gọi" } });
  const lead = (await store.list("leads")).find((x) => x.id === "CA-THU");
  assert.equal(lead.log.at(-1).by, "Anh Minh (0901234567)");
  assert.equal(lead.log.at(-2).by, "Kỹ sư Lan (0912345678)", "nhật ký cũ giữ nguyên");
});

test("tự đổi mật khẩu: cần đúng mật khẩu hiện tại, máy khác bị đăng xuất", async () => {
  const other = (await call("POST", "/api/admin/login", { body: { phone: "0901234567", password: "moi-12345678" } })).d.token;
  assert.equal((await call("POST", "/api/admin/account/password", { token: ownerToken, body: { current: "sai-123456", password: "doi-12345678" } })).status, 400);
  assert.equal((await call("POST", "/api/admin/account/password", { token: ownerToken, body: { current: "moi-12345678", password: "ngan" } })).status, 400);
  const r = await call("POST", "/api/admin/account/password", { token: ownerToken, body: { current: "moi-12345678", password: "doi-12345678" } });
  assert.equal(r.status, 200);
  assert.equal((await call("GET", "/api/admin/me", { token: other })).status, 401, "máy khác bị đăng xuất");
  ownerToken = r.d.token;
  assert.equal((await call("GET", "/api/admin/me", { token: ownerToken })).status, 200);
  assert.equal((await call("POST", "/api/admin/login", { body: { phone: "0901234567", password: "doi-12345678" } })).status, 200);
});

test("quản trị chính đặt mật khẩu tạm cho quản trị viên; người đó phải đổi trước khi làm việc", async () => {
  await call("POST", "/api/admin/staff", { token: ownerToken, body: { phone: "0912345678", role: "admin" } });
  const old = (await call("POST", "/api/admin/login", { body: { phone: "0912345678", password: "nv-123456" } })).d.token;
  assert.equal((await call("POST", "/api/admin/staff/reset", { token: old, body: { phone: "0912345678", password: "tam-12345678" } })).status, 403, "quản trị viên không tự đặt lại được");
  assert.equal((await call("POST", "/api/admin/staff/reset", { token: ownerToken, body: { phone: "0901234567", password: "tam-12345678" } })).status, 400, "không đặt lại cho quản trị chính");
  const r = await call("POST", "/api/admin/staff/reset", { token: ownerToken, body: { phone: "0912345678", password: "tam-12345678" } });
  assert.equal(r.status, 200);
  assert.equal((await call("GET", "/api/admin/me", { token: old })).status, 401, "phiên cũ bị huỷ");

  const login = await call("POST", "/api/admin/login", { body: { phone: "0912345678", password: "tam-12345678" } });
  assert.equal(login.d.user.mustChangePassword, true);
  const t = login.d.token;
  const blocked = await call("GET", "/api/admin/leads", { token: t });
  assert.equal(blocked.status, 403);
  assert.equal(blocked.d.mustChangePassword, true);
  const ch = await call("POST", "/api/admin/account/password", { token: t, body: { current: "tam-12345678", password: "cua-toi-12345" } });
  assert.equal(ch.status, 200);
  assert.equal(ch.d.user.mustChangePassword, undefined);
  assert.equal((await call("GET", "/api/admin/leads", { token: ch.d.token })).status, 200);
});

test("dinh dưỡng: catalog có bảng khẩu phần; sửa cần quyền quản trị; hỏi AI khi AI tắt thì báo rõ", async () => {
  const cat = await (await fetch(`${base}/api/catalog`)).json();
  assert.ok(cat.nutrition.feeding["tom-the"].stages.length > 3);
  assert.ok(cat.nutrition.guides.length >= 5);
  assert.equal((await call("GET", "/api/admin/nutrition")).status, 401);
  assert.equal((await call("PUT", "/api/admin/nutrition/feeding/ca-tra", { body: { temp: [26, 30], stages: "1|1|1" } })).status, 401);
  const ok = await call("PUT", "/api/admin/nutrition/feeding/ca-tra", { token: ownerToken, body: { temp: [26, 31], stages: "100 | 5 | 3 | Viên 2 mm | 30%\n99999 | 2 | 2 | Viên 6 mm | 26%" } });
  assert.equal(ok.status, 200, JSON.stringify(ok.d));
  assert.equal((await call("GET", "/api/admin/nutrition", { token: ownerToken })).d.feeding["ca-tra"].updatedBy, "Anh Minh (0901234567)");
  assert.equal((await call("POST", "/api/nutrition/ask", { body: { question: "ab" } })).status, 400);
  assert.equal((await call("POST", "/api/nutrition/ask", { body: { question: "Tôm 10 gam cho ăn mấy cữ?", species: "tom-the" } })).status, 503);
});

test("mật khẩu chung không nhận qua đường dẫn (?key=), tránh lộ trong nhật ký và lịch sử trình duyệt", async () => {
  const r = await fetch(`${base}/api/admin/leads?key=mat-khau-chung-thu`);
  assert.equal(r.status, 401);
});

test("tiêu đề bảo mật: trang quản trị chỉ chạy mã từ file của máy chủ, không cho nhúng khung; API riêng không lưu đệm", async () => {
  const page = await fetch(`${base}/admin.html`);
  const csp = page.headers.get("content-security-policy");
  assert.match(csp, /script-src 'self'(;|$)/);
  assert.ok(!/script-src[^;]*unsafe-inline/.test(csp), "trang quản trị không cho mã viết trong trang");
  assert.match(csp, /frame-ancestors 'none'/);
  assert.equal(page.headers.get("x-frame-options"), "DENY");
  assert.ok(!(await page.text()).includes("<script>"), "admin.html không còn mã viết thẳng trong trang");
  assert.equal((await fetch(`${base}/api/admin/status`)).headers.get("cache-control"), "no-store");
});

test("nhật ký bảo mật: ghi đăng nhập đúng/sai, cấp quyền, đặt lại mật khẩu; không lộ mật khẩu; chỉ quản trị chính xem", async () => {
  await call("POST", "/api/admin/login", { body: { phone: "0901234567", password: "sai-mat-khau-1" } });
  const rows = (await call("GET", "/api/admin/audit", { token: ownerToken })).d;
  const events = rows.map((a) => a.event);
  for (const e of ["admin-setup-fail", "admin-setup", "admin-login", "admin-login-fail", "admin-login-denied", "role-grant", "role-revoke", "staff-reset", "admin-password"])
    assert.ok(events.includes(e), `thiếu sự kiện ${e}`);
  assert.equal(rows[0].event, "admin-login-fail", "mới nhất trước");
  assert.equal(rows[0].who, "0901234567");
  assert.equal(rows[0].label, "Đăng nhập sai");
  assert.ok(rows[0].ip, "có IP");
  const grant = rows.find((a) => a.event === "role-grant");
  assert.equal(grant.target, "0912345678");
  assert.match(grant.who, /0901234567/);
  const text = JSON.stringify(rows);
  for (const secret of ["sai-mat-khau-1", "doi-12345678", "tam-12345678", "mat-khau-chung-thu", "nv-123456"]) assert.ok(!text.includes(secret), "không lưu mật khẩu");
  assert.ok(!text.includes(ownerToken), "không lưu mã phiên");
  // Quản trị viên thường và người ngoài không xem được.
  const staff = await call("POST", "/api/admin/login", { body: { phone: "0912345678", password: "nv-123456" } });
  if (staff.d.token) assert.equal((await call("GET", "/api/admin/audit", { token: staff.d.token })).status, 403);
  assert.equal((await call("GET", "/api/admin/audit")).status, 401);
});
