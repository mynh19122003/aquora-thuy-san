// Điểm khởi động máy chủ Aquora. Toàn bộ API nằm trong src/routes (xem docs/API.md).
import "dotenv/config";
import express from "express";
import { pathToFileURL } from "node:url";
import { createApp } from "./src/app.js";
import { aiConfigured, aiProvider } from "./src/ai.js";
import { storageKind } from "./src/store.js";
import { otpProvider } from "./src/otp.js";

const app = createApp(express());

// Vercel đọc cấu hình từ điểm khởi động của hàm Express.
export const config = { maxDuration: 120 };

/** Lắng nghe cổng PORT. Gọi trực tiếp (node server.js) hoặc từ từng tiến trình con của cluster.js. */
export function start({ quiet = false } = {}) {
  const PORT = process.env.PORT || 3000;
  const server = app.listen(PORT, () => {
    if (quiet) return;
    console.log(`Máy chủ đang chạy: http://localhost:${PORT}`);
    console.log(aiConfigured() ? `AI: đã kết nối ${aiProvider()}` : "AI: chế độ DEMO (chưa có GEMINI_API_KEY / ANTHROPIC_API_KEY)");
    console.log(`Lưu trữ: ${storageKind}`);
    console.log(otpProvider() === "log" ? "Mã OTP: CHẾ ĐỘ THỬ, in mã ra nhật ký này (OTP_PROVIDER=log)" : `Mã OTP: gửi qua ${otpProvider()}`);
    if (otpProvider() === "log" && process.env.NODE_ENV === "production")
      console.warn("CẢNH BÁO: máy chủ thật đang để OTP chế độ thử, người dùng không nhận được mã. Đặt OTP_PROVIDER khi có dịch vụ gửi tin.");
    if (!process.env.ADMIN_PASSWORD) console.warn("Cảnh báo: đang dùng mật khẩu quản trị mặc định 'admin123'.");
  });
  // Tắt êm khi Docker dừng container: không nhận yêu cầu mới, chờ yêu cầu đang chạy (tối đa 10 giây).
  process.once("SIGTERM", () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 10_000).unref();
  });
  return server;
}

// Export để test dựng máy chủ trên cổng riêng.
export default app;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) start();
