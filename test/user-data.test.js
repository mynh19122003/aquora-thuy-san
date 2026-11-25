// Gộp dữ liệu đồng bộ giữa các máy: không mất nhật ký cho ăn, ao đã xoá không sống lại, lịch sử gộp và xoá đúng.
import test from "node:test";
import assert from "node:assert/strict";
import { cleanUserData, LIMITS, mergeUserData } from "../src/user-data.js";

const pond = (id, updatedAt, extra = {}) => ({ id, updatedAt, name: id, species: "tom-the", stocked: 1000, feeds: [], removedFeedIds: [], ...extra });
const feed = (id, date, kg = 1) => ({ id, date, kg });
const T = (d) => `2026-11-${String(d).padStart(2, "0")}T00:00:00.000Z`;
const merge = (a, b) => mergeUserData(cleanUserData(a), cleanUserData(b));

test("hai máy cùng ghi thức ăn cho một ao: giữ đủ mọi lần ghi, thông tin ao lấy bản mới hơn", () => {
  const a = { ponds: [pond("ao1", T(10), { name: "Ao cũ", feeds: [feed("f1", T(9)), feed("f2", T(10))] })] };
  const b = { ponds: [pond("ao1", T(11), { name: "Ao mới", feeds: [feed("f1", T(9)), feed("f3", T(11))] })] };
  const m = merge(a, b);
  assert.equal(m.ponds.length, 1);
  assert.equal(m.ponds[0].name, "Ao mới");
  assert.deepEqual(m.ponds[0].feeds.map((f) => f.id), ["f3", "f2", "f1"], "mới nhất trước, không trùng");
});

test("xoá một lần ghi ở máy này thì máy kia không làm nó quay lại", () => {
  const a = { ponds: [pond("ao1", T(12), { feeds: [feed("f2", T(10))], removedFeedIds: ["f1"] })] };
  const b = { ponds: [pond("ao1", T(10), { feeds: [feed("f1", T(9)), feed("f2", T(10))] })] };
  assert.deepEqual(merge(a, b).ponds[0].feeds.map((f) => f.id), ["f2"]);
  assert.deepEqual(merge(b, a).ponds[0].feeds.map((f) => f.id), ["f2"], "thứ tự gộp không ảnh hưởng");
});

test("ao đã xoá không sống lại; sửa sau lúc xoá thì giữ", () => {
  const del = { ponds: [pond("ao1", T(12), { deleted: true })] };
  const old = { ponds: [pond("ao1", T(10))] };
  assert.equal(merge(old, del).ponds[0].deleted, true);
  assert.equal(merge(del, old).ponds[0].deleted, true);
  const later = { ponds: [pond("ao1", T(13), { name: "Dùng lại" })] };
  assert.equal(merge(del, later).ponds[0].deleted, false);
});

test("lịch sử: gộp theo id, mục đã xoá không quay lại, giữ 100 mục mới nhất", () => {
  const h = (id, d) => ({ id, createdAt: T(d), kind: "disease", raw: { result: { disease_id: "x" } } });
  const m = merge({ history: [h("h1", 1), h("h2", 2)] }, { history: [h("h2", 2), h("h3", 3)], historyDeleted: ["h1"] });
  assert.deepEqual(m.history.map((x) => x.id), ["h3", "h2"]);
  const many = { history: Array.from({ length: 150 }, (_, i) => ({ id: `h${i}`, createdAt: new Date(Date.UTC(2026, 0, 1) + i * 60000).toISOString(), kind: "water", raw: {} })) };
  const big = merge(many, {});
  assert.equal(big.history.length, LIMITS.history);
  assert.equal(big.history[0].id, "h149");
});

test("làm sạch dữ liệu gửi lên: bỏ mục thiếu id/ngày, giới hạn số, cắt chuỗi dài, bỏ lịch sử quá lớn", () => {
  const c = cleanUserData({
    ponds: [{ id: "", updatedAt: T(1) }, { id: "ok", updatedAt: "không phải ngày" }, pond("ao", T(1), { name: "x".repeat(500), survival: 300, stocked: -5 })],
    history: [{ id: "h", createdAt: T(1), raw: { big: "x".repeat(40_000) } }, { id: "h2", createdAt: T(2), kind: "lạ", raw: "chuỗi" }],
  });
  assert.equal(c.ponds.length, 1);
  assert.equal(c.ponds[0].name.length, 60);
  assert.equal(c.ponds[0].survival, 100);
  assert.equal(c.ponds[0].stocked, 0);
  assert.deepEqual(c.history.map((h) => [h.id, h.kind]), [["h2", "disease"]]);
  assert.deepEqual(c.history[0].raw, {});
});
