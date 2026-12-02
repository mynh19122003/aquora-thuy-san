// API công khai: danh mục (catalog), ảnh minh hoạ, kiểm tra máy chủ còn sống.
import { otpProvider } from "../otp.js";
import express from "express";
import { createRouter } from "../http/router.js";
import path from "node:path";
import { products, SPECIES, GROUPS, BRAND } from "../catalog.js";
import { getLibrary, isMediaFile, publicDisease } from "../library.js";
import { aiConfigured } from "../ai.js";
import { store, storageKind } from "../store.js";
import { publicNutrition } from "../nutrition.js";
import { publishedByDisease } from "../knowledge.js";
import { LAB_THRESHOLD } from "../http/common.js";

const router = createRouter();

/** Kiểm tra máy chủ còn sống (dùng cho giám sát, cân bằng tải). Không lộ thông tin nhạy cảm. */
router.get("/api/health", (_req, res) => res.json({ ok: true, storage: storageKind, ai: aiConfigured(), otp: otpProvider() }));

// ---------- API công khai ----------
router.get("/api/catalog", async (_req, res) => {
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
      email: process.env.CONTACT_EMAIL || "",
      labAddress: process.env.LAB_ADDRESS || "",
      labNote: process.env.LAB_NOTE || "",
    },
    labThreshold: LAB_THRESHOLD,
    galleries: lib.galleries,
    // Bảng khẩu phần và cẩm nang dinh dưỡng (chuyên gia sửa trong trang quản trị). App cũ bỏ qua trường này.
    nutrition: await publicNutrition(),
  });
});

// Ảnh minh hoạ của thư viện / bộ ảnh (công khai). Chỉ phục vụ file "m-…", không bao giờ ảnh khách gửi.
router.get("/api/media/:file", async (req, res) => {
  const file = path.basename(req.params.file);
  const img = isMediaFile(file) ? await store.getImage(file) : null;
  if (!img) return res.status(404).end();
  res.set("Cache-Control", "public, max-age=86400").type(img.mime).send(img.buffer);
});

export default router;
