// Kiểm tra deploy/.env trước khi chạy thật:  node scripts/kiem-tra-cau-hinh.js deploy/.env
// Báo LỖI (phải sửa) và CẢNH BÁO (nên sửa). Không in giá trị mật khẩu, khoá.
import fs from "node:fs";

const file = process.argv[2] || "deploy/.env";
if (!fs.existsSync(file)) {
  console.error(`Không thấy ${file}. Chép deploy/.env.example thành deploy/.env rồi điền.`);
  process.exit(1);
}
const env = {};
for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
  const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const errors = [], warns = [];
const need = (k, why) => !env[k] && errors.push(`${k} trống: ${why}`);
const strong = (k) => env[k] && env[k].length < 16 && errors.push(`${k} quá ngắn (cần ≥ 16 ký tự ngẫu nhiên)`);

need("DOMAIN", "tên miền trỏ về VPS, Caddy cần để xin chứng chỉ HTTPS");
if (/ten-mien-cua-ban|example/.test(env.DOMAIN || "")) errors.push("DOMAIN vẫn là giá trị mẫu");
need("ACME_EMAIL", "email nhận thông báo chứng chỉ HTTPS");
if (/example\.com/.test(env.ACME_EMAIL || "")) errors.push("ACME_EMAIL vẫn là giá trị mẫu");
for (const k of ["MONGO_ROOT_PASSWORD", "MONGO_APP_PASSWORD", "ADMIN_PASSWORD"]) { need(k, "mật khẩu"); strong(k); }
need("GEMINI_API_KEY", "khoá Gemini để AI chẩn đoán (trống thì app chạy chế độ thử, kết quả không thật)");
const otp = (env.OTP_PROVIDER || "log").trim().toLowerCase();
if (otp === "log")
  errors.push("OTP_PROVIDER=log (chế độ thử): người dùng sẽ KHÔNG nhận được mã khi đăng ký / quên mật khẩu");
if (otp === "demo") errors.push("OTP_PROVIDER=demo chỉ dùng để test nội bộ, phải đổi trước khi chạy thật");
if (env.OTP_FIXED_CODE) errors.push("OTP_FIXED_CODE chỉ dùng để test, phải xoá");
if (!env.CONTACT_HOTLINE && !env.CONTACT_ZALO) warns.push("Chưa có CONTACT_HOTLINE / CONTACT_ZALO: app không hiện số gọi chuyên gia");
if (!env.LAB_ADDRESS) warns.push("Chưa có LAB_ADDRESS: hướng dẫn gửi mẫu xét nghiệm không có địa chỉ");
if (!env.BACKUP_REMOTE) warns.push("Chưa có BACKUP_REMOTE: bản sao lưu chỉ nằm trên VPS, hỏng VPS là mất hết dữ liệu");
else {
  if ((env.BACKUP_PASSPHRASE || "").length < 20) errors.push("BACKUP_PASSPHRASE cần ít nhất 20 ký tự để mã hoá bản sao lưu");
  const conf = new URL("../deploy/rclone/rclone.conf", import.meta.url);
  const name = env.BACKUP_REMOTE.split(":")[0];
  if (!fs.existsSync(conf)) errors.push("BACKUP_REMOTE đã đặt nhưng chưa có deploy/rclone/rclone.conf (chạy rclone config, xem .env.example)");
  else if (name && !fs.readFileSync(conf, "utf8").includes(`[${name}]`)) errors.push(`rclone.conf chưa có kho tên "${name}"`);
}
if (env.FEATURE_SHOP === "true") warns.push("FEATURE_SHOP=true: cửa hàng đang bật, cần giấy phép kinh doanh");

for (const e of errors) console.log("LỖI      " + e);
for (const w of warns) console.log("CẢNH BÁO " + w);
console.log(errors.length ? `\n${errors.length} lỗi phải sửa trước khi chạy thật.` : "\nCấu hình đủ để chạy thật.");
process.exit(errors.length ? 1 : 0);
