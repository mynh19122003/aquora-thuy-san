// Số liệu bảng tổng quan: người dùng, ao nuôi, AI, nhắn tin chuyên gia.
import test from "node:test";
import assert from "node:assert/strict";

process.env.MONGODB_URI ??= "";
const { appStats, responseMinutes } = await import("../src/dashboard.js");

const now = Date.parse("2026-12-05T05:00:00Z");
const ago = (h) => new Date(now - h * 3600e3).toISOString();

test("thời gian trả lời: tính từ tin đầu chưa được trả lời tới tin trả lời kế tiếp", () => {
  const msgs = [
    { from: "user", at: ago(10) },
    { from: "user", at: ago(9) },
    { from: "staff", at: ago(8) }, // 120 phút từ tin đầu
    { from: "staff", at: ago(7) }, // trả lời thêm, không tính
    { from: "user", at: ago(2) },
    { from: "staff", at: ago(1.5) }, // 30 phút
    { from: "user", at: ago(1) }, // đang chờ, chưa tính
  ];
  assert.deepEqual(responseMinutes(msgs), [120, 30]);
  assert.deepEqual(responseMinutes(msgs, now - 3 * 3600e3), [30], "chỉ tính lượt trả lời trong khoảng");
});

test("tổng quan app: bỏ tài khoản quản trị, đếm ao đang nuôi theo loài, tin đang chờ lâu nhất trước", () => {
  const s = appStats({
    now,
    users: [
      { id: "a", createdAt: ago(2) },
      { id: "b", createdAt: ago(24 * 20) },
      { id: "c", createdAt: ago(24 * 60) },
      { id: "q", role: "admin", createdAt: ago(1) },
    ],
    userData: [
      {
        id: "a",
        data: {
          ponds: [
            { species: "tom-the", stocked: 100000, harvestKg: null, feeds: [{ date: ago(5), kg: 12.4 }, { date: ago(24 * 40), kg: 9 }], water: [{ date: ago(3) }] },
            { species: "tom-the", stocked: 50000, harvestKg: 900, harvestedAt: ago(24 * 3), feeds: [] },
            { species: "ca-tra", stocked: 2000, deleted: true },
          ],
        },
      },
      { id: "b", data: { ponds: [{ species: "ca-tra", stocked: 3000, harvestKg: null, feeds: [{ date: ago(1), kg: 3.6 }] }] } },
    ],
    aiChats: [{ createdAt: ago(1), askExpert: true }, { createdAt: ago(24 * 40) }],
    nutritionQs: [{ createdAt: ago(3), askExpert: false }],
    threads: [
      { id: "t1", name: "Anh Ba", lastFrom: "user", lastText: "Cứu", updatedAt: ago(30), unreadStaff: true, messages: [{ from: "user", at: ago(30) }] },
      { id: "t2", lastFrom: "user", updatedAt: ago(2), messages: [{ from: "user", at: ago(3) }, { from: "staff", at: ago(2.5) }, { from: "user", at: ago(2) }] },
      { id: "t3", lastFrom: "staff", updatedAt: ago(5), messages: [] },
    ],
    reports: [{ reviewedAt: null }, { reviewedAt: ago(1) }],
  });
  assert.deepEqual(s.users, { total: 3, new7: 1, new30: 2, syncing: 2 });
  assert.equal(s.ponds.active, 2, "ao xoá và ao đã thu không tính là đang nuôi");
  assert.equal(s.ponds.harvested30, 1);
  assert.equal(s.ponds.stocked, 103000);
  assert.deepEqual(s.ponds.bySpecies.map((x) => [x.species, x.ponds]), [["tom-the", 1], ["ca-tra", 1]]);
  assert.equal(s.ponds.feedLogs30, 2);
  assert.equal(s.ponds.feedKg30, 16);
  assert.equal(s.ponds.waterLogs30, 1);
  assert.deepEqual(s.ai, { chats30: 1, nutrition30: 1, askExpert30: 1, reportsPending: 1 });
  assert.equal(s.expert.waitingCount, 2);
  assert.deepEqual(s.expert.waiting.map((w) => w.id), ["t1", "t2"], "chờ lâu nhất trước");
  assert.equal(s.expert.waiting[0].hours, 30);
  assert.equal(s.expert.unread, 1);
  assert.equal(s.expert.medianReplyMinutes30, 30);
  assert.equal(s.days.length, 14);
  assert.equal(s.days.at(-1).ai, 2, "hôm nay: 1 trò chuyện + 1 dinh dưỡng");
  assert.equal(s.days.at(-1).signups, 1, "không tính tài khoản quản trị");
});
