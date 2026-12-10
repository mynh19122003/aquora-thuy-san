// Lưu dữ liệu và ảnh. Chọn theo biến môi trường:
//   MONGODB_URI   → MongoDB. Mặc định ảnh lưu ra ổ đĩa (AQUORA_UPLOAD_DIR).
//   IMAGE_STORE=mongo → ảnh lưu trong MongoDB (Vercel).
//   không có      → file JSON trong data/ (hoặc AQUORA_DATA_DIR), chỉ để thử nhanh và chạy test.
// Redis chỉ còn dùng làm NGUỒN cho script chuyển dữ liệu cũ (scripts/migrate-to-mongo.js).
//
// Giao diện chung (mọi kiểu lưu đều có):
//   add(kind, item)                  thêm một bản ghi (item.id bắt buộc)
//   get(kind, id)                    một bản ghi theo id, hoặc null
//   findOne(kind, filter)            bản ghi đầu tiên khớp filter (so sánh bằng từng trường), hoặc null
//   find(kind, filter, {limit, skip}) các bản ghi khớp filter, mới nhất trước
//   count(kind, filter)              số bản ghi khớp
//   list(kind)                       tất cả, mới nhất trước (chỉ dùng cho danh sách nhỏ)
//   update(kind, id, fn)             sửa bản ghi bằng hàm fn(item); trả false nếu không có
//   remove(kind, id)                 xoá hẳn một bản ghi; trả false nếu không có
//   saveImage(name, buffer, mime) / getImage(name) / removeImage(name)
//
// Với MongoDB, get/findOne/find/count dùng chỉ mục nên luôn nhanh dù dữ liệu lớn. Với file (và Redis nguồn), chúng
// đọc cả danh sách rồi lọc, chỉ để mã chạy giống nhau ở mọi nơi.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "redis";
import { MongoClient } from "mongodb";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const newestFirst = (a, b) => (b.createdAt || "").localeCompare(a.createdAt || "");
const matches = (item, filter = {}) => Object.entries(checkFilter(filter)).every(([k, v]) => item[k] === v);
/**
 * Bộ lọc chỉ nhận giá trị đơn (chuỗi, số, true/false, null). Chặn kiểu tấn công chèn toán tử MongoDB như
 * { phone: { $ne: "" } } nếu lỡ đưa dữ liệu người dùng gửi lên thẳng vào bộ lọc.
 */
function checkFilter(filter = {}) {
  for (const [k, v] of Object.entries(filter)) {
    if (k.startsWith("$") || (v !== null && typeof v === "object")) throw new Error(`Bộ lọc không hợp lệ ở trường "${k}".`);
  }
  return filter;
}
const MIME = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };

/** Bộ hàm tìm kiếm dựng trên list() cho Redis và file (không có chỉ mục). */
const scanQueries = (list) => ({
  async get(kind, id) {
    return (await list(kind)).find((x) => x.id === id) || null;
  },
  async findOne(kind, filter) {
    checkFilter(filter);
    return (await list(kind)).find((x) => matches(x, filter)) || null;
  },
  async find(kind, filter, { limit = 0, skip = 0 } = {}) {
    checkFilter(filter);
    const all = (await list(kind)).filter((x) => matches(x, filter));
    return limit ? all.slice(skip, skip + limit) : all.slice(skip);
  },
  async count(kind, filter) {
    checkFilter(filter);
    return (await list(kind)).filter((x) => matches(x, filter)).length;
  },
});

/**
 * Ảnh lưu thành file trên ổ đĩa (dùng cho kiểu lưu file và MongoDB), chia vào thư mục con theo 2 ký tự đầu của tên
 * (bỏ tiền tố "m-" của ảnh minh hoạ) để một thư mục không chứa hàng trăm nghìn file: uploads/3f/3fa1….jpg.
 * Ảnh cũ lưu phẳng (uploads/<tên>) vẫn đọc được.
 */
export const shardOf = (file) => (file.startsWith("m-") ? file.slice(2, 4) : file.slice(0, 2)).toLowerCase();
function diskImages(dir) {
  return {
    async saveImage(name, buffer) {
      const file = path.basename(name);
      await fs.mkdir(path.join(dir, shardOf(file)), { recursive: true });
      await fs.writeFile(path.join(dir, shardOf(file), file), buffer);
    },
    async removeImage(name) {
      const file = path.basename(name);
      if (!file || file.startsWith(".")) return;
      for (const p of [path.join(dir, shardOf(file), file), path.join(dir, file)]) await fs.rm(p, { force: true });
    },
    async getImage(name) {
      const file = path.basename(name);
      if (!file || file.startsWith(".")) return null;
      for (const p of [path.join(dir, shardOf(file), file), path.join(dir, file)]) {
        try {
          return { mime: MIME[file.split(".").pop()] || "application/octet-stream", buffer: await fs.readFile(p) };
        } catch {}
      }
      return null;
    },
  };
}

/** Ảnh đã qua prepareImage(), lưu trong collection "images" khi chạy trên Vercel. */
function mongoImages(col) {
  return {
    async saveImage(name, buffer, mime) {
      const file = path.basename(name);
      await (await col("images")).replaceOne(
        { _id: file },
        { _id: file, mime: mime || MIME[file.split(".").pop()] || "application/octet-stream", data: buffer, createdAt: new Date() },
        { upsert: true }
      );
    },
    async removeImage(name) {
      const file = path.basename(name);
      if (!file || file.startsWith(".")) return;
      await (await col("images")).deleteOne({ _id: file });
    },
    async getImage(name) {
      const file = path.basename(name);
      if (!file || file.startsWith(".")) return null;
      const doc = await (await col("images")).findOne({ _id: file }, { promoteBuffers: true });
      return doc ? { mime: doc.mime, buffer: doc.data } : null;
    },
  };
}

// ---------- MongoDB ----------
/**
 * Chỉ mục cho các truy vấn thường gặp. Phiên đăng nhập và bộ đệm AI hết hạn được MongoDB tự xoá (TTL) qua trường _expire.
 * Mỗi bản ghi dùng _id = id, nên get(kind, id) là tra khoá chính.
 */
const MONGO_INDEXES = {
  users: [[{ phone: 1 }, { unique: true }], [{ role: 1 }, {}]],
  sessions: [[{ userId: 1 }, {}], [{ _expire: 1 }, { expireAfterSeconds: 0 }]],
  leads: [[{ createdAt: -1 }, {}], [{ userId: 1, createdAt: -1 }, {}], [{ image: 1 }, {}], [{ dataset: 1 }, {}], [{ clientRef: 1 }, {}],
    [{ hasOutsideCatalog: 1, createdAt: -1 }, { partialFilterExpression: { hasOutsideCatalog: true } }],
    [{ diagnosisFingerprint: 1, createdAt: -1 }, { partialFilterExpression: { diagnosisFingerprint: { $exists: true } } }]],
  orders: [[{ createdAt: -1 }, {}]],
  "nutrition-questions": [[{ createdAt: -1 }, {}]],
  "ai-chats": [[{ createdAt: -1 }, {}], [{ userId: 1, createdAt: -1 }, {}], [{ feedbackVote: 1, createdAt: -1 }, {}]],
  "chat-experiences": [[{ species: 1, status: 1, createdAt: -1 }, {}]],
  "expert-chats": [[{ updatedAt: -1 }, {}]],
  "ai-cache": [[{ _expire: 1 }, { expireAfterSeconds: 0 }]],
  "login-fails": [[{ _expire: 1 }, { expireAfterSeconds: 0 }]],
  otp: [[{ _expire: 1 }, { expireAfterSeconds: 0 }]],
  "audit-log": [[{ _expire: 1 }, { expireAfterSeconds: 0 }], [{ createdAt: -1 }, {}]],
};
/** Các loại bản ghi có hạn dùng: MongoDB tự xoá khi tới expiresAt. */
const TTL_KINDS = new Set(["sessions", "ai-cache", "login-fails", "otp", "audit-log"]);

export function mongoStore(uri, { dbName = process.env.MONGODB_DB || "aquora", uploadDir } = {}) {
  const client = new MongoClient(uri, { maxPoolSize: Number(process.env.MONGODB_POOL || 20), serverSelectionTimeoutMS: 10_000 });
  let ready = null;
  const db = () =>
    (ready ||= client
      .connect()
      .then(async () => {
        const d = client.db(dbName);
        for (const [kind, list] of Object.entries(MONGO_INDEXES))
          for (const [keys, opts] of list) await d.collection(kind).createIndex(keys, opts);
        return d;
      })
      .catch((err) => ((ready = null), Promise.reject(err))));
  const col = async (kind) => (await db()).collection(kind);
  const toDoc = (kind, item) => {
    const doc = { ...item, _id: item.id };
    if (TTL_KINDS.has(kind) && item.expiresAt) doc._expire = new Date(item.expiresAt);
    return doc;
  };
  const fromDoc = (doc) => {
    if (!doc) return null;
    const { _id, _expire, _v, ...item } = doc;
    return item;
  };
  return {
    kind: "mongodb",
    client,
    async add(kind, item) {
      await (await col(kind)).insertOne(toDoc(kind, item));
    },
    async get(kind, id) {
      return fromDoc(await (await col(kind)).findOne({ _id: String(id) }));
    },
    async findOne(kind, filter = {}) {
      return fromDoc(await (await col(kind)).findOne(checkFilter(filter), { sort: { createdAt: -1 } }));
    },
    async find(kind, filter = {}, { limit = 0, skip = 0 } = {}) {
      const docs = await (await col(kind)).find(checkFilter(filter)).sort({ createdAt: -1 }).skip(skip).limit(limit).toArray();
      return docs.map(fromDoc);
    },
    async count(kind, filter = {}) {
      return (await col(kind)).countDocuments(checkFilter(filter));
    },
    async list(kind) {
      return this.find(kind, {});
    },
    async remove(kind, id) {
      return (await (await col(kind)).deleteOne({ _id: String(id) })).deletedCount > 0;
    },
    // Sửa có kiểm tra phiên bản (_v): nếu giữa lúc đọc và ghi có yêu cầu khác đã sửa bản ghi, đọc lại và chạy lại fn.
    // Tránh mất dữ liệu khi hai máy đồng bộ cùng lúc, và chặn gửi song song nhiều mã OTP sai để vượt số lần thử.
    async update(kind, id, fn) {
      const c = await col(kind);
      for (let attempt = 0; attempt < 40; attempt++) {
        // Xung đột: chờ ngẫu nhiên tăng dần (tối đa ~50 ms) để các yêu cầu dồn cùng lúc không đụng nhau mãi.
        if (attempt) await new Promise((r) => setTimeout(r, Math.random() * Math.min(50, 2 * attempt)));
        const doc = await c.findOne({ _id: id });
        if (!doc) return false;
        const item = fromDoc(doc);
        fn(item);
        const v = doc._v || 0;
        const r = await c.replaceOne({ _id: id, _v: v ? v : { $exists: false } }, { ...toDoc(kind, { ...item, id }), _v: v + 1 });
        if (r.matchedCount) return true;
      }
      throw new Error(`Không ghi được ${kind}/${id}: quá nhiều yêu cầu sửa cùng lúc.`);
    },
    ...(process.env.IMAGE_STORE === "mongo"
      ? mongoImages(col)
      : diskImages(uploadDir || process.env.AQUORA_UPLOAD_DIR || path.join(ROOT, "data", "uploads"))),
  };
}

// ---------- Redis ----------
/** Redis (chỉ dùng làm nguồn khi chuyển dữ liệu cũ sang MongoDB). Kết nối một lần, dùng lại. */
function tcpRedis(url) {
  let ready = null;
  const client = createClient({ url, socket: { connectTimeout: 10_000, reconnectStrategy: (n) => Math.min(n * 200, 2000) } });
  client.on("error", (err) => console.error("Redis:", err.message));
  const c = () => (ready ||= client.connect().then(() => client).catch((err) => ((ready = null), Promise.reject(err))));
  return {
    hset: async (key, obj) => (await c()).hSet(key, obj),
    hgetall: async (key) => (await c()).hGetAll(key),
    hget: async (key, field) => (await c()).hGet(key, field),
    set: async (key, value) => (await c()).set(key, value),
    get: async (key) => (await c()).get(key),
  };
}

function redisStore(redis) {
  const parse = (v) => (typeof v === "string" ? JSON.parse(v) : v);
  const list = async (kind) => Object.values((await redis.hgetall(`aq:${kind}`)) || {}).map(parse).sort(newestFirst);
  return {
    kind: "redis",
    list,
    ...scanQueries(list),
    // Tra theo id là thao tác O(1) của Redis, không cần đọc cả danh sách.
    async get(kind, id) {
      const raw = await redis.hget(`aq:${kind}`, id);
      return raw ? parse(raw) : null;
    },
    async add(kind, item) {
      await redis.hset(`aq:${kind}`, { [item.id]: JSON.stringify(item) });
    },
    async update(kind, id, fn) {
      const raw = await redis.hget(`aq:${kind}`, id);
      if (!raw) return false;
      const item = parse(raw);
      fn(item);
      await redis.hset(`aq:${kind}`, { [id]: JSON.stringify(item) });
      return true;
    },
    async saveImage(name, buffer, mime) {
      await redis.set(`aq:img:${name}`, JSON.stringify({ mime, data: buffer.toString("base64") }));
    },
    async getImage(name) {
      const raw = await redis.get(`aq:img:${name}`);
      if (!raw) return null;
      const { mime, data } = parse(raw);
      return { mime, buffer: Buffer.from(data, "base64") };
    },
  };
}

// ---------- File JSON ----------
function fileStore(dataDir) {
  const queues = {};
  const readList = async (kind) => {
    try {
      return JSON.parse(await fs.readFile(path.join(dataDir, `${kind}.json`), "utf8"));
    } catch {
      return [];
    }
  };
  // Ghi tuần tự theo từng file để tránh mất dữ liệu khi có nhiều request cùng lúc.
  const withList = (kind, fn) =>
    (queues[kind] = (queues[kind] || Promise.resolve()).then(async () => {
      const list = await readList(kind);
      const result = fn(list);
      await fs.mkdir(dataDir, { recursive: true });
      await fs.writeFile(path.join(dataDir, `${kind}.json`), JSON.stringify(list, null, 2));
      return result;
    }));
  const list = async (kind) => (await readList(kind)).sort(newestFirst);
  return {
    kind: "file",
    list,
    ...scanQueries(list),
    add: (kind, item) => withList(kind, (l) => l.unshift(item)),
    remove: (kind, id) =>
      withList(kind, (l) => {
        const i = l.findIndex((x) => x.id === id);
        if (i >= 0) l.splice(i, 1);
        return i >= 0;
      }),
    update: (kind, id, fn) =>
      withList(kind, (l) => {
        const item = l.find((x) => x.id === id);
        if (!item) return false;
        fn(item);
        return true;
      }),
    ...diskImages(path.join(dataDir, "uploads")),
  };
}

// ---------- Chọn kiểu lưu ----------
// AQUORA_DATA_DIR: chỉ định thư mục dữ liệu khác (dùng cho test, để không ghi vào data/ thật).
const DATA_DIR = process.env.AQUORA_DATA_DIR ? path.resolve(process.env.AQUORA_DATA_DIR) : path.join(ROOT, "data");

export const store = process.env.MONGODB_URI
  ? mongoStore(process.env.MONGODB_URI, { uploadDir: process.env.AQUORA_UPLOAD_DIR || path.join(DATA_DIR, "uploads") })
  : fileStore(DATA_DIR);

export const storageKind = store.kind;

/** Tạo kiểu lưu theo cấu hình cho trước (dùng cho script chuyển dữ liệu). */
export const openStore = {
  mongo: (uri, opts) => mongoStore(uri, opts),
  redis: (url) => redisStore(tcpRedis(url)),
  file: (dir) => fileStore(path.resolve(dir)),
};
