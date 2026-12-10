import test from "node:test";
import assert from "node:assert/strict";
import { aiGate, AiBusyError } from "../src/ai-gate.js";

const primary = "gemini-primary-test";
const fallback = "gemini-fallback-test";
const proxy = "https://gemini-test.example";
const cfModel = "@cf/meta/llama-4-scout-17b-16e-instruct";
const cfEndpoint = "https://api.cloudflare.com/client/v4/accounts/test-account/ai/v1/chat/completions";
const answer = { answer: "Theo dõi sức ăn của tôm.", tips: [], ask_expert: false };
const diagnosis = {
  species: "Tôm thẻ",
  disease_id: "ma-la",
  confidence: 80,
  summary: "Chưa xác định được bệnh.",
  observed_signs: [],
  differentials: [{ disease_id: "ma-la", probability: 80 }],
  image_quality: "tot",
  needs_lab_test: true,
  immediate_actions: [],
  photo_tips: "",
};
const water = {
  image_type: "khac",
  water_color: "",
  status: "warn",
  confidence: 50,
  summary: "Ảnh không phải nước ao.",
  issues: [],
  readings: [],
  actions: [],
  product_ids: ["ma-la"],
};
const image = { mediaType: "image/jpeg", base64: "AQID" };
const geminiReply = (data = answer) => Response.json({
  candidates: [{ content: { parts: [{ text: JSON.stringify(data) }] } }],
});
const cfReply = (content, model = cfModel) => Response.json({ model, choices: [{ message: { content } }] });
const geminiError = (status) => new Response("Gateway error", { status });

async function setup(t, reply, env = {}, { useCaseLog = false } = {}) {
  const overrides = {
    AI_PROVIDER: "gemini",
    AI_TIMEOUT_MS: "120",
    GEMINI_API_KEY: "gemini-test-key",
    GEMINI_BASE_URL: proxy,
    GEMINI_PROXY_KEY: "worker-test-key",
    GEMINI_MODELS: primary + "," + fallback,
    GEMINI_MODEL: "",
    GEMINI_FALLBACK_MODEL: "",
    CF_ACCOUNT_ID: "",
    CF_AI_TOKEN: "",
    CF_AI_MODEL: "",
    ...env,
  };
  const previous = Object.fromEntries(Object.keys(overrides).map((key) => [key, process.env[key]]));
  Object.assign(process.env, overrides);
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  // Mỗi ca có cấu hình và thời gian nghỉ model độc lập.
  const ai = await import(useCaseLog ? "../src/ai.js" : `../src/ai.js?${encodeURIComponent(t.name)}`);
  const calls = [];
  t.mock.method(aiGate, "run", (_kind, fn) => fn());
  t.mock.method(globalThis, "fetch", (url, { signal, headers, body }) => {
    const endpoint = new URL(url);
    const isGemini = endpoint.origin === proxy;
    const model = isGemini ? endpoint.pathname.split("/").at(-1).split(":")[0] : JSON.parse(body).model;
    if (isGemini) assert.equal(new Headers(headers).get("x-proxy-key"), "worker-test-key");
    calls.push({ model, url: endpoint.href, body: JSON.parse(body), headers: new Headers(headers) });
    return reply(model, signal, calls.length, isGemini);
  });
  return { ai, calls, modelsCalled: () => calls.map(({ model }) => model) };
}

test("429 chuyển model ngay và bỏ qua model trong thời gian nghỉ", async (t) => {
  const { ai, modelsCalled } = await setup(t, (model) => model === primary ? geminiError(429) : geminiReply());
  const request = { message: "Tôm ăn ít", context: "" };
  const result = await ai.askChat(request);
  await ai.askChat(request);
  assert.deepEqual(result, answer);
  assert.deepEqual(ai.resultMeta(result), { provider: "gemini", model: fallback });
  assert.deepEqual(modelsCalled(), [primary, fallback, fallback]);
});

for (const [label, retryDelay, message, cooldown] of [
  ["ưu tiên RetryInfo", "19938s", "Please retry in 1s.", 19_938_000],
  ["đọc thời gian trong thông báo", undefined, "Please retry in 5h32m18.5s.", 19_938_500],
  ["giới hạn 24 giờ", "90000s", "", 86_400_000],
  ["mặc định 3 phút khi thiếu thời gian chờ", undefined, "Quota exceeded.", 180_000],
]) {
  test(`Gemini 429 ${label}`, async (t) => {
    let elapsed = 0;
    const start = new Date(2026, 11, 10, 9).getTime();
    t.mock.method(performance, "now", () => 1000 + elapsed);
    t.mock.method(Date, "now", () => start + elapsed);
    const warn = t.mock.method(console, "warn", () => {});
    const details = retryDelay ? [{ "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay }] : [];
    const { ai, modelsCalled } = await setup(t, (_model, _signal, count) => {
      if (count !== 1) return geminiReply();
      return Response.json({
        error: { code: 429, status: "RESOURCE_EXHAUSTED", message, details },
      }, { status: 429 });
    });
    const request = { message: "Tôm ăn ít", context: "" };

    await ai.askChat(request);
    elapsed = cooldown - 1;
    await ai.askChat(request);
    elapsed = cooldown;
    await ai.askChat(request);

    assert.deepEqual(modelsCalled(), [primary, fallback, fallback, primary]);
    const quotaLogs = warn.mock.calls
      .map(({ arguments: [log] }) => log)
      .filter((log) => log.includes("hết lượt ngày"));
    const endTime = new Date(start + cooldown).toTimeString().slice(0, 5);
    const expectedLogs = cooldown === 180_000 ? [] : [`Gemini ${primary} hết lượt ngày, nghỉ đến ${endTime}`];
    assert.deepEqual(quotaLogs, expectedLogs);
  });
}

for (const [label, failure] of [
  ["503", () => geminiError(503)],
  ["504 từ proxy", () => new Response("<html>Gateway time-out</html>", { status: 504 })],
  ["502 từ proxy", () => geminiError(502)],
  ["lỗi mạng", () => { throw new TypeError("fetch failed"); }],
  ["DEADLINE_EXCEEDED", () => Response.json({ error: { status: "DEADLINE_EXCEEDED" } }, { status: 503 })],
]) {
  test(`Gemini thử lại một lần khi gặp ${label}, rồi chuyển model`, async (t) => {
    const { ai, modelsCalled } = await setup(t, (model) => model === primary ? failure() : geminiReply());
    await ai.askNutrition({ question: "Cho tôm ăn thế nào?", context: "" });
    assert.deepEqual(modelsCalled(), [primary, primary, fallback]);
    await ai.askNutrition({ question: "Nên tăng hay giảm lượng ăn?", context: "" });
    assert.deepEqual(modelsCalled(), [primary, primary, fallback, fallback]);
  });
}

test("Gemini huỷ cả hai lượt quá thời hạn trước khi chuyển model", async (t) => {
  let aborted = 0;
  const { ai, modelsCalled } = await setup(t, (model, signal) => {
    if (model !== primary) return geminiReply();
    return new Promise((_, reject) => {
      const guard = setTimeout(() => reject(new Error("SDK không huỷ lượt gọi")), 1500);
      signal.addEventListener("abort", () => {
        aborted++;
        clearTimeout(guard);
        reject(signal.reason);
      }, { once: true });
    });
  });
  await ai.askChat({ message: "Tôm ăn ít", context: "" });
  assert.equal(aborted, 2);
  assert.deepEqual(modelsCalled(), [primary, primary, fallback]);
});

test("Giữ thứ tự model cũ trước GEMINI_MODELS và bỏ tên trùng", async (t) => {
  const { ai, modelsCalled } = await setup(t, (_, _signal, count) => count === 4 ? geminiReply() : geminiError(429), {
    GEMINI_MODEL: primary,
    GEMINI_FALLBACK_MODEL: fallback,
    GEMINI_MODELS: ` models/${fallback}, ,gemini-third-test,${primary},gemini-fourth-test `,
  });
  await ai.askChat({ message: "Tôm ăn ít", context: "" });
  assert.equal(ai.aiModelName(), primary);
  assert.deepEqual(modelsCalled(), [primary, fallback, "gemini-third-test", "gemini-fourth-test"]);
});

test("Không cấu hình GEMINI_MODELS thì dùng chuỗi Gemini mặc định", async (t) => {
  const { ai, modelsCalled } = await setup(t, (_, _signal, count) => count === 3 ? geminiReply() : geminiError(429), {
    GEMINI_MODELS: "",
  });
  await ai.askChat({ message: "Tôm ăn ít", context: "" });
  assert.deepEqual(modelsCalled(), ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"]);
});

test("Gemini ném ngay HTTP 400 dù có Workers AI", async (t) => {
  const { ai, modelsCalled } = await setup(t, () => geminiError(400), {
    CF_ACCOUNT_ID: "test-account",
    CF_AI_TOKEN: "cf-test-key",
  });
  await assert.rejects(ai.askChat({ message: "Tôm ăn ít", context: "" }), { status: 400 });
  assert.deepEqual(modelsCalled(), [primary]);
});

test("Thiếu token Workers AI thì trả lỗi thân thiện khi hết chuỗi Gemini", async (t) => {
  const { ai, modelsCalled } = await setup(t, () => geminiError(503), { CF_ACCOUNT_ID: "test-account" });
  await assert.rejects(ai.askChat({ message: "Tôm ăn ít", context: "" }), {
    name: "AiBusyError",
    message: /vui lòng thử lại/,
  });
  assert.deepEqual(modelsCalled(), [primary, primary, fallback, fallback]);
});

test("Hết ngân sách tổng thì không bắt đầu lượt gọi khác", async (t) => {
  let elapsed = 0;
  const { ai, modelsCalled } = await setup(t, () => {
    elapsed += 85_000;
    return geminiError(504);
  }, { CF_ACCOUNT_ID: "test-account", CF_AI_TOKEN: "cf-test-key" });
  t.mock.method(performance, "now", () => elapsed);
  await assert.rejects(ai.askChat({ message: "Tôm ăn ít", context: "" }), AiBusyError);
  assert.deepEqual(modelsCalled(), [primary]);
});

test("Workers AI nhận ảnh dự phòng, chuẩn hoá mã bệnh và ghi model thật vào nhật ký", async (t) => {
  const actualModel = cfModel + "-revision";
  const { ai, calls, modelsCalled } = await setup(t, (_, _signal, _count, isGemini) => {
    if (isGemini) return geminiError(429);
    return cfReply("```json\n" + JSON.stringify(diagnosis) + "\n```", actualModel);
  }, { CF_ACCOUNT_ID: "test-account", CF_AI_TOKEN: "cf-test-key" }, { useCaseLog: true });
  const { aiInfo } = await import("../src/http/common.js");
  const result = await ai.diagnose({ species: "tom-the", images: [image, image] });
  const { url, headers, body } = calls.at(-1);
  assert.deepEqual(modelsCalled(), [primary, fallback, cfModel]);
  assert.equal(url, cfEndpoint);
  assert.equal(headers.get("authorization"), "Bearer cf-test-key");
  assert.match(body.messages[0].content, /JSON.*schema/);
  assert.deepEqual(body.messages[1].content.slice(1), Array.from({ length: 2 }, () => ({
    type: "image_url",
    image_url: { url: "data:image/jpeg;base64,AQID" },
  })));
  assert.equal(result.disease_id, "unknown");
  assert.equal(result.confidence, 59);
  assert.deepEqual(result.differentials, []);
  const log = aiInfo(result, "diagnose");
  assert.equal(log.provider, "cloudflare");
  assert.equal(log.model, actualModel);
});

test("Workers AI phục vụ nước ao, dinh dưỡng và chat qua cùng chuỗi", async (t) => {
  const customModel = "@cf/test/vision";
  const chatAnswer = { ...answer, off_topic: false };
  const { ai, calls, modelsCalled } = await setup(t, (_, _signal, count, isGemini) => {
    if (isGemini) return geminiError(429);
    return cfReply(JSON.stringify([water, answer, chatAnswer][count - 3]), customModel);
  }, { CF_ACCOUNT_ID: "test-account", CF_AI_TOKEN: "cf-test-key", CF_AI_MODEL: customModel });
  const result = await ai.diagnoseWater({ image, species: "tom-the" });
  assert.deepEqual(result.product_ids, []);
  assert.equal(ai.normalizeWaterResult(result).confidence, 0);
  assert.deepEqual(await ai.askNutrition({ question: "Cho tôm ăn thế nào?", context: "" }), answer);
  assert.deepEqual(await ai.askChat({ message: "Tôm ăn ít", context: "" }), chatAnswer);
  assert.deepEqual(modelsCalled(), [primary, fallback, customModel, customModel, customModel]);
  assert.equal(typeof calls.at(-1).body.messages[1].content, "string");
});

test("Workers AI trả lỗi thân thiện khi JSON thiếu trường bắt buộc", async (t) => {
  const { ai, modelsCalled } = await setup(t, (_, _signal, _count, isGemini) => {
    return isGemini ? geminiError(429) : cfReply('{"answer":"Thiếu trường."}');
  }, { CF_ACCOUNT_ID: "test-account", CF_AI_TOKEN: "cf-test-key" });
  await assert.rejects(ai.askChat({ message: "Tôm ăn ít", context: "" }), AiBusyError);
  assert.deepEqual(modelsCalled(), [primary, fallback, cfModel]);
});
