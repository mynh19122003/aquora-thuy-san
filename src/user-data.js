// Đồng bộ dữ liệu của người nuôi giữa các máy: ao nuôi (kèm nhật ký cho ăn) và lịch sử chẩn đoán / đánh giá nước.
//
// Máy gửi TOÀN BỘ dữ liệu đang có; máy chủ gộp với bản đã lưu rồi trả bản gộp về, máy thay dữ liệu của mình bằng bản đó.
// Gộp có tính chất: gộp nhiều lần cho cùng kết quả, thứ tự gửi giữa các máy không làm mất dữ liệu.
//   - Ao: thông tin ao lấy bản có updatedAt mới hơn; nhật ký cho ăn gộp theo id của từng lần ghi (cả hai bên),
//     trừ những lần đã xoá (removedFeedIds, gộp cả hai bên). Ao đã xoá giữ "dấu xoá" (deleted) để máy khác không làm sống lại.
//   - Lịch sử: gộp theo id, trừ id đã xoá (historyDeleted); giữ 100 mục mới nhất.
// Lưu ở kho dữ liệu, kind "user-data", id = id người dùng.

export const LIMITS = { ponds: 50, feedsPerPond: 1000, waterPerPond: 60, weightsPerPond: 60, costsPerPond: 500, history: 100, historyDeleted: 2000, removedFeeds: 2000 };
export const COST_KINDS = ["feed", "medicine", "seed", "power", "labor", "other"];
const WATER_PARAMS = ["temp", "ph", "alk", "do", "nh3", "no2", "sal"];

const str = (v, n) => String(v ?? "").slice(0, n);
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
const time = (v) => (Number.isFinite(Date.parse(v)) ? new Date(v).toISOString() : null);

/** Làm sạch một lần ghi thức ăn; thiếu id hay ngày thì bỏ. */
function cleanFeed(f) {
  const id = str(f?.id, 80);
  const date = time(f?.date);
  if (!id || !date) return null;
  return { id, date, kg: Math.max(0, Math.min(num(f.kg), 1e6)), note: str(f.note, 200) };
}

/** Một lần đo nước của ao: các chỉ tiêu là số hoặc null (không đo). */
function cleanWater(w) {
  const id = str(w?.id, 80);
  const date = time(w?.date);
  if (!id || !date) return null;
  const values = {};
  for (const k of WATER_PARAMS) {
    const v = w?.values?.[k];
    values[k] = v == null || v === "" || !Number.isFinite(Number(v)) ? null : Number(v);
  }
  return { id, date, values };
}

/** Một lần cân mẫu: cỡ con trung bình (g/con) và tỉ lệ sống ước tính (%). */
function cleanWeight(w) {
  const id = str(w?.id, 80);
  const date = time(w?.date);
  const weight = num(w?.weight);
  if (!id || !date || !(weight > 0)) return null;
  return { id, date, weight: Math.min(weight, 1e5), survival: Math.max(0, Math.min(100, num(w.survival) || 100)) };
}

/** Một khoản chi của ao (đồng): loại, số tiền, ghi chú. */
function cleanCost(c) {
  const id = str(c?.id, 80);
  const date = time(c?.date);
  const amount = num(c?.amount);
  if (!id || !date || !(amount > 0)) return null;
  return { id, date, kind: COST_KINDS.includes(c.kind) ? c.kind : "other", amount: Math.min(Math.round(amount), 1e12), note: str(c.note, 200) };
}

/** Làm sạch một ao. Chỉ giữ các trường app dùng, giới hạn độ dài để một người không làm phình kho dữ liệu. */
function cleanPond(p) {
  const id = str(p?.id, 80);
  const updatedAt = time(p?.updatedAt);
  if (!id || !updatedAt) return null;
  const feeds = (Array.isArray(p.feeds) ? p.feeds : []).map(cleanFeed).filter(Boolean);
  return {
    id,
    updatedAt,
    deleted: Boolean(p.deleted),
    name: str(p.name, 60),
    species: str(p.species, 40),
    stocked: Math.max(0, Math.round(num(p.stocked))),
    stockedAt: time(p.stockedAt) || updatedAt,
    ...(num(p.density) > 0 ? { density: Math.min(num(p.density), 1e6) } : {}),
    initialWeight: Math.max(0, num(p.initialWeight)),
    survival: Math.max(0, Math.min(100, num(p.survival) || 100)),
    avgWeight: Math.max(0, num(p.avgWeight)),
    weighedAt: time(p.weighedAt),
    harvestKg: p.harvestKg == null ? null : Math.max(0, num(p.harvestKg)),
    harvestedAt: time(p.harvestedAt),
    harvestSize: p.harvestSize == null ? null : Math.max(0, Math.min(num(p.harvestSize), 1e5)), // con/kg lúc thu
    salePrice: p.salePrice == null ? null : Math.max(0, Math.min(Math.round(num(p.salePrice)), 1e9)), // đồng/kg
    feeds,
    costs: (Array.isArray(p.costs) ? p.costs : []).map(cleanCost).filter(Boolean),
    removedCostIds: (Array.isArray(p.removedCostIds) ? p.removedCostIds : []).map((x) => str(x, 80)).filter(Boolean),
    water: (Array.isArray(p.water) ? p.water : []).map(cleanWater).filter(Boolean),
    weights: (Array.isArray(p.weights) ? p.weights : []).map(cleanWeight).filter(Boolean),
    removedFeedIds: (Array.isArray(p.removedFeedIds) ? p.removedFeedIds : []).map((x) => str(x, 80)).filter(Boolean),
  };
}

/** Một mục lịch sử: giữ nguyên phản hồi máy chủ đã trả (raw) để mở lại màn kết quả, nhưng giới hạn kích thước. */
function cleanHistory(h) {
  const id = str(h?.id, 80);
  const createdAt = time(h?.createdAt);
  if (!id || !createdAt) return null;
  const raw = h.raw && typeof h.raw === "object" ? h.raw : {};
  if (JSON.stringify(raw).length > 30_000) return null;
  return { id, createdAt, kind: h.kind === "water" ? "water" : "disease", raw };
}

const newer = (a, b) => (a.updatedAt >= b.updatedAt ? a : b);
const byDateDesc = (k) => (a, b) => (b[k] || "").localeCompare(a[k] || "");

function mergePond(a, b) {
  // Ao chỉ có ở một phía vẫn đi qua bước gộp (gộp với chính nó) để áp giới hạn số lần ghi.
  a ||= b;
  b ||= a;
  const base = newer(a, b);
  const removed = new Set([...a.removedFeedIds, ...b.removedFeedIds]);
  const feeds = new Map();
  for (const f of [...a.feeds, ...b.feeds]) if (!removed.has(f.id)) feeds.set(f.id, f);
  const water = new Map();
  for (const w of [...(a.water || []), ...(b.water || [])]) water.set(w.id, w);
  const weights = new Map();
  for (const w of [...(a.weights || []), ...(b.weights || [])]) weights.set(w.id, w);
  const removedCosts = new Set([...(a.removedCostIds || []), ...(b.removedCostIds || [])]);
  const costs = new Map();
  for (const c of [...(a.costs || []), ...(b.costs || [])]) if (!removedCosts.has(c.id)) costs.set(c.id, c);
  return {
    ...base,
    // Ao đã xoá ở một máy thì xoá luôn, trừ khi máy kia sửa ao SAU lúc xoá (tạo lại / dùng tiếp).
    deleted: base.deleted,
    feeds: [...feeds.values()].sort(byDateDesc("date")).slice(0, LIMITS.feedsPerPond),
    water: [...water.values()].sort(byDateDesc("date")).slice(0, LIMITS.waterPerPond),
    weights: [...weights.values()].sort(byDateDesc("date")).slice(0, LIMITS.weightsPerPond),
    removedFeedIds: [...removed].slice(-LIMITS.removedFeeds),
    costs: [...costs.values()].sort(byDateDesc("date")).slice(0, LIMITS.costsPerPond),
    removedCostIds: [...removedCosts].slice(-LIMITS.removedFeeds),
  };
}

/** Làm sạch dữ liệu một máy gửi lên. */
export function cleanUserData(input) {
  return {
    ponds: (Array.isArray(input?.ponds) ? input.ponds : []).map(cleanPond).filter(Boolean),
    history: (Array.isArray(input?.history) ? input.history : []).map(cleanHistory).filter(Boolean),
    historyDeleted: (Array.isArray(input?.historyDeleted) ? input.historyDeleted : []).map((x) => str(x, 80)).filter(Boolean),
  };
}

/** Gộp hai bản (đã làm sạch). */
export function mergeUserData(a, b) {
  const ponds = new Map();
  for (const p of [...(a.ponds || []), ...(b.ponds || [])]) ponds.set(p.id, mergePond(ponds.get(p.id), p));
  const historyDeleted = [...new Set([...(a.historyDeleted || []), ...(b.historyDeleted || [])])].slice(-LIMITS.historyDeleted);
  const gone = new Set(historyDeleted);
  const history = new Map();
  for (const h of [...(a.history || []), ...(b.history || [])]) if (!gone.has(h.id)) history.set(h.id, h);
  // Ao đang dùng và "dấu xoá" giới hạn riêng, để dấu xoá cũ không chiếm chỗ của ao thật.
  const all = [...ponds.values()].sort(byDateDesc("updatedAt"));
  return {
    ponds: [...all.filter((p) => !p.deleted).slice(0, LIMITS.ponds), ...all.filter((p) => p.deleted).slice(0, LIMITS.ponds)],
    history: [...history.values()].sort(byDateDesc("createdAt")).slice(0, LIMITS.history),
    historyDeleted,
  };
}
