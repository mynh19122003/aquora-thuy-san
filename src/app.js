// Dựng ứng dụng Express: middleware chung + các nhóm route. server.js chỉ khởi động máy chủ.
import express from "express";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import publicRoutes from "./routes/public.js";
import nutritionRoutes from "./routes/nutrition.js";
import caseRoutes from "./routes/cases.js";
import orderRoutes from "./routes/orders.js";
import accountRoutes from "./routes/account.js";
import adminAccountRoutes from "./routes/admin-accounts.js";
import adminContentRoutes from "./routes/admin-content.js";
import adminCaseRoutes from "./routes/admin-cases.js";
import aiReportRoutes from "./routes/ai-reports.js";
import chatRoutes from "./routes/chat.js";
import { securityHeaders } from "./http/security.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

export function createApp(app = express()) {
  // Sau Caddy (VPS) đặt TRUST_PROXY=1 để req.ip là IP thật của người dùng; chạy thẳng trên máy thì không cần.
  if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY);
  app.disable("x-powered-by");
  app.use(securityHeaders);
  // Dữ liệu đồng bộ (ao, nhật ký, lịch sử) có thể lớn hơn; mọi API khác giới hạn 200 KB.
  const smallJson = express.json({ limit: "200kb" }), syncJson = express.json({ limit: "3mb" });
  app.use((req, res, next) => (req.path === "/api/me/sync" ? syncJson : smallJson)(req, res, next));
  app.use(express.static(path.join(root, "public")));

  app.use(publicRoutes); // /api/health, /api/catalog, /api/media/:file
  app.use(nutritionRoutes); // /api/nutrition/ask
  app.use(chatRoutes); // /api/chat/ai, /api/me/chat, /api/admin/chats
  app.use(aiReportRoutes); // /api/ai-reports, /api/admin/ai-reports
  app.use(caseRoutes); // /api/diagnose, /api/water/diagnose, /api/contact
  app.use(orderRoutes); // /api/orders
  app.use(accountRoutes); // /api/auth/*, /api/me/*
  app.use(adminAccountRoutes); // /api/admin/login, setup, staff, account…
  app.use(adminContentRoutes); // /api/admin/library, media, galleries, nutrition, knowledge (trước admin-cases)
  app.use(adminCaseRoutes); // /api/admin/leads, orders, lab, dataset, PATCH chung, uploads

  app.use((err, _req, res, _next) => {
    if (err instanceof multer.MulterError) {
      const msg = {
        LIMIT_FILE_SIZE: "Ảnh vượt quá 4 MB.",
        LIMIT_UNEXPECTED_FILE: "Gửi tối đa 4 ảnh mỗi lần.",
        LIMIT_FILE_COUNT: "Gửi tối đa 4 ảnh mỗi lần.",
      }[err.code];
      return res.status(400).json({ error: msg || "Ảnh gửi lên không hợp lệ." });
    }
    console.error(err);
    res.status(500).json({ error: "Lỗi máy chủ." });
  });
  return app;
}
