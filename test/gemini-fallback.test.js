import test from "node:test";
import assert from "node:assert/strict";
import { aiGate } from "../src/ai-gate.js";

process.env.AI_PROVIDER = "gemini";
process.env.AI_TIMEOUT_MS = "125";
process.env.GEMINI_API_KEY = "gemini-test-key";
process.env.GEMINI_MODEL = "gemini-primary-test";
process.env.GEMINI_FALLBACK_MODEL = "gemini-fallback-test";
process.env.GEMINI_BASE_URL = "https://gemini-test.example";
process.env.GEMINI_PROXY_KEY = "fake-worker-key";

const { diagnose, resultMeta } = await import("../src/ai.js");
const payload = { disease_id: "unknown", confidence: 0, differentials: [] };
const models = [process.env.GEMINI_MODEL, process.env.GEMINI_FALLBACK_MODEL];

function mockGemini(t, firstCall) {
  const calls = [];
  t.mock.method(aiGate, "run", (_kind, fn) => fn());
  t.mock.method(globalThis, "fetch", (url, { signal, headers }) => {
    const endpoint = new URL(url);
    calls.push(endpoint.pathname.split("/").at(-1).split(":")[0]);
    assert.equal(endpoint.origin, process.env.GEMINI_BASE_URL);
    assert.equal(new Headers(headers).get("x-proxy-key"), process.env.GEMINI_PROXY_KEY);
    if (calls.length === 1) return firstCall(signal);
    return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify(payload) }] } }] });
  });
  return calls;
}

for (const [label, firstCall] of [
  ["504 từ Cloudflare", () => new Response("<html>Gateway time-out</html>", { status: 504 })],
  ["502 từ Cloudflare", () => new Response("Bad gateway", { status: 502 })],
  ["lỗi mạng không có status", () => { throw new TypeError("fetch failed"); }],
  ["DEADLINE_EXCEEDED", () => Response.json({ error: { status: "DEADLINE_EXCEEDED" } }, { status: 503 })],
]) {
  test(`Gemini chuyển ngay sang model dự phòng khi gặp ${label}`, async (t) => {
    const calls = mockGemini(t, firstCall);
    const result = await diagnose({ species: "tom-the" });
    assert.deepEqual(result, payload);
    assert.deepEqual(calls, models);
    assert.deepEqual(resultMeta(result), { provider: "gemini", model: models[1] });
  });
}

test("Gemini huỷ lượt gọi quá thời hạn và chuyển model", async (t) => {
  let aborted = false;
  const calls = mockGemini(t, (signal) => new Promise((_, reject) => {
    const guard = setTimeout(() => reject(new Error("SDK không huỷ lượt gọi")), 1500);
    signal.addEventListener("abort", () => {
      aborted = true;
      clearTimeout(guard);
      reject(signal.reason);
    }, { once: true });
  }));
  const result = await diagnose({ species: "tom-the" });
  assert.ok(aborted);
  assert.deepEqual(calls, models);
  assert.equal(resultMeta(result).model, models[1]);
});

test("Gemini ném ngay lỗi HTTP 400", async (t) => {
  const calls = mockGemini(t, () => Response.json({ error: { status: "INVALID_ARGUMENT" } }, { status: 400 }));
  await assert.rejects(diagnose({ species: "tom-the" }), { status: 400 });
  assert.deepEqual(calls, models.slice(0, 1));
});
