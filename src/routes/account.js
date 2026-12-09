// Tài khoản người dùng app: đăng ký, đăng nhập, ca và ảnh của chính mình.
import express from "express";
import { createRouter } from "../http/router.js";
import path from "node:path";
import { changePassword, deleteAccount, isDemoAccount, login, logout, normalizePhone, PHONE_RE, phoneRegistered, register, resetPasswordByPhone } from "../accounts.js";
import { otpProvider, PURPOSES, sendOtp, verifyOtp } from "../otp.js";
import { store } from "../store.js";
import { requireUser } from "../http/auth.js";
import { LIMITS, limitByIp } from "../http/rate-limit.js";
import { cleanUserData, mergeUserData } from "../user-data.js";

const router = createRouter();

/** Mọi ảnh của một ca (ca cũ chỉ có trường image, ca mới có images). */
const imagesOf = (l) => [...new Set([...(l.images || []), l.image].filter(Boolean))];

// ---------- Tài khoản người dùng ----------
/**
 * Gửi mã OTP tới số điện thoại. purpose "register": số chưa có tài khoản; "reset" (quên mật khẩu): số đã có.
 * Trả { ok, resendIn, expiresIn, demoCode? } (giây).
 */
router.post("/api/auth/otp", limitByIp("otp", LIMITS.otp), async (req, res) => {
  const phone = normalizePhone(req.body?.phone);
  const purpose = String(req.body?.purpose || "");
  if (!PURPOSES.has(purpose)) return res.status(400).json({ error: "Yêu cầu không hợp lệ." });
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  if (otpProvider() === "demo") {
    const allowed = (process.env.OTP_DEMO_PHONES || "").split(",").map(normalizePhone);
    if ((process.env.NODE_ENV === "production" || process.env.OTP_DEMO_PHONES) && !allowed.includes(phone))
      return res.status(403).json({ error: "Số điện thoại này chưa được bật chế độ thử nghiệm." });
    if (purpose === "reset" && !await isDemoAccount(phone))
      return res.status(403).json({ error: "Chỉ tài khoản thử tạo bằng mã giả lập mới đặt lại được mật khẩu ở chế độ này." });
  }
  const has = await phoneRegistered(phone);
  if (purpose === "register" && has) return res.status(400).json({ error: "Số điện thoại này đã có tài khoản. Vui lòng đăng nhập." });
  if (purpose === "reset" && !has) return res.status(400).json({ error: "Số này chưa có tài khoản. Vui lòng đăng ký." });
  const r = await sendOtp(phone, purpose);
  if (r.error) {
    if (r.retryAfter) res.set("Retry-After", String(r.retryAfter));
    return res.status(r.status || 400).json({ error: r.error });
  }
  if (r.demoCode) res.set("Cache-Control", "no-store");
  res.json({ ok: true, ...r });
});

/** Đăng ký: cần mã OTP đã gửi tới số điện thoại (trường otp). */
router.post("/api/auth/register", limitByIp("register", LIMITS.register), async (req, res) => {
  const body = req.body || {};
  const phone = normalizePhone(body.phone);
  // Kiểm tra mật khẩu trước để không làm mất mã OTP vì lỗi nhập mật khẩu.
  if (typeof body.password !== "string" || body.password.length < 6) return res.status(400).json({ error: "Mật khẩu cần ít nhất 6 ký tự." });
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  const v = await verifyOtp(phone, "register", body.otp);
  if (v.error) return res.status(400).json({ error: v.error, otp: true });
  const r = await register({ phone, password: body.password, name: body.name, demo: v.demo === true });
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

/** Quên mật khẩu: đặt mật khẩu mới bằng mã OTP; đăng xuất mọi máy cũ, trả phiên mới. */
router.post("/api/auth/reset", limitByIp("reset", LIMITS.reset), async (req, res) => {
  const phone = normalizePhone(req.body?.phone);
  const password = req.body?.password;
  if (typeof password !== "string" || password.length < 6) return res.status(400).json({ error: "Mật khẩu cần ít nhất 6 ký tự." });
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  const v = await verifyOtp(phone, "reset", req.body?.otp);
  if (v.error) return res.status(400).json({ error: v.error, otp: true });
  const r = await resetPasswordByPhone(phone, password, { demo: v.demo === true });
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

router.post("/api/auth/login", limitByIp("login", LIMITS.login), async (req, res) => {
  const r = await login(req.body || {});
  r.error ? res.status(r.locked ? 429 : 401).json({ error: r.error }) : res.json(r);
});

router.post("/api/auth/logout", async (req, res) => {
  await logout(req);
  res.json({ ok: true });
});

router.get("/api/me", requireUser, (req, res) => res.json({ user: req.user }));

router.post("/api/me/chat-memory", requireUser, async (req, res) => {
  const enabled = req.body?.enabled;
  if (typeof enabled !== "boolean") return res.status(400).json({ error: "Cài đặt trí nhớ không hợp lệ." });
  const found = await store.update("users", req.user.id, (u) => { u.chatMemory = enabled; });
  if (!found) return res.status(401).json({ error: "Vui lòng đăng nhập." });
  res.json({ user: { ...req.user, chatMemory: enabled } });
});

/** Tự đổi mật khẩu (cần mật khẩu hiện tại; sai nhiều lần bị khoá như đăng nhập). Các máy khác bị đăng xuất. */
router.post("/api/me/password", requireUser, async (req, res) => {
  const r = await changePassword(req.user.id, req.body?.current, req.body?.password);
  r.error ? res.status(r.locked ? 429 : 400).json({ error: r.error }) : res.json(r);
});

/**
 * Xoá tài khoản (App Store / Google Play bắt buộc có trong app). Cần đúng mật khẩu. Xoá tài khoản, phiên đăng nhập,
 * mọi ca đã gửi khi đăng nhập cùng ảnh của các ca đó; câu hỏi dinh dưỡng được bỏ liên kết với tài khoản.
 */
router.post("/api/me/delete", requireUser, async (req, res) => {
  const userId = req.user.id;
  const r = await deleteAccount(userId, req.body?.password);
  if (r.error) return res.status(r.locked ? 429 : 400).json({ error: r.error });
  let cases = 0;
  for (const lead of await store.find("leads", { userId })) {
    for (const f of imagesOf(lead)) await store.removeImage(f);
    await store.remove("leads", lead.id);
    cases++;
  }
  for (const q of await store.find("nutrition-questions", { userId })) await store.update("nutrition-questions", q.id, (x) => (x.userId = null));
  await store.remove("user-data", userId); // ao, nhật ký, lịch sử đã đồng bộ
  await store.remove("expert-chats", userId); // tin nhắn với chuyên gia
  for (const q of await store.find("ai-chats", { userId })) await store.update("ai-chats", q.id, (x) => (x.userId = null));
  res.json({ ok: true, deletedCases: cases });
});

// ---------- Đồng bộ ao, nhật ký cho ăn, lịch sử giữa các máy (src/user-data.js) ----------
const emptyData = { ponds: [], history: [], historyDeleted: [] };

router.get("/api/me/sync", requireUser, async (req, res) => {
  const doc = await store.get("user-data", req.user.id);
  res.json({ ...(doc?.data || emptyData), syncedAt: doc?.updatedAt || null });
});

/** Máy gửi toàn bộ dữ liệu đang có; máy chủ gộp với bản đã lưu và trả bản gộp (máy thay dữ liệu của mình bằng bản này). */
router.post("/api/me/sync", requireUser, async (req, res) => {
  const incoming = cleanUserData(req.body);
  const now = new Date().toISOString();
  let merged;
  const found = await store.update("user-data", req.user.id, (doc) => {
    merged = mergeUserData(doc.data || emptyData, incoming);
    doc.data = merged;
    doc.updatedAt = now;
  });
  if (!found) {
    merged = mergeUserData(emptyData, incoming);
    await store
      .add("user-data", { id: req.user.id, createdAt: now, updatedAt: now, data: merged })
      .catch(async () => {
        // Hai máy đồng bộ lần đầu cùng lúc: bản sau gộp vào bản vừa tạo.
        await store.update("user-data", req.user.id, (doc) => {
          merged = mergeUserData(doc.data || emptyData, incoming);
          doc.data = merged;
          doc.updatedAt = now;
        });
      });
  }
  res.json({ ...merged, syncedAt: now });
});

/**
 * Các ca và yêu cầu chuyên gia người dùng đã gửi KHI ĐĂNG NHẬP: kết quả AI, kết quả xét nghiệm, trạng thái xử lý và
 * lời nhắn của chuyên gia (trường reply; KHÔNG trả ghi chú nội bộ "note" của nhân viên).
 */
/** Tên kết quả AI cho người nuôi: mã đặc biệt (unknown, healthy) đổi sang câu tiếng Việt, không hiện mã thô. */
function aiNameOf(d) {
  if (d.name) return d.name;
  if (d.disease_id === "healthy") return "Chưa thấy dấu hiệu bệnh";
  if (d.disease_id === "unknown") return "Chưa xác định được bệnh";
  return d.disease_id || "";
}

router.get("/api/me/cases", requireUser, async (req, res) => {
  const mine = await store.find("leads", { userId: req.user.id }, { limit: 500 });
  res.json(
    mine.map((l) => ({
      id: l.id,
      createdAt: l.createdAt,
      type: l.type,
      species: l.species || "",
      description: l.description || "",
      image: l.image ? `/api/me/uploads/${l.image}` : null,
      images: imagesOf(l).map((f) => `/api/me/uploads/${f}`),
      ai: l.diagnosis ? { name: aiNameOf(l.diagnosis), confidence: l.diagnosis.confidence ?? null } : null,
      lab: l.lab ? { labelName: l.lab.labelName, method: l.lab.method || "", note: l.lab.note || "", at: l.lab.at } : null,
      status: l.status || "moi",
      caseId: l.caseId || null,
      reply: l.reply?.text ? { text: l.reply.text, at: l.reply.at } : null,
      updatedAt: l.updatedAt || null,
    }))
  );
});

/** Ảnh của chính người dùng; ảnh của người khác trả 404 (không tiết lộ là có tồn tại). */
router.get("/api/me/uploads/:file", requireUser, async (req, res) => {
  const file = path.basename(req.params.file);
  const owns = (await store.find("leads", { userId: req.user.id }, { limit: 1000 })).some((l) => imagesOf(l).includes(file));
  const img = owns ? await store.getImage(file) : null;
  if (!img) return res.status(404).end();
  res.set("Cache-Control", "private, max-age=3600").type(img.mime).send(img.buffer);
});

export default router;
