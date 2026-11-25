// Thư viện bệnh chỉnh sửa được và ảnh minh hoạ.
//
// Danh mục gốc nằm trong catalog.js. Chuyên gia sửa / thêm bệnh trong trang quản trị: bản sửa lưu ở kho dữ liệu
// (kind "diseases") và được ghép đè lên bản gốc. Không ghi vào mã nguồn, nên sửa xong là có hiệu lực ngay,
// không cần cập nhật app hay triển khai lại máy chủ.
import crypto from "node:crypto";
import { diseases as baseDiseases, SPECIES } from "./catalog.js";
import { store } from "./store.js";
import { prepareImage } from "./images.js";

const FIELDS_TEXT = { name: 120, agent: 200, group: 60, severity: 40, summary: 1500 };
const FIELDS_LIST = ["symptoms", "causes", "protocol", "prevention"];
export const SEVERITIES = ["Rất nguy hiểm", "Nguy hiểm", "Trung bình", "Nhẹ"];
export const GALLERIES = {
  home: "Trang chủ",
  diagnose: "Chẩn đoán bệnh",
  water: "Nước ao",
};
const MAX_IMAGES = 12;

// Bộ nhớ đệm ngắn: trên VPS có nhiều tiến trình máy chủ chạy song song (PM2), nên không giữ lâu để bản sửa có hiệu lực nhanh.
let cache = null;
const TTL_MS = 15_000;
const invalidate = () => (cache = null);

const slug = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);

const cleanList = (v) =>
  (Array.isArray(v) ? v : String(v || "").split("\n"))
    .map((x) => String(x).replace(/\s+/g, " ").trim().slice(0, 400))
    .filter(Boolean)
    .slice(0, 20);

const cleanImages = (v) =>
  (Array.isArray(v) ? v : [])
    .filter((x) => x && /^m-[a-f0-9]{16}\.(jpg|png|webp)$/.test(x.file))
    .map((x) => ({ file: x.file, caption: String(x.caption || "").trim().slice(0, 120) }))
    .slice(0, MAX_IMAGES);

/** Thư viện hiện hành: bệnh gốc đã ghép bản sửa + bệnh mới; bỏ bệnh bị ẩn khỏi danh sách công khai. */
export async function getLibrary({ includeHidden = false } = {}) {
  if (!cache || cache.at < Date.now() - TTL_MS) {
    let edits = [];
    try {
      edits = await store.list("diseases");
    } catch (err) {
      console.error("Không đọc được bản sửa thư viện:", err.message);
    }
    const byId = new Map(edits.map((e) => [e.id, e]));
    const merged = baseDiseases.map((d) => ({ ...d, images: [], ...(byId.get(d.id) || {}), builtIn: true }));
    for (const e of edits) if (!baseDiseases.some((d) => d.id === e.id)) merged.push({ productIds: [], images: [], ...e, builtIn: false });
    let galleries = {};
    try {
      galleries = Object.fromEntries((await store.list("galleries")).map((g) => [g.id, g.items || []]));
    } catch {}
    cache = { at: Date.now(), all: merged, galleries };
  }
  const list = includeHidden ? cache.all : cache.all.filter((d) => !d.hidden);
  return {
    diseases: list,
    diseaseById: Object.fromEntries(list.map((d) => [d.id, d])),
    galleries: Object.fromEntries(Object.keys(GALLERIES).map((k) => [k, cache.galleries[k] || []])),
  };
}

/** Phần gửi cho app / website: bỏ trường nội bộ. */
export const publicDisease = ({ updatedBy, updatedAt, createdAt, builtIn, hidden, ...d }) => d;

/** Kiểm tra và làm sạch dữ liệu bệnh từ form quản trị. */
export function validateDisease(input, { isNew = false } = {}) {
  const v = {};
  for (const [k, max] of Object.entries(FIELDS_TEXT)) v[k] = String(input?.[k] ?? "").trim().slice(0, max);
  for (const k of FIELDS_LIST) v[k] = cleanList(input?.[k]);
  v.species = (Array.isArray(input?.species) ? input.species : []).filter((s) => SPECIES[s]);
  v.images = cleanImages(input?.images);
  v.hidden = Boolean(input?.hidden);
  if (v.name.length < 3) return { error: "Tên bệnh quá ngắn." };
  if (!v.species.length) return { error: "Chọn ít nhất một đối tượng nuôi." };
  if (!SEVERITIES.includes(v.severity)) return { error: "Chọn mức độ nguy hiểm." };
  if (!v.symptoms.length) return { error: "Nhập ít nhất một dấu hiệu nhận biết (mỗi dòng một ý)." };
  if (isNew) v.id = slug(input?.id || v.name);
  return { value: v };
}

export async function saveDisease(id, input, actor) {
  const lib = await getLibrary({ includeHidden: true });
  const existing = lib.diseases.find((d) => d.id === id);
  const isNew = !existing;
  const { error, value } = validateDisease(input, { isNew });
  if (error) return { error };
  const now = new Date().toISOString();
  const record = { ...value, id: isNew ? value.id : id, updatedAt: now, updatedBy: String(actor || "").slice(0, 60) };
  if (isNew) {
    if (!record.id) return { error: "Tên bệnh không hợp lệ." };
    if (lib.diseases.some((d) => d.id === record.id)) return { error: "Đã có bệnh trùng tên. Đổi tên khác." };
    record.createdAt = now;
    record.productIds = [];
    await store.add("diseases", record);
  } else {
    // Bản sửa của bệnh gốc chưa từng sửa: tạo mới; còn lại: cập nhật.
    const found = await store.update("diseases", id, (item) => Object.assign(item, record));
    if (!found) await store.add("diseases", { ...record, createdAt: now });
  }
  invalidate();
  return { id: record.id };
}

/** Lưu ảnh minh hoạ (kiểm tra, xoay, bỏ EXIF, tối đa 1280 px). Tên file bắt đầu bằng "m-" để phân biệt với ảnh khách gửi. */
export async function saveMedia(buffer) {
  const pic = await prepareImage(buffer, { storeMax: 1280 });
  if (pic.error) return { error: pic.error };
  const file = `m-${crypto.randomBytes(8).toString("hex")}.${pic.ext}`;
  await store.saveImage(file, pic.buffer, pic.mime);
  return { file };
}

export async function saveGallery(id, items, actor) {
  if (!GALLERIES[id]) return { error: "Bộ ảnh không hợp lệ." };
  const record = { id, items: cleanImages(items), updatedAt: new Date().toISOString(), updatedBy: String(actor || "").slice(0, 60) };
  const found = await store.update("galleries", id, (g) => Object.assign(g, record));
  if (!found) await store.add("galleries", record);
  invalidate();
  return {};
}

export const isMediaFile = (name) => /^m-[a-f0-9]{16}\.(jpg|png|webp)$/.test(name);
