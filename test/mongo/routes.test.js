// Chạy lại toàn bộ test/routes.test.js với kiểu lưu MongoDB (MongoDB bật trong test/global-setup.mjs).
import { after } from "node:test";

process.env.MONGODB_URI = process.env.AQUORA_TEST_MONGO_URI;
process.env.MONGODB_DB = "aquora-test-routes";
if (!process.env.MONGODB_URI) throw new Error("Chạy bằng npm test để có MongoDB thử.");
await import("../routes.test.js");
// Đóng kết nối MongoDB khi xong, nếu không tiến trình test không tự thoát.
const { store } = await import("../../src/store.js");
after(() => store.client.close());
