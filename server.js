import "dotenv/config";
import express from "express";
import multer from "multer";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { diseases, products, productById, diseaseById, SPECIES, GROUPS, BRAND } from "./src/catalog.js";
import { aiConfigured, aiProvider, diagnose, diagnoseDemo, diagnoseWater, diagnoseWaterDemo } from "./src/ai.js";
import { store, storageKind } from "./src/store.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
const normalizePhone = (p) => String(p || "").replace(/[\s.-]/g, "");
const newId = () => crypto.randomBytes(6).toString("hex");

const app = express();
app.use(express.json({ limit: "200kb" }));
app.use(express.static(path.join(__dirname, "public")));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 }, // Vercel giới hạn request 4,5 MB
  fileFilter: (_req, file, cb) => cb(null, ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.mimetype)),
});

// ---------- API công khai ----------
app.get("/api/catalog", (_req, res) => {
  res.json({ species: SPECIES, groups: GROUPS, brand: BRAND, diseases, products, aiEnabled: aiConfigured() });
});

app.post("/api/water/diagnose", upload.single("image"), async (req, res) => {
  const phone = normalizePhone(req.body.phone);
  const { name = "", species = "", params = "" } = req.body;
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
        })
      : diagnoseWaterDemo();
  } catch (err) {
    console.error("AI water error:", err.status || "", err.message);
    result = { ...diagnoseWaterDemo(), aiError: true };
  }

  await store.add("leads", {
    id,
    createdAt: new Date().toISOString(),
    type: "nuoc",
    name: String(name).slice(0, 100),
    phone,
    species,
    description: `Ảnh nước ao. Số đo: ${String(params).slice(0, 500) || "không có"}`,
    image: imageFile,
    diagnosis: { name: `Ảnh nước ao: ${{ ok: "tốt", warn: "cần theo dõi", bad: "cần xử lý" }[result.status] || "chưa rõ"}`, confidence: result.confidence },
    status: "moi",
    note: "",
  });

  const recommended = (result.product_ids || []).map((pid) => productById[pid]).filter(Boolean);
  res.json({ id, result, products: recommended });
});

app.post("/api/diagnose", upload.single("image"), async (req, res) => {
  const phone = normalizePhone(req.body.phone);
  const { name = "", description = "", species = "", pondInfo = "" } = req.body;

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

  let result;
  try {
    result = aiConfigured()
      ? await diagnose({
          image: req.file && { mediaType: req.file.mimetype, base64: req.file.buffer.toString("base64") },
          description: description.slice(0, 2000),
          species,
          pondInfo: pondInfo.slice(0, 500),
        })
      : diagnoseDemo({ description, species, hasImage: Boolean(req.file) });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) console.error("AI rate limited");
    else if (err instanceof Anthropic.APIError) console.error("AI API error:", err.status, err.message);
    else console.error("AI error:", err);
    result = { ...diagnoseDemo({ description, species, hasImage: Boolean(req.file) }), aiError: true };
  }

  const disease = diseaseById[result.disease_id] || null;
  const recommended = disease ? disease.productIds.map((pid) => productById[pid]).filter(Boolean) : [];

  await store.add("leads", {
      id,
      createdAt: new Date().toISOString(),
      type: "chan-doan",
      name: String(name).slice(0, 100),
      phone,
      species,
      description: description.slice(0, 2000),
      pondInfo: pondInfo.slice(0, 500),
      image: imageFile,
      diagnosis: { disease_id: result.disease_id, name: disease?.name || null, confidence: result.confidence },
      status: "moi",
      note: "",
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
      status: "moi",
      note: "",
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

// ---------- API quản trị (nhân viên chăm sóc khách hàng) ----------
function requireAdmin(req, res, next) {
  const key = req.get("x-admin-key") || req.query.key || "";
  const a = Buffer.from(String(key));
  const b = Buffer.from(ADMIN_PASSWORD);
  if (a.length === b.length && crypto.timingSafeEqual(a, b)) return next();
  res.status(401).json({ error: "Sai mật khẩu quản trị." });
}

app.get("/api/admin/leads", requireAdmin, async (_req, res) => res.json(await store.list("leads")));
app.get("/api/admin/orders", requireAdmin, async (_req, res) => res.json(await store.list("orders")));

app.patch("/api/admin/:kind/:id", requireAdmin, async (req, res) => {
  const { kind, id } = req.params;
  if (!["leads", "orders"].includes(kind)) return res.status(404).end();
  const found = await store.update(kind, id, (item) => {
    if (typeof req.body.status === "string") item.status = req.body.status.slice(0, 30);
    if (typeof req.body.note === "string") item.note = req.body.note.slice(0, 1000);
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
