// Cổng gọi AI, danh mục bệnh gửi trong lời nhắc và chẩn đoán demo.
import test from "node:test";
import assert from "node:assert/strict";
import { createGate } from "../src/ai-gate.js";
import { diagnoseDemo, diseasesForPrompt, requestOf } from "../src/ai.js";
import { diseases, SPECIES } from "../src/catalog.js";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test("giới hạn số lần gọi cùng lúc: lần sau chờ lần trước xong, chờ quá lâu thì báo bận", async () => {
  const events = [];
  const gate = createGate({ concurrency: 1, rpm: 100, queueWaitMs: 300, onEvent: (k, e) => events.push(e) });
  const order = [];
  const slow = (name, ms) => gate.run("t", async () => (order.push(`${name}+`), await sleep(ms), order.push(`${name}-`), name));
  const [a, b] = await Promise.all([slow("a", 100), slow("b", 10)]);
  assert.deepEqual([a, b], ["a", "b"]);
  assert.deepEqual(order, ["a+", "a-", "b+", "b-"], "b chỉ chạy sau khi a xong");
  const long = slow("c", 600);
  await assert.rejects(() => slow("d", 10), { busy: true });
  await long;
  assert.ok(events.includes("busy"));
});

test("lượt gọi có thể đặt thời gian xếp hàng ngắn hơn giới hạn chung", async () => {
  const gate = createGate({ concurrency: 1, queueWaitMs: 500 });
  const running = gate.run("t", () => sleep(120));
  try {
    await assert.rejects(
      () => gate.run("t", () => assert.fail("Lượt gọi đã hết thời gian chờ"), { queueWaitLimitMs: 20 }),
      { busy: true }
    );
  } finally {
    await running;
  }
});

test("giới hạn mỗi phút: vượt mức thì xếp hàng, quá thời gian chờ thì báo bận", async () => {
  const gate = createGate({ concurrency: 5, rpm: 2, queueWaitMs: 150 });
  await gate.run("t", async () => 1);
  await gate.run("t", async () => 2);
  assert.equal(gate.status().callsLastMinute, 2);
  await assert.rejects(() => gate.run("t", async () => 3), /Nhiều người đang dùng AI/);
});

test("Gemini hết lượt (429): tạm ngưng, yêu cầu sau báo bận ngay không gọi AI; hết hạn ngưng thì gọi lại", async () => {
  let t = 1_000_000;
  const gate = createGate({ concurrency: 2, rpm: 100, queueWaitMs: 100, now: () => t });
  const quota = Object.assign(new Error("Resource exhausted"), { status: 429 });
  await assert.rejects(() => gate.run("t", async () => Promise.reject(quota)), { busy: true });
  assert.ok(gate.status().pausedUntil);
  let called = false;
  await assert.rejects(() => gate.run("t", async () => (called = true)), { busy: true });
  assert.equal(called, false, "đang tạm ngưng thì không gọi AI");
  t += 61_000;
  assert.equal(await gate.run("t", async () => "ok"), "ok");
});

test("hết hạn mức theo ngày thì tạm ngưng 30 phút", async () => {
  let t = 0;
  const gate = createGate({ now: () => t });
  const daily = Object.assign(new Error("Quota exceeded for GenerateRequestsPerDayPerProjectPerModel"), { status: 429 });
  await assert.rejects(() => gate.run("t", async () => Promise.reject(daily)));
  t += 20 * 60_000;
  await assert.rejects(() => gate.run("t", async () => "x"), { busy: true });
  t += 11 * 60_000;
  assert.equal(await gate.run("t", async () => "x"), "x");
});

test("lỗi khác không làm tạm ngưng", async () => {
  const gate = createGate({});
  await assert.rejects(() => gate.run("t", async () => Promise.reject(new Error("mạng"))), /mạng/);
  assert.equal(gate.status().pausedUntil, null);
});

test("lời nhắc ưu tiên bệnh đúng loài, sau đó là ứng viên cùng nhóm lớn", () => {
  const selected = diseases.find((d) => d.id === "lien-cau-khuan");
  const sibling = diseases.find((d) => d.species.includes("ca-mu") && !d.species.includes("ca-ro-phi"));
  const other = diseases.find((d) => d.species.includes("tom-the"));
  const library = [sibling, selected, other];

  assert.deepEqual(diseasesForPrompt(library, "ca-ro-phi"), [selected, sibling]);
  const req = requestOf({ species: "ca-ro-phi", diseases: library });
  const main = req.system.indexOf(`- id: ${selected.id} |`);
  const secondary = req.system.indexOf("Ứng viên phụ từ các loài cùng nhóm lớn:");
  assert.ok(main >= 0 && main < secondary);
  assert.ok(secondary < req.system.indexOf(`- id: ${sibling.id} |`));
  assert.ok(!req.system.includes(`- id: ${other.id} |`));
});

test("lời nhắc Cua biển ưu tiên bệnh của loài và mở rộng ứng viên trong nhóm Cua, ghẹ", () => {
  const req = requestOf({ species: "cua-bien", diseases });
  const own = diseases.filter((d) => d.species.includes("cua-bien"));
  const related = diseases.filter((d) =>
    !d.species.includes("cua-bien") && d.species.some((id) => id === "cua-dong" || id === "ghe-xanh"));
  assert.ok(related.some((d) => d.id === "benh-sua-hematodinium-ghe-xanh"));
  const ids = [...own, ...related].map((d) => d.id);
  assert.deepEqual([...req.system.matchAll(/^- id: (\S+) \|/gm)].map(([, id]) => id), ids);
  const disease = own.find((d) => d.causes.length >= 3);
  assert.ok(req.system.includes(`Nhóm tác nhân: ${disease.group} | Mức độ nguy hiểm: ${disease.severity}`));
  assert.ok(req.system.includes(`Nguyên nhân chính: ${disease.causes.slice(0, 2).join("; ")}\n`));
  assert.ok(req.system.includes('dùng "unknown" và điền photo_tips'));
  assert.ok(req.system.includes("nhiệt độ nước, pH, mật độ thả và số ngày nuôi"));
  assert.ok(req.system.length < requestOf({ diseases }).system.length);
});

test("không rõ loài thì gửi cả thư viện, nhóm đã biết nhưng trống không lấy bệnh nhóm khác", () => {
  assert.deepEqual(diseasesForPrompt(diseases, ""), diseases);
  assert.deepEqual(diseasesForPrompt(diseases, "loai-chua-co"), diseases);
  const req = requestOf({ species: "cua-bien", diseases: diseases.filter((d) =>
    !d.species.some((id) => ["cua-bien", "cua-dong", "ghe-xanh"].includes(id))) });
  assert.doesNotMatch(req.system, /^- id: /m);
});

test("lời nhắc Hàu có bệnh của Hàu và ứng viên cùng nhóm Nhuyễn thể", () => {
  const req = requestOf({ species: "hau" });
  const ids = [...req.system.matchAll(/^- id: (\S+) \|/gm)].map(([, id]) => id);
  assert.equal(ids[0], "hau-chet-hang-loat-perkinsus");
  assert.ok(ids.includes("sung-voi-tu-hai"));
  assert.ok(ids.includes("benh-viem-hach-than-kinh-virus-avg-bao-ngu"));
  assert.ok(!ids.includes("ba-dau-lo-loet-ba-ba"));
  assert.match(req.text, /Loài nuôi người dùng chọn: Hàu/);
  assert.match(req.system, /nhuyễn thể.*bò sát/);
  assert.match(requestOf({ species: "bao-ngu" }).text, /Loài nuôi người dùng chọn: Bào ngư/);
  assert.match(requestOf({ species: "ca-hoi-van" }).text, /Nhóm loài nuôi: Cá nước lạnh/);
});

test("schema chẩn đoán không chứa enum mã bệnh dù lời nhắc gửi cả thư viện", () => {
  const req = requestOf({ diseases });
  const { disease_id, differentials } = req.schema.properties;
  for (const field of [disease_id, differentials.items.properties.disease_id]) {
    assert.equal(field.type, "string");
    assert.match(field.description, /mã bệnh trong danh mục ứng viên/);
    assert.equal(Object.hasOwn(field, "enum"), false);
  }
  assert.equal([...req.system.matchAll(/^- id: /gm)].length, diseases.length);
});

test("toàn bộ loài và Đối tượng khác giữ đủ ứng viên trong 30.000 ký tự", () => {
  for (const species of [...Object.keys(SPECIES), "", "loai-chua-co"]) {
    const { system, diseaseIds } = requestOf({ species, diseases });
    assert.ok(system.length <= 30_000, `${species || "Đối tượng khác"}: ${system.length} ký tự`);
    assert.deepEqual(diseaseIds, diseasesForPrompt(diseases, species).map((d) => d.id));
    const detailCount = [...system.matchAll(/^  Dấu hiệu:/gm)].length;
    assert.equal(detailCount, diseases.filter((d) => d.species.includes(species)).length);
    assert.equal([...system.matchAll(/^- id: .* \| .* \| .+$/gm)].length, diseaseIds.length - detailCount);
  }
});

test("kinh nghiệm đã duyệt dùng phần dung lượng còn lại và chỉ nhắc bệnh ứng viên", () => {
  const notesByDisease = new Map([
    ["dom-trang", [{ title: "Ghi chú ngoài nhóm", content: "Không đưa vào lời nhắc." }]],
    ["lien-cau-khuan", [
      { title: "Ghi chú đúng loài", content: "Dữ liệu tham khảo." },
      { title: "Ghi chú vượt dung lượng", content: "Dữ liệu ".repeat(250) },
    ]],
  ]);
  const { system } = requestOf({ species: "ca-ro-phi", notesByDisease });
  assert.ok(system.length <= 30_000);
  assert.match(system, /Ghi chú đúng loài/);
  assert.match(system, /Quy tắc về độ tin cậy giữ nguyên\.$/);
  assert.doesNotMatch(system, /Ghi chú ngoài nhóm|Ghi chú vượt dung lượng/);
});

test("chẩn đoán demo vẫn nhận từ khoá cũ và trả unknown cho Cua biển", () => {
  const description = "Vật nuôi có đốm trắng trên vỏ";
  const shrimp = diagnoseDemo({ species: "tom-the", description });
  assert.equal(shrimp.demo, true);
  assert.equal(shrimp.disease_id, "dom-trang");
  const crab = diagnoseDemo({ species: "cua-bien", description });
  assert.equal(crab.demo, true);
  assert.equal(crab.species, "Cua biển");
  assert.equal(crab.disease_id, "unknown");
});
