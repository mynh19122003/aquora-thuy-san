// Xử lý ảnh tải lên bằng sharp: kiểm tra đúng là ảnh, xoay đúng chiều, bỏ thông tin EXIF (có thể chứa vị trí GPS
// của ao), giới hạn kích thước, nén JPEG. Thêm một bản nhỏ hơn chỉ để gửi AI (không lưu), tiết kiệm hạn mức Gemini.
import sharp from "sharp";

const ACCEPTED = new Set(["jpeg", "png", "webp", "gif", "heif"]);

/** Cạnh dài tối đa của ảnh lưu (khớp với app: app đã thu nhỏ về 1600 px trước khi gửi). */
export const STORE_MAX = 1600;
/** Cạnh dài của ảnh gửi AI. Gemini tính lượt theo số ô ảnh, nên ảnh nhỏ hơn tốn ít hạn mức hơn và trả lời nhanh hơn. */
export const AI_MAX = 1024;

/**
 * Chuẩn hoá ảnh tải lên. Trả { buffer, mime, ext, ai: { mediaType, base64 } } hoặc { error } nếu không phải ảnh.
 * - storeMax: cạnh dài tối đa của ảnh lưu (ảnh minh hoạ của chuyên gia dùng 1280).
 */
export async function prepareImage(input, { storeMax = STORE_MAX, aiMax = AI_MAX } = {}) {
  let meta;
  try {
    meta = await sharp(input, { failOn: "error" }).metadata();
  } catch {
    return { error: "File không phải ảnh hoặc ảnh bị hỏng." };
  }
  if (!ACCEPTED.has(meta.format)) return { error: "Chỉ nhận ảnh JPG, PNG, WebP." };
  if ((meta.width || 0) * (meta.height || 0) > 50_000_000) return { error: "Ảnh quá lớn." };

  // rotate() không tham số: xoay theo EXIF rồi bỏ EXIF. sharp mặc định không chép metadata sang ảnh mới.
  const base = () => sharp(input, { failOn: "error" }).rotate();
  const fit = (max) => ({ width: max, height: max, fit: "inside", withoutEnlargement: true });
  let buffer, aiBuffer;
  try {
    // Ảnh đọc được phần đầu nhưng hỏng ở giữa (tải lên bị đứt): báo lỗi ảnh, không thành lỗi máy chủ.
    buffer = await base().resize(fit(storeMax)).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    aiBuffer = await sharp(buffer).resize(fit(aiMax)).jpeg({ quality: 80 }).toBuffer();
  } catch {
    return { error: "File không phải ảnh hoặc ảnh bị hỏng." };
  }
  return { buffer, mime: "image/jpeg", ext: "jpg", ai: { mediaType: "image/jpeg", base64: aiBuffer.toString("base64") } };
}
