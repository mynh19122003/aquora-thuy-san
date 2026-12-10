// Trò chuyện: với AI (không cần đăng nhập) và nhắn tin với chuyên gia (cần đăng nhập, chuyên gia trả lời ở trang quản trị).
import { createHash, randomBytes } from "node:crypto";
import { createRouter } from "../http/router.js";
import { SPECIES } from "../catalog.js";
import { aiConfigured, askChat } from "../ai.js";
import { userFromRequest } from "../accounts.js";
import { store } from "../store.js";
import { getNutrition, nutritionContext } from "../nutrition.js";
import { getLibrary } from "../library.js";
import { relatedChatExperiences } from "../chat-experiences.js";
import { chatRedactor } from "../chat-privacy.js";
import { aiInfo, newId, clip } from "../http/common.js";
import { requireAdmin, requireUser } from "../http/auth.js";
import { createLimiter, LIMITS, tooMany } from "../http/rate-limit.js";

const router = createRouter();

// ---------- Trò chuyện với AI ----------
// Khách gửi kèm các tin trong màn chat. Khi bật trí nhớ, tài khoản dùng lịch sử từ máy chủ.
const MAX_HISTORY = 8;
const aiLimiter = createLimiter(LIMITS.chatAi);
const feedbackReasons = new Set(["incorrect", "unclear", "not_applicable"]);
const hashToken = (token) => createHash("sha256").update(token).digest("hex");

function chatAnswer(result, formatText = String) {
  if (typeof result.off_topic !== "boolean") throw new Error("AI chưa phân loại phạm vi câu hỏi.");
  if (result.off_topic) {
    return {
      answer: "Mình chỉ hỗ trợ về nuôi trồng thuỷ sản và app Tôm Cá Khoẻ. Bạn có thể hỏi mình về ao nuôi hoặc cách dùng app nhé.",
      tips: [],
      askExpert: false,
      off_topic: true,
    };
  }
  return {
    answer: formatText(result.answer || "").slice(0, 3000),
    tips: (Array.isArray(result.tips) ? result.tips : []).map((t) => formatText(t).slice(0, 300)).slice(0, 4),
    askExpert: Boolean(result.ask_expert),
    off_topic: false,
  };
}

/** Thư viện bệnh (rút gọn) + khẩu phần + cẩm nang của loài, làm dữ liệu tham khảo cho AI. */
export async function chatContext(species) {
  const { diseases } = await getLibrary();
  const own = species ? diseases.filter((d) => d.species.includes(species)) : diseases;
  const lib = (own.length ? own : diseases)
    .map(
      (d) =>
        `## ${d.name} (${d.severity || "chưa rõ mức độ"}; loài: ${d.species.map((x) => SPECIES[x] || x).join(", ")})\n` +
        `Dấu hiệu: ${(d.symptoms || []).join("; ")}\nXử lý ban đầu: ${(d.protocol || []).slice(0, 4).join("; ")}\n` +
        `Phòng bệnh: ${(d.prevention || []).slice(0, 3).join("; ")}`
    )
    .join("\n\n")
    .slice(0, 10_000);
  const nutri = nutritionContext(await getNutrition(), species);
  return `# Thư viện bệnh\n${lib}\n\n# Dinh dưỡng\n${nutri}`;
}

const cleanHistory = (v) =>
  (Array.isArray(v) ? v : [])
    .filter((m) => m && (m.role === "user" || m.role === "ai"))
    .map((m) => ({ role: m.role, text: String(m.text || "").replace(/\s+/g, " ").trim().slice(0, 800) }))
    .filter((m) => m.text)
    .slice(-MAX_HISTORY);

export async function personalChatContext(user) {
  if (!user?.id || user.mustChangePassword || user.chatMemory === false) return null;
  const userId = user.id;
  const [record, cases, chats] = await Promise.all([
    store.get("user-data", userId),
    store.find("leads", { userId, type: "chan-doan" }, { limit: 5 }),
    store.find("ai-chats", { userId, consentVersion: 1 }, { limit: 5 }),
  ]);
  const date = (value) => /^\d{4}-\d{2}-\d{2}/.exec(value || "")?.[0] || "không rõ";
  const percent = (confidence) => Number.isFinite(confidence) ? `${confidence}%` : "không rõ";
  const activePonds = (record?.data?.ponds || []).filter((p) => !p.deleted && !p.harvestedAt);
  const species = activePonds.find((p) => typeof p.species === "string" && Object.hasOwn(SPECIES, p.species))?.species;
  const ponds = activePonds.slice(0, 10).map((p) => [
      SPECIES[p.species] || "Loài chưa xác định",
      `ngày thả ${date(p.stockedAt)}`,
      Number.isFinite(p.density) && p.density > 0 ? `mật độ ${p.density} con/m²` : "chưa có mật độ",
      Number.isFinite(p.stocked) ? `số con thả ${p.stocked}` : "",
    ].filter(Boolean).join(", "));
  const diagnoses = cases.map((c) => {
    const result = c.diagnosis || {};
    const disease = result.name || ({
      healthy: "Chưa thấy dấu hiệu bệnh", unknown: "Chưa xác định được bệnh",
    })[result.disease_id] || result.disease_id;
    const lab = [clip(c.lab?.labelName, 150), clip(c.lab?.method, 60)].filter(Boolean);
    return `${date(c.createdAt)} · ${clip(disease, 150) || "chưa rõ"} · độ tin cậy ${percent(result.confidence)}` +
      (lab.length ? ` · Xét nghiệm: ${lab.join(", ")}` : "");
  });
  return {
    species,
    summary: [
      ponds.length ? `Ao đang nuôi:\n${ponds.join("\n")}` : "",
      diagnoses.length ? `Ca chẩn đoán gần đây:\n${diagnoses.join("\n")}` : "",
    ].filter(Boolean).join("\n\n").slice(0, 3200),
    history: chats.reverse().flatMap((c) => [
      { role: "user", text: clip(c.message, 400) },
      { role: "ai", text: clip(c.answer, 500) },
    ]).filter((m) => m.text),
  };
}

router.post("/api/chat/ai", async (req, res) => {
  const legacy = !Object.hasOwn(req.body ?? {}, "consent");
  const message = legacy
    ? String(req.body?.message || "").replace(/\s+/g, " ").trim().slice(0, 1000)
    : clip(req.body?.message, 1000).replace(/\s+/g, " ");
  const speciesOf = (id) => {
    if (typeof id !== "string") return "";
    if (Object.hasOwn(SPECIES, id)) return id;
    const label = id.normalize("NFC").trim().toLowerCase();
    return Object.keys(SPECIES).find((key) => SPECIES[key].toLowerCase() === label) || "";
  };
  const region = clip(req.body?.region, 100);
  if (message.length < 2) return res.status(400).json({ error: "Tin nhắn quá ngắn." });
  if (!aiConfigured()) return res.status(503).json({ error: "AI chưa được bật trên máy chủ. Vui lòng nhắn chuyên gia." });
  if (!legacy && req.body.consent !== true) {
    return res.status(403).json({ error: "Cần đồng ý lưu cuộc trò chuyện trước khi gửi." });
  }
  const wait = aiLimiter.hit(req.ip || "");
  if (wait) return res.set("Retry-After", String(wait)).status(429).json({ error: tooMany(wait) });
  try {
    // APK cũ gửi lịch sử trong phiên và cần mã câu trả lời để báo cáo nội dung AI.
    if (legacy) {
      const species = Object.hasOwn(SPECIES, req.body.species) ? req.body.species : "";
      const r = await askChat({
        history: cleanHistory(req.body.history), message, species, region, context: await chatContext(species),
      });
      const answer = chatAnswer(r);
      const user = answer.off_topic ? null : await userFromRequest(req);
      const id = newId();
      await store.add("ai-chats", {
        id, createdAt: new Date().toISOString(), ...answer, ai: aiInfo(r, "chat"),
        ...(answer.off_topic ? {} : { species, region, message, userId: user?.id || null }),
      });
      return res.json({ id, ...answer });
    }

    const species = speciesOf(req.body.species);
    const diagnosis = req.body?.diagnosis;
    const caseSpecies = speciesOf(diagnosis?.species);
    const user = await userFromRequest(req);
    if (req.get("authorization") && !user) {
      return res.status(401).json({ error: "Phiên đăng nhập đã hết hạn." });
    }
    const redact = chatRedactor(user?.name);
    const safeMessage = redact(message);
    const safeRegion = redact(region);
    const disease = clip(diagnosis?.disease, 160);
    const confidence = diagnosis?.confidence;
    const caseContext = disease && Number.isInteger(confidence) && confidence >= 0 && confidence <= 100
      ? `Loài: ${SPECIES[caseSpecies] || clip(diagnosis.species, 80) || "không rõ"}; kết quả nghi ngờ: ${disease}; độ tin cậy: ${confidence}%`
      : "";
    const memory = await personalChatContext(user);
    const chatSpecies = species || caseSpecies || memory?.species || "";
    const [experiences, context] = await Promise.all([
      relatedChatExperiences({ species: caseSpecies || chatSpecies, message: safeMessage, disease }),
      chatContext(chatSpecies),
    ]);
    const r = await askChat({
      history: (memory?.history ?? cleanHistory(req.body?.history)).map((m) => ({ ...m, text: redact(m.text) })),
      personalContext: redact(memory?.summary),
      message: safeMessage,
      region: safeRegion,
      species: chatSpecies,
      caseContext: redact(caseContext),
      experiences: redact(experiences),
      context: redact(context),
    });
    const answer = chatAnswer(r, redact);
    const id = newId();
    const feedbackToken = user ? "" : randomBytes(24).toString("hex");
    await store.add("ai-chats", {
      id, createdAt: new Date().toISOString(), ...answer, ai: aiInfo(r, "chat"),
      // Giữ mã kết quả cho tính năng báo cáo nội dung. Chỉ chat trong phạm vi được lưu vào trí nhớ.
      ...(answer.off_topic ? {} : {
        species: chatSpecies, region: safeRegion, message: safeMessage, consentVersion: 1,
        userId: user?.id || null,
        ...(feedbackToken ? { feedbackTokenHash: hashToken(feedbackToken) } : {}),
      }),
    });
    res.json({ id, ...answer, ...(feedbackToken ? { feedbackToken } : {}) });
  } catch (err) {
    if (err.busy) return res.status(503).json({ error: `${err.message} Bạn có thể nhắn chuyên gia.` });
    console.error("Trò chuyện AI lỗi:", err.message);
    res.status(502).json({ error: "AI đang bận, vui lòng thử lại sau ít phút hoặc nhắn chuyên gia." });
  }
});

router.post("/api/chat/ai/:id/feedback", async (req, res) => {
  const { vote, reason, note, feedbackToken } = req.body || {};
  if (!["up", "down"].includes(vote) || (vote === "down" && !feedbackReasons.has(reason))) {
    return res.status(400).json({ error: "Chọn đánh giá và lý do phù hợp." });
  }
  const user = await userFromRequest(req);
  const id = req.params.id;
  const tokenHash = typeof feedbackToken === "string" && /^[a-f0-9]{48}$/.test(feedbackToken)
    ? hashToken(feedbackToken) : null;
  const ownsReply = (item) => item?.consentVersion === 1 && item.off_topic !== true && (item.userId
    ? user?.id === item.userId
    : tokenHash !== null && tokenHash === item.feedbackTokenHash);
  if (!ownsReply(await store.get("ai-chats", id))) {
    return res.status(404).json({ error: "Không tìm thấy câu trả lời của bạn." });
  }
  const feedback = {
    at: new Date().toISOString(),
    ...(vote === "down" ? { reason, note: clip(note, 500) } : {}),
  };
  let owns = false;
  const found = await store.update("ai-chats", id, (item) => {
    owns = ownsReply(item);
    if (owns) {
      item.feedbackVote = vote;
      item.feedback = feedback;
    }
  });
  if (!found || !owns) return res.status(404).json({ error: "Không tìm thấy câu trả lời của bạn." });
  res.json({ ok: true });
});

// ---------- Nhắn tin với chuyên gia ----------
// Mỗi người dùng một cuộc trò chuyện (kind "expert-chats", id = userId). Giữ tối đa MAX_MESSAGES tin gần nhất.
const KIND = "expert-chats";
const MAX_MESSAGES = 300;
const userSendLimiter = createLimiter(LIMITS.expertChat);
const publicMessage = ({ id, from, text, at, by }) => ({ id, from, text, at, ...(from === "staff" ? { by: by || "Chuyên gia" } : {}) });
const summary = ({ messages, ...t }) => ({ ...t, count: messages.length });

async function append(user, message) {
  const now = message.at;
  const found = await store.update(KIND, user.id, (t) => {
    t.messages.push(message);
    if (t.messages.length > MAX_MESSAGES) t.messages.splice(0, t.messages.length - MAX_MESSAGES);
    t.updatedAt = now;
    t.lastText = message.text.slice(0, 120);
    t.lastFrom = message.from;
    if (message.from === "user") t.unreadStaff = true;
    else t.unreadUser = (t.unreadUser || 0) + 1;
    if (user.phone) t.phone = user.phone;
    if (user.name) t.name = user.name;
  });
  if (!found) {
    await store.add(KIND, {
      id: user.id,
      userId: user.id,
      phone: user.phone || "",
      name: user.name || "",
      createdAt: now,
      updatedAt: now,
      lastText: message.text.slice(0, 120),
      lastFrom: message.from,
      unreadStaff: message.from === "user",
      unreadUser: message.from === "staff" ? 1 : 0,
      messages: [message],
    });
  }
}

const textOf = (v) => String(v || "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, 2000);

router.get("/api/me/chat", requireUser, async (req, res) => {
  const t = await store.get(KIND, req.user.id);
  if (t?.unreadUser) await store.update(KIND, t.id, (x) => (x.unreadUser = 0));
  res.json({ messages: (t?.messages || []).map(publicMessage), unread: t?.unreadUser || 0 });
});

router.post("/api/me/chat", requireUser, async (req, res) => {
  const text = textOf(req.body?.text);
  if (!text) return res.status(400).json({ error: "Tin nhắn trống." });
  const wait = userSendLimiter.hit(req.user.id);
  if (wait) return res.set("Retry-After", String(wait)).status(429).json({ error: tooMany(wait) });
  const message = { id: newId(), from: "user", text, at: new Date().toISOString() };
  await append(req.user, message);
  const t = await store.get(KIND, req.user.id);
  res.status(201).json({ message: publicMessage(message), messages: t.messages.map(publicMessage) });
});

// ---------- Trang quản trị: chuyên gia đọc và trả lời ----------
router.get("/api/admin/chats", requireAdmin, async (_req, res) => {
  const threads = (await store.find(KIND, {}, { limit: 500 })).map(summary);
  threads.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  res.json({ threads, unread: threads.filter((t) => t.unreadStaff).length });
});

router.get("/api/admin/chats/:id", requireAdmin, async (req, res) => {
  const t = await store.get(KIND, req.params.id);
  if (!t) return res.status(404).json({ error: "Không tìm thấy cuộc trò chuyện." });
  if (t.unreadStaff) await store.update(KIND, t.id, (x) => (x.unreadStaff = false));
  res.json({ ...t, unreadStaff: false });
});

router.post("/api/admin/chats/:id", requireAdmin, async (req, res) => {
  const text = textOf(req.body?.text);
  if (!text) return res.status(400).json({ error: "Tin nhắn trống." });
  const t = await store.get(KIND, req.params.id);
  if (!t) return res.status(404).json({ error: "Không tìm thấy cuộc trò chuyện." });
  const by = String(req.admin?.name || "").trim().slice(0, 60) || "Chuyên gia";
  const message = { id: newId(), from: "staff", text, at: new Date().toISOString(), by, actor: req.actor };
  await append({ id: t.id }, message);
  await store.update(KIND, t.id, (x) => (x.unreadStaff = false));
  res.status(201).json(await store.get(KIND, t.id));
});

export default router;
