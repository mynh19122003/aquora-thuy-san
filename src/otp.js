// Mã xác minh một lần (OTP) gửi tới số điện thoại khi đăng ký và khi quên mật khẩu.
//
// Cách gửi chọn bằng OTP_PROVIDER:
//   - "log" (mặc định, CHẾ ĐỘ THỬ): không gửi tin thật, in mã ra nhật ký máy chủ và trả mã về app để app hiện
//     thông báo giả lập + tự điền. Dùng khi chưa có dịch vụ gửi tin. Khi gắn Zalo/SMS thật thì app không còn nhận mã.
//     OTP_FIXED_CODE=6 số: dùng mã cố định này (chỉ cho test tự động, bị bỏ qua khi NODE_ENV=production).
//   - "demo": in mã và trả mã cho app tự điền. Chỉ dùng cho tài khoản thử nội bộ.
//   - "zalo", "sms": chỗ gắn dịch vụ thật (Zalo ZNS, SMS). Chưa cấu hình thì báo lỗi, không âm thầm bỏ qua.
//
// Lưu trong kho (kind "otp"), id là mã băm của mục đích + số điện thoại, chỉ lưu mã băm của OTP. Mỗi mã dùng
// được 5 phút, nhập sai tối đa 5 lần, gửi lại sau 60 giây, mỗi số tối đa 5 mã mỗi mục đích trong 24 giờ
// (mỗi tin thật đều tốn tiền, chặn người phá gửi tràn).
import crypto from "node:crypto";
import { store } from "./store.js";

export const OTP_TTL_MS = 5 * 60 * 1000;
export const RESEND_MS = 60 * 1000;
export const MAX_TRIES = 5;
export const MAX_SENDS_PER_DAY = 5;
const DAY_MS = 24 * 60 * 60 * 1000;
export const PURPOSES = new Set(["register", "reset"]);

const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");
const otpId = (purpose, phone) => "o-" + sha256(`${purpose}:${phone}`).slice(0, 32);

export const otpProvider = () => (process.env.OTP_PROVIDER || "log").trim().toLowerCase();

/** Mã gửi gần nhất theo số (chỉ ở chế độ thử, chỉ trong bộ nhớ tiến trình): để test tự động đọc mã. */
const lastTestCodes = new Map();
export const lastTestCode = (purpose, phone) => lastTestCodes.get(`${purpose}:${phone}`);

/**
 * OTP_FIXED_CODE (6 số): mã cố định cho test tự động chạy với máy chủ thật (test tích hợp của app). Chỉ nhận ở chế độ
 * thử và không phải máy chủ thật (NODE_ENV=production thì bỏ qua).
 */
const fixedTestCode = () => {
  const c = String(process.env.OTP_FIXED_CODE || "");
  return otpProvider() === "log" && process.env.NODE_ENV !== "production" && /^\d{6}$/.test(c) ? c : "";
};

const PURPOSE_TEXT = { register: "đăng ký tài khoản", reset: "đặt lại mật khẩu" };

/** Số lưu dạng 0912345678 → dạng quốc tế +84912345678 mà dịch vụ SMS / Zalo ZNS yêu cầu. */
export const toE164 = (phone) => "+84" + String(phone).replace(/^0/, "");

/**
 * Nội dung tin SMS. Viết không dấu (tin có dấu tính tiền gấp đôi). Mã 6 số nằm riêng trong câu để:
 * - Android (SMS User Consent API): app tự đọc mã sau khi người dùng bấm Cho phép;
 * - iPhone: bàn phím tự gợi ý mã (iOS nhận ra tin có chữ "ma"/"code" và một dãy số).
 * Mẫu tin brandname / mẫu ZNS đăng ký với nhà mạng / Zalo phải giữ đúng dạng này.
 */
export const smsText = (code) => `Tom Ca Khoe: ma xac minh cua ban la ${code}. Ma dung trong 5 phut. Khong chia se ma nay cho bat ky ai.`;

/** Gửi mã tới số điện thoại theo OTP_PROVIDER. */
async function deliver(phone, code, purpose, provider) {
  if (provider === "log" || provider === "demo") {
    if (process.env.NODE_TEST_CONTEXT) lastTestCodes.set(`${purpose}:${phone}`, code);
    if (!process.env.NODE_TEST_CONTEXT)
      console.log(`[OTP thử] ${toE164(phone)} · ${PURPOSE_TEXT[purpose]} · mã ${code} (chưa gửi tin thật, OTP_PROVIDER=${provider})`);
    return;
  }
  // Chỗ gắn Zalo ZNS / SMS khi có tài khoản dịch vụ: gửi tới toE164(phone), nội dung smsText(code).
  throw Object.assign(new Error(`Chưa cấu hình dịch vụ gửi mã "${provider}".`), { status: 503 });
}

/**
 * Tạo và gửi mã mới. Trả { resendIn, expiresIn, demoCode? } hoặc { error, status, retryAfter }.
 */
export async function sendOtp(phone, purpose, now = Date.now()) {
  const id = otpId(purpose, phone);
  const old = await store.get("otp", id);
  const dayStart = old && now - old.dayStart < DAY_MS ? old.dayStart : now;
  const sends = old && dayStart === old.dayStart ? old.sends || 0 : 0;
  if (old && now - old.sentAt < RESEND_MS) {
    const wait = Math.ceil((old.sentAt + RESEND_MS - now) / 1000);
    return { error: `Vui lòng chờ ${wait} giây để gửi lại mã.`, status: 429, retryAfter: wait };
  }
  if (sends >= MAX_SENDS_PER_DAY) {
    const wait = Math.ceil((dayStart + DAY_MS - now) / 1000);
    return {
      error: "Số này đã nhận quá nhiều mã trong 24 giờ. Vui lòng thử lại sau hoặc liên hệ chuyên gia.",
      status: 429,
      retryAfter: wait,
    };
  }
  const code = fixedTestCode() || String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
  const provider = otpProvider();
  const demo = provider === "demo";
  // Chưa có dịch vụ gửi tin thật ("log"/"demo"): trả mã về app để hiện như tin nhắn giả lập.
  const showCode = demo || provider === "log";
  const rec = {
    demo,
    codeHash: sha256(`${id}:${code}`),
    sentAt: now,
    codeExpiresAt: now + OTP_TTL_MS,
    tries: 0,
    dayStart,
    sends: sends + 1,
    // Bản ghi giữ đủ lâu để đếm số lần gửi trong ngày; MongoDB tự xoá sau đó.
    expiresAt: new Date(Math.max(now + OTP_TTL_MS, dayStart + DAY_MS)).toISOString(),
  };
  try {
    await deliver(phone, code, purpose, provider);
  } catch (e) {
    return { error: e.message, status: e.status || 502 };
  }
  const found = await store.update("otp", id, (x) => Object.assign(x, rec));
  if (!found) await store.add("otp", { id, createdAt: new Date(now).toISOString(), ...rec }).catch(() => store.update("otp", id, (x) => Object.assign(x, rec)));
  return { resendIn: RESEND_MS / 1000, expiresIn: OTP_TTL_MS / 1000, ...(showCode ? { demoCode: code } : {}) };
}

/**
 * Kiểm tra mã. Đúng thì huỷ mã (chỉ dùng được một lần) và trả { ok: true }; sai thì trả { error }.
 */
export async function verifyOtp(phone, purpose, code, now = Date.now()) {
  const id = otpId(purpose, phone);
  const input = String(code ?? "").replace(/\s/g, "");
  // Giữ chỗ một lượt thử TRƯỚC khi so mã (sửa có kiểm tra phiên bản): gửi song song nhiều mã cũng không vượt MAX_TRIES.
  let rec = null, status = "ok";
  const found = await store.update("otp", id, (x) => {
    rec = { ...x };
    if (!x.codeHash || now > x.codeExpiresAt || (x.demo && otpProvider() !== "demo"))
      return void (status = "expired");
    if ((x.tries || 0) >= MAX_TRIES) return void (status = "locked");
    status = "ok";
    x.tries = (x.tries || 0) + 1;
    rec.tries = x.tries;
  });
  if (!found || status === "expired") return { error: "Mã đã hết hạn. Vui lòng bấm Gửi lại mã." };
  if (status === "locked") return { error: "Nhập sai quá nhiều lần. Vui lòng bấm Gửi lại mã." };
  const ok =
    /^\d{6}$/.test(input) && crypto.timingSafeEqual(Buffer.from(sha256(`${id}:${input}`)), Buffer.from(rec.codeHash));
  if (!ok) {
    const left = MAX_TRIES - rec.tries;
    return { error: left > 0 ? `Mã không đúng. Còn ${left} lần thử.` : "Nhập sai quá nhiều lần. Vui lòng bấm Gửi lại mã." };
  }
  // Huỷ mã đã dùng (chỉ dùng được một lần) nhưng giữ bộ đếm số lần gửi trong ngày. Hai yêu cầu cùng đúng mã song song:
  // chỉ yêu cầu đầu tiên huỷ được mã.
  let consumed = false;
  await store.update("otp", id, (x) => {
    consumed = x.codeHash === rec.codeHash;
    if (consumed) Object.assign(x, { codeHash: null, tries: 0 });
  });
  return consumed ? { ok: true, ...(rec.demo ? { demo: true } : {}) } : { error: "Mã đã được dùng. Vui lòng bấm Gửi lại mã." };
}
