import assert from "node:assert/strict";
import { after, test } from "node:test";

process.env.MONGODB_URI = process.env.AQUORA_TEST_MONGO_URI;
process.env.MONGODB_DB = "aquora-test-images";
process.env.IMAGE_STORE = "mongo";
if (!process.env.MONGODB_URI) throw new Error("Chạy bằng npm test để có MongoDB thử.");

const { store, mongoStore } = await import("../../src/store.js");
const secondStore = mongoStore(process.env.MONGODB_URI);
after(async () => {
  await Promise.all([store.client.close(), secondStore.client.close()]);
});

test("Ảnh MongoDB giữ đúng byte và MIME giữa các kết nối", async () => {
  const name = "ab12.jpg";
  const buffer = Buffer.from([0xff, 0xd8, 0x00, 0xff, 0xd9]);
  await store.saveImage(name, buffer, "image/jpeg");
  assert.deepEqual(await secondStore.getImage(name), { mime: "image/jpeg", buffer });
  await secondStore.removeImage(name);
  assert.equal(await store.getImage(name), null);
});
