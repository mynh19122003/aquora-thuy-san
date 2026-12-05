// Số liệu cho bảng tổng quan trang quản trị, khớp các tính năng của app: người dùng, ao nuôi (đồng bộ từ app),
// trò chuyện AI, hỏi đáp dinh dưỡng, nhắn tin chuyên gia, báo cáo nội dung AI.
// Hàm thuần (không đọc kho dữ liệu) để dễ kiểm thử; route gom dữ liệu rồi gọi appStats.
import { SPECIES } from "./catalog.js";
import { ROLES } from "./accounts.js";

const DAY = 864e5;
export const vnDay = (t) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10); // ngày theo giờ Việt Nam
const ms = (s) => Date.parse(s) || 0;
const median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** Thời gian chuyên gia trả lời: từ tin đầu tiên người nuôi gửi (chưa được trả lời) tới tin trả lời kế tiếp. */
export function responseMinutes(messages, since = 0) {
  const out = [];
  let waitingFrom = null;
  for (const m of messages || []) {
    const t = ms(m.at);
    if (m.from === "user") waitingFrom ??= t;
    else if (m.from === "staff" && waitingFrom != null) {
      if (t >= since) out.push((t - waitingFrom) / 60e3);
      waitingFrom = null;
    }
  }
  return out;
}

export function appStats({ users = [], userData = [], aiChats = [], nutritionQs = [], threads = [], reports = [], now = Date.now() }) {
  const farmers = users.filter((u) => !ROLES[u.role]);
  const within = (s, days) => now - ms(s) <= days * DAY;

  // Hoạt động 14 ngày: đăng ký mới, câu hỏi AI (trò chuyện + dinh dưỡng), tin nhắn người nuôi gửi chuyên gia.
  const userMsgs = threads.flatMap((t) => (t.messages || []).filter((m) => m.from === "user"));
  const days = [];
  for (let i = 13; i >= 0; i--) {
    const d = vnDay(now - i * DAY);
    const on = (s) => vnDay(ms(s)) === d;
    days.push({
      date: d,
      signups: farmers.filter((u) => on(u.createdAt)).length,
      ai: aiChats.filter((x) => on(x.createdAt)).length + nutritionQs.filter((x) => on(x.createdAt)).length,
      messages: userMsgs.filter((m) => on(m.at)).length,
    });
  }

  // Ao nuôi: từ dữ liệu app đã đồng bộ (chỉ người đăng nhập và bật đồng bộ).
  const ponds = userData.flatMap((d) => (d.data?.ponds || []).filter((p) => !p.deleted));
  const active = ponds.filter((p) => p.harvestKg == null);
  const bySpecies = new Map();
  for (const p of active) {
    const k = p.species || "khac";
    const cur = bySpecies.get(k) || { species: k, name: SPECIES[k] || "Khác", ponds: 0, stocked: 0 };
    cur.ponds++;
    cur.stocked += p.stocked || 0;
    bySpecies.set(k, cur);
  }
  const feeds30 = ponds.flatMap((p) => (p.feeds || []).filter((f) => within(f.date, 30)));
  const water30 = ponds.flatMap((p) => (p.water || []).filter((w) => within(w.date, 30)));

  // Nhắn tin chuyên gia: cuộc đang chờ (tin cuối là của người nuôi), thời gian trả lời 30 ngày.
  const waiting = threads
    .filter((t) => t.lastFrom === "user")
    .map((t) => ({ id: t.id, name: t.name || "", phone: t.phone || "", lastText: t.lastText || "", hours: Math.floor((now - ms(t.updatedAt)) / 3600e3) }))
    .sort((a, b) => b.hours - a.hours);
  const replyMins = threads.flatMap((t) => responseMinutes(t.messages, now - 30 * DAY));

  const ai30 = aiChats.filter((x) => within(x.createdAt, 30));
  const nq30 = nutritionQs.filter((x) => within(x.createdAt, 30));
  const asked = [...ai30, ...nq30];

  return {
    days,
    users: {
      total: farmers.length,
      new7: farmers.filter((u) => within(u.createdAt, 7)).length,
      new30: farmers.filter((u) => within(u.createdAt, 30)).length,
      syncing: userData.length,
    },
    ponds: {
      active: active.length,
      harvested: ponds.length - active.length,
      harvested30: ponds.filter((p) => p.harvestKg != null && within(p.harvestedAt, 30)).length,
      stocked: active.reduce((s, p) => s + (p.stocked || 0), 0),
      bySpecies: [...bySpecies.values()].sort((a, b) => b.ponds - a.ponds),
      feedLogs30: feeds30.length,
      feedKg30: Math.round(feeds30.reduce((s, f) => s + (f.kg || 0), 0)),
      waterLogs30: water30.length,
    },
    ai: {
      chats30: ai30.length,
      nutrition30: nq30.length,
      askExpert30: asked.filter((x) => x.askExpert).length,
      reportsPending: reports.filter((r) => !r.reviewedAt).length,
    },
    expert: {
      threads: threads.length,
      unread: threads.filter((t) => t.unreadStaff).length,
      waitingCount: waiting.length,
      waiting: waiting.slice(0, 10),
      medianReplyMinutes30: replyMins.length ? Math.round(median(replyMins)) : null,
      replies30: replyMins.length,
    },
  };
}
