// Hỏi đáp dinh dưỡng với AI.
import express from "express";
import crypto from "node:crypto";
import { SPECIES } from "../catalog.js";
import { aiConfigured, askNutrition } from "../ai.js";
import { userFromRequest } from "../accounts.js";
import { store } from "../store.js";
import { getNutrition, nutritionContext } from "../nutrition.js";
import { aiInfo } from "../http/common.js";

const router = express.Router();

// ---------- Hỏi đáp dinh dưỡng với AI ----------
// Giới hạn số câu hỏi mỗi địa chỉ IP (trong bộ nhớ của tiến trình) để tránh lạm dụng lượt AI.
const askLog = new Map();
const ASK_LIMIT = 20, ASK_WINDOW_MS = 60 * 60 * 1000;
function askAllowed(req) {
  const ip = String(req.get("x-forwarded-for") || req.ip || "").split(",")[0].trim();
  const now = Date.now();
  const recent = (askLog.get(ip) || []).filter((t) => t > now - ASK_WINDOW_MS);
  if (recent.length >= ASK_LIMIT) return false;
  recent.push(now);
  askLog.set(ip, recent);
  if (askLog.size > 5000) askLog.clear();
  return true;
}

router.post("/api/nutrition/ask", async (req, res) => {
  const question = String(req.body?.question || "").replace(/\s+/g, " ").trim().slice(0, 500);
  const species = SPECIES[req.body?.species] ? req.body.species : "";
  const region = String(req.body?.region || "").trim().slice(0, 100);
  if (question.length < 5) return res.status(400).json({ error: "Câu hỏi quá ngắn." });
  if (!aiConfigured()) return res.status(503).json({ error: "AI chưa được bật trên máy chủ. Vui lòng liên hệ chuyên gia." });
  if (!askAllowed(req)) return res.status(429).json({ error: "Bạn hỏi nhiều quá, vui lòng thử lại sau ít phút." });
  try {
    const context = nutritionContext(await getNutrition(), species);
    const r = await askNutrition({ question, species, context, region });
    const answer = {
      answer: String(r.answer || "").slice(0, 3000),
      tips: (Array.isArray(r.tips) ? r.tips : []).map((t) => String(t).slice(0, 300)).slice(0, 4),
      askExpert: Boolean(r.ask_expert),
    };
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
      ai: aiInfo(r, "nutrition"),
    });
    res.json({ id, ...answer });
  } catch (err) {
    console.error("Hỏi dinh dưỡng lỗi:", err.message);
    res.status(502).json({ error: "AI đang bận, vui lòng thử lại sau ít phút hoặc liên hệ chuyên gia." });
  }
});

export default router;
