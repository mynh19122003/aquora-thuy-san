import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { IncomingMessage, ServerResponse } from "node:http";
import { Socket } from "node:net";
import os from "node:os";
import path from "node:path";

const dir = await fs.mkdtemp(path.join(os.tmpdir(), "aquora-outside-catalog-"));
process.env.AQUORA_DATA_DIR = dir;
process.env.MONGODB_URI = "";
process.env.ADMIN_PASSWORD = "test-admin-outside-catalog";
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "gemini-test-key";
process.env.GEMINI_BASE_URL = "https://gemini-test.example";

const { default: app } = await import("../server.js");
const { store } = await import("../src/store.js");
const { aiGate } = await import("../src/ai-gate.js");

after(() => fs.rm(dir, { recursive: true, force: true }));

// Qua toàn bộ middleware Express với request/response Node, dùng luồng trong bộ nhớ.
function call(url, { body, admin = false } = {}) {
  const req = new IncomingMessage(new Socket());
  req.url = url;
  req.method = body ? "POST" : "GET";
  if (body) {
    const bytes = Buffer.from(JSON.stringify(body));
    req.headers["content-type"] = "application/json";
    req.headers["content-length"] = String(bytes.length);
    req.push(bytes);
  }
  if (admin) req.headers["x-admin-key"] = process.env.ADMIN_PASSWORD;
  req.push(null);
  const res = new ServerResponse(req);
  return new Promise((resolve, reject) => {
    res.end = (data) => resolve(new Response(data, { status: res.statusCode, headers: res.getHeaders() }));
    app.handle(req, res, (err) => reject(err || new Error(`Không tìm thấy route ${url}`)));
  });
}

const notice = "Chưa có trong thư viện — nhận định tham khảo của AI, cần chuyên gia xác nhận";
const suggestion = {
  name: "Hội chứng tổn thương vây",
  agent: "Chưa rõ",
  signs: ["Vây rách ở nhiều cá"],
  actions: ["Kiểm tra và theo dõi chất lượng nước ao.", "Liên hệ chuyên gia để được hướng dẫn lấy mẫu."],
  confidence: 58,
};

test("chẩn đoán dò kho trước và quản trị chỉ liệt kê nhận định ngoài thư viện đã lưu", async (t) => {
  let payload, calls = 0;
  t.mock.method(aiGate, "run", (_kind, fn) => fn());
  t.mock.method(globalThis, "fetch", (url, init) => {
    assert.equal(new URL(url).origin, process.env.GEMINI_BASE_URL);
    calls++;
    const request = JSON.parse(init.body);
    const schema = request.generationConfig.responseJsonSchema;
    assert.ok(!schema.required.includes("outside_catalog"));
    assert.equal(schema.properties.outside_catalog.properties.signs.items.type, "string");
    return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify(payload) }] } }] });
  });
  async function diagnose(phone, species, clientRef, description = "Nhiều con có dấu hiệu bất thường") {
    const response = await call("/api/diagnose", {
      body: { phone, species, description, clientRef },
    });
    assert.equal(response.status, 200);
    return response.json();
  }
  const catalog = await (await call("/api/catalog")).json();
  const disease = catalog.diseases.find((d) => d.id === "hoai-tu-gan-tuy");
  const unknown = { disease_id: "unknown", confidence: 58, differentials: [], photo_tips: "Chụp cận vây cá." };

  payload = { ...unknown, disease_id: disease.id, outside_catalog: suggestion };
  const matched = await diagnose("0901234561", "tom-the");
  assert.equal(matched.result.disease_id, disease.id);
  assert.deepEqual(matched.disease.protocol, disease.protocol);
  assert.deepEqual(matched.products.map((p) => p.id), disease.productIds);
  assert.equal(matched.result.outside_catalog, undefined);
  assert.equal(matched.outside_catalog_notice, undefined);

  payload = unknown;
  const unclear = await diagnose("0901234562", "ca-ro-phi");
  assert.deepEqual(unclear.result, unknown);
  assert.equal(unclear.disease, null);
  assert.equal(unclear.outside_catalog_notice, undefined);

  payload = { ...unknown, outside_catalog: {
    ...suggestion,
    actions: [suggestion.actions[0], "Dùng thuốc liều 2 mg/L", suggestion.actions[1]],
  } };
  const first = await diagnose("0901234563", "ca-ro-phi", "outside_ref");
  assert.equal(first.result.disease_id, "unknown");
  assert.equal(first.disease, null);
  assert.deepEqual(first.products, []);
  assert.deepEqual(first.result.outside_catalog, suggestion);
  assert.deepEqual(first.result.immediate_actions, suggestion.actions);
  assert.equal(first.outside_catalog_notice, notice);
  const saved = await store.get("leads", first.id);
  assert.deepEqual(saved.ai.result.outside_catalog, suggestion);
  assert.equal(saved.hasOutsideCatalog, true);
  const oldCalls = calls;
  assert.deepEqual(await diagnose("0901234563", "ca-ro-phi", "outside_ref"), first);
  assert.equal(calls, oldCalls);

  const reused = await diagnose("0901234567", "ca-ro-phi");
  assert.notEqual(reused.id, first.id);
  assert.deepEqual(reused.result, first.result);
  assert.equal(calls, oldCalls);
  payload = { ...unknown, outside_catalog: { ...suggestion, name: suggestion.name.toUpperCase().normalize("NFD") } };
  const second = await diagnose("0901234564", "ca-ro-phi", undefined, "Vây cá bị tổn thương");
  payload = { ...unknown, outside_catalog: { ...suggestion, signs: [] } };
  assert.equal((await diagnose("0901234565", "ca-ro-phi", undefined, "Nhiều cá có vây rách")).result.outside_catalog, undefined);
  payload = { ...unknown, confidence: 0, outside_catalog: suggestion };
  assert.equal((await diagnose("0901234566", "ca-ro-phi", undefined, "Một số con có vây rách")).result.outside_catalog, undefined);

  assert.equal((await call("/api/admin/outside-catalog")).status, 401);
  assert.equal((await call(`/api/admin/leads?caseId=${first.id}`)).status, 401);
  const groupsResponse = await call("/api/admin/outside-catalog", { admin: true });
  assert.equal(groupsResponse.status, 200);
  const groups = await groupsResponse.json();
  assert.equal(groups.length, 1);
  assert.equal(groups[0].name.normalize("NFC").toLocaleLowerCase("vi"), suggestion.name.toLocaleLowerCase("vi"));
  assert.equal(groups[0].count, 3);
  assert.deepEqual(groups[0].cases.map((c) => c.id).sort(), [first.id, second.id, reused.id].sort());
  assert.ok(groups[0].cases.every((c) => Object.keys(c).length === 2 && c.createdAt));

  const original = await call(`/api/admin/leads?caseId=${first.id}`, { admin: true });
  assert.equal(original.status, 200);
  assert.deepEqual(await original.json(), [saved]);
  assert.deepEqual(await (await call("/api/catalog")).json(), catalog);
});
