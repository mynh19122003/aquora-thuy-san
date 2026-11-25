// Bật MỘT MongoDB trong bộ nhớ cho cả lượt test (khởi động chậm trên máy yếu), các file test dùng chung qua
// biến AQUORA_TEST_MONGO_URI, mỗi file một cơ sở dữ liệu riêng.
import { MongoMemoryServer } from "mongodb-memory-server";

let mongod;
export async function globalSetup() {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 300_000 } });
  process.env.AQUORA_TEST_MONGO_URI = mongod.getUri();
}
export async function globalTeardown() {
  await mongod?.stop();
}
