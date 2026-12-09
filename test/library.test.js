// Thư viện bệnh chỉnh sửa được. Ghi vào thư mục tạm riêng, không đụng data/ thật.
import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-lib-"));
process.env.AQUORA_DATA_DIR = dir;
delete process.env.MONGODB_URI;
const { getLibrary, saveDisease, saveGallery, validateDisease, isMediaFile } = await import("../src/library.js");
const { diseases, products, SPECIES, GROUPS } = await import("../src/catalog.js");
after(() => fs.rmSync(dir, { recursive: true, force: true }));

const base = { name: "Bệnh mới của ốc", severity: "Trung bình", species: ["oc-buou"], symptoms: "Ốc bỏ ăn\nVỏ mỏng" };

test("danh mục 223 bệnh có mã riêng, 42 loài và tham chiếu hợp lệ", () => {
  const ids = new Set(diseases.map((d) => d.id));
  const productIds = new Set(products.map((p) => p.id));
  assert.equal(diseases.length, 223);
  assert.equal(Object.keys(SPECIES).length, 42);
  assert.equal(ids.size, diseases.length);
  for (const disease of diseases) {
    assert.ok(disease.species.length > 0, disease.id);
    assert.equal(new Set(disease.species).size, disease.species.length, disease.id);
    for (const id of disease.species) assert.ok(Object.hasOwn(SPECIES, id), `${disease.id}: ${id}`);
    for (const id of disease.productIds) assert.ok(productIds.has(id), `${disease.id}: ${id}`);
  }
  assert.equal(new Set(GROUPS.map((g) => g.id)).size, GROUPS.length);
  for (const group of GROUPS) {
    assert.equal(new Set(group.subgroups.map((s) => s.id)).size, group.subgroups.length, group.id);
  }
  const groupedSpecies = GROUPS.flatMap((g) => g.subgroups.flatMap((s) => s.species));
  assert.deepEqual(groupedSpecies.sort(), Object.keys(SPECIES).sort(), "mỗi loài thuộc đúng một nhóm con");
  assert.ok(groupedSpecies.every((id) => diseases.some((d) => d.species.includes(id))), "mỗi loài có bệnh");
  assert.equal(SPECIES["cua-bien"], "Cua biển");
  assert.deepEqual(GROUPS.find((g) => g.id === "cua"), {
    id: "cua",
    name: "Cua, ghẹ",
    subgroups: [
      { id: "cua", name: "Cua", species: ["cua-bien", "cua-dong"] },
      { id: "ghe", name: "Ghẹ", species: ["ghe-xanh"] },
    ],
  });
});

test("RSIVD dùng mã Iridovirus đã có và giữ nguồn khi bổ sung loài", async () => {
  const { diseaseById } = await getLibrary();
  const merged = diseaseById["benh-iridovirus-ca-bien"];
  assert.equal(diseaseById["benh-virus-rsiv-iridovirus-ca-trap-ca-hong"], undefined);
  assert.deepEqual(merged.species, ["ca-mu", "ca-chem", "ca-trap", "ca-hong", "ca-bop"]);
  assert.ok(merged.sources.some((source) => source.includes("WOAH")));
});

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

test("bản sửa admin của bệnh cua ghi đè nội dung và giữ liên kết sản phẩm", async () => {
  const id = "dom-trang-cua-bien";
  const original = (await getLibrary()).diseaseById[id];
  const name = "Bệnh đốm trắng trên cua biển";
  assert.deepEqual(await saveDisease(id, { ...original, name }, "KS Lan"), { id });
  const updated = (await getLibrary()).diseaseById[id];
  assert.equal(updated.name, name);
  assert.deepEqual(updated.species, ["cua-bien"]);
  assert.deepEqual(updated.productIds, original.productIds);
  assert.equal(updated.builtIn, true);
});

test("ảnh: chỉ nhận tên file ảnh minh hoạ hợp lệ, chặn đường dẫn lạ", async () => {
  assert.ok(isMediaFile("m-0123456789abcdef.jpg"));
  assert.ok(!isMediaFile("../.env") && !isMediaFile("9acde69c0d30.jpg"), "không phục vụ ảnh khách gửi");
  await saveGallery("home", [{ file: "m-0123456789abcdef.jpg", caption: "Mổ khám cá" }, { file: "../../etc/passwd" }], "KS Lan");
  assert.deepEqual((await getLibrary()).galleries.home, [{ file: "m-0123456789abcdef.jpg", caption: "Mổ khám cá" }]);
  assert.ok((await saveGallery("khong-co", [], "x")).error);
});
