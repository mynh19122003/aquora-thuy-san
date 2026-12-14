import { randomBytes } from "node:crypto";
import fs from "node:fs/promises";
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
if (!config.ADMIN_PASSWORD?.trim()) {
  console.error("Điền ADMIN_PASSWORD trong .env.noi-bo rồi chạy lại.");
  process.exit(1);
}
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error("PORT trong .env.noi-bo phải là số nguyên từ 1 đến 65535.");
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
start({ host: "127.0.0.1" });
