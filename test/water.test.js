import test from "node:test";
import assert from "node:assert/strict";
import { normalizeWaterResult } from "../src/ai.js";

const base = { image_type: "mau-nuoc", status: "warn", confidence: 70, summary: "Nước hơi đục", issues: ["Tảo"], actions: ["Thay nước"], readings: [], product_ids: ["bioclear"] };

test("ảnh nước ao bình thường giữ nguyên", () => {
  assert.deepEqual(normalizeWaterResult(base), base);
});

test("ảnh không phải nước ao: độ tin cậy về 0, bỏ sản phẩm và việc cần làm dù AI lỡ trả về", () => {
  const r = normalizeWaterResult({ ...base, image_type: "khac", confidence: 85, summary: "Ảnh chụp tôm", readings: [{ param: "pH", value: "7" }] });
  assert.equal(r.confidence, 0);
  assert.deepEqual(r.product_ids, []);
  assert.deepEqual(r.actions, []);
  assert.deepEqual(r.readings, []);
  assert.equal(r.summary, "Ảnh chụp tôm", "giữ lại lời giải thích của AI");
});

test("không làm hỏng khi kết quả rỗng", () => {
  assert.equal(normalizeWaterResult(undefined), undefined);
});
