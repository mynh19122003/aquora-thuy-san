// Tài khoản người dùng: đăng ký bằng số điện thoại + mật khẩu, đăng nhập nhận mã phiên (token).
//
// Quy tắc riêng tư: ảnh chỉ gắn với tài khoản khi người dùng ĐANG ĐĂNG NHẬP lúc gửi ảnh, không gắn theo số
// điện thoại. Chưa có xác thực OTP nên nếu gắn theo số, ai đăng ký bằng số người khác sẽ xem được ảnh của họ.
import crypto from "node:crypto";
import { promisify } from "node:util";
import { store } from "./store.js";

const scrypt = promisify(crypto.scrypt);
const SESSION_DAYS = 90;
const MAX_FAILS = 5;
const LOCK_MS = 10 * 60 * 1000;
const fails = new Map(); // phone -> { count, until } — chặn đoán mật khẩu (trong bộ nhớ của tiến trình)

export const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
export const normalizePhone = (p) => String(p || "").replace(/[\s.-]/g, "");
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
const publicUser = (u) => ({ id: u.id, phone: u.phone, name: u.name || "", ...(ROLES[u.role] ? { role: u.role } : {}) });

async function findUserByPhone(phone) {
  return (await store.list("users")).find((u) => u.phone === phone) || null;
}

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

export async function register({ phone: rawPhone, password, name }) {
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
  };
  await store.add("users", user);
  return { token: await newSession(user.id), user: publicUser(user) };
}

export async function login({ phone: rawPhone, password }) {
  const phone = normalizePhone(rawPhone);
  const f = fails.get(phone);
  if (f && f.until > Date.now()) return { error: "Đăng nhập sai nhiều lần. Vui lòng thử lại sau 10 phút.", locked: true };
  const user = PHONE_RE.test(phone) ? await findUserByPhone(phone) : null;
  const ok = user && typeof password === "string" && (await verifyPassword(password, user.passHash));
  if (!ok) {
    // Chỉ đếm lại từ đầu khi đã từng bị khoá và hết hạn khoá (until = 0 nghĩa là chưa bị khoá lần nào).
    const lockExpired = Boolean(f && f.until && f.until <= Date.now());
    const count = (lockExpired ? 0 : f?.count || 0) + 1;
    fails.set(phone, { count, until: count >= MAX_FAILS ? Date.now() + LOCK_MS : 0 });
    // Cùng một câu báo cho "không có tài khoản" và "sai mật khẩu" để không lộ số nào đã đăng ký.
    return { error: "Số điện thoại hoặc mật khẩu không đúng." };
  }
  fails.delete(phone);
  return { token: await newSession(user.id), user: publicUser(user) };
}

/** Người dùng của request (header Authorization: Bearer <token>), hoặc null nếu chưa đăng nhập / phiên hết hạn. */
export async function userFromRequest(req) {
  const m = /^Bearer ([a-f0-9]{64})$/.exec(req.get("authorization") || "");
  if (!m) return null;
  const s = (await store.list("sessions")).find((x) => x.id === sha256(m[1]));
  if (!s || s.revoked || s.expiresAt < new Date().toISOString()) return null;
  const u = (await store.list("users")).find((x) => x.id === s.userId);
  return u ? publicUser(u) : null;
}

export const findUser = async (phone) => {
  const u = await findUserByPhone(normalizePhone(phone));
  return u ? publicUser(u) : null;
};

/** Tạo tài khoản hoặc đặt lại mật khẩu (thu hồi mọi phiên cũ). Chỉ gọi sau khi đã xác minh quyền (mật khẩu chung). */
export async function setPassword({ phone: rawPhone, password, name }) {
  const phone = normalizePhone(rawPhone);
  if (!PHONE_RE.test(phone)) return { error: "Số điện thoại không hợp lệ." };
  if (typeof password !== "string" || password.length < 8) return { error: "Mật khẩu quản trị cần ít nhất 8 ký tự." };
  if (password.length > 200) return { error: "Mật khẩu quá dài." };
  const u = await findUserByPhone(phone);
  if (!u) return register({ phone, password, name });
  const passHash = await hashPassword(password);
  await store.update("users", u.id, (x) => {
    x.passHash = passHash;
    if (String(name || "").trim()) x.name = String(name).trim().slice(0, 100);
  });
  for (const s of await store.list("sessions")) if (s.userId === u.id && !s.revoked) await store.update("sessions", s.id, (x) => (x.revoked = true));
  fails.delete(phone);
  return { token: await newSession(u.id), user: publicUser(u) };
}

/** Nhân sự quản trị (có vai trò), chủ đứng đầu. */
export async function listStaff() {
  const users = (await store.list("users")).filter((u) => ROLES[u.role]);
  return users
    .map((u) => ({ ...publicUser(u), roleBy: u.roleBy || "", roleAt: u.roleAt || "" }))
    .sort((a, b) => (a.role === "owner" ? -1 : b.role === "owner" ? 1 : 0));
}

export const hasOwner = async () => (await store.list("users")).some((u) => u.role === "owner");

/** Đặt vai trò cho tài khoản theo số điện thoại: "owner", "admin" hoặc null (thu hồi). */
export async function setRole(rawPhone, role, by = "") {
  if (role !== null && !ROLES[role]) return { error: "Vai trò không hợp lệ." };
  const phone = normalizePhone(rawPhone);
  const u = PHONE_RE.test(phone) ? await findUserByPhone(phone) : null;
  if (!u) return { error: "Số này chưa có tài khoản. Người đó cần đăng ký trước (trong app hoặc ở trang này)." };
  if (u.role === "owner" && role !== "owner") return { error: "Không thể thu hồi quyền của quản trị chính." };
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
