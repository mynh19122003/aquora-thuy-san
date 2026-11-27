// Nhật ký bảo mật của trang quản trị: ai đăng nhập (đúng/sai), thiết lập quản trị chính, cấp/thu hồi quyền,
// đặt lại mật khẩu. Chỉ quản trị chính xem được (GET /api/admin/audit). Lưu 365 ngày, MongoDB tự xoá bản cũ.
// Không bao giờ lưu mật khẩu hay mã phiên. Ghi nhật ký lỗi thì chỉ in ra log máy chủ, không làm hỏng yêu cầu.
import crypto from "node:crypto";
import { store } from "./store.js";

export const AUDIT_KEEP_DAYS = 365;

export const AUDIT_EVENTS = {
  "admin-login": "Đăng nhập",
  "admin-login-fail": "Đăng nhập sai",
  "admin-login-denied": "Đăng nhập khi chưa có quyền",
  "admin-logout": "Đăng xuất",
  "admin-setup": "Thiết lập quản trị chính",
  "admin-setup-fail": "Sai mật khẩu chung",
  "admin-password": "Tự đổi mật khẩu",
  "role-grant": "Cấp quyền quản trị",
  "role-revoke": "Thu hồi quyền quản trị",
  "staff-reset": "Đặt mật khẩu tạm cho quản trị viên",
  "user-reset": "Đặt mật khẩu tạm cho người nuôi",
};

const cut = (v, n) => String(v ?? "").slice(0, n);

/** Ghi một sự kiện. req để lấy IP và trình duyệt; who: người thao tác; target: tài khoản bị tác động. */
export async function audit(req, event, { who = "", target = "", detail = "" } = {}) {
  const now = Date.now();
  try {
    await store.add("audit-log", {
      id: "a-" + crypto.randomUUID(),
      createdAt: new Date(now).toISOString(),
      expiresAt: new Date(now + AUDIT_KEEP_DAYS * 86400_000).toISOString(),
      event,
      who: cut(who, 80),
      target: cut(target, 80),
      detail: cut(detail, 200),
      ip: cut(req?.ip, 64),
      ua: cut(req?.get?.("user-agent"), 160),
    });
  } catch (e) {
    console.error("[audit] không ghi được nhật ký:", event, e.message);
  }
}

/** Các sự kiện mới nhất trước. */
export async function listAudit({ limit = 200, skip = 0 } = {}) {
  const n = Math.min(Math.max(Number(limit) || 200, 1), 500);
  const rows = await store.find("audit-log", {}, { limit: n, skip: Math.max(Number(skip) || 0, 0) });
  return rows.map(({ expiresAt, ...r }) => ({ ...r, label: AUDIT_EVENTS[r.event] || r.event }));
}
