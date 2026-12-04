// Trò chuyện: với AI (không cần đăng nhập) và nhắn tin với chuyên gia (cần đăng nhập, chuyên gia trả lời ở trang quản trị).
import { createRouter } from "../http/router.js";
import { SPECIES } from "../catalog.js";
import { aiConfigured, askChat } from "../ai.js";
import { userFromRequest } from "../accounts.js";
import { store } from "../store.js";
import { getNutrition, nutritionContext } from "../nutrition.js";
import { getLibrary } from "../library.js";
import { aiInfo, newId, clip } from "../http/common.js";
import { requireAdmin, requireUser } from "../http/auth.js";
import { createLimiter, LIMITS, tooMany } from "../http/rate-limit.js";

const router = createRouter();

// ---------- Trò chuyện với AI ----------
// App giữ cuộc trò chuyện và gửi kèm vài lượt gần nhất; máy chủ chỉ lưu từng câu hỏi – trả lời để chuyên gia xem lại
// và để người dùng báo cáo nội dung AI.
const MAX_HISTORY = 8;
const aiLimiter = createLimiter(LIMITS.chatAi);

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

router.post("/api/chat/ai", async (req, res) => {
  const message = String(req.body?.message || "").replace(/\s+/g, " ").trim().slice(0, 1000);
  const species = SPECIES[req.body?.species] ? req.body.species : "";
  const region = clip(req.body?.region, 100);
  if (message.length < 2) return res.status(400).json({ error: "Tin nhắn quá ngắn." });
  if (!aiConfigured()) return res.status(503).json({ error: "AI chưa được bật trên máy chủ. Vui lòng nhắn chuyên gia." });
  const wait = aiLimiter.hit(req.ip || "");
  if (wait) return res.set("Retry-After", String(wait)).status(429).json({ error: tooMany(wait) });
  try {
    const r = await askChat({ history: cleanHistory(req.body?.history), message, species, region, context: await chatContext(species) });
    const answer = {
      answer: String(r.answer || "").slice(0, 3000),
      tips: (Array.isArray(r.tips) ? r.tips : []).map((t) => String(t).slice(0, 300)).slice(0, 4),
      askExpert: Boolean(r.ask_expert),
    };
    const user = await userFromRequest(req);
    const id = newId();
    await store.add("ai-chats", { id, createdAt: new Date().toISOString(), species, region, message, ...answer, userId: user?.id || null, ai: aiInfo(r, "chat") });
    res.json({ id, ...answer });
  } catch (err) {
    if (err.busy) return res.status(503).json({ error: `${err.message} Bạn có thể nhắn chuyên gia.` });
    console.error("Trò chuyện AI lỗi:", err.message);
    res.status(502).json({ error: "AI đang bận, vui lòng thử lại sau ít phút hoặc nhắn chuyên gia." });
  }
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
