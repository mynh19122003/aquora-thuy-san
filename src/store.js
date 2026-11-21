// Lưu khách hàng, đơn hàng và ảnh. Có Redis (Upstash REST hoặc REDIS_URL, khi chạy trên Vercel) thì dùng Redis,
// không thì ghi file JSON trong thư mục data/ (khi chạy trên máy).
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Redis } from "@upstash/redis";

import { createClient } from "redis";

const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

/**
 * Redis kết nối thường (biến REDIS_URL, kiểu Vercel "Redis" / Redis Cloud), bọc lại cho giống giao diện
 * Upstash REST mà redisStore dùng. Kết nối một lần, dùng lại giữa các lần gọi khi máy chủ còn "ấm".
 */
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

const redis =
  redisUrl && redisToken
    ? new Redis({ url: redisUrl, token: redisToken })
    : process.env.REDIS_URL
    ? tcpRedis(process.env.REDIS_URL)
    : null;

export const storageKind = redis ? "redis" : process.env.VERCEL ? "tmp" : "file";

const newestFirst = (a, b) => (b.createdAt || "").localeCompare(a.createdAt || "");

// ---------- Redis ----------
const redisStore = {
  async add(kind, item) {
    await redis.hset(`aq:${kind}`, { [item.id]: JSON.stringify(item) });
  },
  async list(kind) {
    const all = (await redis.hgetall(`aq:${kind}`)) || {};
    return Object.values(all)
      .map((v) => (typeof v === "string" ? JSON.parse(v) : v))
      .sort(newestFirst);
  },
  async update(kind, id, fn) {
    const raw = await redis.hget(`aq:${kind}`, id);
    if (!raw) return false;
    const item = typeof raw === "string" ? JSON.parse(raw) : raw;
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
    const { mime, data } = typeof raw === "string" ? JSON.parse(raw) : raw;
    return { mime, buffer: Buffer.from(data, "base64") };
  },
};

// ---------- File JSON ----------
// AQUORA_DATA_DIR: chỉ định thư mục dữ liệu khác (dùng cho test, để không ghi vào data/ thật).
const DATA_DIR = process.env.AQUORA_DATA_DIR
  ? path.resolve(process.env.AQUORA_DATA_DIR)
  : process.env.VERCEL
  ? "/tmp/aquora" // Vercel chỉ cho ghi vào /tmp và dữ liệu sẽ mất — chỉ là phương án tạm
  : path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data");
const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const queues = {};

async function readList(kind) {
  try {
    return JSON.parse(await fs.readFile(path.join(DATA_DIR, `${kind}.json`), "utf8"));
  } catch {
    return [];
  }
}
function withList(kind, fn) {
  // Ghi tuần tự theo từng file để tránh mất dữ liệu khi có nhiều request cùng lúc.
  queues[kind] = (queues[kind] || Promise.resolve()).then(async () => {
    const list = await readList(kind);
    const result = fn(list);
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(path.join(DATA_DIR, `${kind}.json`), JSON.stringify(list, null, 2));
    return result;
  });
  return queues[kind];
}

const MIME = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
const fileStore = {
  add: (kind, item) => withList(kind, (list) => list.unshift(item)),
  list: async (kind) => (await readList(kind)).sort(newestFirst),
  update: (kind, id, fn) =>
    withList(kind, (list) => {
      const item = list.find((x) => x.id === id);
      if (!item) return false;
      fn(item);
      return true;
    }),
  async saveImage(name, buffer) {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, path.basename(name)), buffer);
  },
  async getImage(name) {
    try {
      const file = path.basename(name);
      return { mime: MIME[file.split(".").pop()] || "application/octet-stream", buffer: await fs.readFile(path.join(UPLOAD_DIR, file)) };
    } catch {
      return null;
    }
  },
};

export const store = redis ? redisStore : fileStore;
