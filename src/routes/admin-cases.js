// Quản trị ca và đơn: danh sách, trạng thái, ghi chú, kết quả xét nghiệm, kho dữ liệu AI, ảnh khách gửi.
import express from "express";
import { createRouter } from "../http/router.js";
import path from "node:path";
import { getLibrary } from "../library.js";
import { store } from "../store.js";
import { requireAdmin } from "../http/auth.js";
import { EXTRA_LABELS, logEntry } from "../http/common.js";
import { aiGate } from "../ai-gate.js";
import { aiConfigured, aiModelName, aiProvider } from "../ai.js";
import { zipWriter } from "../zip.js";
import { appStats } from "../dashboard.js";
import { ROLES } from "../accounts.js";

const router = createRouter();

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
router.get("/api/admin/leads", requireAdmin, async (req, res) => {
  if (typeof req.query.caseId !== "string" || !req.query.caseId) return page("leads", req, res);
  const lead = await store.get("leads", req.query.caseId);
  res.json(lead ? [lead] : []);
});
router.get("/api/admin/orders", requireAdmin, (req, res) => page("orders", req, res));

router.get("/api/admin/outside-catalog", requireAdmin, async (_req, res) => {
  const groups = new Map();
  const leads = await store.find("leads", { hasOutsideCatalog: true });
  for (const lead of leads) {
    const name = lead.ai.result.outside_catalog.name;
    const key = name.normalize("NFC").toLocaleLowerCase("vi");
    if (!groups.has(key)) groups.set(key, { name, cases: [] });
    groups.get(key).cases.push({ id: lead.id, createdAt: lead.createdAt });
  }
  const rows = [...groups.values()].map((group) => ({ ...group, count: group.cases.length }));
  res.json(rows.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "vi")));
});

// Kết quả xét nghiệm của chuyên gia cho một ca. Có thể đưa ảnh vào kho dữ liệu đã gắn nhãn (để huấn luyện AI sau này).
router.post("/api/admin/leads/:id/lab", requireAdmin, async (req, res) => {
  const { label = "", labelText = "", method = "", note = "", addToDataset = false } = req.body || {};
  const actor = req.actor;
  const disease = (await getLibrary({ includeHidden: true })).diseaseById[label];
  if (!disease && !EXTRA_LABELS[label]) return res.status(400).json({ error: "Chọn bệnh hoặc nhóm kết quả." });
  const text = String(labelText).trim().slice(0, 200);
  if ((label === "moi-truong" || label === "khac") && text.length < 3)
    return res.status(400).json({ error: "Ghi rõ nguyên nhân (môi trường / khác)." });
  let noImage = false, noConsent = false;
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
    noImage = !imagesOf(item).length;
    // Chỉ ca người nuôi đã đồng ý cho dùng ảnh để cải thiện AI mới được vào kho (Nghị định 13/2023: đồng ý rõ ràng).
    noConsent = !item.trainConsent;
    const inDataset = Boolean(addToDataset) && !noImage && !noConsent;
    item.log = item.log || [];
    item.log.push(logEntry(actor, "ket-qua-xet-nghiem", `${labelName}${method ? ` (${method})` : ""}`));
    if (inDataset !== Boolean(item.dataset)) item.log.push(logEntry(actor, inDataset ? "vao-kho-du-lieu" : "ra-kho-du-lieu", labelName));
    item.dataset = inDataset;
    item.updatedAt = item.lab.at;
  });
  if (!found) return res.status(404).json({ error: "Không tìm thấy." });
  const warning = !addToDataset
    ? undefined
    : noImage
      ? "Ca này không có ảnh nên không đưa vào kho dữ liệu."
      : noConsent
        ? "Đã lưu kết quả. Người nuôi chưa đồng ý cho dùng ảnh để cải thiện AI nên ảnh không vào kho dữ liệu."
        : undefined;
  res.json({ ok: true, warning });
});

/** Mọi ảnh của một ca (ca cũ chỉ có trường image, ca mới có images). */
const imagesOf = (l) => [...new Set([...(l.images || []), l.image].filter(Boolean))];
/** Tên an toàn cho thư mục / file trong file zip. */
const safe = (s) => String(s || "khac").replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 60);

/**
 * Kho dữ liệu: ảnh đã được xét nghiệm xác nhận (người nuôi đồng ý), MỖI ẢNH MỘT DÒNG (ca gửi tới 4 ảnh: toàn thân,
 * mang, gan tuỵ, phân…), kèm nhãn đúng và dự đoán ban đầu của AI. Không có số điện thoại, tên khách.
 * file: đường dẫn của ảnh trong file zip tải về (images/<nhãn>/<mã ca>-<số thứ tự>.jpg).
 */
async function datasetRows() {
  return (await store.find("leads", { dataset: true }))
    .filter((l) => l.lab && l.trainConsent && imagesOf(l).length)
    .flatMap((l) =>
      imagesOf(l).map((image, i) => ({
        caseId: l.id,
        imageIndex: i + 1,
        imageCount: imagesOf(l).length,
        image,
        file: `images/${safe(l.lab.label)}/${safe(l.id)}-${i + 1}${path.extname(image) || ".jpg"}`,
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
      }))
    );
}

const CSV_COLS = ["file", "caseId", "imageIndex", "imageCount", "type", "species", "label", "labelName", "method", "aiPredicted", "aiConfidence", "aiModel", "promptVersion", "confirmedBy", "confirmedAt"];
function datasetCsv(rows) {
  const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return "\uFEFF" + [CSV_COLS.join(","), ...rows.map((r) => CSV_COLS.map((c) => cell(r[c])).join(","))].join("\n");
}

/**
 * Độ chính xác của AI so với kết quả xét nghiệm (mọi ca chẩn đoán đã có kết quả, không cần ở trong kho vì chỉ là
 * số đếm): tổng, theo từng bệnh (AI hay nhầm sang bệnh nào), theo mức tin cậy AI báo, theo model / lời nhắc.
 */
export function aiAccuracy(leads) {
  // Bỏ ca AI không chạy (chế độ thử / AI lỗi dùng kết quả demo): không phải dự đoán của AI.
  const realAi = (l) => l.ai?.provider && l.ai.provider !== "demo" && !l.ai.result?.aiError;
  const cases = leads.filter((l) => l.type === "chan-doan" && l.lab?.label && l.diagnosis?.disease_id && realAi(l));
  const ok = (l) => l.diagnosis.disease_id === l.lab.label;
  const rate = (list) => ({ n: list.length, correct: list.filter(ok).length, pct: list.length ? Math.round((100 * list.filter(ok).length) / list.length) : null });
  const group = (key) => {
    const m = new Map();
    for (const l of cases) {
      const k = key(l);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(l);
    }
    return m;
  };
  const byLabel = [...group((l) => l.lab.label)].map(([label, list]) => {
    const wrong = new Map();
    for (const l of list.filter((x) => !ok(x))) wrong.set(l.diagnosis.disease_id, (wrong.get(l.diagnosis.disease_id) || 0) + 1);
    return {
      label,
      labelName: list[0].lab.labelName,
      ...rate(list),
      confusedWith: [...wrong].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, n]) => ({ id, n })),
    };
  });
  const band = (c) => (c >= 80 ? "≥ 80%" : c >= 50 ? "50–79%" : "< 50%");
  return {
    total: rate(cases),
    byLabel: byLabel.sort((a, b) => b.n - a.n),
    byConfidence: ["≥ 80%", "50–79%", "< 50%"].map((b) => ({ band: b, ...rate(cases.filter((l) => band(Number(l.diagnosis.confidence) || 0) === b)) })),
    byModel: [...group((l) => `${l.ai?.model || "?"} · lời nhắc ${l.ai?.promptVersion || "?"}`)].map(([model, list]) => ({ model, ...rate(list) })),
  };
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
  res
    .type("text/csv; charset=utf-8")
    .set("Content-Disposition", 'attachment; filename="aquora-dataset.csv"')
    .send(datasetCsv(await datasetRows()));
});

/** Tải cả bộ dữ liệu: ảnh xếp theo thư mục nhãn + labels.csv, dùng thẳng để huấn luyện / đánh giá AI. */
router.get("/api/admin/dataset.zip", requireAdmin, async (_req, res) => {
  const rows = await datasetRows();
  const day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  res.type("application/zip").set("Content-Disposition", `attachment; filename="aquora-dataset-${day}.zip"`);
  const zip = zipWriter(res);
  const present = [];
  for (const r of rows) {
    const img = await store.getImage(r.image);
    if (!img) continue; // ảnh đã mất trên ổ đĩa: bỏ dòng này khỏi labels.csv
    await zip.add(r.file, img.buffer, new Date(r.confirmedAt));
    present.push(r);
  }
  await zip.add("labels.csv", Buffer.from(datasetCsv(present), "utf8"));
  await zip.finish();
});

/**
 * Tổng quan cho chuyên gia: số ca 14 ngày, bệnh hay gặp và vùng nhiều ca (30 ngày), ca mới chưa ai xử lý quá 24 giờ.
 * [now] để test.
 */
export function overview(leads, now = Date.now()) {
  const DAY = 864e5;
  const vnDay = (t) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10); // ngày theo giờ Việt Nam
  const t = (l) => Date.parse(l.createdAt) || 0;
  const recent = leads.filter((l) => now - t(l) <= 30 * DAY);
  const days = [];
  for (let i = 13; i >= 0; i--) {
    const d = vnDay(now - i * DAY);
    const of = leads.filter((l) => vnDay(t(l)) === d);
    days.push({ date: d, total: of.length, diagnose: of.filter((l) => l.type === "chan-doan").length, water: of.filter((l) => l.type === "nuoc").length, request: of.filter((l) => l.type === "tu-van").length });
  }
  const count = (list, key) => {
    const m = new Map();
    for (const l of list) {
      const k = key(l);
      if (k) m.set(k, (m.get(k) || 0) + 1);
    }
    return [...m].sort((a, b) => b[1] - a[1]);
  };
  // Bệnh: ưu tiên kết quả xét nghiệm, chưa có thì theo AI (bỏ "không xác định", "khoẻ").
  const diseaseOf = (l) => {
    const id = l.lab?.label || l.diagnosis?.disease_id;
    return l.type === "chan-doan" && id && !["unknown", "healthy"].includes(id) ? id : null;
  };
  const regionOf = (l) => String(l.region || "").trim().replace(/\s+/g, " ").toLowerCase() || null;
  const diagnosed = recent.filter(diseaseOf);
  const pending = leads
    .filter((l) => (l.status || "moi") === "moi" && now - t(l) > DAY)
    .sort((a, b) => t(a) - t(b));
  return {
    days,
    total30: recent.length,
    labConfirmed30: recent.filter((l) => l.lab).length,
    diseases: count(diagnosed, diseaseOf).slice(0, 8).map(([id, n]) => ({ id, n })),
    regions: count(recent, regionOf)
      .slice(0, 8)
      .map(([key, n]) => {
        const top = count(diagnosed.filter((l) => regionOf(l) === key), diseaseOf)[0];
        // Hiện cách viết người nuôi dùng nhiều nhất (gộp "Cà Mau", " cà  mau ").
        const label = count(recent.filter((l) => regionOf(l) === key), (l) => String(l.region).trim().replace(/\s+/g, " "))[0][0];
        return { region: label, n, topDisease: top ? { id: top[0], n: top[1] } : null };
      }),
    pendingCount: pending.length,
    pending: pending.slice(0, 30).map((l) => ({
      id: l.id, createdAt: l.createdAt, type: l.type, name: l.name || "", phone: l.phone || "", region: l.region || "",
      hours: Math.floor((now - t(l)) / 3600e3),
    })),
  };
}

router.get("/api/admin/overview", requireAdmin, async (_req, res) => {
  const [leads, users, userData, aiChats, nutritionQs, threads, reports] = await Promise.all([
    store.find("leads", {}, { limit: 20000 }),
    store.find("users", {}, { limit: 50000 }),
    store.find("user-data", {}, { limit: 5000 }),
    store.find("ai-chats", {}, { limit: 20000 }),
    store.find("nutrition-questions", {}, { limit: 20000 }),
    store.find("expert-chats", {}, { limit: 2000 }),
    store.find("ai-reports", {}, { limit: 5000 }),
  ]);
  res.json({ ...overview(leads), app: appStats({ users, userData, aiChats, nutritionQs, threads, reports }) });
});

// ---------- Người dùng app: danh sách kèm số ca, số ao, lần đồng bộ, tin nhắn ----------
router.get("/api/admin/users", requireAdmin, async (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase().slice(0, 50);
  const [users, leads, userData, threads] = await Promise.all([
    store.find("users", {}, { limit: 50000 }),
    store.find("leads", {}, { limit: 20000 }),
    store.find("user-data", {}, { limit: 5000 }),
    store.find("expert-chats", {}, { limit: 2000 }),
  ]);
  const cases = new Map();
  for (const l of leads) if (l.userId) cases.set(l.userId, (cases.get(l.userId) || 0) + 1);
  const data = new Map(userData.map((d) => [d.id, d]));
  const chat = new Map(threads.map((t) => [t.id, t]));
  const rows = users
    .filter((u) => !ROLES[u.role])
    .filter((u) => !q || u.phone.includes(q) || String(u.name || "").toLowerCase().includes(q))
    .map((u) => {
      const ponds = (data.get(u.id)?.data?.ponds || []).filter((p) => !p.deleted);
      const t = chat.get(u.id);
      return {
        id: u.id,
        name: u.name || "",
        phone: u.phone,
        createdAt: u.createdAt,
        demo: Boolean(u.demo),
        cases: cases.get(u.id) || 0,
        ponds: ponds.length,
        activePonds: ponds.filter((p) => p.harvestKg == null).length,
        species: [...new Set(ponds.map((p) => p.species).filter(Boolean))],
        syncedAt: data.get(u.id)?.updatedAt || null,
        chat: t ? { count: (t.messages || []).length, unread: Boolean(t.unreadStaff), updatedAt: t.updatedAt } : null,
      };
    });
  res.set("X-Total-Count", String(rows.length)).json(rows.slice(0, 1000));
});

// ---------- Câu hỏi trò chuyện AI (để chuyên gia xem AI trả lời gì) ----------
router.get("/api/admin/ai-chats", requireAdmin, async (req, res) => {
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 200, 1), 1000);
  const filter = req.query.vote === "down" ? { feedbackVote: "down" } : {};
  const [rows, total] = await Promise.all([store.find("ai-chats", filter, { limit }), store.count("ai-chats", filter)]);
  res.set("X-Total-Count", String(total)).json(rows.map(({ feedbackTokenHash, ...chat }) => chat));
});

router.get("/api/admin/ai-accuracy", requireAdmin, async (_req, res) =>
  res.json(aiAccuracy(await store.find("leads", { type: "chan-doan" }, { limit: 20000 }))));

/** Trạng thái hợp lệ của ca / đơn (khớp ô chọn trên trang quản trị). */
const STATUSES = ["moi", "da-lien-he", "dang-theo-doi", "hoan-tat"];

router.patch("/api/admin/:kind/:id", requireAdmin, async (req, res) => {
  const { kind, id } = req.params;
  if (!["leads", "orders"].includes(kind)) return res.status(404).end();
  const actor = req.actor;
  const found = await store.update(kind, id, (item) => {
    item.log = item.log || [];
    if (typeof req.body.status === "string" && STATUSES.includes(req.body.status) && req.body.status !== item.status) {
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
