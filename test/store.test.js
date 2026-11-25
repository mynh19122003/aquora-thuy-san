// Hợp đồng chung của lớp lưu trữ: kiểu file và MongoDB phải cho kết quả giống nhau.
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { openStore } from "../src/store.js";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-store-"));
const stores = {};
before(async () => {
  stores.file = openStore.file(path.join(dir, "file"));
  stores.mongo = openStore.mongo(process.env.AQUORA_TEST_MONGO_URI, { dbName: "store-test", uploadDir: path.join(dir, "mongo-uploads") });
});
after(async () => {
  await stores.mongo?.client.close();
  fs.rmSync(dir, { recursive: true, force: true });
});

for (const kind of ["file", "mongo"]) {
  test(`${kind}: thêm, lấy theo id, tìm theo trường, đếm, chia trang, mới nhất trước`, async () => {
    const s = stores[kind];
    for (let i = 1; i <= 5; i++)
      await s.add("leads", { id: `c${i}`, createdAt: `2026-11-0${i}T00:00:00Z`, userId: i % 2 ? "u1" : "u2", image: `c${i}.jpg`, dataset: i === 3 });
    assert.equal((await s.get("leads", "c2")).userId, "u2");
    assert.equal(await s.get("leads", "khong-co"), null);
    assert.deepEqual((await s.find("leads", { userId: "u1" })).map((x) => x.id), ["c5", "c3", "c1"]);
    assert.deepEqual((await s.find("leads", {}, { limit: 2, skip: 1 })).map((x) => x.id), ["c4", "c3"]);
    assert.equal(await s.count("leads", { userId: "u2" }), 2);
    assert.equal((await s.findOne("leads", { image: "c3.jpg", userId: "u1" })).id, "c3");
    assert.equal(await s.findOne("leads", { image: "c3.jpg", userId: "u2" }), null);
    assert.deepEqual((await s.find("leads", { dataset: true })).map((x) => x.id), ["c3"]);
    assert.equal((await s.list("leads")).length, 5);
    assert.ok(!("_id" in (await s.get("leads", "c1"))), "không lộ trường nội bộ của MongoDB");
  });

  test(`${kind}: sửa bản ghi, ảnh, chặn bộ lọc có toán tử`, async () => {
    const s = stores[kind];
    assert.equal(await s.update("leads", "c1", (x) => (x.status = "da-lien-he")), true);
    assert.equal((await s.get("leads", "c1")).status, "da-lien-he");
    assert.equal(await s.update("leads", "khong-co", () => {}), false);
    await s.saveImage("a.png", Buffer.from([1, 2, 3]), "image/png");
    const img = await s.getImage("a.png");
    assert.equal(img.mime, "image/png");
    assert.deepEqual([...img.buffer], [1, 2, 3]);
    assert.equal(await s.getImage("../../etc/passwd"), null);
    await assert.rejects(() => s.find("users", { phone: { $ne: "" } }), /Bộ lọc không hợp lệ/);
    await assert.rejects(() => s.findOne("users", { $where: "1" }), /Bộ lọc không hợp lệ/);
  });
}

test("mongo: số điện thoại là duy nhất, phiên hết hạn có trường để MongoDB tự xoá", async () => {
  const s = stores.mongo;
  await s.add("users", { id: "u1", createdAt: "2026-11-01T00:00:00Z", phone: "0911111111" });
  await assert.rejects(() => s.add("users", { id: "u2", createdAt: "2026-11-02T00:00:00Z", phone: "0911111111" }));
  await s.add("sessions", { id: "h1", userId: "u1", createdAt: "2026-11-01T00:00:00Z", expiresAt: "2027-01-01T00:00:00.000Z", revoked: false });
  const raw = await s.client.db("store-test").collection("sessions").findOne({ _id: "h1" });
  assert.ok(raw._expire instanceof Date);
  const idx = await s.client.db("store-test").collection("sessions").indexes();
  assert.ok(idx.some((i) => i.expireAfterSeconds === 0));
});
