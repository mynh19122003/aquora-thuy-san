// Thư viện bệnh chỉnh sửa được. Ghi vào thư mục tạm riêng, không đụng data/ thật.
import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-lib-"));
process.env.AQUORA_DATA_DIR = dir;
delete process.env.UPSTASH_REDIS_REST_URL;
delete process.env.KV_REST_API_URL;
const { getLibrary, saveDisease, saveGallery, validateDisease, isMediaFile } = await import("../src/library.js");
after(() => fs.rmSync(dir, { recursive: true, force: true }));

const base = { name: "Bệnh mới của ốc", severity: "Trung bình", species: ["oc-buou"], symptoms: "Ốc bỏ ăn\nVỏ mỏng" };

test("danh mục có cá chép, trắm cỏ trong bệnh xuất huyết (theo góp ý của khách)", async () => {
  const { diseaseById } = await getLibrary();
  assert.ok(diseaseById["xuat-huyet"].species.includes("ca-chep"));
  assert.ok(diseaseById["xuat-huyet"].species.includes("tram-co"));
});

test("kiểm tra dữ liệu: bắt buộc tên, đối tượng, mức độ, dấu hiệu; tách dòng", () => {
  assert.ok(validateDisease({ ...base, name: "ab" }).error);
  assert.ok(validateDisease({ ...base, species: [] }).error);
  assert.ok(validateDisease({ ...base, species: ["khong-co-loai-nay"] }).error, "loài lạ bị bỏ");
  assert.ok(validateDisease({ ...base, severity: "Siêu nguy hiểm" }).error);
  assert.ok(validateDisease({ ...base, symptoms: "" }).error);
  assert.deepEqual(validateDisease(base).value.symptoms, ["Ốc bỏ ăn", "Vỏ mỏng"]);
});

test("thêm bệnh mới: có hiệu lực ngay, mã tạo từ tên không dấu", async () => {
  const r = await saveDisease(null, base, "KS Lan");
  assert.equal(r.id, "benh-moi-cua-oc");
  const { diseaseById } = await getLibrary();
  assert.equal(diseaseById["benh-moi-cua-oc"].name, "Bệnh mới của ốc");
  assert.ok((await saveDisease(null, base, "KS Lan")).error, "không cho trùng tên");
});

test("sửa bệnh gốc, ẩn bệnh: bệnh ẩn không còn trong danh sách công khai", async () => {
  await saveDisease("xuat-huyet", { ...base, name: "Bệnh xuất huyết", species: ["ca-chep"], hidden: true }, "KS Lan");
  assert.equal((await getLibrary()).diseaseById["xuat-huyet"], undefined);
  const all = await getLibrary({ includeHidden: true });
  assert.equal(all.diseaseById["xuat-huyet"].updatedBy, "KS Lan");
});

test("ảnh: chỉ nhận tên file ảnh minh hoạ hợp lệ, chặn đường dẫn lạ", async () => {
  assert.ok(isMediaFile("m-0123456789abcdef.jpg"));
  assert.ok(!isMediaFile("../.env") && !isMediaFile("9acde69c0d30.jpg"), "không phục vụ ảnh khách gửi");
  await saveGallery("home", [{ file: "m-0123456789abcdef.jpg", caption: "Mổ khám cá" }, { file: "../../etc/passwd" }], "KS Lan");
  assert.deepEqual((await getLibrary()).galleries.home, [{ file: "m-0123456789abcdef.jpg", caption: "Mổ khám cá" }]);
  assert.ok((await saveGallery("khong-co", [], "x")).error);
});
