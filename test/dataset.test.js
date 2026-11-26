// Thống kê độ chính xác của AI so với kết quả xét nghiệm.
import test from "node:test";
import assert from "node:assert/strict";

process.env.MONGODB_URI ??= "";
const { aiAccuracy } = await import("../src/routes/admin-cases.js");

const c = (ai, lab, conf, model = "gemini") => ({
  type: "chan-doan",
  diagnosis: { disease_id: ai, confidence: conf },
  lab: { label: lab, labelName: lab },
  ai: { model, promptVersion: "3" },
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
  ]);
  assert.deepEqual(r.total, { n: 5, correct: 3, pct: 60 });
  const ds = r.byLabel.find((x) => x.label === "dom-trang");
  assert.deepEqual([ds.n, ds.correct, ds.pct], [3, 2, 67]);
  assert.deepEqual(ds.confusedWith, [{ id: "dau-vang", n: 1 }]);
  assert.deepEqual(r.byConfidence.map((b) => [b.band, b.n, b.correct]), [["≥ 80%", 2, 2], ["50–79%", 2, 1], ["< 50%", 1, 0]]);
  assert.equal(r.byModel.length, 2);
});
