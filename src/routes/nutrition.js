// Hỏi đáp dinh dưỡng với AI.
import express from "express";
import { createRouter } from "../http/router.js";
import crypto from "node:crypto";
import { SPECIES } from "../catalog.js";
import { aiConfigured, askNutrition, PROMPT_VERSION } from "../ai.js";
import { userFromRequest } from "../accounts.js";
import { store } from "../store.js";
import { getNutrition, nutritionContext } from "../nutrition.js";
import { aiInfo } from "../http/common.js";
import { countUsage } from "../ai-gate.js";
import { createLimiter, LIMITS, tooMany } from "../http/rate-limit.js";

const router = createRouter();

// ---------- Hỏi đáp dinh dưỡng với AI ----------
// Giới hạn số câu hỏi phải gọi AI theo IP (req.ip: IP thật sau Caddy nhờ TRUST_PROXY; không đọc thẳng header).
const askLimiter = createLimiter(LIMITS.nutritionAsk);

// ---------- Bộ đệm câu trả lời (kind "ai-cache", tự hết hạn sau 30 ngày) ----------
// Cùng loài + cùng câu hỏi (không phân biệt hoa thường, dấu câu, khoảng trắng) + cùng nội dung cẩm nang và bảng khẩu
// phần thì dùng lại câu trả lời, không tốn lượt AI. Chuyên gia sửa cẩm nang thì khoá đổi theo, câu trả lời cũ bị bỏ qua.
const CACHE_DAYS = 30;
const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");
export const normalizeQuestion = (q) =>
  String(q)
    .normalize("NFC")
    .toLowerCase()
    .replace(/[?!.,;:"'“”‘’()…\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
export const cacheKey = (species, question, context) =>
  "n-" + sha256([PROMPT_VERSION.nutrition, species, normalizeQuestion(question), sha256(context)].join("|")).slice(0, 40);

async function cachedAnswer(key) {
  const hit = await store.get("ai-cache", key);
  return hit && hit.expiresAt > new Date().toISOString() ? hit : null;
}

router.post("/api/nutrition/ask", async (req, res) => {
  const question = String(req.body?.question || "").replace(/\s+/g, " ").trim().slice(0, 500);
  const species = SPECIES[req.body?.species] ? req.body.species : "";
  const region = String(req.body?.region || "").trim().slice(0, 100);
  if (question.length < 5) return res.status(400).json({ error: "Câu hỏi quá ngắn." });
  try {
    const context = nutritionContext(await getNutrition(), species);
    const key = cacheKey(species, question, context);
    let answer, ai;
    const hit = await cachedAnswer(key);
    if (hit) {
      answer = { answer: hit.answer, tips: hit.tips, askExpert: hit.askExpert };
      ai = { ...hit.ai, cached: true, at: new Date().toISOString() };
      void countUsage("nutrition", "cache");
    } else {
      // Câu đã có trong bộ đệm vẫn trả lời được khi AI tắt hay hết lượt; câu mới thì cần AI.
      if (!aiConfigured()) return res.status(503).json({ error: "AI chưa được bật trên máy chủ. Vui lòng liên hệ chuyên gia." });
      // Giới hạn mỗi IP chỉ áp cho câu hỏi thật sự phải gọi AI.
      const wait = askLimiter.hit(req.ip || "");
      if (wait) return res.set("Retry-After", String(wait)).status(429).json({ error: tooMany(wait) });
      const r = await askNutrition({ question, species, context, region });
      answer = {
        answer: String(r.answer || "").slice(0, 3000),
        tips: (Array.isArray(r.tips) ? r.tips : []).map((t) => String(t).slice(0, 300)).slice(0, 4),
        askExpert: Boolean(r.ask_expert),
      };
      ai = aiInfo(r, "nutrition");
      const now = Date.now();
      await store
        .add("ai-cache", {
          id: key,
          createdAt: new Date(now).toISOString(),
          expiresAt: new Date(now + CACHE_DAYS * 864e5).toISOString(),
          species,
          question,
          ...answer,
          ai,
        })
        .catch(() => {}); // hai người hỏi cùng lúc cùng một câu: bản sau trùng khoá, bỏ qua
    }
    const user = await userFromRequest(req);
    const id = crypto.randomBytes(5).toString("hex");
    await store.add("nutrition-questions", {
      id,
      createdAt: new Date().toISOString(),
      species,
      region,
      question,
      ...answer,
      userId: user?.id || null,
      ai,
    });
    res.json({ id, ...answer });
  } catch (err) {
    if (err.busy) return res.status(503).json({ error: `${err.message} Bạn có thể đọc Cẩm nang hoặc liên hệ chuyên gia.` });
    console.error("Hỏi dinh dưỡng lỗi:", err.message);
    res.status(502).json({ error: "AI đang bận, vui lòng thử lại sau ít phút hoặc liên hệ chuyên gia." });
  }
});

export default router;
