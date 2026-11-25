// Tài khoản người dùng app: đăng ký, đăng nhập, ca và ảnh của chính mình.
import express from "express";
import path from "node:path";
import { login, logout, register } from "../accounts.js";
import { store } from "../store.js";
import { requireUser } from "../http/auth.js";
import { LIMITS, limitByIp } from "../http/rate-limit.js";

const router = express.Router();

// ---------- Tài khoản người dùng ----------
router.post("/api/auth/register", limitByIp("register", LIMITS.register), async (req, res) => {
  const r = await register(req.body || {});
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

/** Các ca người dùng đã gửi KHI ĐĂNG NHẬP, kèm kết quả AI và kết quả xét nghiệm (nếu có). */
router.get("/api/me/cases", requireUser, async (req, res) => {
  const mine = (await store.find("leads", { userId: req.user.id }, { limit: 500 })).filter((l) => l.type !== "tu-van");
  res.json(
    mine.map((l) => ({
      id: l.id,
      createdAt: l.createdAt,
      type: l.type,
      species: l.species || "",
      description: l.description || "",
      image: l.image ? `/api/me/uploads/${l.image}` : null,
      ai: l.diagnosis ? { name: l.diagnosis.name || l.diagnosis.disease_id || "", confidence: l.diagnosis.confidence ?? null } : null,
      lab: l.lab ? { labelName: l.lab.labelName, method: l.lab.method || "", note: l.lab.note || "", at: l.lab.at } : null,
    }))
  );
});

/** Ảnh của chính người dùng; ảnh của người khác trả 404 (không tiết lộ là có tồn tại). */
router.get("/api/me/uploads/:file", requireUser, async (req, res) => {
  const file = path.basename(req.params.file);
  const owns = await store.findOne("leads", { image: file, userId: req.user.id });
  const img = owns ? await store.getImage(file) : null;
  if (!img) return res.status(404).end();
  res.set("Cache-Control", "private, max-age=3600").type(img.mime).send(img.buffer);
});

export default router;
