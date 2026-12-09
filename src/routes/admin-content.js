// Quản trị nội dung: thư viện bệnh, ảnh minh hoạ, bộ ảnh, dinh dưỡng, kiến thức kỹ thuật viên.
// Khai báo TRƯỚC admin-cases: route PATCH /api/admin/knowledge/:id phải đứng trước PATCH chung /api/admin/:kind/:id.
import express from "express";
import { createRouter } from "../http/router.js";
import { SPECIES, GROUPS } from "../catalog.js";
import { GALLERIES, getLibrary, saveDisease, saveGallery, saveMedia, SEVERITIES } from "../library.js";
import { store } from "../store.js";
import { getNutrition, saveFeeding, saveGuide } from "../nutrition.js";
import { createNote, listNotes, updateNote } from "../knowledge.js";
import { listChatExperiences, saveChatExperience } from "../chat-experiences.js";
import { requireAdmin } from "../http/auth.js";
import { upload } from "../http/common.js";

const router = createRouter();

// ---------- Thư viện bệnh và ảnh minh hoạ (chuyên gia tự sửa) ----------
router.get("/api/admin/library", requireAdmin, async (_req, res) => {
  const lib = await getLibrary({ includeHidden: true });
  res.json({ diseases: lib.diseases, galleries: lib.galleries, galleryNames: GALLERIES, species: SPECIES, groups: GROUPS, severities: SEVERITIES });
});

router.post("/api/admin/library", requireAdmin, async (req, res) => {
  const r = await saveDisease(null, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json({ ok: true, id: r.id });
});

router.put("/api/admin/library/:id", requireAdmin, async (req, res) => {
  const r = await saveDisease(req.params.id, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json({ ok: true, id: r.id });
});

router.post("/api/admin/media", requireAdmin, upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Chọn ảnh JPG, PNG hoặc WebP (tối đa 4 MB)." });
  const r = await saveMedia(req.file.buffer);
  r.error ? res.status(400).json({ error: r.error }) : res.json({ ok: true, file: r.file });
});

router.put("/api/admin/galleries/:id", requireAdmin, async (req, res) => {
  const r = await saveGallery(req.params.id, req.body?.items, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json({ ok: true });
});

// ---------- Dinh dưỡng (chuyên gia sửa bảng khẩu phần, cẩm nang; xem câu hỏi người nuôi gửi AI) ----------
router.get("/api/admin/nutrition", requireAdmin, async (_req, res) => {
  const n = await getNutrition({ includeHidden: true });
  res.json({ ...n, species: SPECIES });
});

router.put("/api/admin/nutrition/feeding/:species", requireAdmin, async (req, res) => {
  const r = await saveFeeding(req.params.species, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

router.post("/api/admin/nutrition/guides", requireAdmin, async (req, res) => {
  const r = await saveGuide(null, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

router.put("/api/admin/nutrition/guides/:id", requireAdmin, async (req, res) => {
  const r = await saveGuide(req.params.id, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

router.get("/api/admin/nutrition/questions", requireAdmin, async (_req, res) =>
  res.json(await store.find("nutrition-questions", {}, { limit: 300 }))
);

// Kiến thức kỹ thuật viên: nhập nháp, sửa, xuất bản / gỡ. Phải khai báo trước route PATCH chung bên dưới.
router.get("/api/admin/knowledge", requireAdmin, async (_req, res) => res.json(await listNotes()));

router.post("/api/admin/knowledge", requireAdmin, async (req, res) => {
  const { error, note } = await createNote({ ...req.body, author: req.admin.legacy ? req.body?.author : req.actor });
  error ? res.status(400).json({ error }) : res.json({ ok: true, note });
});

router.patch("/api/admin/knowledge/:id", requireAdmin, async (req, res) => {
  const { error, notFound } = await updateNote(req.params.id, req.body);
  if (notFound) return res.status(404).json({ error });
  error ? res.status(400).json({ error }) : res.json({ ok: true });
});

// Kinh nghiệm hỏi đáp: quản trị viên có thể lưu nháp, duyệt, sửa hoặc ẩn.
router.get("/api/admin/chat-experiences", requireAdmin, async (_req, res) => res.json(await listChatExperiences()));

router.post("/api/admin/chat-experiences", requireAdmin, async (req, res) => {
  const result = await saveChatExperience(null, req.body, req.admin);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.status(201).json(result);
});

router.patch("/api/admin/chat-experiences/:id", requireAdmin, async (req, res) => {
  const result = await saveChatExperience(req.params.id, req.body, req.admin);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json(result);
});

export default router;
