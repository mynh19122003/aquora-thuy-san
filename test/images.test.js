// Xử lý ảnh tải lên: xoay đúng chiều, bỏ EXIF (vị trí GPS), giới hạn kích thước, từ chối file không phải ảnh.
import test from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { AI_MAX, prepareImage, STORE_MAX } from "../src/images.js";
import { shardOf } from "../src/store.js";

const photo = (w, h, opts = {}) =>
  sharp({ create: { width: w, height: h, channels: 3, background: "#4a7" } })
    .withMetadata(opts)
    .jpeg()
    .toBuffer();

test("ảnh lớn: lưu tối đa 1600 px, bản gửi AI tối đa 1024 px, đều là JPEG", async () => {
  const r = await prepareImage(await photo(4000, 3000));
  assert.equal(r.error, undefined);
  assert.equal(r.mime, "image/jpeg");
  const stored = await sharp(r.buffer).metadata();
  assert.equal(Math.max(stored.width, stored.height), STORE_MAX);
  const ai = await sharp(Buffer.from(r.ai.base64, "base64")).metadata();
  assert.equal(Math.max(ai.width, ai.height), AI_MAX);
});

test("ảnh nhỏ không bị phóng to", async () => {
  const r = await prepareImage(await photo(300, 200));
  assert.equal((await sharp(r.buffer).metadata()).width, 300);
});

test("xoay theo EXIF rồi bỏ EXIF (không còn thông tin máy, vị trí)", async () => {
  // orientation 6 = ảnh chụp dọc lưu nằm ngang: sau khi xoay, rộng và cao đổi chỗ.
  const r = await prepareImage(await photo(400, 200, { orientation: 6 }));
  const m = await sharp(r.buffer).metadata();
  assert.deepEqual([m.width, m.height], [200, 400]);
  assert.equal(m.exif, undefined);
  assert.equal(m.orientation, undefined);
});

test("từ chối file không phải ảnh", async () => {
  assert.ok((await prepareImage(Buffer.from("%PDF-1.4 không phải ảnh"))).error);
  assert.ok((await prepareImage(Buffer.alloc(0))).error);
});

test("ảnh được chia thư mục con theo tên", () => {
  assert.equal(shardOf("3fa1b2.jpg"), "3f");
  assert.equal(shardOf("m-9c0d1e2f3a4b5c6d.jpg"), "9c", "bỏ tiền tố m- của ảnh minh hoạ");
});

test("ảnh JPEG bị cắt cụt giữa chừng: báo lỗi ảnh, không ném lỗi", async () => {

  const full = await sharp({ create: { width: 800, height: 600, channels: 3, background: "#5a8" } }).jpeg().toBuffer();
  const r = await prepareImage(full.subarray(0, Math.floor(full.length / 2)));
  assert.ok(r.error || r.buffer, "không được ném lỗi");
});
