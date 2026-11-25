// Script chuyển dữ liệu sang MongoDB: chép đủ bản ghi và ảnh, bỏ phiên hết hạn, chạy lại không tạo trùng.
import test, { after } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { openStore } from "../src/store.js";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-migrate-"));
const uri = process.env.AQUORA_TEST_MONGO_URI;
const mongo = openStore.mongo(uri, { dbName: "aquora-test-migrate", uploadDir: path.join(dir, "uploads-dich") });
after(async () => {
  await mongo.client.close();
  fs.rmSync(dir, { recursive: true, force: true });
});

const run = () =>
  execFileSync(process.execPath, ["scripts/migrate-to-mongo.js"], {
    env: {
      ...process.env,
      SOURCE_DIR: path.join(dir, "nguon"),
      MONGODB_URI: uri,
      MONGODB_DB: "aquora-test-migrate",
      AQUORA_UPLOAD_DIR: path.join(dir, "uploads-dich"),
    },
    encoding: "utf8",
  });

test("chép bản ghi và ảnh từ thư mục file sang MongoDB, chạy lại không trùng", async () => {
  const src = openStore.file(path.join(dir, "nguon"));
  await src.add("users", { id: "u1", createdAt: "2026-11-01T00:00:00Z", phone: "0911111111", passHash: "x:y" });
  await src.add("sessions", { id: "s-con", userId: "u1", createdAt: "2026-11-01T00:00:00Z", expiresAt: "2099-01-01T00:00:00Z", revoked: false });
  await src.add("sessions", { id: "s-het", userId: "u1", createdAt: "2026-01-01T00:00:00Z", expiresAt: "2026-02-01T00:00:00Z", revoked: false });
  await src.add("leads", { id: "ca1", createdAt: "2026-11-02T00:00:00Z", userId: "u1", image: "ca1.png", phone: "0911111111" });
  await src.add("galleries", { id: "home", items: [{ file: "m-0123456789abcdef.jpg", caption: "Ao" }] });
  await src.saveImage("ca1.png", Buffer.from([1, 2]), "image/png");
  await src.saveImage("m-0123456789abcdef.jpg", Buffer.from([3]), "image/jpeg");

  const out = run();
  assert.match(out, /Xong/);
  assert.equal((await mongo.get("users", "u1")).phone, "0911111111");
  assert.ok(await mongo.get("sessions", "s-con"));
  assert.equal(await mongo.get("sessions", "s-het"), null, "phiên hết hạn không chuyển");
  assert.equal((await mongo.find("leads", { userId: "u1" })).length, 1);
  assert.deepEqual([...(await mongo.getImage("ca1.png")).buffer], [1, 2]);
  assert.ok(await mongo.getImage("m-0123456789abcdef.jpg"));

  run();
  assert.equal(await mongo.count("leads", {}), 1, "chạy lại không tạo trùng");
});
