import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const configPath = fileURLToPath(new URL("../.env.noi-bo", import.meta.url));
const dataDir = fileURLToPath(new URL("../data/noi-bo", import.meta.url));
try {
  await fs.writeFile(configPath, `ADMIN_PASSWORD=${randomBytes(24).toString("base64url")}\n`, {
    flag: "wx",
    mode: 0o600,
  });
  console.log("Đã tạo mật khẩu chung trong .env.noi-bo để thiết lập quản trị chính.");
} catch (error) {
  if (error.code !== "EEXIST") throw error;
}

const config = dotenv.parse(await fs.readFile(configPath));
const port = Number(config.PORT || "3000");
const mongoUri = config.MONGODB_URI || "";
const openWindowsApp = process.argv.includes("--windows");
if (!config.ADMIN_PASSWORD?.trim()) {
  console.error("Điền ADMIN_PASSWORD trong .env.noi-bo rồi chạy lại.");
  process.exit(1);
}
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error("PORT trong .env.noi-bo phải là số nguyên từ 1 đến 65535.");
  process.exit(1);
}
if (openWindowsApp && (process.platform !== "win32" || port !== 3000)) {
  console.error("Bản Windows đóng gói cần Windows và cổng 3000. Kiểm tra PORT trong .env.noi-bo.");
  process.exit(1);
}
if (mongoUri && !/^mongodb:\/\/127\.0\.0\.1(?::\d{1,5})?$/.test(mongoUri)) {
  console.error("MONGODB_URI trong .env.noi-bo phải có dạng mongodb://127.0.0.1:27017.");
  process.exit(1);
}

Object.assign(process.env, {
  DOTENV_CONFIG_PATH: configPath,
  NODE_ENV: "development",
  PORT: String(port),
  ADMIN_PASSWORD: config.ADMIN_PASSWORD,
  AQUORA_DATA_DIR: dataDir,
  AQUORA_UPLOAD_DIR: fileURLToPath(new URL("../data/noi-bo/uploads", import.meta.url)),
  MONGODB_URI: mongoUri,
  MONGODB_DB: "aquora-noi-bo",
  IMAGE_STORE: "disk",
  AI_PROVIDER: "gemini",
  GEMINI_API_KEY: "",
  OTP_PROVIDER: "log",
  OTP_FIXED_CODE: "",
  FEATURE_SHOP: "false",
  TRUST_PROXY: "",
});

const { start } = await import("../server.js");
const server = start({ host: "127.0.0.1" });
server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE"
    ? `Cổng ${port} đang bận. Đóng cửa sổ Tôm Cá Khoẻ đang chạy hoặc ứng dụng đang dùng cổng này rồi thử lại.`
    : error.message);
  process.exitCode = 1;
});
if (openWindowsApp) {
  server.once("listening", () => {
    const executable = fileURLToPath(new URL("../Windows/TomCaKhoe.exe", import.meta.url));
    const app = spawn(executable, { cwd: path.dirname(executable), stdio: "ignore" });
    app.on("spawn", () => console.log("Đã mở Tôm Cá Khoẻ. Giữ cửa sổ này mở khi sử dụng."));
    app.on("error", (error) => console.error(`Không mở được Tôm Cá Khoẻ. ${error.message}`));
    process.once("SIGINT", () => {
      app.kill();
      server.close();
    });
  });
}
