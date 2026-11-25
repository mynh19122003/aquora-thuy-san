// Dinh dưỡng: bảng khẩu phần, cẩm nang chỉnh sửa được, nội dung đưa vào lời nhắc AI.
import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-nutri-"));
process.env.AQUORA_DATA_DIR = dir;
for (const k of ["UPSTASH_REDIS_REST_URL", "KV_REST_API_URL", "REDIS_URL"]) delete process.env[k];
const { BASE_FEEDING, getNutrition, nutritionContext, parseStages, publicNutrition, saveFeeding, saveGuide } = await import(
  "../src/nutrition.js"
);
const { SPECIES } = await import("../src/catalog.js");
after(() => fs.rmSync(dir, { recursive: true, force: true }));

test("bảng gốc hợp lệ: loài có trong danh mục, cỡ con tăng dần, số liệu trong khoảng hợp lý", () => {
  for (const [id, f] of Object.entries(BASE_FEEDING)) {
    assert.ok(SPECIES[id], id);
    assert.ok(f.temp[0] < f.temp[1], id);
    const { error } = parseStages(f.stages);
    assert.equal(error, undefined, `${id}: ${error}`);
    // Con càng lớn thì % thân trọng càng giảm.
    for (let i = 1; i < f.stages.length; i++) assert.ok(f.stages[i].rate < f.stages[i - 1].rate, id);
  }
});

test("đọc bảng từ ô nhập nhiều dòng, chấp nhận dấu phẩy thập phân", () => {
  const r = parseStages("5 | 6,5 | 4 | Số 2 | 40%\n20 | 3 | 3 | Số 3 | 38%");
  assert.equal(r.error, undefined);
  assert.deepEqual(r.stages[0], { upTo: 5, rate: 6.5, meals: 4, feed: "Số 2", protein: "40%" });
  assert.match(parseStages("20 | 3 | 3\n5 | 2 | 2").error, /tăng dần/);
  assert.match(parseStages("5 | 50 | 3").error, /Dòng 1/);
  assert.ok(parseStages("").error);
});

test("chuyên gia sửa bảng khẩu phần: có hiệu lực ngay, ghi người sửa", async () => {
  const r = await saveFeeding("ca-tra", { temp: [26, 31], stages: "50 | 6 | 3 | Viên 2 mm | 35%\n99999 | 2 | 2 | Viên 6 mm | 26%", check: "Ăn hết 20 phút" }, "Kỹ sư Lan (0912345678)");
  assert.equal(r.error, undefined);
  const n = await getNutrition();
  assert.equal(n.feeding["ca-tra"].stages.length, 2);
  assert.equal(n.feeding["ca-tra"].updatedBy, "Kỹ sư Lan (0912345678)");
  assert.equal(n.feeding["tom-the"].stages.length, BASE_FEEDING["tom-the"].stages.length, "loài khác giữ nguyên");
  assert.ok((await saveFeeding("khong-co", { temp: [20, 30], stages: "1|1|1" })).error);
  assert.ok((await saveFeeding("ca-tra", { temp: [30, 20], stages: "1|1|1" })).error);
});

test("cẩm nang: sửa bài gốc, thêm bài mới, ẩn bài; app không thấy trường nội bộ và bài ẩn", async () => {
  await saveGuide("bao-quan-thuc-an", { title: "Bảo quản thức ăn đúng cách", points: "Để nơi khô\nKê cao", species: ["tom-the", "xxx"] }, "A");
  const added = await saveGuide(null, { title: "Cho ếch ăn mùa lạnh", points: "Giảm lượng ăn", species: ["ech"] }, "A");
  assert.equal(added.id, "cho-ech-an-mua-lanh");
  await saveGuide("tinh-fcr-khong-co", { title: "Bài ẩn thử", points: "x", hidden: true }, "A");
  const pub = await publicNutrition();
  const edited = pub.guides.find((g) => g.id === "bao-quan-thuc-an");
  assert.equal(edited.title, "Bảo quản thức ăn đúng cách");
  assert.deepEqual(edited.species, ["tom-the"], "bỏ loài không hợp lệ");
  assert.ok(pub.guides.some((g) => g.id === "cho-ech-an-mua-lanh"));
  assert.ok(!pub.guides.some((g) => g.title === "Bài ẩn thử"));
  assert.ok(!JSON.stringify(pub).includes("updatedBy"));
  assert.ok((await saveGuide(null, { title: "ab", points: "x" })).error);
  assert.ok((await saveGuide(null, { title: "Không có ý nào", points: "" })).error);
});

test("lời nhắc AI chỉ gồm cẩm nang liên quan tới loài và có giới hạn độ dài", async () => {
  const n = await getNutrition();
  const ech = nutritionContext(n, "ech");
  assert.match(ech, /Ếch/);
  assert.match(ech, /Cho ếch ăn mùa lạnh/);
  assert.doesNotMatch(ech, /sàng ăn \(nhá\) cho tôm/);
  assert.match(nutritionContext(n, "tom-the"), /Kiểm tra sàng ăn/);
  assert.match(nutritionContext(n, ""), /Chưa có bảng khẩu phần/);
  assert.ok(nutritionContext(n, "tom-the").length <= 12_000);
});
