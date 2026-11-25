import "dotenv/config";
import express from "express";
import multer from "multer";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { products, productById, SPECIES, GROUPS, BRAND } from "./src/catalog.js";
import { GALLERIES, getLibrary, isMediaFile, publicDisease, saveDisease, saveGallery, saveMedia, SEVERITIES } from "./src/library.js";
import { aiConfigured, aiProvider, askNutrition, diagnose, diagnoseDemo, diagnoseWater, diagnoseWaterDemo, normalizeWaterResult, PROMPT_VERSION, resultMeta } from "./src/ai.js";
import { changePassword, findUser, hasOwner, listStaff, login, logout, register, resetStaffPassword, ROLES, setPassword, setRole, updateName, userFromRequest } from "./src/accounts.js";
import { store, storageKind } from "./src/store.js";
import { getNutrition, nutritionContext, publicNutrition, saveFeeding, saveGuide } from "./src/nutrition.js";
import { createNote, listNotes, promptSection, publishedByDisease, updateNote } from "./src/knowledge.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
const normalizePhone = (p) => String(p || "").replace(/[\s.-]/g, "");
const newId = () => crypto.randomBytes(6).toString("hex");

// Dưới ngưỡng này (hoặc AI không xác định được bệnh) app gợi ý gửi mẫu xét nghiệm.
const LAB_THRESHOLD = Number(process.env.LAB_THRESHOLD || 60);
// Nhãn ngoài danh mục bệnh khi xét nghiệm xác nhận.
const EXTRA_LABELS = { healthy: "Khoẻ mạnh", "moi-truong": "Do môi trường nuôi", khac: "Khác" };

/** Thông tin AI cho nhật ký: nhà cung cấp, model thực sự trả lời, phiên bản lời nhắc. */
function aiInfo(result, kind) {
  const meta = resultMeta(result);
  return {
    provider: meta?.provider || "demo",
    model: meta?.model || (result?.aiError ? "loi-ai-dung-ket-qua-demo" : "demo"),
    promptVersion: PROMPT_VERSION[kind],
    at: new Date().toISOString(),
  };
}

/** Một dòng nhật ký can thiệp: ai làm, làm gì, lúc nào. Chỉ thêm vào, không sửa. */
const logEntry = (by, action, detail) => ({
  at: new Date().toISOString(),
  by: String(by || "").trim().slice(0, 60) || "Không ghi tên",
  action,
  detail: String(detail || "").slice(0, 500),
});

const app = express();
app.use(express.json({ limit: "200kb" }));
app.use(express.static(path.join(__dirname, "public")));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 }, // Vercel giới hạn request 4,5 MB
  fileFilter: (_req, file, cb) => cb(null, ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.mimetype)),
});

// ---------- API công khai ----------
app.get("/api/catalog", async (_req, res) => {
  // Mỗi bệnh kèm các mục kinh nghiệm kỹ thuật viên đã xuất bản (nếu có).
  const notes = await publishedByDisease();
  const lib = await getLibrary();
  const withNotes = lib.diseases.map((d) => ({ ...publicDisease(d), advisorNotes: notes.get(d.id) || [] }));
  res.json({
    species: SPECIES,
    groups: GROUPS,
    brand: BRAND,
    diseases: withNotes,
    products,
    aiEnabled: aiConfigured(),
    // Cửa hàng, giỏ hàng tắt mặc định (chưa đăng ký kinh doanh). Bật lại bằng FEATURE_SHOP=true, không cần cập nhật app.
    features: { shop: process.env.FEATURE_SHOP === "true" },
    contact: {
      hotline: process.env.CONTACT_HOTLINE || "",
      zalo: process.env.CONTACT_ZALO || "",
      labAddress: process.env.LAB_ADDRESS || "",
      labNote: process.env.LAB_NOTE || "",
    },
    labThreshold: LAB_THRESHOLD,
    galleries: lib.galleries,
    // Bảng khẩu phần và cẩm nang dinh dưỡng (chuyên gia sửa trong trang quản trị). App cũ bỏ qua trường này.
    nutrition: await publicNutrition(),
  });
});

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

app.post("/api/nutrition/ask", async (req, res) => {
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

// Ảnh minh hoạ của thư viện / bộ ảnh (công khai). Chỉ phục vụ file "m-…", không bao giờ ảnh khách gửi.
app.get("/api/media/:file", async (req, res) => {
  const file = path.basename(req.params.file);
  const img = isMediaFile(file) ? await store.getImage(file) : null;
  if (!img) return res.status(404).end();
  res.set("Cache-Control", "public, max-age=86400").type(img.mime).send(img.buffer);
});

const clip = (v, n) => String(v || "").trim().slice(0, n);

app.post("/api/water/diagnose", upload.single("image"), async (req, res) => {
  const phone = normalizePhone(req.body.phone);
  const { name = "", species = "", params = "" } = req.body;
  const region = clip(req.body.region, 120);
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  if (!req.file) return res.status(400).json({ error: "Vui lòng chụp hoặc chọn ảnh nước ao / que test." });

  const id = newId();
  const imageFile = `${id}.${req.file.mimetype.split("/")[1].replace("jpeg", "jpg")}`;
  await store.saveImage(imageFile, req.file.buffer, req.file.mimetype);

  let result;
  try {
    result = aiConfigured()
      ? await diagnoseWater({
          image: { mediaType: req.file.mimetype, base64: req.file.buffer.toString("base64") },
          species,
          params: String(params).slice(0, 500),
          region,
        })
      : diagnoseWaterDemo();
  } catch (err) {
    console.error("AI water error:", err.status || "", err.message);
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

app.post("/api/diagnose", upload.single("image"), async (req, res) => {
  const phone = normalizePhone(req.body.phone);
  const { name = "", description = "", species = "", pondInfo = "" } = req.body;
  const region = clip(req.body.region, 120);
  const speciesOther = clip(req.body.speciesOther, 80);

  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  if (!req.file && description.trim().length < 10)
    return res.status(400).json({ error: "Vui lòng tải ảnh hoặc mô tả tình trạng (ít nhất 10 ký tự)." });

  const id = newId();
  let imageFile = null;
  if (req.file) {
    const ext = req.file.mimetype.split("/")[1].replace("jpeg", "jpg");
    imageFile = `${id}.${ext}`;
    await store.saveImage(imageFile, req.file.buffer, req.file.mimetype);
  }

  const user = await userFromRequest(req);
  const lib = await getLibrary();
  const notes = await publishedByDisease();
  let result;
  try {
    result = aiConfigured()
      ? await diagnose({
          image: req.file && { mediaType: req.file.mimetype, base64: req.file.buffer.toString("base64") },
          description: description.slice(0, 2000),
          species,
          pondInfo: pondInfo.slice(0, 500),
          region,
          speciesOther,
          notesText: promptSection(notes),
          diseases: lib.diseases,
        })
      : diagnoseDemo({ description, species, hasImage: Boolean(req.file), diseases: lib.diseases });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) console.error("AI rate limited");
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

app.post("/api/contact", async (req, res) => {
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

app.post("/api/orders", async (req, res) => {
  const { name, phone: rawPhone, address, note = "", items } = req.body || {};
  const phone = normalizePhone(rawPhone);
  if (!name || !address) return res.status(400).json({ error: "Vui lòng nhập họ tên và địa chỉ giao hàng." });
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: "Giỏ hàng trống." });

  // Giá luôn tính lại ở máy chủ, không tin giá gửi từ trình duyệt.
  const lines = items
    .map((it) => ({ product: productById[it.id], qty: Math.max(1, Math.min(999, parseInt(it.qty, 10) || 1)) }))
    .filter((l) => l.product)
    .map((l) => ({ id: l.product.id, name: l.product.name, unit: l.product.unit, price: l.product.price, qty: l.qty }));
  if (lines.length === 0) return res.status(400).json({ error: "Sản phẩm không hợp lệ." });

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const shipping = subtotal >= 1000000 ? 0 : 30000;
  const order = {
    id: "DH" + Date.now().toString().slice(-8),
    createdAt: new Date().toISOString(),
    name: String(name).slice(0, 100),
    phone,
    address: String(address).slice(0, 300),
    note: String(note).slice(0, 500),
    items: lines,
    subtotal,
    shipping,
    total: subtotal + shipping,
    status: "moi",
  };
  await store.add("orders", order);
  res.json({ ok: true, order });
});

// ---------- Tài khoản người dùng ----------
app.post("/api/auth/register", async (req, res) => {
  const r = await register(req.body || {});
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

app.post("/api/auth/login", async (req, res) => {
  const r = await login(req.body || {});
  r.error ? res.status(r.locked ? 429 : 401).json({ error: r.error }) : res.json(r);
});

app.post("/api/auth/logout", async (req, res) => {
  await logout(req);
  res.json({ ok: true });
});

async function requireUser(req, res, next) {
  req.user = await userFromRequest(req);
  req.user ? next() : res.status(401).json({ error: "Vui lòng đăng nhập." });
}

app.get("/api/me", requireUser, (req, res) => res.json({ user: req.user }));

/** Các ca người dùng đã gửi KHI ĐĂNG NHẬP, kèm kết quả AI và kết quả xét nghiệm (nếu có). */
app.get("/api/me/cases", requireUser, async (req, res) => {
  const mine = (await store.list("leads")).filter((l) => l.userId === req.user.id && l.type !== "tu-van");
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
app.get("/api/me/uploads/:file", requireUser, async (req, res) => {
  const file = path.basename(req.params.file);
  const owns = (await store.list("leads")).some((l) => l.image === file && l.userId === req.user.id);
  const img = owns ? await store.getImage(file) : null;
  if (!img) return res.status(404).end();
  res.set("Cache-Control", "private, max-age=3600").type(img.mime).send(img.buffer);
});

// ---------- API quản trị (nhân viên chăm sóc khách hàng) ----------
// Mỗi người đăng nhập bằng số điện thoại + mật khẩu riêng; nhật ký ghi đúng người thao tác.
// Mật khẩu chung (ADMIN_PASSWORD) chỉ dùng để thiết lập quản trị chính lần đầu / lấy lại mật khẩu của quản trị chính.
// Khi chưa có quản trị chính, mật khẩu chung vẫn mở được trang quản trị như trước (giai đoạn chuyển tiếp).
const sharedKeyOk = (key) => {
  const a = Buffer.from(String(key || ""));
  const b = Buffer.from(ADMIN_PASSWORD);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};
const staffLabel = (u) => (u.name ? `${u.name} (${u.phone})` : u.phone);

async function requireAdmin(req, res, next) {
  const user = await userFromRequest(req);
  if (user && ROLES[user.role]) {
    // Mật khẩu tạm do quản trị chính đặt: phải tự đổi trước khi làm việc khác.
    if (user.mustChangePassword && !/^\/api\/admin\/(me|account)/.test(req.path))
      return res.status(403).json({ error: "Vui lòng đổi mật khẩu tạm trước khi tiếp tục.", mustChangePassword: true });
    req.admin = user;
    req.actor = staffLabel(user);
    return next();
  }
  if (!user && sharedKeyOk(req.get("x-admin-key") || req.query.key) && !(await hasOwner())) {
    req.admin = { role: "owner", legacy: true };
    req.actor = `${String(req.body?.actor || "").trim().slice(0, 40) || "Không ghi tên"} · mật khẩu chung`;
    return next();
  }
  res.status(user ? 403 : 401).json({ error: user ? "Tài khoản chưa được cấp quyền quản trị." : "Vui lòng đăng nhập." });
}

const requireOwner = (req, res, next) =>
  req.admin?.role === "owner" ? next() : res.status(403).json({ error: "Chỉ quản trị chính mới làm được việc này." });

// Chặn đoán mật khẩu chung: 5 lần sai thì khoá 15 phút (theo tiến trình).
const setupFails = { count: 0, until: 0 };

app.get("/api/admin/status", async (_req, res) => res.json({ ownerExists: await hasOwner() }));

app.post("/api/admin/login", async (req, res) => {
  const r = await login(req.body || {});
  if (r.error) return res.status(r.locked ? 429 : 401).json({ error: r.error });
  if (!ROLES[r.user.role]) {
    await logout({ get: (h) => (h.toLowerCase() === "authorization" ? `Bearer ${r.token}` : undefined) });
    return res.status(403).json({ error: "Tài khoản này chưa được cấp quyền quản trị. Nhờ quản trị chính cấp quyền cho số điện thoại này." });
  }
  res.json(r);
});

app.post("/api/admin/logout", async (req, res) => {
  await logout(req);
  res.json({ ok: true });
});

/** Thiết lập quản trị chính lần đầu (hoặc quản trị chính quên mật khẩu): cần mật khẩu chung. */
app.post("/api/admin/setup", async (req, res) => {
  if (setupFails.until > Date.now()) return res.status(429).json({ error: "Sai nhiều lần. Vui lòng thử lại sau 15 phút." });
  if (process.env.VERCEL && !process.env.ADMIN_PASSWORD) return res.status(403).json({ error: "Máy chủ chưa đặt ADMIN_PASSWORD." });
  const { key, phone, password, name } = req.body || {};
  if (!sharedKeyOk(key)) {
    setupFails.count += 1;
    if (setupFails.count >= 5) Object.assign(setupFails, { count: 0, until: Date.now() + 15 * 60 * 1000 });
    return res.status(401).json({ error: "Sai mật khẩu chung." });
  }
  setupFails.count = 0;
  const owner = (await listStaff()).find((u) => u.role === "owner");
  const target = await findUser(phone);
  if (owner && owner.id !== target?.id) return res.status(409).json({ error: "Đã có quản trị chính. Nhờ quản trị chính cấp quyền cho bạn." });
  const r = await setPassword({ phone, password, name });
  if (r.error) return res.status(400).json({ error: r.error });
  const roled = await setRole(r.user.phone, "owner", "Thiết lập bằng mật khẩu chung");
  if (roled.error) return res.status(400).json({ error: roled.error });
  res.json({ token: r.token, user: roled.user });
});

app.get("/api/admin/me", requireAdmin, (req, res) => res.json({ user: req.admin }));

app.get("/api/admin/staff", requireAdmin, requireOwner, async (_req, res) => res.json(await listStaff()));

// Tài khoản của tôi: đổi họ tên, đổi mật khẩu (cần đăng nhập bằng tài khoản, không qua mật khẩu chung).
const requireAccount = (req, res, next) =>
  req.admin?.id ? next() : res.status(400).json({ error: "Cần đăng nhập bằng tài khoản số điện thoại." });

app.patch("/api/admin/account", requireAdmin, requireAccount, async (req, res) => {
  const r = await updateName(req.admin.id, req.body?.name);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

app.post("/api/admin/account/password", requireAdmin, requireAccount, async (req, res) => {
  const r = await changePassword(req.admin.id, req.body?.current, req.body?.password);
  r.error ? res.status(r.locked ? 429 : 400).json({ error: r.error }) : res.json(r);
});

/** Quản trị chính đặt mật khẩu tạm cho quản trị viên quên mật khẩu. */
app.post("/api/admin/staff/reset", requireAdmin, requireOwner, async (req, res) => {
  const r = await resetStaffPassword(req.body?.phone, req.body?.password, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

/** Quản trị chính cấp (role "admin") hoặc thu hồi (role null) quyền theo số điện thoại. */
app.post("/api/admin/staff", requireAdmin, requireOwner, async (req, res) => {
  const role = req.body?.role === "admin" ? "admin" : null;
  const r = await setRole(req.body?.phone, role, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

app.get("/api/admin/leads", requireAdmin, async (_req, res) => res.json(await store.list("leads")));
app.get("/api/admin/orders", requireAdmin, async (_req, res) => res.json(await store.list("orders")));

// ---------- Thư viện bệnh và ảnh minh hoạ (chuyên gia tự sửa) ----------
app.get("/api/admin/library", requireAdmin, async (_req, res) => {
  const lib = await getLibrary({ includeHidden: true });
  res.json({ diseases: lib.diseases, galleries: lib.galleries, galleryNames: GALLERIES, species: SPECIES, groups: GROUPS, severities: SEVERITIES });
});

app.post("/api/admin/library", requireAdmin, async (req, res) => {
  const r = await saveDisease(null, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json({ ok: true, id: r.id });
});

app.put("/api/admin/library/:id", requireAdmin, async (req, res) => {
  const r = await saveDisease(req.params.id, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json({ ok: true, id: r.id });
});

app.post("/api/admin/media", requireAdmin, upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Chọn ảnh JPG, PNG hoặc WebP (tối đa 4 MB)." });
  const r = await saveMedia(req.file.buffer, req.file.mimetype);
  r.error ? res.status(400).json({ error: r.error }) : res.json({ ok: true, file: r.file });
});

app.put("/api/admin/galleries/:id", requireAdmin, async (req, res) => {
  const r = await saveGallery(req.params.id, req.body?.items, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json({ ok: true });
});

// Kết quả xét nghiệm của chuyên gia cho một ca. Có thể đưa ảnh vào kho dữ liệu đã gắn nhãn (để huấn luyện AI sau này).
app.post("/api/admin/leads/:id/lab", requireAdmin, async (req, res) => {
  const { label = "", labelText = "", method = "", note = "", addToDataset = false } = req.body || {};
  const actor = req.actor;
  const disease = (await getLibrary({ includeHidden: true })).diseaseById[label];
  if (!disease && !EXTRA_LABELS[label]) return res.status(400).json({ error: "Chọn bệnh hoặc nhóm kết quả." });
  const text = String(labelText).trim().slice(0, 200);
  if ((label === "moi-truong" || label === "khac") && text.length < 3)
    return res.status(400).json({ error: "Ghi rõ nguyên nhân (môi trường / khác)." });
  let noImage = false;
  const found = await store.update("leads", req.params.id, (item) => {
    const labelName = disease ? disease.name : text ? `${EXTRA_LABELS[label]}: ${text}` : EXTRA_LABELS[label];
    item.lab = {
      label,
      labelName,
      labelText: text,
      method: String(method).slice(0, 100),
      note: String(note).slice(0, 1000),
      by: String(actor).slice(0, 60),
      at: new Date().toISOString(),
    };
    noImage = !item.image;
    const inDataset = Boolean(addToDataset) && !noImage;
    item.log = item.log || [];
    item.log.push(logEntry(actor, "ket-qua-xet-nghiem", `${labelName}${method ? ` (${method})` : ""}`));
    if (inDataset !== Boolean(item.dataset)) item.log.push(logEntry(actor, inDataset ? "vao-kho-du-lieu" : "ra-kho-du-lieu", labelName));
    item.dataset = inDataset;
    item.updatedAt = item.lab.at;
  });
  if (!found) return res.status(404).json({ error: "Không tìm thấy." });
  res.json({ ok: true, warning: noImage && addToDataset ? "Ca này không có ảnh nên không đưa vào kho dữ liệu." : undefined });
});

/** Kho dữ liệu: các ảnh đã được xét nghiệm xác nhận, kèm nhãn đúng và dự đoán ban đầu của AI. */
async function datasetRows() {
  return (await store.list("leads"))
    .filter((l) => l.dataset && l.image && l.lab)
    .map((l) => ({
      caseId: l.id,
      image: l.image,
      type: l.type,
      species: l.species || "",
      label: l.lab.label,
      labelName: l.lab.labelName,
      method: l.lab.method || "",
      aiPredicted: l.diagnosis?.disease_id || l.diagnosis?.name || "",
      aiConfidence: l.diagnosis?.confidence ?? "",
      aiModel: l.ai?.model || "",
      promptVersion: l.ai?.promptVersion || "",
      confirmedBy: l.lab.by || "",
      confirmedAt: l.lab.at,
    }));
}

app.get("/api/admin/dataset", requireAdmin, async (_req, res) => res.json(await datasetRows()));

app.get("/api/admin/dataset.csv", requireAdmin, async (_req, res) => {
  const cols = ["caseId", "image", "type", "species", "label", "labelName", "method", "aiPredicted", "aiConfidence", "aiModel", "promptVersion", "confirmedBy", "confirmedAt"];
  const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const rows = (await datasetRows()).map((r) => cols.map((c) => cell(r[c])).join(","));
  res
    .type("text/csv; charset=utf-8")
    .set("Content-Disposition", 'attachment; filename="aquora-dataset.csv"')
    .send("\uFEFF" + [cols.join(","), ...rows].join("\n"));
});

// ---------- Dinh dưỡng (chuyên gia sửa bảng khẩu phần, cẩm nang; xem câu hỏi người nuôi gửi AI) ----------
app.get("/api/admin/nutrition", requireAdmin, async (_req, res) => {
  const n = await getNutrition({ includeHidden: true });
  res.json({ ...n, species: SPECIES });
});

app.put("/api/admin/nutrition/feeding/:species", requireAdmin, async (req, res) => {
  const r = await saveFeeding(req.params.species, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

app.post("/api/admin/nutrition/guides", requireAdmin, async (req, res) => {
  const r = await saveGuide(null, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

app.put("/api/admin/nutrition/guides/:id", requireAdmin, async (req, res) => {
  const r = await saveGuide(req.params.id, req.body || {}, req.actor);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

app.get("/api/admin/nutrition/questions", requireAdmin, async (_req, res) =>
  res.json((await store.list("nutrition-questions")).slice(0, 300))
);

// Kiến thức kỹ thuật viên: nhập nháp, sửa, xuất bản / gỡ. Phải khai báo trước route PATCH chung bên dưới.
app.get("/api/admin/knowledge", requireAdmin, async (_req, res) => res.json(await listNotes()));

app.post("/api/admin/knowledge", requireAdmin, async (req, res) => {
  const { error, note } = await createNote({ ...req.body, author: req.admin.legacy ? req.body?.author : req.actor });
  error ? res.status(400).json({ error }) : res.json({ ok: true, note });
});

app.patch("/api/admin/knowledge/:id", requireAdmin, async (req, res) => {
  const { error, notFound } = await updateNote(req.params.id, req.body);
  if (notFound) return res.status(404).json({ error });
  error ? res.status(400).json({ error }) : res.json({ ok: true });
});

app.patch("/api/admin/:kind/:id", requireAdmin, async (req, res) => {
  const { kind, id } = req.params;
  if (!["leads", "orders"].includes(kind)) return res.status(404).end();
  const actor = req.actor;
  const found = await store.update(kind, id, (item) => {
    item.log = item.log || [];
    if (typeof req.body.status === "string" && req.body.status !== item.status) {
      item.log.push(logEntry(actor, "trang-thai", `${item.status || ""} → ${req.body.status.slice(0, 30)}`));
      item.status = req.body.status.slice(0, 30);
    }
    if (typeof req.body.note === "string" && req.body.note !== item.note) {
      item.log.push(logEntry(actor, "ghi-chu", req.body.note.slice(0, 500)));
      item.note = req.body.note.slice(0, 1000);
    }
    item.updatedAt = new Date().toISOString();
  });
  found ? res.json({ ok: true }) : res.status(404).json({ error: "Không tìm thấy." });
});

app.get("/api/admin/uploads/:file", requireAdmin, async (req, res) => {
  const img = await store.getImage(path.basename(req.params.file));
  if (!img) return res.status(404).end();
  res.type(img.mime).send(img.buffer);
});

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) return res.status(400).json({ error: "Ảnh vượt quá 4 MB." });
  console.error(err);
  res.status(500).json({ error: "Lỗi máy chủ." });
});

// Trên Vercel, app được export cho serverless function; trên máy thì tự chạy server.
export default app;

if (!process.env.VERCEL) app.listen(PORT, () => {
  console.log(`Website đang chạy: http://localhost:${PORT}`);
  console.log(aiConfigured() ? `AI chẩn đoán: đã kết nối ${aiProvider()}` : "AI chẩn đoán: chế độ DEMO (chưa có GEMINI_API_KEY / ANTHROPIC_API_KEY)");
  console.log(`Lưu trữ: ${storageKind}`);
  if (!process.env.ADMIN_PASSWORD) console.warn("Cảnh báo: đang dùng mật khẩu quản trị mặc định 'admin123'.");
});
