// Cổng gọi AI: giữ lượt gọi Gemini miễn phí trong hạn mức, không để người dùng chờ vô ích khi đã hết lượt.
//
//   - Giới hạn số lần gọi cùng lúc (AI_CONCURRENCY, mặc định 2) và số lần gọi mỗi phút (AI_RPM, mặc định 10).
//     Yêu cầu vượt mức xếp hàng chờ tối đa AI_QUEUE_WAIT_MS (mặc định 45 giây), quá thì báo bận.
//   - Nếu chuỗi chỉ có Gemini và trả lỗi hết lượt (429), tạm ngưng gọi (1 phút; 30 phút nếu là hạn mức theo ngày).
//     Trong lúc ngưng, yêu cầu mới được trả "AI đang quá tải" ngay, không phải chờ thử lại.
//   - Đếm lượt dùng theo ngày (gọi, thành công, lỗi, hết lượt, bận, dùng bộ đệm) để quản trị viên theo dõi.
//
// Giới hạn tính theo từng tiến trình máy chủ. Chạy nhiều tiến trình (PM2) thì chia AI_RPM cho số tiến trình.
import { store } from "./store.js";

export class AiBusyError extends Error {
  constructor(message = "AI đang quá tải, vui lòng thử lại sau ít phút.") {
    super(message);
    this.name = "AiBusyError";
    this.busy = true;
  }
}

const num = (v, d) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : d);

export function createGate({
  concurrency = num(process.env.AI_CONCURRENCY, 2),
  rpm = num(process.env.AI_RPM, 10),
  queueWaitMs = num(process.env.AI_QUEUE_WAIT_MS, 45_000),
  now = () => Date.now(),
  onEvent = () => {},
} = {}) {
  let running = 0;
  let cooldownUntil = 0;
  let cooldownReason = "";
  const starts = []; // thời điểm bắt đầu các lần gọi trong 60 giây gần nhất
  const waiters = [];

  const slotFree = () => {
    while (starts.length && starts[0] <= now() - 60_000) starts.shift();
    return running < concurrency && starts.length < rpm;
  };
  // Khi nào có thể có chỗ trống theo giới hạn mỗi phút.
  const nextRateSlot = () => (starts.length < rpm ? 0 : starts[0] + 60_000 - now());

  // Giữ chỗ ngay khi cấp (cùng một bước với kiểm tra), để hai yêu cầu đến cùng lúc không cùng lọt qua.
  const take = () => {
    running++;
    starts.push(now());
  };

  function pump() {
    while (waiters.length && slotFree()) {
      const w = waiters.shift();
      clearTimeout(w.timer);
      take();
      w.resolve();
    }
    if (waiters.length && running < concurrency) {
      const wait = nextRateSlot();
      if (wait > 0) setTimeout(pump, wait + 5).unref?.();
    }
  }

  async function acquire(queueWaitLimitMs) {
    if (cooldownUntil > now()) throw new AiBusyError();
    if (!waiters.length && slotFree()) return take();
    await new Promise((resolve, reject) => {
      const w = { resolve, timer: null };
      w.timer = setTimeout(() => {
        waiters.splice(waiters.indexOf(w), 1);
        reject(new AiBusyError("Nhiều người đang dùng AI cùng lúc, vui lòng thử lại sau ít phút."));
      }, Math.min(queueWaitMs, queueWaitLimitMs));
      w.timer.unref?.();
      waiters.push(w);
      pump();
    });
    if (cooldownUntil > now()) {
      running--; // đã được cấp chỗ nhưng trong lúc chờ thì AI bị tạm ngưng: trả chỗ lại
      pump();
      throw new AiBusyError();
    }
  }

  /** Chạy fn() khi tới lượt. Lỗi hết lượt (429) thì bật tạm ngưng. */
  async function run(kind, fn, { queueWaitLimitMs = Infinity } = {}) {
    try {
      await acquire(queueWaitLimitMs);
    } catch (err) {
      onEvent(kind, "busy");
      throw err;
    }
    onEvent(kind, "call");
    try {
      const result = await fn();
      onEvent(kind, "ok");
      return result;
    } catch (err) {
      if (err?.status === 429) {
        const daily = /per.?day|daily/i.test(String(err.cause?.message || err.message));
        cooldownUntil = now() + (daily ? 30 * 60_000 : 60_000);
        cooldownReason = daily ? "Hết lượt Gemini miễn phí trong ngày" : "Gemini báo vượt giới hạn mỗi phút";
        onEvent(kind, "quota");
        throw new AiBusyError();
      }
      onEvent(kind, "error");
      throw err;
    } finally {
      running--;
      pump();
    }
  }

  const status = () => ({
    running,
    waiting: waiters.length,
    callsLastMinute: starts.filter((t) => t > now() - 60_000).length,
    limits: { concurrency, rpm, queueWaitMs },
    pausedUntil: cooldownUntil > now() ? new Date(cooldownUntil).toISOString() : null,
    pausedReason: cooldownUntil > now() ? cooldownReason : "",
  });

  return { run, status };
}

// ---------- Đếm lượt dùng theo ngày (lưu vào kho, kind "ai-usage", id = ngày giờ Việt Nam) ----------
const today = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);

export async function countUsage(kind, event) {
  const id = today();
  const field = `${kind}.${event}`;
  try {
    const found = await store.update("ai-usage", id, (d) => {
      d.counts[field] = (d.counts[field] || 0) + 1;
    });
    if (!found) {
      // Hai yêu cầu cùng tạo bản ghi của ngày mới: bản sau bị trùng id thì cộng vào bản đã có.
      await store
        .add("ai-usage", { id, createdAt: new Date().toISOString(), counts: { [field]: 1 } })
        .catch(() => store.update("ai-usage", id, (d) => (d.counts[field] = (d.counts[field] || 0) + 1)));
    }
  } catch (err) {
    console.error("Không ghi được thống kê AI:", err.message);
  }
}

export const aiGate = createGate({ onEvent: (kind, event) => void countUsage(kind, event) });
