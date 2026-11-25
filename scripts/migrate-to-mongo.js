// Chuyển toàn bộ dữ liệu và ảnh từ kiểu lưu cũ (Redis của bản chạy trên Vercel trước đây, hoặc thư mục file JSON) sang MongoDB.
//
// Chạy được nhiều lần: bản ghi đã có ở MongoDB thì bỏ qua (không ghi đè), nên có thể chạy lại sau khi chuyển
// để lấy thêm dữ liệu mới phát sinh trước lúc đổi tên miền.
//
//   Nguồn Redis:  SOURCE_REDIS_URL=redis://...  MONGODB_URI=mongodb://...  node scripts/migrate-to-mongo.js
//   Nguồn file:   SOURCE_DIR=./data  MONGODB_URI=...  node scripts/migrate-to-mongo.js
//   Thử trước, không ghi gì:  thêm DRY_RUN=1
//
// Ảnh khách gửi và ảnh minh hoạ được ghi ra AQUORA_UPLOAD_DIR (mặc định ./data/uploads) trên máy chạy script.
import { openStore } from "../src/store.js";

const KINDS = ["users", "sessions", "leads", "orders", "diseases", "galleries", "knowledge", "feeding", "nutrition-guides", "nutrition-questions"];

const env = process.env;
const source = env.SOURCE_REDIS_URL
  ? openStore.redis(env.SOURCE_REDIS_URL)
  : env.SOURCE_DIR
  ? openStore.file(env.SOURCE_DIR)
  : null;
if (!source || !env.MONGODB_URI) {
  console.error("Thiếu nguồn (SOURCE_REDIS_URL / SOURCE_DIR) hoặc MONGODB_URI. Xem hướng dẫn ở đầu file.");
  process.exit(1);
}
const dryRun = Boolean(env.DRY_RUN);
const target = openStore.mongo(env.MONGODB_URI, { uploadDir: env.AQUORA_UPLOAD_DIR });
const now = new Date().toISOString();

/** Tên các file ảnh được dữ liệu nhắc tới: ảnh khách gửi trong ca, ảnh minh hoạ trong thư viện, bộ ảnh, cẩm nang. */
function imagesOf(kind, item) {
  if (kind === "leads") return [...(item.images || []), item.image].filter(Boolean);
  if (kind === "galleries") return (item.items || []).map((x) => x.file);
  if (kind === "diseases" || kind === "nutrition-guides") return (item.images || []).map((x) => x.file);
  return [];
}

const report = {};
const images = new Set();
try {
  for (const kind of KINDS) {
    const rows = await source.list(kind);
    const r = (report[kind] = { nguon: rows.length, them: 0, daCo: 0, boQua: 0 });
    for (const item of rows) {
      for (const f of imagesOf(kind, item)) if (f) images.add(f);
      // Phiên đã huỷ hoặc hết hạn thì không chuyển.
      if (kind === "sessions" && (item.revoked || item.expiresAt < now)) {
        r.boQua++;
        continue;
      }
      if (!item.id) {
        r.boQua++;
        continue;
      }
      if (await target.get(kind, item.id)) {
        r.daCo++;
        continue;
      }
      if (!dryRun) await target.add(kind, item);
      r.them++;
    }
  }
  const img = { tong: images.size, chep: 0, thieu: 0 };
  for (const name of images) {
    if (await target.getImage(name)) continue;
    const file = await source.getImage(name);
    if (!file) {
      img.thieu++;
      continue;
    }
    if (!dryRun) await target.saveImage(name, file.buffer, file.mime);
    img.chep++;
  }
  console.table(report);
  console.log("Ảnh:", img);
  console.log(dryRun ? "Chạy thử (DRY_RUN): chưa ghi gì vào MongoDB." : "Xong.");
} finally {
  await target.client.close();
  process.exit(0);
}
