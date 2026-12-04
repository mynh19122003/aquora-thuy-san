// Giới hạn số lần gọi theo khoá (IP, số điện thoại…) trong một khoảng thời gian, chống gửi tràn làm hết lượt AI
// miễn phí và đầy ổ đĩa. Lưu trong bộ nhớ của từng tiến trình (chạy N tiến trình thì mức thực tế gấp N lần).
//
// Nhà mạng di động ở Việt Nam cho nhiều thuê bao dùng chung một IP (CGNAT), nên giới hạn theo IP đặt rộng; giới hạn
// chặt hơn đặt theo số điện thoại. RATE_LIMIT_SCALE (mặc định 1) nhân mọi mức, ví dụ 2 để nới gấp đôi.

const scale = () => Math.max(0.1, Number(process.env.RATE_LIMIT_SCALE) || 1);

export function createLimiter({ limit, windowMs, now = () => Date.now() }) {
  const hits = new Map(); // khoá -> các thời điểm gọi trong cửa sổ
  let sweptAt = now();
  return {
    /** Ghi một lượt cho khoá; trả số giây phải chờ nếu vượt mức, 0 nếu được phép. */
    hit(key) {
      const t = now();
      const max = Math.max(1, Math.round(limit * scale()));
      // Dọn khoá cũ định kỳ để bộ nhớ không phình.
      if (t - sweptAt > windowMs) {
        for (const [k, v] of hits) if (!v.length || v[v.length - 1] <= t - windowMs) hits.delete(k);
        sweptAt = t;
      }
      const list = (hits.get(key) || []).filter((x) => x > t - windowMs);
      if (list.length >= max) {
        hits.set(key, list);
        return Math.ceil((list[0] + windowMs - t) / 1000);
      }
      list.push(t);
      hits.set(key, list);
      return 0;
    },
  };
}

const MIN = 60_000;

/**
 * Middleware giới hạn theo IP (req.ip lấy đúng IP thật sau Caddy nhờ TRUST_PROXY). Đặt TRƯỚC bước nhận ảnh
 * (multer) để yêu cầu vượt mức bị từ chối trước khi phải đọc ảnh.
 */
export function limitByIp(name, { limit, windowMs }) {
  const limiter = createLimiter({ limit, windowMs });
  return (req, res, next) => {
    const wait = limiter.hit(`${name}:${req.ip || ""}`);
    if (!wait) return next();
    res.set("Retry-After", String(wait)).status(429).json({ error: tooMany(wait) });
  };
}

export const tooMany = (wait) =>
  `Gửi quá nhiều lần, vui lòng thử lại sau ${wait >= 90 ? `${Math.ceil(wait / 60)} phút` : `${wait} giây`}.`;

// Các mức dùng chung (theo IP trừ khi ghi khác).
export const LIMITS = {
  diagnoseIp: { limit: 120, windowMs: 60 * MIN }, // chẩn đoán + nước ao, cả nhóm thuê bao chung IP
  diagnosePhone: { limit: 20, windowMs: 60 * MIN }, // theo số điện thoại gửi kèm
  contact: { limit: 30, windowMs: 60 * MIN },
  orders: { limit: 30, windowMs: 60 * MIN },
  register: { limit: 20, windowMs: 60 * MIN },
  otp: { limit: 20, windowMs: 60 * MIN }, // gửi mã OTP theo IP (ngoài giới hạn theo từng số trong src/otp.js)
  reset: { limit: 30, windowMs: 60 * MIN },
  login: { limit: 60, windowMs: 10 * MIN }, // ngoài khoá 10 phút sau 5 lần sai của từng số điện thoại
  adminAuth: { limit: 30, windowMs: 10 * MIN },
  nutritionAsk: { limit: 20, windowMs: 60 * MIN }, // chỉ tính câu hỏi phải gọi AI (không tính câu có trong bộ đệm)
  chatAi: { limit: 30, windowMs: 60 * MIN }, // trò chuyện với AI, theo IP
  expertChat: { limit: 60, windowMs: 60 * MIN }, // tin nhắn gửi chuyên gia, theo tài khoản
};
