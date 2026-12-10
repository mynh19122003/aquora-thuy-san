import test, { after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { IncomingMessage, ServerResponse } from "node:http";
import { Socket } from "node:net";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const dir = await fs.mkdtemp(path.join(os.tmpdir(), "aquora-diagnosis-reuse-"));
process.env.AQUORA_DATA_DIR = dir;
process.env.MONGODB_URI = process.env.AQUORA_TEST_MONGO_URI || "";
process.env.MONGODB_DB = "aquora-test-diagnosis-reuse";
process.env.IMAGE_STORE = "disk";
process.env.ADMIN_PASSWORD = "test-admin-diagnosis-reuse";
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "gemini-test-key";
process.env.GEMINI_BASE_URL = "https://gemini-test.example";
process.env.RATE_LIMIT_SCALE = "1";

const { default: app } = await import("../server.js");
const { store } = await import("../src/store.js");
const { register } = await import("../src/accounts.js");
const { aiGate } = await import("../src/ai-gate.js");
const { PROMPT_VERSION } = await import("../src/ai.js");
const { getLibrary, saveDisease } = await import("../src/library.js");

after(async () => {
  await store.client?.close();
  await fs.rm(dir, { recursive: true, force: true });
});

let calls, payload;
const validResult = {
  species: "Tôm sú",
  disease_id: "dom-trang",
  confidence: 85,
  differentials: [],
  image_quality: "tot",
};
beforeEach((t) => {
  calls = 0;
  payload = validResult;
  t.mock.method(aiGate, "run", (_kind, fn) => fn());
  t.mock.method(globalThis, "fetch", (url) => {
    assert.equal(new URL(url).origin, process.env.GEMINI_BASE_URL);
    calls++;
    if (!payload) return Response.json({ error: { message: "Lỗi Gemini giả lập" } }, { status: 400 });
    return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify(payload) }] } }] });
  });
});

async function request(url, { body, form, token, admin = false } = {}) {
  const req = new IncomingMessage(new Socket());
  req.url = url;
  req.method = body || form ? "POST" : "GET";
  if (body || form) {
    const input = new Response(form || JSON.stringify(body));
    const bytes = Buffer.from(await input.arrayBuffer());
    req.headers["content-type"] = form ? input.headers.get("content-type") : "application/json";
    req.headers["content-length"] = String(bytes.length);
    req.push(bytes);
  }
  if (token) req.headers.authorization = `Bearer ${token}`;
  if (admin) req.headers["x-admin-key"] = process.env.ADMIN_PASSWORD;
  req.push(null);
  const res = new ServerResponse(req);
  const response = await new Promise((resolve, reject) => {
    res.end = (data) => resolve(new Response(data, { status: res.statusCode, headers: res.getHeaders() }));
    app.handle(req, res, (err) => reject(err || new Error(`Không tìm thấy route ${url}`)));
  });
  assert.equal(response.status, 200, await response.clone().text());
  return response.json();
}

let phoneNumber = 901230000;
async function submit({ images = [], species = "tom-su", phone = `0${++phoneNumber}`, token, ...fields }) {
  const body = { species, phone, ...fields };
  if (!images.length) return request("/api/diagnose", { body, token });
  const form = new FormData();
  for (const [key, value] of Object.entries(body)) form.append(key, value);
  for (const [i, image] of images.entries()) form.append("images", new Blob([image], { type: "image/png" }), `anh-${i}.png`);
  return request("/api/diagnose", { form, token });
}

function image(background) {
  return sharp({ create: { width: 12, height: 12, channels: 3, background } }).png().toBuffer();
}

test("ảnh giống nhau dùng lại kết quả dù đổi thứ tự, vẫn lưu ca riêng và giữ clientRef", async () => {
  const [red, blue, green] = await Promise.all([image("red"), image("blue"), image("green")]);
  const phone = "0901234999";
  const { token } = await register({ phone, password: "mat-khau-thu" });
  const input = { images: [red, blue], phone, token, clientRef: "first_case" };
  const first = await submit(input);
  payload = { ...validResult, disease_id: "den-mang", confidence: 80 };
  const second = await submit({ ...input, clientRef: "second_case", images: [blue, red], description: "Mô tả mới" });
  assert.notEqual(second.id, first.id);
  assert.deepEqual(second.result, first.result);
  assert.deepEqual(await submit({ ...input, images: [red] }), first);
  assert.equal(calls, 1);

  const cases = await request("/api/me/cases", { token });
  assert.deepEqual(cases.map((entry) => entry.id).sort(), [first.id, second.id].sort());
  assert.ok(cases.every((entry) => entry.images.length === 2));
  const original = await store.get("leads", first.id);
  const reused = await store.get("leads", second.id);
  assert.match(reused.diagnosisFingerprint, /^[a-f0-9]{64}$/);
  assert.equal(reused.diagnosisFingerprint, original.diagnosisFingerprint);
  assert.equal(reused.ai.at, original.ai.at);
  assert.match(reused.log[0].detail, /dùng lại kết quả đã có/);

  assert.equal((await submit({ images: [red, green] })).result.disease_id, "den-mang");
  assert.equal(calls, 2);
  assert.equal((await submit({ images: [red, blue], species: "tom-the" })).result.disease_id, "den-mang");
  assert.equal(calls, 3);
});

test("mô tả chuẩn hoá dùng chung kết quả cho các yêu cầu đồng thời", async () => {
  const [first, second] = await Promise.all([
    submit({ description: "  TÔM   thường bỏ ăn  " }),
    submit({ description: "tôm thường\nbỏ ăn" }),
  ]);
  assert.notEqual(first.id, second.id);
  assert.deepEqual(first.result, second.result);
  assert.equal(calls, 1);
});

test("hết hạn, đổi prompt hoặc ẩn bệnh đều gọi lại AI", async () => {
  const description = "Thấy nhiều đốm rải rác";
  const original = await submit({ description });
  const expired = new Date(Date.now() - 91 * 24 * 60 * 60 * 1000).toISOString();
  await store.update("leads", original.id, (lead) => { lead.ai.at = expired; });
  await submit({ description });
  assert.equal(calls, 2);

  const version = PROMPT_VERSION.diagnose;
  PROMPT_VERSION.diagnose = version + "-test";
  try {
    await submit({ description });
    assert.equal(calls, 3);

    const disease = (await getLibrary()).diseaseById["dom-trang"];
    assert.deepEqual(await saveDisease(disease.id, { ...disease, hidden: true }, "Test"), { id: disease.id });
    try {
      payload = { ...validResult, disease_id: "den-mang" };
      assert.equal((await submit({ description })).result.disease_id, "den-mang");
      assert.equal(calls, 4);
    } finally {
      await saveDisease(disease.id, disease, "Test");
    }
  } finally {
    PROMPT_VERSION.diagnose = version;
  }
});

test("kết quả mơ hồ, ảnh kém và lỗi AI không được dùng lại", async () => {
  const images = [await image("green")];
  payload = { ...validResult, disease_id: "unknown" };
  assert.equal((await submit({ images })).result.disease_id, "unknown");
  payload = { ...validResult, image_quality: "kem" };
  assert.equal((await submit({ images })).result.image_quality, "kem");
  payload = null;
  assert.equal((await submit({ images })).result.aiError, true);
  payload = validResult;
  assert.equal((await submit({ images })).result.disease_id, "dom-trang");
  assert.equal(calls, 4);
});

test("ưu tiên xác nhận chuyên gia và không sao chép ghi chú", async () => {
  const description = "Tôm có dấu bất thường ở mang";
  const first = await submit({ description });
  await submit({ description });
  await request(`/api/admin/leads/${first.id}/lab`, {
    admin: true,
    body: { label: "den-mang", note: "ghi chú riêng" },
  });
  const confirmed = await submit({ description, clientRef: "lab_reuse" });
  assert.equal(confirmed.result.disease_id, "den-mang");
  assert.match(confirmed.result.summary, /chuyên gia xác nhận/);
  assert.doesNotMatch(JSON.stringify(confirmed), /ghi chú riêng/);
  assert.equal(calls, 1);
});
