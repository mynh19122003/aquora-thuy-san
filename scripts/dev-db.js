// Bật MongoDB trên máy để phát triển, không cần Docker hay cài đặt riêng: dùng bản MongoDB mà gói
// mongodb-memory-server đã tải về (cùng bản với test). Dữ liệu lưu bền trong data/mongo (không mất khi tắt).
//
//   npm run db        (để cửa sổ này chạy, mở cửa sổ khác chạy: npm run dev)
//
// Chỉ nghe ở 127.0.0.1, không mở ra mạng ngoài. Trên VPS dùng MongoDB trong Docker (xem deploy/).
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MongoBinary } from "mongodb-memory-server";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dbPath = path.join(root, "data", "mongo");
const port = process.env.MONGO_PORT || "27017";
fs.mkdirSync(dbPath, { recursive: true });

const bin = await MongoBinary.getPath();
console.log(`MongoDB: mongodb://127.0.0.1:${port}  (dữ liệu: ${path.relative(root, dbPath)})`);
console.log("Thêm vào .env nếu chưa có:  MONGODB_URI=mongodb://127.0.0.1:" + port);
const child = spawn(
  bin,
  ["--dbpath", dbPath, "--port", port, "--bind_ip", "127.0.0.1", "--wiredTigerCacheSizeGB", "0.25", "--quiet",
   "--logpath", path.join(dbPath, "mongod.log"), "--logappend"],
  { stdio: "inherit" }
);
const stop = () => child.kill("SIGINT");
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
child.on("exit", (code) => process.exit(code ?? 0));
