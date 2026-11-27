// Lỗi trong hàm async của route không được làm sập tiến trình: trả 500 cho đúng yêu cầu đó, máy chủ vẫn chạy.
import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { createRouter } from "../src/http/router.js";

test("route async ném lỗi: trả 500, máy chủ vẫn phục vụ yêu cầu khác", async () => {
  const router = createRouter();
  router.get("/hong", async () => { throw new Error("giả MongoDB mất kết nối"); });
  router.get("/hong-dong-bo", () => { throw new Error("lỗi đồng bộ"); });
  router.post("/mw", async (_q, _r, next) => next(), async () => { throw new Error("lỗi ở hàm thứ hai"); });
  router.get("/ok", (_q, res) => res.send("ok"));
  const app = express();
  app.use(router);
  app.use((_err, _req, res, _next) => res.status(500).json({ error: "Lỗi máy chủ." }));
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal((await fetch(`${base}/hong`)).status, 500);
    assert.equal((await fetch(`${base}/hong-dong-bo`)).status, 500);
    assert.equal((await fetch(`${base}/mw`, { method: "POST" })).status, 500);
    assert.equal(await (await fetch(`${base}/ok`)).text(), "ok");
  } finally {
    server.close();
  }
});
