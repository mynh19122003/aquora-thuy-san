// Ca của người nuôi: chẩn đoán bệnh qua ảnh / mô tả, chẩn đoán nước ao, yêu cầu chuyên gia gọi lại.
import express from "express";
import Anthropic from "@anthropic-ai/sdk";
import { productById } from "../catalog.js";
import { getLibrary, publicDisease } from "../library.js";
import { aiConfigured, diagnose, diagnoseDemo, diseasesForPrompt, diagnoseWater, diagnoseWaterDemo, normalizeWaterResult } from "../ai.js";
import { userFromRequest } from "../accounts.js";
import { store } from "../store.js";
import { prepareImage } from "../images.js";
import { promptSection, publishedByDisease } from "../knowledge.js";
import { createLimiter, LIMITS, limitByIp, tooMany } from "../http/rate-limit.js";
import { aiInfo, clip, logEntry, newId, normalizePhone, PHONE_RE, upload } from "../http/common.js";

const router = express.Router();

// Chẩn đoán gọi AI và lưu ảnh: giới hạn theo IP (rộng) và theo số điện thoại (chặt hơn).
const diagnoseIp = limitByIp("diagnose", LIMITS.diagnoseIp);
const phoneLimiter = createLimiter(LIMITS.diagnosePhone);
function phoneAllowed(phone, res) {
  const wait = phoneLimiter.hit(phone);
  if (wait) res.set("Retry-After", String(wait)).status(429).json({ error: tooMany(wait) });
  return !wait;
}

router.post("/api/water/diagnose", diagnoseIp, upload.single("image"), async (req, res) => {
  const phone = normalizePhone(req.body.phone);
  const { name = "", species = "", params = "" } = req.body;
  const region = clip(req.body.region, 120);
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  if (!phoneAllowed(phone, res)) return;
  if (!req.file) return res.status(400).json({ error: "Vui lòng chụp hoặc chọn ảnh nước ao / que test." });

  const pic = await prepareImage(req.file.buffer);
  if (pic.error) return res.status(400).json({ error: pic.error });
  const id = newId();
  const imageFile = `${id}.${pic.ext}`;
  await store.saveImage(imageFile, pic.buffer, pic.mime);

  let result;
  try {
    result = aiConfigured()
      ? await diagnoseWater({
          image: pic.ai,
          species,
          params: String(params).slice(0, 500),
          region,
        })
      : diagnoseWaterDemo();
  } catch (err) {
    if (err.busy) console.warn("AI bận / hết lượt:", err.message);
    else console.error("AI water error:", err.status || "", err.message);
    result = { ...diagnoseWaterDemo(), aiError: true };
  }
  const ai = { ...aiInfo(result, "water"), result };
  result = normalizeWaterResult(result);
  const notWater = result.image_type === "khac";
  const user = await userFromRequest(req);

  await store.add("leads", {
    id,
    createdAt: new Date().toISOString(),
    type: "nuoc",
    name: String(name).slice(0, 100),
    phone,
    species,
    description: `Ảnh nước ao. Số đo: ${String(params).slice(0, 500) || "không có"}`,
    region,
    image: imageFile,
    diagnosis: { name: notWater ? "Ảnh không phải nước ao" : `Ảnh nước ao: ${{ ok: "tốt", warn: "cần theo dõi", bad: "cần xử lý" }[result.status] || "chưa rõ"}`, confidence: result.confidence },
    status: "moi",
    note: "",
    userId: user?.id || null,
    ai,
    log: [logEntry("AI", "ket-qua-ai", `${ai.model} · ${notWater ? "ảnh không phải nước ao" : result.status} · ${result.confidence}%`)],
  });

  const recommended = (result.product_ids || []).map((pid) => productById[pid]).filter(Boolean);
  res.json({ id, result, products: recommended });
});

router.post("/api/diagnose", diagnoseIp, upload.single("image"), async (req, res) => {
  const phone = normalizePhone(req.body.phone);
  const { name = "", description = "", species = "", pondInfo = "" } = req.body;
  const region = clip(req.body.region, 120);
  const speciesOther = clip(req.body.speciesOther, 80);

  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  if (!phoneAllowed(phone, res)) return;
  if (!req.file && description.trim().length < 10)
    return res.status(400).json({ error: "Vui lòng tải ảnh hoặc mô tả tình trạng (ít nhất 10 ký tự)." });

  const pic = req.file ? await prepareImage(req.file.buffer) : null;
  if (pic?.error) return res.status(400).json({ error: pic.error });
  const id = newId();
  let imageFile = null;
  if (pic) {
    imageFile = `${id}.${pic.ext}`;
    await store.saveImage(imageFile, pic.buffer, pic.mime);
  }

  const user = await userFromRequest(req);
  const lib = await getLibrary();
  const notes = await publishedByDisease();
  let result;
  try {
    result = aiConfigured()
      ? await diagnose({
          image: pic?.ai,
          description: description.slice(0, 2000),
          species,
          pondInfo: pondInfo.slice(0, 500),
          region,
          speciesOther,
          // Chỉ kinh nghiệm của các bệnh đưa vào lời nhắc (cùng loài), cho lời nhắc ngắn gọn.
          notesText: promptSection(
            new Map([...notes].filter(([id]) => diseasesForPrompt(lib.diseases, species).some((d) => d.id === id)))
          ),
          diseases: lib.diseases,
        })
      : diagnoseDemo({ description, species, hasImage: Boolean(req.file), diseases: lib.diseases });
  } catch (err) {
    if (err.busy) console.warn("AI bận / hết lượt:", err.message);
    else if (err instanceof Anthropic.RateLimitError) console.error("AI rate limited");
    else if (err instanceof Anthropic.APIError) console.error("AI API error:", err.status, err.message);
    else console.error("AI error:", err);
    result = { ...diagnoseDemo({ description, species, hasImage: Boolean(req.file), diseases: lib.diseases }), aiError: true };
  }

  const baseDisease = lib.diseaseById[result.disease_id] || null;
  const disease = baseDisease && { ...publicDisease(baseDisease), advisorNotes: notes.get(baseDisease.id) || [] };
  const recommended = disease ? disease.productIds.map((pid) => productById[pid]).filter(Boolean) : [];
  const ai = { ...aiInfo(result, "diagnose"), knowledgeIds: [...notes.values()].flat().map((n) => n.id), result };

  await store.add("leads", {
      id,
      createdAt: new Date().toISOString(),
      type: "chan-doan",
      name: String(name).slice(0, 100),
      phone,
      species,
      speciesOther,
      region,
      description: description.slice(0, 2000),
      pondInfo: pondInfo.slice(0, 500),
      image: imageFile,
      diagnosis: { disease_id: result.disease_id, name: disease?.name || null, confidence: result.confidence },
      status: "moi",
      note: "",
      userId: user?.id || null,
      ai,
      log: [logEntry("AI", "ket-qua-ai", `${ai.model} · ${disease?.name || result.disease_id} · ${result.confidence}%`)],
  });

  res.json({ id, result, disease, products: recommended });
});

router.post("/api/contact", limitByIp("contact", LIMITS.contact), async (req, res) => {
  const phone = normalizePhone(req.body.phone);
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  await store.add("leads", {
      id: newId(),
      createdAt: new Date().toISOString(),
      type: "tu-van",
      name: String(req.body.name || "").slice(0, 100),
      phone,
      description: String(req.body.message || "").slice(0, 2000),
      caseId: String(req.body.caseId || "").replace(/[^a-z0-9]/gi, "").slice(0, 40) || null,
      region: clip(req.body.region, 120),
      status: "moi",
      note: "",
      userId: (await userFromRequest(req))?.id || null,
      log: [logEntry("Người dùng", "yeu-cau-chuyen-gia", String(req.body.caseId || ""))],
  });
  res.json({ ok: true });
});

export default router;
