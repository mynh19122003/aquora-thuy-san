// Tiêu đề bảo mật cho mọi phản hồi (chạy cả khi không có Caddy phía trước).
//
// - Không cho trang khác nhúng trang của mình vào khung (chống lừa bấm nhầm trên trang quản trị).
// - Chính sách nội dung (CSP): chỉ tải mã, ảnh, kiểu chữ từ chính máy chủ. Trang quản trị chặt nhất: không chạy
//   mã viết thẳng trong trang, nên mã lạ lỡ chèn được vào dữ liệu (tên khách, ghi chú…) cũng không chạy, không đọc
//   được mã phiên quản trị. Các trang công khai còn mã viết trong trang nên vẫn cho 'unsafe-inline' với script.
// - Phản hồi API tài khoản / quản trị không được lưu đệm (máy dùng chung, proxy).

const base = [
  "default-src 'self'",
  "img-src 'self' data: blob:",
  "style-src 'self' 'unsafe-inline'",
  "connect-src 'self'",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
];
export const CSP_ADMIN = [...base, "script-src 'self'"].join("; ");
export const CSP_PUBLIC = [...base, "script-src 'self' 'unsafe-inline'"].join("; ");

const isAdminPage = (p) => p === "/admin.html" || p === "/admin";
const isPrivateApi = (p) => p.startsWith("/api/admin/") || p.startsWith("/api/me") || p.startsWith("/api/auth/");

export function securityHeaders(req, res, next) {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Content-Security-Policy": isAdminPage(req.path) ? CSP_ADMIN : CSP_PUBLIC,
  });
  if (isPrivateApi(req.path)) res.set("Cache-Control", "no-store");
  next();
}
