// Ca của người nuôi: chẩn đoán bệnh qua ảnh / mô tả, chẩn đoán nước ao, yêu cầu chuyên gia gọi lại.
import express from "express";
import { createHash } from "node:crypto";
import { createRouter } from "../http/router.js";
import Anthropic from "@anthropic-ai/sdk";
import { productById } from "../catalog.js";
import { getLibrary, publicDisease } from "../library.js";
import { aiConfigured, diagnose, diagnoseDemo, diagnoseWater, diagnoseWaterDemo, normalizeWaterResult, PROMPT_VERSION } from "../ai.js";
import { userFromRequest } from "../accounts.js";
import { store } from "../store.js";
import { prepareImage } from "../images.js";
import { publishedByDisease } from "../knowledge.js";
import { createLimiter, LIMITS, limitByIp, tooMany } from "../http/rate-limit.js";
import { aiInfo, clip, EXTRA_LABELS, logEntry, newId, normalizePhone, PHONE_RE, upload } from "../http/common.js";

const router = createRouter();

// Chẩn đoán gọi AI và lưu ảnh: giới hạn theo IP (rộng) và theo số điện thoại (chặt hơn).
const diagnoseIp = limitByIp("diagnose", LIMITS.diagnoseIp);
const phoneLimiter = createLimiter(LIMITS.diagnosePhone);
function phoneAllowed(phone, res) {
  const wait = phoneLimiter.hit(phone);
  if (wait) res.set("Retry-After", String(wait)).status(429).json({ error: tooMany(wait) });
  return !wait;
}

/**
 * Người nuôi đánh dấu "Cho phép dùng ảnh để cải thiện AI" khi gửi (mặc định KHÔNG). Chỉ ca có đồng ý mới được chuyên
 * gia đưa vào kho dữ liệu AI.
 */
const consentOf = (body) => ["1", "true", "on", "yes"].includes(String(body?.trainConsent || "").toLowerCase());

router.post("/api/water/diagnose", diagnoseIp, upload.single("image"), async (req, res) => {
  const body = req.body || {};
  const phone = normalizePhone(body.phone);
  const [name, species, params] = [clip(body.name, 100), clip(body.species, 40), clip(body.params, 500)];
  const region = clip(body.region, 120);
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
          params,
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
    name,
    phone,
    species,
    description: `Ảnh nước ao. Số đo: ${params || "không có"}`,
    region,
    image: imageFile,
    trainConsent: consentOf(req.body),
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

/** Tối đa 4 ảnh mỗi ca (các góc: toàn thân, mang, gan tuỵ, phân). Trường "image" (1 ảnh) giữ cho app bản cũ. */
const MAX_CASE_IMAGES = 4;
const caseUpload = upload.fields([
  { name: "images", maxCount: MAX_CASE_IMAGES },
  { name: "image", maxCount: 1 },
]);

const OUTSIDE_CATALOG_NOTICE = "Chưa có trong thư viện — nhận định tham khảo của AI, cần chuyên gia xác nhận";
const DIAGNOSIS_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;
const pendingDiagnoses = new Map();

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
function fingerprintOf(files, description, species) {
  const input = files.length
    ? files.map(({ buffer }) => sha256(buffer)).sort()
    : description.normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");
  return sha256(JSON.stringify([species, input]));
}

// Ca gửi đồng thời trong cùng tiến trình chờ ca đầu lưu kết quả, sau đó tra kho lại.
async function withDiagnosisFingerprint(fingerprint, fn) {
  while (pendingDiagnoses.has(fingerprint)) await pendingDiagnoses.get(fingerprint);
  let finish;
  pendingDiagnoses.set(fingerprint, new Promise((resolve) => { finish = resolve; }));
  try {
    return await fn();
  } finally {
    pendingDiagnoses.delete(fingerprint);
    finish();
  }
}

async function findPreviousDiagnosis(fingerprint, promptVersion, lib) {
  const cutoff = Date.now() - DIAGNOSIS_MAX_AGE_MS;
  const cases = await store.find("leads", { diagnosisFingerprint: fingerprint });
  let previousAI, expert;
  for (const { ai, lab } of cases) {
    if (ai?.promptVersion !== promptVersion || !(Date.parse(ai.at) >= cutoff)) continue;
    const label = lab?.label;
    const disease = Object.hasOwn(lib.diseaseById, label) && lib.diseaseById[label];
    const expertName = disease?.name || (Object.hasOwn(EXTRA_LABELS, label) && EXTRA_LABELS[label]);
    if (expertName && Date.parse(lab.at) >= cutoff && (!expert || lab.at > expert.at)) {
      expert = {
        provider: null,
        model: "chuyen-gia",
        expertLabel: expertName,
        promptVersion,
        at: lab.at,
        result: {
          species: ai.result?.species || "",
          disease_id: disease || label === "healthy" ? label : "unknown",
          confidence: 100,
          summary: `Kết quả đã được chuyên gia xác nhận: ${expertName}.`,
          observed_signs: [],
          differentials: [],
          image_quality: ai.result?.image_quality || "",
          needs_lab_test: false,
          immediate_actions: [],
          photo_tips: "",
        },
      };
    }
    const result = ai.result;
    if (!result || !ai.provider || ai.provider === "demo" || result.demo || result.aiError || result.image_quality === "kem") continue;
    const valid = Object.hasOwn(lib.diseaseById, result.disease_id)
      || result.disease_id === "healthy"
      || (result.disease_id === "unknown" && result.outside_catalog);
    if (valid && (!previousAI || ai.at > previousAI.at)) previousAI = ai;
  }
  return expert || previousAI;
}

/** Phản hồi chẩn đoán từ kết quả AI đã có (dùng cả khi trả lại ca đã xử lý cho yêu cầu gửi lặp). */
async function diagnoseResponse(id, result, lib, notes) {
  const baseDisease = lib.diseaseById[result.disease_id] || null;
  const disease = baseDisease && { ...publicDisease(baseDisease), advisorNotes: notes.get(baseDisease.id) || [] };
  const products = disease ? disease.productIds.map((pid) => productById[pid]).filter(Boolean) : [];
  return {
    id, result, disease, products,
    ...(result.outside_catalog ? { outside_catalog_notice: OUTSIDE_CATALOG_NOTICE } : {}),
  };
}

router.post("/api/diagnose", diagnoseIp, caseUpload, async (req, res) => {
  const body = req.body || {};
  const phone = normalizePhone(body.phone);
  // Ép mọi trường về chuỗi có giới hạn: gửi kiểu lạ (số, mảng) không làm lỗi máy chủ, không phình kho dữ liệu.
  const [name, description, species, pondInfo] = [clip(body.name, 100), clip(body.description, 2000), clip(body.species, 40), clip(body.pondInfo, 1500)];
  const region = clip(body.region, 120);
  const speciesOther = clip(body.speciesOther, 80);
  // Mã yêu cầu do app tạo: ca gửi lại từ hàng chờ (mất mạng) mà máy chủ đã xử lý rồi thì trả lại kết quả cũ,
  // không tạo ca trùng và không tốn thêm lượt AI.
  const clientRef = /^[A-Za-z0-9_-]{8,64}$/.test(String(body.clientRef || "")) ? String(body.clientRef) : null;
  const files = [...(req.files?.images || []), ...(req.files?.image || [])].slice(0, MAX_CASE_IMAGES);

  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  const lib = await getLibrary();
  const notes = await publishedByDisease();
  if (clientRef) {
    const done = await store.findOne("leads", { clientRef, phone });
    if (done?.ai?.result) return res.json(await diagnoseResponse(done.id, done.ai.result, lib, notes));
  }
  if (!phoneAllowed(phone, res)) return;
  if (!files.length && description.trim().length < 10)
    return res.status(400).json({ error: "Vui lòng tải ảnh hoặc mô tả tình trạng (ít nhất 10 ký tự)." });

  const pics = [];
  for (const f of files) {
    const pic = await prepareImage(f.buffer);
    if (pic.error) return res.status(400).json({ error: pic.error });
    pics.push(pic);
  }
  const diagnosisFingerprint = fingerprintOf(files, description, species);
  return withDiagnosisFingerprint(diagnosisFingerprint, async () => {
    if (clientRef) {
      const done = await store.findOne("leads", { clientRef, phone });
      if (done?.ai?.result) return res.json(await diagnoseResponse(done.id, done.ai.result, lib, notes));
    }
    const promptVersion = PROMPT_VERSION.diagnose;
    const previous = await findPreviousDiagnosis(diagnosisFingerprint, promptVersion, lib);
    const id = newId();
    const imageFiles = [];
    for (const [i, pic] of pics.entries()) {
      const file = i === 0 ? `${id}.${pic.ext}` : `${id}-${i + 1}.${pic.ext}`;
      await store.saveImage(file, pic.buffer, pic.mime);
      imageFiles.push(file);
    }

    const user = await userFromRequest(req);
    let ai = previous;
    if (!ai) {
      let result;
      const demo = () => diagnoseDemo({ description, species, hasImage: pics.length > 0, diseases: lib.diseases });
      try {
        result = aiConfigured()
          ? await diagnose({
              images: pics.map((p) => p.ai),
              description,
              species,
              pondInfo,
              region,
              speciesOther,
              notesByDisease: notes,
              diseases: lib.diseases,
            })
          : demo();
      } catch (err) {
        if (err.busy) console.warn("AI bận / hết lượt:", err.message);
        else if (err instanceof Anthropic.RateLimitError) console.error("AI rate limited");
        else if (err instanceof Anthropic.APIError) console.error("AI API error:", err.status, err.message);
        else console.error("AI error:", err);
        result = { ...demo(), aiError: true };
      }
      ai = { ...aiInfo(result, "diagnose"), promptVersion, knowledgeIds: [...notes.values()].flat().map((n) => n.id), result };
    }

    const { result } = ai;
    const response = await diagnoseResponse(id, result, lib, notes);
    const detail = `${ai.model} · ${response.disease?.name || result.disease_id} · ${result.confidence}%${imageFiles.length > 1 ? ` · ${imageFiles.length} ảnh` : ""}`;
    await store.add("leads", {
      id,
      createdAt: new Date().toISOString(),
      type: "chan-doan",
      name,
      phone,
      species,
      speciesOther,
      region,
      description,
      pondInfo,
      image: imageFiles[0] || null, // ảnh đầu (kho dữ liệu, app bản cũ dùng)
      images: imageFiles,
      clientRef,
      diagnosisFingerprint,
      trainConsent: consentOf(req.body),
      diagnosis: { disease_id: result.disease_id, name: response.disease?.name || ai.expertLabel || null, confidence: result.confidence },
      ...(result.outside_catalog ? { hasOutsideCatalog: true } : {}),
      status: "moi",
      note: "",
      userId: user?.id || null,
      ai,
      log: [logEntry("AI", "ket-qua-ai", previous ? `dùng lại kết quả đã có · ${detail}` : detail)],
    });

    res.json(response);
  });
});

router.post("/api/contact", limitByIp("contact", LIMITS.contact), async (req, res) => {
  const body = req.body || {};
  const phone = normalizePhone(body.phone);
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  await store.add("leads", {
      id: newId(),
      createdAt: new Date().toISOString(),
      type: "tu-van",
      name: clip(body.name, 100),
      phone,
      description: clip(body.message, 2000),
      caseId: String(body.caseId || "").replace(/[^a-z0-9]/gi, "").slice(0, 40) || null,
      region: clip(body.region, 120),
      status: "moi",
      note: "",
      userId: (await userFromRequest(req))?.id || null,
      log: [logEntry("Người dùng", "yeu-cau-chuyen-gia", clip(body.caseId, 40))],
  });
  res.json({ ok: true });
});

export default router;
