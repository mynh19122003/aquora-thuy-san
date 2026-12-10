import test, { mock } from "node:test";
import assert from "node:assert/strict";
import { aiGate } from "../src/ai-gate.js";
import { products } from "../src/catalog.js";

process.env.GEMINI_API_KEY = "gemini-test-key";
process.env.ANTHROPIC_API_KEY = "claude-test-key";
let payload;
let request;
// Claude giữ tham chiếu tới fetch khi khởi tạo SDK.
mock.method(globalThis, "fetch", async (_url, init) => {
  request = JSON.parse(init.body);
  const text = JSON.stringify(payload);
  return Response.json(request.generationConfig
    ? { candidates: [{ content: { parts: [{ text }] } }] }
    : { model: "claude-test-model", stop_reason: "end_turn", content: [{ type: "text", text }] });
});
const { diagnose, diagnoseWater, resultMeta } = await import("../src/ai.js");

for (const provider of ["gemini", "claude"]) {
  test(`${provider}: kiểm tra mã trả về theo danh mục đã gửi và giữ thông tin model`, async (t) => {
    process.env.AI_PROVIDER = provider;
    t.mock.method(aiGate, "run", (_kind, fn) => fn());

    const candidate = { id: "benh-trong-loi-nhac", species: ["ca-ro-phi"], symptoms: [] };
    const outsideGroup = { id: "benh-ngoai-nhom", species: ["tom-the"], symptoms: [] };
    const input = { species: "ca-ro-phi", diseases: [candidate, outsideGroup] };
    const validDifferential = { disease_id: candidate.id, probability: 15 };
    payload = {
      disease_id: "toString",
      confidence: 95,
      differentials: [
        { disease_id: "ma-la", probability: 20 },
        validDifferential,
        { disease_id: outsideGroup.id, probability: 10 },
        { disease_id: "healthy", probability: 5 },
      ],
    };
    const result = await diagnose(input);
    assert.deepEqual(result, { disease_id: "unknown", confidence: 59, differentials: [validDifferential] });
    assert.equal(resultMeta(result)?.provider, provider);

    for (const [id, confidence, expectedId, expectedConfidence] of [
      [candidate.id, 84, candidate.id, 84],
      ["healthy", 85, "healthy", 85],
      ["unknown", 0, "unknown", 0],
      [outsideGroup.id, 25, "unknown", 25],
      ["ma-la", -20, "unknown", 0],
    ]) {
      payload = { disease_id: id, confidence, differentials: [] };
      assert.deepEqual(await diagnose(input), { disease_id: expectedId, confidence: expectedConfidence, differentials: [] });
    }

    payload = { image_type: "mau-nuoc", product_ids: ["toString", products[0].id, "ma-la"] };
    const water = await diagnoseWater({});
    assert.deepEqual(water.product_ids, [products[0].id]);
    assert.equal(resultMeta(water)?.provider, provider);
    const waterSchema = provider === "gemini"
      ? request.generationConfig.responseJsonSchema
      : request.output_config.format.schema;
    assert.equal(waterSchema.properties.product_ids.items.type, "string");
    assert.equal(Object.hasOwn(waterSchema.properties.product_ids.items, "enum"), false);
  });
}
