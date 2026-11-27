// Kiểm tra đăng nhập cho API: người dùng app và nhân sự quản trị.
import crypto from "node:crypto";
import { hasOwner, ROLES, userFromRequest } from "../accounts.js";
import { ADMIN_PASSWORD } from "./common.js";

export async function requireUser(req, res, next) {
  req.user = await userFromRequest(req);
  if (!req.user) return res.status(401).json({ error: "Vui lòng đăng nhập." });
  // Mật khẩu tạm do chuyên gia đặt: chỉ được xem tài khoản, đổi mật khẩu hoặc xoá tài khoản.
  if (req.user.mustChangePassword && !/^\/api\/me(\/password|\/delete)?$/.test(req.path))
    return res.status(403).json({ error: "Vui lòng đổi mật khẩu tạm trước khi tiếp tục.", mustChangePassword: true });
  next();
}

// ---------- API quản trị (nhân viên chăm sóc khách hàng) ----------
// Mỗi người đăng nhập bằng số điện thoại + mật khẩu riêng; nhật ký ghi đúng người thao tác.
// Mật khẩu chung (ADMIN_PASSWORD) chỉ dùng để thiết lập quản trị chính lần đầu / lấy lại mật khẩu của quản trị chính.
// Khi chưa có quản trị chính, mật khẩu chung vẫn mở được trang quản trị như trước (giai đoạn chuyển tiếp).
export const sharedKeyOk = (key) => {
  // Máy chủ thật chưa đặt ADMIN_PASSWORD: không chấp nhận mật khẩu mặc định "admin123".
  if (process.env.NODE_ENV === "production" && !process.env.ADMIN_PASSWORD) return false;
  const a = Buffer.from(String(key || ""));
  const b = Buffer.from(ADMIN_PASSWORD);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};
export const staffLabel = (u) => (u.name ? `${u.name} (${u.phone})` : u.phone);

export async function requireAdmin(req, res, next) {
  const user = await userFromRequest(req);
  if (user && ROLES[user.role]) {
    // Mật khẩu tạm do quản trị chính đặt: phải tự đổi trước khi làm việc khác.
    if (user.mustChangePassword && !/^\/api\/admin\/(me|account)/.test(req.path))
      return res.status(403).json({ error: "Vui lòng đổi mật khẩu tạm trước khi tiếp tục.", mustChangePassword: true });
    req.admin = user;
    req.actor = staffLabel(user);
    return next();
  }
  if (!user && sharedKeyOk(req.get("x-admin-key")) && !(await hasOwner())) {
    req.admin = { role: "owner", legacy: true };
    req.actor = `${String(req.body?.actor || "").trim().slice(0, 40) || "Không ghi tên"} · mật khẩu chung`;
    return next();
  }
  res.status(user ? 403 : 401).json({ error: user ? "Tài khoản chưa được cấp quyền quản trị." : "Vui lòng đăng nhập." });
}

export const requireOwner = (req, res, next) =>
  req.admin?.role === "owner" ? next() : res.status(403).json({ error: "Chỉ quản trị chính mới làm được việc này." });

// Tài khoản của tôi: đổi họ tên, đổi mật khẩu (cần đăng nhập bằng tài khoản, không qua mật khẩu chung).
export const requireAccount = (req, res, next) =>
  req.admin?.id ? next() : res.status(400).json({ error: "Cần đăng nhập bằng tài khoản số điện thoại." });
