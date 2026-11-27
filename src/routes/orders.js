// Đặt hàng. Chỉ nhận khi bật cửa hàng (FEATURE_SHOP=true).
import crypto from "node:crypto";
import express from "express";
import { createRouter } from "../http/router.js";
import { productById } from "../catalog.js";
import { store } from "../store.js";
import { normalizePhone, PHONE_RE } from "../http/common.js";
import { LIMITS, limitByIp } from "../http/rate-limit.js";

const router = createRouter();

router.post("/api/orders", limitByIp("orders", LIMITS.orders), async (req, res) => {
  // Cửa hàng tắt (chưa đăng ký kinh doanh): không nhận đơn, tránh đơn rác.
  if (process.env.FEATURE_SHOP !== "true") return res.status(403).json({ error: "Cửa hàng chưa mở." });
  const { name, phone: rawPhone, address, note = "", items } = req.body || {};
  const phone = normalizePhone(rawPhone);
  if (!name || !address) return res.status(400).json({ error: "Vui lòng nhập họ tên và địa chỉ giao hàng." });
  if (!PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại không hợp lệ." });
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) return res.status(400).json({ error: "Giỏ hàng trống." });

  // Giá luôn tính lại ở máy chủ, không tin giá gửi từ trình duyệt.
  const lines = items
    .map((it) => ({ product: productById[it?.id], qty: Math.max(1, Math.min(999, parseInt(it?.qty, 10) || 1)) }))
    .filter((l) => l.product)
    .map((l) => ({ id: l.product.id, name: l.product.name, unit: l.product.unit, price: l.product.price, qty: l.qty }));
  if (lines.length === 0) return res.status(400).json({ error: "Sản phẩm không hợp lệ." });

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const shipping = subtotal >= 1000000 ? 0 : 30000;
  const order = {
    id: "DH" + Date.now().toString().slice(-8) + crypto.randomBytes(2).toString("hex").toUpperCase(),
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

export default router;
