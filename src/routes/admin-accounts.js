// Quản trị: đăng nhập bằng số điện thoại, thiết lập quản trị chính, cấp quyền, tài khoản của tôi.
import express from "express";
import { createRouter } from "../http/router.js";
import { audit, listAudit } from "../audit.js";
import { changePassword, findUser, resetUserPassword, hasOwner, listStaff, login, logout, resetStaffPassword, ROLES, setPassword, setRole, updateName, normalizePhone, userFromRequest } from "../accounts.js";
import { requireAccount, requireAdmin, requireOwner, sharedKeyOk, staffLabel } from "../http/auth.js";
import { LIMITS, limitByIp } from "../http/rate-limit.js";

const adminAuthLimit = limitByIp("admin-auth", LIMITS.adminAuth);

const router = createRouter();

// Chặn đoán mật khẩu chung: 5 lần sai thì khoá 15 phút (theo tiến trình).
const setupFails = { count: 0, until: 0 };

router.get("/api/admin/status", async (_req, res) => res.json({ ownerExists: await hasOwner() }));

router.post("/api/admin/login", adminAuthLimit, async (req, res) => {
  const r = await login(req.body || {});
  const phone = normalizePhone(req.body?.phone);
  if (r.error) {
    await audit(req, "admin-login-fail", { who: phone, detail: r.locked ? "Đang bị khoá" : "" });
    return res.status(r.locked ? 429 : 401).json({ error: r.error });
  }
  if (!ROLES[r.user.role]) {
    await audit(req, "admin-login-denied", { who: staffLabel(r.user) });
    await logout({ get: (h) => (h.toLowerCase() === "authorization" ? `Bearer ${r.token}` : undefined) });
    return res.status(403).json({ error: "Tài khoản này chưa được cấp quyền quản trị. Nhờ quản trị chính cấp quyền cho số điện thoại này." });
  }
  await audit(req, "admin-login", { who: staffLabel(r.user) });
  res.json(r);
});

router.post("/api/admin/logout", async (req, res) => {
  const user = await userFromRequest(req);
  if (user && ROLES[user.role]) await audit(req, "admin-logout", { who: staffLabel(user) });
  await logout(req);
  res.json({ ok: true });
});

/** Thiết lập quản trị chính lần đầu (hoặc quản trị chính quên mật khẩu): cần mật khẩu chung. */
router.post("/api/admin/setup", adminAuthLimit, async (req, res) => {
  if (setupFails.until > Date.now()) return res.status(429).json({ error: "Sai nhiều lần. Vui lòng thử lại sau 15 phút." });
  if (process.env.NODE_ENV === "production" && !process.env.ADMIN_PASSWORD) return res.status(403).json({ error: "Máy chủ chưa đặt ADMIN_PASSWORD." });
  const { key, phone, password, name } = req.body || {};
  if (!sharedKeyOk(key)) {
    await audit(req, "admin-setup-fail", { who: normalizePhone(phone) });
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
  await audit(req, "admin-setup", { who: staffLabel(roled.user) });
  res.json({ token: r.token, user: roled.user });
});

router.get("/api/admin/me", requireAdmin, (req, res) => res.json({ user: req.admin }));

router.get("/api/admin/staff", requireAdmin, requireOwner, async (_req, res) => res.json(await listStaff()));

router.patch("/api/admin/account", requireAdmin, requireAccount, async (req, res) => {
  const r = await updateName(req.admin.id, req.body?.name);
  r.error ? res.status(400).json({ error: r.error }) : res.json(r);
});

router.post("/api/admin/account/password", requireAdmin, requireAccount, async (req, res) => {
  const r = await changePassword(req.admin.id, req.body?.current, req.body?.password);
  if (r.error) return res.status(r.locked ? 429 : 400).json({ error: r.error });
  await audit(req, "admin-password", { who: req.actor });
  res.json(r);
});

/**
 * Chuyên gia / nhân viên đặt mật khẩu tạm cho NGƯỜI NUÔI quên mật khẩu (sau khi gọi lại xác minh đúng chủ số điện thoại).
 * Người nuôi đăng nhập bằng mật khẩu tạm rồi phải tự đổi.
 */
router.post("/api/admin/users/reset", requireAdmin, async (req, res) => {
  const r = await resetUserPassword(req.body?.phone, req.body?.password, req.actor);
  if (r.error) return res.status(400).json({ error: r.error });
  await audit(req, "user-reset", { who: req.actor, target: normalizePhone(req.body?.phone) });
  res.json(r);
});

/** Quản trị chính đặt mật khẩu tạm cho quản trị viên quên mật khẩu. */
router.post("/api/admin/staff/reset", requireAdmin, requireOwner, async (req, res) => {
  const r = await resetStaffPassword(req.body?.phone, req.body?.password, req.actor);
  if (r.error) return res.status(400).json({ error: r.error });
  await audit(req, "staff-reset", { who: req.actor, target: normalizePhone(req.body?.phone) });
  res.json(r);
});

/** Quản trị chính cấp (role "admin") hoặc thu hồi (role null) quyền theo số điện thoại. */
router.post("/api/admin/staff", requireAdmin, requireOwner, async (req, res) => {
  const role = req.body?.role === "admin" ? "admin" : null;
  const r = await setRole(req.body?.phone, role, req.actor);
  if (r.error) return res.status(400).json({ error: r.error });
  await audit(req, role ? "role-grant" : "role-revoke", { who: req.actor, target: normalizePhone(req.body?.phone) });
  res.json(r);
});

/** Nhật ký bảo mật (chỉ quản trị chính): đăng nhập, cấp quyền, đặt lại mật khẩu. Mới nhất trước. */
router.get("/api/admin/audit", requireAdmin, requireOwner, async (req, res) =>
  res.json(await listAudit({ limit: req.query.limit, skip: req.query.skip })));

export default router;
