// Hằng số và tiện ích dùng chung cho các route.
import crypto from "node:crypto";
import multer from "multer";
import { PROMPT_VERSION, resultMeta } from "../ai.js";

export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

export const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
/** Bỏ khoảng trắng, dấu chấm, gạch; "+84912…" / "84912…" thành "0912…" để một số chỉ có một tài khoản. */
export const normalizePhone = (p) => {
  const s = String(p || "").replace(/[\s.()-]/g, "");
  return /^\+?84[35789]\d{8}$/.test(s) ? "0" + s.replace(/^\+?84/, "") : s;
};
export const newId = () => crypto.randomBytes(6).toString("hex");
/** Chuỗi đã cắt khoảng trắng, tối đa n ký tự; giá trị không phải chuỗi / số (mảng, object) thành rỗng. */
export const clip = (v, n) => (typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, n) : "");

// Dưới ngưỡng này (hoặc AI không xác định được bệnh) app gợi ý gửi mẫu xét nghiệm.
export const LAB_THRESHOLD = Number(process.env.LAB_THRESHOLD || 60);
// Nhãn ngoài danh mục bệnh khi xét nghiệm xác nhận.
export const EXTRA_LABELS = { healthy: "Khoẻ mạnh", "moi-truong": "Do môi trường nuôi", khac: "Khác" };

/** Thông tin AI cho nhật ký: nhà cung cấp, model thực sự trả lời, phiên bản lời nhắc. */
export function aiInfo(result, kind) {
  const meta = resultMeta(result);
  return {
    provider: meta?.provider || "demo",
    model: meta?.model || (result?.aiError ? "loi-ai-dung-ket-qua-demo" : "demo"),
    promptVersion: PROMPT_VERSION[kind],
    at: new Date().toISOString(),
  };
}

/** Một dòng nhật ký can thiệp: ai làm, làm gì, lúc nào. Chỉ thêm vào, không sửa. */
export const logEntry = (by, action, detail) => ({
  at: new Date().toISOString(),
  by: String(by || "").trim().slice(0, 60) || "Không ghi tên",
  action,
  detail: String(detail || "").slice(0, 500),
});

/** Nhận ảnh tải lên trong bộ nhớ, tối đa 4 MB (app đã thu nhỏ ảnh về khoảng 300–500 KB trước khi gửi). */
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.mimetype)),
});
