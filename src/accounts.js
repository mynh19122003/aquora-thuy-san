// Tài khoản người dùng: đăng ký bằng số điện thoại + mật khẩu, đăng nhập nhận mã phiên (token).
//
// Đăng ký và quên mật khẩu cần mã OTP gửi tới số điện thoại (src/otp.js, route kiểm mã).
//
// Quy tắc riêng tư: ảnh chỉ gắn với tài khoản khi người dùng ĐANG ĐĂNG NHẬP lúc gửi ảnh, không gắn theo số
// điện thoại (ca gửi trước khi có OTP, khi chưa đăng nhập, vẫn chỉ chuyên gia xem).
import crypto from "node:crypto";
import { promisify } from "node:util";
import { store } from "./store.js";

const scrypt = promisify(crypto.scrypt);
// Phiên người nuôi: hết hạn khi 60 ngày không mở app; còn dùng thì tự gia hạn (người nuôi ở ao không phải đăng nhập lại).
// Phiên quản trị (xem được dữ liệu mọi khách): hết hạn khi 12 giờ không dùng, và tối đa 7 ngày kể từ lúc đăng nhập.
const SESSION_DAYS = 60;
const ADMIN_IDLE_MS = 12 * 3600_000;
const ADMIN_MAX_MS = 7 * 864e5;
const TOUCH_EVERY_MS = 10 * 60_000; // ghi lại lần dùng cuối tối đa 10 phút một lần, đỡ ghi kho mỗi yêu cầu
const MAX_FAILS = 5;
const LOCK_MS = 10 * 60 * 1000;
/**
 * Đếm lần đăng nhập sai theo số điện thoại, lưu trong kho dữ liệu (kind "login-fails") để mọi tiến trình máy chủ dùng
 * chung và khởi động lại không mất. Bản ghi tự hết hạn 1 giờ sau lần sai cuối (MongoDB tự xoá). id là mã băm của số
 * điện thoại để kho này không chứa số điện thoại.
 */
const FAIL_TTL_MS = 60 * 60 * 1000;
const failId = (phone) => "f-" + crypto.createHash("sha256").update(String(phone)).digest("hex").slice(0, 32);
const fails = {
  /**
   * Giữ chỗ một lượt thử TRƯỚC khi kiểm tra mật khẩu (sửa có kiểm tra phiên bản, nên nhiều yêu cầu song song cũng
   * không vượt quá MAX_FAILS lượt). Trả { locked: true } nếu đang bị khoá. Đúng mật khẩu thì gọi delete() để xoá đếm.
   */
  async reserve(phone) {
    const id = failId(phone);
    let locked = false;
    const bump = (x) => {
      const now = Date.now();
      locked = false; // hàm có thể chạy lại khi xung đột phiên bản
      if (x.until && x.until > now) return void (locked = true);
      const count = (x.until && x.until <= now ? 0 : x.count || 0) + 1; // hết hạn khoá thì đếm lại từ đầu
      const until = count >= MAX_FAILS ? now + LOCK_MS : 0;
      Object.assign(x, { count, until, expiresAt: new Date(Math.max(now, until) + FAIL_TTL_MS).toISOString() });
    };
    if (await store.update("login-fails", id, bump)) return { locked };
    const fresh = { id, createdAt: new Date().toISOString(), count: 0, until: 0 };
    bump(fresh);
    await store.add("login-fails", fresh).catch(() => store.update("login-fails", id, bump));
    return { locked };
  },
  async delete(phone) {
    await store.update("login-fails", failId(phone), (x) => Object.assign(x, { count: 0, until: 0 }));
  },
};

export const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
/** Bỏ khoảng trắng, dấu chấm, gạch; "+84912…" / "84912…" thành "0912…" để một số chỉ có một tài khoản. */
export const normalizePhone = (p) => {
  const s = String(p || "").replace(/[\s.()-]/g, "");
  return /^\+?84[35789]\d{8}$/.test(s) ? "0" + s.replace(/^\+?84/, "") : s;
};
const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = await scrypt(password, salt, 64);
  return `${salt}:${key.toString("hex")}`;
}

async function verifyPassword(password, stored) {
  const [salt, hex] = String(stored || "").split(":");
  if (!salt || !hex) return false;
  const key = await scrypt(password, salt, 64);
  const expected = Buffer.from(hex, "hex");
  return expected.length === key.length && crypto.timingSafeEqual(expected, key);
}

export const ROLES = { owner: "Quản trị chính", admin: "Quản trị viên" };
const publicUser = (u) => ({
  id: u.id,
  phone: u.phone,
  name: u.name || "",
  ...(ROLES[u.role] ? { role: u.role } : {}),
  ...(u.chatMemory === false ? { chatMemory: false } : {}),
  ...(u.mustChangePassword ? { mustChangePassword: true } : {}),
});
const cleanName = (n) => String(n || "").trim().slice(0, 100);

/** Mật khẩu quản trị: ít nhất 8 ký tự. Trả câu báo lỗi hoặc null. */
/** Mật khẩu người dùng app ít nhất 6 ký tự, quản trị ít nhất 8. */
const USER_MIN = 6, ADMIN_MIN = 8;
function adminPasswordError(password, min = ADMIN_MIN) {
  if (typeof password !== "string" || password.length < min)
    return min === ADMIN_MIN ? "Mật khẩu quản trị cần ít nhất 8 ký tự." : `Mật khẩu cần ít nhất ${min} ký tự.`;
  if (password.length > 200) return "Mật khẩu quá dài.";
  return null;
}

/** Đặt mật khẩu mới và huỷ mọi phiên cũ của tài khoản, trả mã phiên mới. */
async function applyPassword(u, password, patch = {}) {
  const passHash = await hashPassword(password);
  await store.update("users", u.id, (x) => Object.assign(x, { passHash, passChangedAt: new Date().toISOString() }, patch));
  for (const s of await store.find("sessions", { userId: u.id, revoked: false })) await store.update("sessions", s.id, (x) => (x.revoked = true));
  await fails.delete(u.phone);
  return newSession(u.id);
}

const findUserByPhone = (phone) => store.findOne("users", { phone: String(phone) });

async function newSession(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const now = Date.now();
  // Chỉ lưu dạng băm của token: lộ dữ liệu lưu trữ cũng không dùng được token.
  await store.add("sessions", {
    id: sha256(token),
    userId,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + SESSION_DAYS * 864e5).toISOString(),
    revoked: false,
  });
  return token;
}

export async function register({ phone: rawPhone, password, name, demo = false }) {
  const phone = normalizePhone(rawPhone);
  if (!PHONE_RE.test(phone)) return { error: "Số điện thoại không hợp lệ." };
  if (typeof password !== "string" || password.length < 6) return { error: "Mật khẩu cần ít nhất 6 ký tự." };
  if (password.length > 200) return { error: "Mật khẩu quá dài." };
  if (await findUserByPhone(phone)) return { error: "Số điện thoại này đã có tài khoản. Vui lòng đăng nhập." };
  const user = {
    id: crypto.randomBytes(8).toString("hex"),
    createdAt: new Date().toISOString(),
    phone,
    name: String(name || "").trim().slice(0, 100),
    passHash: await hashPassword(password),
    ...(demo ? { demo: true } : {}),
  };
  await store.add("users", user);
  return { token: await newSession(user.id), user: publicUser(user) };
}

export async function login({ phone: rawPhone, password }) {
  const phone = normalizePhone(rawPhone);
  if ((await fails.reserve(phone)).locked)
    return { error: "Đăng nhập sai nhiều lần. Vui lòng thử lại sau 10 phút.", locked: true };
  const user = PHONE_RE.test(phone) ? await findUserByPhone(phone) : null;
  const ok = user && typeof password === "string" && (await verifyPassword(password, user.passHash));
  // Cùng một câu báo cho "không có tài khoản" và "sai mật khẩu" để không lộ số nào đã đăng ký.
  if (!ok) return { error: "Số điện thoại hoặc mật khẩu không đúng." };
  await fails.delete(phone);
  return { token: await newSession(user.id), user: publicUser(user) };
}

/** Người dùng của request (header Authorization: Bearer <token>), hoặc null nếu chưa đăng nhập / phiên hết hạn. */
export async function userFromRequest(req) {
  const m = /^Bearer ([a-f0-9]{64})$/.exec(req.get("authorization") || "");
  if (!m) return null;
  const id = sha256(m[1]);
  const s = await store.get("sessions", id);
  const now = Date.now();
  if (!s || s.revoked || Date.parse(s.expiresAt) < now) return null;
  const u = await store.get("users", s.userId);
  if (!u) return null;
  const created = Date.parse(s.createdAt) || 0;
  const last = Date.parse(s.lastUsedAt || s.createdAt) || 0;
  const admin = Boolean(ROLES[u.role]);
  if (admin && (now - last > ADMIN_IDLE_MS || now - created > ADMIN_MAX_MS)) return null;
  if (now - last > TOUCH_EVERY_MS) {
    const expiresAt = new Date(admin ? created + ADMIN_MAX_MS : now + SESSION_DAYS * 864e5).toISOString();
    await store.update("sessions", id, (x) => Object.assign(x, { lastUsedAt: new Date(now).toISOString(), expiresAt }));
  }
  return publicUser(u);
}

export const findUser = async (phone) => {
  const u = await findUserByPhone(normalizePhone(phone));
  return u ? publicUser(u) : null;
};

/** Tạo tài khoản hoặc đặt lại mật khẩu (thu hồi mọi phiên cũ). Chỉ gọi sau khi đã xác minh quyền (mật khẩu chung). */
export async function setPassword({ phone: rawPhone, password, name }) {
  const phone = normalizePhone(rawPhone);
  if (!PHONE_RE.test(phone)) return { error: "Số điện thoại không hợp lệ." };
  const bad = adminPasswordError(password);
  if (bad) return { error: bad };
  const u = await findUserByPhone(phone);
  if (!u) return register({ phone, password, name });
  const patch = { mustChangePassword: false, ...(cleanName(name) ? { name: cleanName(name) } : {}) };
  const token = await applyPassword(u, password, patch);
  return { token, user: publicUser({ ...u, ...patch }) };
}

/**
 * Quên mật khẩu: tự đặt mật khẩu mới sau khi đã xác minh mã OTP gửi tới số điện thoại (route kiểm mã trước khi gọi).
 * Huỷ mọi phiên cũ, bỏ cờ mật khẩu tạm. Tài khoản quản trị cần mật khẩu từ 8 ký tự.
 */
export async function resetPasswordByPhone(rawPhone, password, { demo = false } = {}) {
  const phone = normalizePhone(rawPhone);
  const u = PHONE_RE.test(phone) ? await findUserByPhone(phone) : null;
  if (!u) return { error: "Số này chưa có tài khoản." };
  if (demo && (!u.demo || ROLES[u.role])) return { error: "Tài khoản này không hỗ trợ đặt lại mật khẩu bằng mã giả lập." };
  const bad = adminPasswordError(password, ROLES[u.role] ? ADMIN_MIN : USER_MIN);
  if (bad) return { error: bad };
  const patch = { mustChangePassword: false };
  const token = await applyPassword(u, password, patch);
  return { token, user: publicUser({ ...u, ...patch }) };
}

/** Số đã có tài khoản chưa (dùng trước khi gửi mã đăng ký / quên mật khẩu). */
export const phoneRegistered = async (rawPhone) => Boolean(await findUserByPhone(normalizePhone(rawPhone)));

export async function isDemoAccount(phone) {
  const u = await findUserByPhone(phone);
  return u?.demo === true && !ROLES[u.role];
}

const findUserById = (id) => store.get("users", String(id));

/** Tự đổi họ tên. */
export async function updateName(userId, name) {
  const n = cleanName(name);
  if (n.length < 2) return { error: "Họ tên cần ít nhất 2 ký tự." };
  const u = await findUserById(userId);
  if (!u) return { error: "Không tìm thấy tài khoản." };
  await store.update("users", u.id, (x) => (x.name = n));
  return { user: publicUser({ ...u, name: n }) };
}

/** Tự đổi mật khẩu: phải đúng mật khẩu hiện tại (sai nhiều lần bị khoá như đăng nhập). Các máy khác bị đăng xuất. */
export async function changePassword(userId, current, next) {
  const u0 = await findUserById(userId);
  return changePasswordWith(u0, current, next, ROLES[u0?.role] ? ADMIN_MIN : USER_MIN);
}

/** Kiểm tra mật khẩu hiện tại (sai nhiều lần bị khoá như đăng nhập). Trả true nếu đúng. */
async function checkCurrent(u, current) {
  if ((await fails.reserve(u.phone)).locked) return { error: "Sai nhiều lần. Vui lòng thử lại sau 10 phút.", locked: true };
  if (!(typeof current === "string" && (await verifyPassword(current, u.passHash))))
    return { error: "Mật khẩu hiện tại không đúng." };
  await fails.delete(u.phone);
  return {};
}

async function changePasswordWith(u, current, next, min) {
  if (!u) return { error: "Không tìm thấy tài khoản." };
  const chk = await checkCurrent(u, current);
  if (chk.error) return chk;
  const bad = adminPasswordError(next, min);
  if (bad) return { error: bad };
  if (next === current) return { error: "Mật khẩu mới phải khác mật khẩu hiện tại." };
  const token = await applyPassword(u, next, { mustChangePassword: false });
  return { token, user: publicUser({ ...u, mustChangePassword: false }) };
}

/**
 * Chuyên gia / nhân viên đặt mật khẩu tạm cho NGƯỜI NUÔI quên mật khẩu (sau khi đã xác minh qua điện thoại).
 * Không áp cho tài khoản quản trị (quản trị viên do quản trị chính đặt lại). Người nuôi phải đổi mật khẩu khi đăng nhập.
 */
export async function resetUserPassword(rawPhone, tempPassword, by = "") {
  const phone = normalizePhone(rawPhone);
  const u = PHONE_RE.test(phone) ? await findUserByPhone(phone) : null;
  if (!u) return { error: "Số này chưa có tài khoản." };
  if (ROLES[u.role]) return { error: "Đây là tài khoản quản trị. Quản trị chính đặt lại ở tab Quản trị viên." };
  const bad = adminPasswordError(tempPassword, USER_MIN);
  if (bad) return { error: bad };
  await applyPassword(u, tempPassword, { mustChangePassword: true, passResetBy: String(by).slice(0, 80), passResetAt: new Date().toISOString() });
  return { user: publicUser({ ...u, mustChangePassword: true }) };
}

/**
 * Người dùng tự xoá tài khoản (cần đúng mật khẩu). Xoá tài khoản và mọi phiên đăng nhập; dữ liệu đi kèm (ca, ảnh)
 * do route xoá. Quản trị chính không tự xoá được (phải còn người quản trị hệ thống).
 */
export async function deleteAccount(userId, password) {
  const u = await findUserById(userId);
  if (!u) return { error: "Không tìm thấy tài khoản." };
  if (u.role === "owner") return { error: "Tài khoản quản trị chính không xoá được trong app." };
  const chk = await checkCurrent(u, password);
  if (chk.error) return chk;
  for (const s of await store.find("sessions", { userId: u.id })) await store.remove("sessions", s.id);
  await store.remove("users", u.id);
  await fails.delete(u.phone);
  return { ok: true };
}

/** Quản trị chính đặt mật khẩu tạm cho quản trị viên quên mật khẩu; người đó phải tự đổi sau khi đăng nhập. */
export async function resetStaffPassword(rawPhone, tempPassword, by = "") {
  const phone = normalizePhone(rawPhone);
  const u = PHONE_RE.test(phone) ? await findUserByPhone(phone) : null;
  if (!u || u.role !== "admin") return { error: "Chỉ đặt lại được mật khẩu cho quản trị viên." };
  const bad = adminPasswordError(tempPassword);
  if (bad) return { error: bad };
  await applyPassword(u, tempPassword, { mustChangePassword: true, passResetBy: String(by).slice(0, 80) });
  return { user: publicUser({ ...u, mustChangePassword: true }) };
}

/** Nhân sự quản trị (có vai trò), chủ đứng đầu. */
export async function listStaff() {
  const users = [...(await store.find("users", { role: "owner" })), ...(await store.find("users", { role: "admin" }))];
  return users
    .map((u) => ({ ...publicUser(u), roleBy: u.roleBy || "", roleAt: u.roleAt || "" }))
    .sort((a, b) => (a.role === "owner" ? -1 : b.role === "owner" ? 1 : 0));
}

export const hasOwner = async () => Boolean(await store.findOne("users", { role: "owner" }));

/** Đặt vai trò cho tài khoản theo số điện thoại: "owner", "admin" hoặc null (thu hồi). */
export async function setRole(rawPhone, role, by = "") {
  if (role !== null && !ROLES[role]) return { error: "Vai trò không hợp lệ." };
  const phone = normalizePhone(rawPhone);
  const u = PHONE_RE.test(phone) ? await findUserByPhone(phone) : null;
  if (!u) return { error: "Số này chưa có tài khoản. Người đó cần đăng ký trước (trong app hoặc ở trang này)." };
  if (u.role === "owner" && role !== "owner") return { error: "Không thể thu hồi quyền của quản trị chính." };
  if (role && u.demo) return { error: "Tài khoản tạo bằng OTP giả lập không thể được cấp quyền quản trị." };
  await store.update("users", u.id, (x) => {
    if (role) x.role = role;
    else delete x.role;
    x.roleBy = String(by).slice(0, 80);
    x.roleAt = new Date().toISOString();
  });
  return { user: publicUser({ ...u, role: role || undefined }) };
}

export async function logout(req) {
  const m = /^Bearer ([a-f0-9]{64})$/.exec(req.get("authorization") || "");
  if (m) await store.update("sessions", sha256(m[1]), (s) => (s.revoked = true));
}
