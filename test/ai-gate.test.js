// Cổng gọi AI: giới hạn đồng thời, giới hạn mỗi phút, tạm ngưng khi hết lượt; lời nhắc chỉ gồm bệnh của loài đã chọn.
import test from "node:test";
import assert from "node:assert/strict";
import { createGate } from "../src/ai-gate.js";
import { diseasesForPrompt, requestOf } from "../src/ai.js";
import { diseases } from "../src/catalog.js";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test("giới hạn số lần gọi cùng lúc: lần sau chờ lần trước xong, chờ quá lâu thì báo bận", async () => {
  const events = [];
  const gate = createGate({ concurrency: 1, rpm: 100, queueWaitMs: 300, onEvent: (k, e) => events.push(e) });
  const order = [];
  const slow = (name, ms) => gate.run("t", async () => (order.push(`${name}+`), await sleep(ms), order.push(`${name}-`), name));
  const [a, b] = await Promise.all([slow("a", 100), slow("b", 10)]);
  assert.deepEqual([a, b], ["a", "b"]);
  assert.deepEqual(order, ["a+", "a-", "b+", "b-"], "b chỉ chạy sau khi a xong");
  const long = slow("c", 600);
  await assert.rejects(() => slow("d", 10), { busy: true });
  await long;
  assert.ok(events.includes("busy"));
});

test("giới hạn mỗi phút: vượt mức thì xếp hàng, quá thời gian chờ thì báo bận", async () => {
  const gate = createGate({ concurrency: 5, rpm: 2, queueWaitMs: 150 });
  await gate.run("t", async () => 1);
  await gate.run("t", async () => 2);
  assert.equal(gate.status().callsLastMinute, 2);
  await assert.rejects(() => gate.run("t", async () => 3), /Nhiều người đang dùng AI/);
});

test("Gemini hết lượt (429): tạm ngưng, yêu cầu sau báo bận ngay không gọi AI; hết hạn ngưng thì gọi lại", async () => {
  let t = 1_000_000;
  const gate = createGate({ concurrency: 2, rpm: 100, queueWaitMs: 100, now: () => t });
  const quota = Object.assign(new Error("Resource exhausted"), { status: 429 });
  await assert.rejects(() => gate.run("t", async () => Promise.reject(quota)), { busy: true });
  assert.ok(gate.status().pausedUntil);
  let called = false;
  await assert.rejects(() => gate.run("t", async () => (called = true)), { busy: true });
  assert.equal(called, false, "đang tạm ngưng thì không gọi AI");
  t += 61_000;
  assert.equal(await gate.run("t", async () => "ok"), "ok");
});

test("hết hạn mức theo ngày thì tạm ngưng 30 phút", async () => {
  let t = 0;
  const gate = createGate({ now: () => t });
  const daily = Object.assign(new Error("Quota exceeded for GenerateRequestsPerDayPerProjectPerModel"), { status: 429 });
  await assert.rejects(() => gate.run("t", async () => Promise.reject(daily)));
  t += 20 * 60_000;
  await assert.rejects(() => gate.run("t", async () => "x"), { busy: true });
  t += 11 * 60_000;
  assert.equal(await gate.run("t", async () => "x"), "x");
});

test("lỗi khác không làm tạm ngưng", async () => {
  const gate = createGate({});
  await assert.rejects(() => gate.run("t", async () => Promise.reject(new Error("mạng"))), /mạng/);
  assert.equal(gate.status().pausedUntil, null);
});

test("lời nhắc chẩn đoán chỉ gồm bệnh của loài đã chọn; không rõ loài thì gửi cả thư viện", () => {
  const tom = diseasesForPrompt(diseases, "tom-the");
  assert.ok(tom.length > 0 && tom.length < diseases.length);
  assert.ok(tom.every((d) => d.species.includes("tom-the")));
  assert.equal(diseasesForPrompt(diseases, "").length, diseases.length);
  assert.equal(diseasesForPrompt(diseases, "loai-chua-co").length, diseases.length);
  const req = requestOf({ species: "tom-the", description: "x", diseases });
  const ids = req.schema.properties.disease_id.enum;
  assert.deepEqual(ids, [...tom.map((d) => d.id), "healthy", "unknown"]);
  assert.ok(req.system.length < requestOf({ species: "", description: "x", diseases }).system.length, "lời nhắc ngắn hơn");
});
