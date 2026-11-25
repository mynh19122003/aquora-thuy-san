// Điểm khởi động máy chủ Aquora. Toàn bộ API nằm trong src/routes (xem docs/API.md).
import "dotenv/config";
import { createApp } from "./src/app.js";
import { aiConfigured, aiProvider } from "./src/ai.js";
import { storageKind } from "./src/store.js";

const app = createApp();
const PORT = process.env.PORT || 3000;

// Trên Vercel, app được export cho serverless function; trên máy chủ riêng thì tự chạy.
export default app;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Máy chủ đang chạy: http://localhost:${PORT}`);
    console.log(aiConfigured() ? `AI: đã kết nối ${aiProvider()}` : "AI: chế độ DEMO (chưa có GEMINI_API_KEY / ANTHROPIC_API_KEY)");
    console.log(`Lưu trữ: ${storageKind}`);
    if (!process.env.ADMIN_PASSWORD) console.warn("Cảnh báo: đang dùng mật khẩu quản trị mặc định 'admin123'.");
  });
}
