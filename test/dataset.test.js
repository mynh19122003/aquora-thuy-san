// Thống kê độ chính xác của AI so với kết quả xét nghiệm.
import test from "node:test";
import assert from "node:assert/strict";

process.env.MONGODB_URI ??= "";
const { aiAccuracy } = await import("../src/routes/admin-cases.js");

const c = (ai, lab, conf, model = "gemini") => ({
  type: "chan-doan",
  diagnosis: { disease_id: ai, confidence: conf },
  lab: { label: lab, labelName: lab },
  ai: { provider: "gemini", model, promptVersion: "3" },
});

test("độ chính xác: tổng, theo bệnh (nhầm sang bệnh nào), theo mức tin cậy, theo model", () => {
  const r = aiAccuracy([
    c("dom-trang", "dom-trang", 90),
    c("dom-trang", "dom-trang", 85),
    c("dau-vang", "dom-trang", 60),
    c("phan-trang", "hoai-tu-gan-tuy", 40),
    c("phan-trang", "phan-trang", 70, "claude"),
    { type: "nuoc", diagnosis: { disease_id: "x" }, lab: { label: "x" } }, // ca nước ao không tính
    { type: "chan-doan", diagnosis: { disease_id: "dom-trang" } }, // chưa xét nghiệm không tính
    { ...c("dom-trang", "phan-trang", 50), ai: { provider: "demo", model: "demo" } }, // AI chưa chạy: không tính
  ]);
  assert.deepEqual(r.total, { n: 5, correct: 3, pct: 60 });
  const ds = r.byLabel.find((x) => x.label === "dom-trang");
  assert.deepEqual([ds.n, ds.correct, ds.pct], [3, 2, 67]);
  assert.deepEqual(ds.confusedWith, [{ id: "dau-vang", n: 1 }]);
  assert.deepEqual(r.byConfidence.map((b) => [b.band, b.n, b.correct]), [["≥ 80%", 2, 2], ["50–79%", 2, 1], ["< 50%", 1, 0]]);
  assert.equal(r.byModel.length, 2);
});

test("tổng quan: ca theo ngày, bệnh hay gặp (ưu tiên kết quả xét nghiệm), vùng nhiều ca, ca mới chưa xử lý quá 24 giờ", async () => {
  const { overview } = await import("../src/routes/admin-cases.js");
  const now = Date.parse("2026-11-26T05:00:00Z"); // 12 giờ trưa giờ Việt Nam
  const h = 3600e3;
  const l = (hoursAgo, extra) => ({ id: `x${hoursAgo}`, createdAt: new Date(now - hoursAgo * h).toISOString(), status: "moi", ...extra });
  const r = overview([
    l(1, { type: "chan-doan", region: "Cà Mau", diagnosis: { disease_id: "dom-trang" } }),
    l(2, { type: "chan-doan", region: " cà  mau ", diagnosis: { disease_id: "dau-vang" }, lab: { label: "dom-trang" }, status: "da-lien-he" }),
    l(30, { type: "nuoc", region: "Bạc Liêu" }),
    l(50, { type: "chan-doan", region: "Bạc Liêu", diagnosis: { disease_id: "unknown" } }),
    l(24 * 40, { type: "chan-doan", diagnosis: { disease_id: "phan-trang" }, status: "hoan-tat" }), // ngoài 30 ngày
  ], now);
  assert.equal(r.days.length, 14);
  assert.equal(r.days[13].date, "2026-11-26");
  assert.equal(r.days[13].diagnose, 2);
  assert.equal(r.total30, 4);
  assert.deepEqual(r.diseases, [{ id: "dom-trang", n: 2 }], "lấy nhãn xét nghiệm thay cho AI; bỏ 'không xác định'");
  assert.deepEqual(r.regions[0], { region: "Cà Mau", n: 2, topDisease: { id: "dom-trang", n: 2 } }, "gộp cách viết vùng");
  assert.deepEqual(r.pending.map((p) => [p.id, p.hours]), [["x50", 50], ["x30", 30]], "cũ nhất trước");
});
