// Báo cáo nội dung do AI trả về. Lưu lý do và mã kết quả, không sao chép ảnh hay thông tin liên hệ.
import { createRouter } from "../http/router.js";
import { requireAdmin } from "../http/auth.js";
import { newId } from "../http/common.js";
import { limitByIp } from "../http/rate-limit.js";
import { store } from "../store.js";

const router = createRouter();
const kinds = new Map([["diagnosis", "chan-doan"], ["water", "nuoc"], ["nutrition", "nutrition-questions"], ["chat", "ai-chats"]]);
const reasons = new Set(["unsafe", "offensive", "incorrect", "other"]);

async function contentFor(kind, resultId) {
  if (kind === "nutrition" || kind === "chat") {
    const answer = await store.get(kinds.get(kind), resultId);
    return answer ? { answer: answer.answer, tips: answer.tips } : null;
  }
  const lead = await store.get("leads", resultId);
  return lead?.type === kinds.get(kind) ? lead.ai?.result ?? null : null;
}

router.post("/api/ai-reports", limitByIp("ai-reports", { limit: 20, windowMs: 60 * 60 * 1000 }), async (req, res) => {
  const { kind, resultId, reason } = req.body || {};
  if (!kinds.has(kind) || !reasons.has(reason) || typeof resultId !== "string" || !/^[a-f0-9]{10,12}$/.test(resultId)) {
    return res.status(400).json({ error: "Báo cáo chưa hợp lệ. Hãy chọn lý do và gửi lại." });
  }
  if (!await contentFor(kind, resultId)) {
    return res.status(404).json({ error: "Kết quả này không còn trên máy chủ." });
  }
  await store.add("ai-reports", { id: newId(), kind, resultId, reason, createdAt: new Date().toISOString() });
  res.status(201).json({ ok: true });
});

router.get("/api/admin/ai-reports", requireAdmin, async (req, res) => {
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 200, 1), 1000);
  const [reports, total] = await Promise.all([store.find("ai-reports", {}, { limit }), store.count("ai-reports", {})]);
  const rows = await Promise.all(reports.map(async (r) => ({ ...r, content: await contentFor(r.kind, r.resultId) })));
  res.set("X-Total-Count", String(total)).json(rows);
});

router.patch("/api/admin/ai-reports/:id/review", requireAdmin, async (req, res) => {
  const found = await store.update("ai-reports", req.params.id, (report) => {
    report.reviewedAt ??= new Date().toISOString();
  });
  if (!found) return res.status(404).json({ error: "Không tìm thấy báo cáo." });
  res.json({ ok: true });
});

export default router;
