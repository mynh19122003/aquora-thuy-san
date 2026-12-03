// Gọi Gemini qua trạm trung chuyển Cloudflare Worker (khi Google chặn theo vị trí máy chủ).
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../deploy/cloudflare/gemini-proxy.js";
import { geminiHttpOptions } from "../src/ai.js";

test("không đặt GEMINI_BASE_URL thì gọi thẳng Google", () => {
  const o = geminiHttpOptions({});
  assert.equal(o.baseUrl, undefined);
  assert.equal(o.headers, undefined);
  assert.ok(o.timeout > 0);
});

test("đặt GEMINI_BASE_URL thì gọi qua Worker, kèm mật khẩu Worker", () => {
  const o = geminiHttpOptions({ GEMINI_BASE_URL: " https://gemini.vidu.workers.dev/ ", GEMINI_PROXY_KEY: "abc " });
  assert.equal(o.baseUrl, "https://gemini.vidu.workers.dev");
  assert.deepEqual(o.headers, { "x-proxy-key": "abc" });
});

test("Worker chặn yêu cầu thiếu hoặc sai mật khẩu, và khi chưa cài PROXY_KEY", async () => {
  const url = "https://w.dev/v1beta/models/x:generateContent";
  assert.equal((await worker.fetch(new Request(url), { PROXY_KEY: "dung" })).status, 403);
  assert.equal((await worker.fetch(new Request(url, { headers: { "x-proxy-key": "sai" } }), { PROXY_KEY: "dung" })).status, 403);
  assert.equal((await worker.fetch(new Request(url, { headers: { "x-proxy-key": "" } }), {})).status, 403);
});

test("Worker chuyển nguyên văn tới Google, bỏ mật khẩu Worker và header lộ IP", async (t) => {
  let sent;
  t.mock.method(globalThis, "fetch", async (target, init) => {
    sent = { target, init };
    return new Response("{}", { status: 200 });
  });
  const res = await worker.fetch(
    new Request("https://w.dev/v1beta/models/gemini-flash-latest:generateContent?alt=sse", {
      method: "POST",
      headers: { "x-proxy-key": "dung", "x-goog-api-key": "khoa-gemini", "x-forwarded-for": "1.2.3.4", "cf-connecting-ip": "1.2.3.4" },
      body: '{"contents":[]}',
    }),
    { PROXY_KEY: "dung" }
  );
  assert.equal(res.status, 200);
  assert.equal(sent.target, "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?alt=sse");
  assert.equal(sent.init.method, "POST");
  assert.equal(sent.init.headers.get("x-goog-api-key"), "khoa-gemini");
  assert.equal(sent.init.headers.get("x-proxy-key"), null);
  assert.equal(sent.init.headers.get("x-forwarded-for"), null);
  assert.equal(sent.init.headers.get("cf-connecting-ip"), null);
  assert.equal(new TextDecoder().decode(sent.init.body), '{"contents":[]}');
});
