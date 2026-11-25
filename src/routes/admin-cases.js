// Quản trị ca và đơn: danh sách, trạng thái, ghi chú, kết quả xét nghiệm, kho dữ liệu AI, ảnh khách gửi.
import express from "express";
import path from "node:path";
import { getLibrary } from "../library.js";
import { store } from "../store.js";
import { requireAdmin } from "../http/auth.js";
import { EXTRA_LABELS, logEntry } from "../http/common.js";
import { aiGate } from "../ai-gate.js";
import { aiConfigured, aiModelName, aiProvider } from "../ai.js";

const router = express.Router();

/**
 * Danh sách ca / đơn, mới nhất trước, chia trang: ?limit= (mặc định 200, tối đa 1000) &skip=.
 * Tổng số bản ghi trả trong header X-Total-Count để trang quản trị hiện nút "Tải thêm".
 */
async function page(kind, req, res) {
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 200, 1), 1000);
  const skip = Math.max(parseInt(req.query.skip, 10) || 0, 0);
  const [rows, total] = await Promise.all([store.find(kind, {}, { limit, skip }), store.count(kind, {})]);
  res.set("X-Total-Count", String(total)).json(rows);
}
router.get("/api/admin/leads", requireAdmin, (req, res) => page("leads", req, res));
router.get("/api/admin/orders", requireAdmin, (req, res) => page("orders", req, res));

// Kết quả xét nghiệm của chuyên gia cho một ca. Có thể đưa ảnh vào kho dữ liệu đã gắn nhãn (để huấn luyện AI sau này).
router.post("/api/admin/leads/:id/lab", requireAdmin, async (req, res) => {
  const { label = "", labelText = "", method = "", note = "", addToDataset = false } = req.body || {};
  const actor = req.actor;
  const disease = (await getLibrary({ includeHidden: true })).diseaseById[label];
  if (!disease && !EXTRA_LABELS[label]) return res.status(400).json({ error: "Chọn bệnh hoặc nhóm kết quả." });
  const text = String(labelText).trim().slice(0, 200);
  if ((label === "moi-truong" || label === "khac") && text.length < 3)
    return res.status(400).json({ error: "Ghi rõ nguyên nhân (môi trường / khác)." });
  let noImage = false;
  const found = await store.update("leads", req.params.id, (item) => {
    const labelName = disease ? disease.name : text ? `${EXTRA_LABELS[label]}: ${text}` : EXTRA_LABELS[label];
    item.lab = {
      label,
      labelName,
      labelText: text,
      method: String(method).slice(0, 100),
      note: String(note).slice(0, 1000),
      by: String(actor).slice(0, 60),
      at: new Date().toISOString(),
    };
    noImage = !item.image;
    const inDataset = Boolean(addToDataset) && !noImage;
    item.log = item.log || [];
    item.log.push(logEntry(actor, "ket-qua-xet-nghiem", `${labelName}${method ? ` (${method})` : ""}`));
    if (inDataset !== Boolean(item.dataset)) item.log.push(logEntry(actor, inDataset ? "vao-kho-du-lieu" : "ra-kho-du-lieu", labelName));
    item.dataset = inDataset;
    item.updatedAt = item.lab.at;
  });
  if (!found) return res.status(404).json({ error: "Không tìm thấy." });
  res.json({ ok: true, warning: noImage && addToDataset ? "Ca này không có ảnh nên không đưa vào kho dữ liệu." : undefined });
});

/** Kho dữ liệu: các ảnh đã được xét nghiệm xác nhận, kèm nhãn đúng và dự đoán ban đầu của AI. */
async function datasetRows() {
  return (await store.find("leads", { dataset: true }))
    .filter((l) => l.image && l.lab)
    .map((l) => ({
      caseId: l.id,
      image: l.image,
      type: l.type,
      species: l.species || "",
      label: l.lab.label,
      labelName: l.lab.labelName,
      method: l.lab.method || "",
      aiPredicted: l.diagnosis?.disease_id || l.diagnosis?.name || "",
      aiConfidence: l.diagnosis?.confidence ?? "",
      aiModel: l.ai?.model || "",
      promptVersion: l.ai?.promptVersion || "",
      confirmedBy: l.lab.by || "",
      confirmedAt: l.lab.at,
    }));
}

/** Lượt dùng AI: trạng thái hiện tại (đang chạy, xếp hàng, tạm ngưng vì hết lượt) và thống kê 14 ngày. */
router.get("/api/admin/ai-usage", requireAdmin, async (_req, res) => {
  const days = await store.find("ai-usage", {}, { limit: 14 });
  res.json({
    provider: aiConfigured() ? aiProvider() : "demo",
    model: aiModelName(),
    now: aiGate.status(),
    days: days.map((d) => ({ date: d.id, counts: d.counts })),
  });
});

router.get("/api/admin/dataset", requireAdmin, async (_req, res) => res.json(await datasetRows()));

router.get("/api/admin/dataset.csv", requireAdmin, async (_req, res) => {
  const cols = ["caseId", "image", "type", "species", "label", "labelName", "method", "aiPredicted", "aiConfidence", "aiModel", "promptVersion", "confirmedBy", "confirmedAt"];
  const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const rows = (await datasetRows()).map((r) => cols.map((c) => cell(r[c])).join(","));
  res
    .type("text/csv; charset=utf-8")
    .set("Content-Disposition", 'attachment; filename="aquora-dataset.csv"')
    .send("\uFEFF" + [cols.join(","), ...rows].join("\n"));
});

router.patch("/api/admin/:kind/:id", requireAdmin, async (req, res) => {
  const { kind, id } = req.params;
  if (!["leads", "orders"].includes(kind)) return res.status(404).end();
  const actor = req.actor;
  const found = await store.update(kind, id, (item) => {
    item.log = item.log || [];
    if (typeof req.body.status === "string" && req.body.status !== item.status) {
      item.log.push(logEntry(actor, "trang-thai", `${item.status || ""} → ${req.body.status.slice(0, 30)}`));
      item.status = req.body.status.slice(0, 30);
    }
    // Lời nhắn cho người nuôi: hiện trong app (mục "Ảnh của tôi") khi người nuôi gửi ca lúc đã đăng nhập.
    if (kind === "leads" && typeof req.body.reply === "string" && req.body.reply.trim() !== (item.reply?.text || "")) {
      const text = req.body.reply.trim().slice(0, 1000);
      item.log.push(logEntry(actor, "tra-loi", text));
      item.reply = text ? { text, by: actor, at: new Date().toISOString() } : null;
    }
    if (typeof req.body.note === "string" && req.body.note !== item.note) {
      item.log.push(logEntry(actor, "ghi-chu", req.body.note.slice(0, 500)));
      item.note = req.body.note.slice(0, 1000);
    }
    item.updatedAt = new Date().toISOString();
  });
  found ? res.json({ ok: true }) : res.status(404).json({ error: "Không tìm thấy." });
});

router.get("/api/admin/uploads/:file", requireAdmin, async (req, res) => {
  const img = await store.getImage(path.basename(req.params.file));
  if (!img) return res.status(404).end();
  res.type(img.mime).send(img.buffer);
});

export default router;
