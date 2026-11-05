import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenAI } from "@google/genai";
import { diseases, products, SPECIES } from "./catalog.js";

const MODEL = "claude-opus-5-5";
// "gemini-flash-latest" luôn trỏ tới bản Flash mới nhất; có thể đổi qua GEMINI_MODEL.
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";
const GEMINI_FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || "gemini-flash-lite-latest";

// Khoá API không gắn với workspace cần gửi kèm header anthropic-workspace-id.
const client = new Anthropic(
  process.env.ANTHROPIC_WORKSPACE_ID
    ? { defaultHeaders: { "anthropic-workspace-id": process.env.ANTHROPIC_WORKSPACE_ID } }
    : {}
);
const gemini = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;

// Danh mục gọn để đưa vào prompt — giữ cố định để tận dụng prompt caching.
const catalogText = diseases
  .map(
    (d) =>
      `- id: ${d.id} | ${d.name} | Tác nhân: ${d.agent} | Loài: ${d.species.map((s) => SPECIES[s]).join(", ")}\n  Dấu hiệu: ${d.symptoms.join("; ")}`
  )
  .join("\n");

const SYSTEM_PROMPT = `Bạn là chuyên gia bệnh học thuỷ sản, hỗ trợ người nuôi tôm, cá tại Việt Nam chẩn đoán sơ bộ qua ảnh và mô tả.

Danh mục bệnh mà hệ thống có phác đồ:
${catalogText}

Nhiệm vụ:
1. Quan sát kỹ ảnh (nếu có) và mô tả của người nuôi. Xác định loài nuôi và các dấu hiệu bệnh lý nhìn thấy được.
2. Chọn bệnh khớp nhất trong danh mục (disease_id). Nếu vật nuôi trông khoẻ mạnh, dùng "healthy". Nếu không đủ dữ kiện hoặc bệnh không có trong danh mục, dùng "unknown".
3. Đánh giá độ tin cậy (confidence, 0–100) một cách trung thực và có hiệu chỉnh:
   - 85–95: dấu hiệu đặc trưng rõ ràng trên ảnh chất lượng tốt, khớp mô tả.
   - 60–84: dấu hiệu phù hợp nhưng có thể nhầm với bệnh khác.
   - dưới 60: ảnh mờ, thiếu góc chụp, dấu hiệu không đặc trưng, hoặc chỉ có mô tả.
   Bệnh do virus (đốm trắng, đầu vàng) không thể khẳng định chỉ qua ảnh — luôn đặt needs_lab_test = true.
4. Liệt kê tối đa 3 bệnh có thể nhầm lẫn (differentials) kèm xác suất ước lượng.
5. Viết toàn bộ nội dung bằng tiếng Việt, ngắn gọn, dễ hiểu với người nuôi. Không tự kê thêm tên thuốc thương mại — hệ thống sẽ gắn phác đồ và sản phẩm theo disease_id.
6. Nếu ảnh không liên quan đến thuỷ sản, đặt disease_id = "unknown", confidence = 0 và giải thích trong summary.`;

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "species",
    "disease_id",
    "confidence",
    "summary",
    "observed_signs",
    "differentials",
    "image_quality",
    "needs_lab_test",
    "immediate_actions",
    "photo_tips",
  ],
  properties: {
    species: { type: "string", description: "Loài nuôi nhận diện được, ví dụ 'Tôm thẻ chân trắng'" },
    disease_id: { type: "string", enum: [...diseases.map((d) => d.id), "healthy", "unknown"] },
    confidence: { type: "integer", description: "Độ tin cậy 0–100" },
    summary: { type: "string", description: "Nhận định ngắn 2–3 câu" },
    observed_signs: { type: "array", items: { type: "string" } },
    differentials: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["disease_id", "probability"],
        properties: {
          disease_id: { type: "string", enum: diseases.map((d) => d.id) },
          probability: { type: "integer" },
        },
      },
    },
    image_quality: { type: "string", enum: ["tot", "trung-binh", "kem", "khong-co-anh"] },
    needs_lab_test: { type: "boolean" },
    immediate_actions: { type: "array", items: { type: "string" }, description: "2–4 việc cần làm ngay" },
    photo_tips: { type: "string", description: "Gợi ý chụp ảnh tốt hơn nếu ảnh chưa đủ rõ, để trống nếu không cần" },
  },
};

// Chọn nhà cung cấp AI: AI_PROVIDER=gemini | claude. Bỏ trống thì tự chọn theo khoá có trong .env.
export function aiProvider() {
  const claudeReady = Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE);
  const wanted = (process.env.AI_PROVIDER || "").toLowerCase();
  if (wanted === "gemini") return gemini ? "gemini" : null;
  if (wanted === "claude") return claudeReady ? "claude" : null;
  return gemini ? "gemini" : claudeReady ? "claude" : null;
}

export function aiConfigured() {
  return aiProvider() !== null;
}

export function diagnose(input) {
  return aiProvider() === "gemini" ? diagnoseWithGemini(input) : diagnoseWithClaude(input);
}

function userText({ image, description, species, pondInfo }) {
  return [
    `Loài nuôi người dùng chọn: ${SPECIES[species] || "Không rõ"}`,
    pondInfo ? `Thông tin ao: ${pondInfo}` : null,
    `Mô tả của người nuôi: ${description || "(không có mô tả)"}`,
    image ? "Ảnh đính kèm." : "Không có ảnh — chỉ chẩn đoán dựa trên mô tả, độ tin cậy tối đa 60.",
  ]
    .filter(Boolean)
    .join("\n");
}

function diagnoseWithGemini(input) {
  return askGemini({ system: SYSTEM_PROMPT, schema: SCHEMA, image: input.image, text: userText(input) });
}

function diagnoseWithClaude(input) {
  return askClaude({ system: SYSTEM_PROMPT, schema: SCHEMA, image: input.image, text: userText(input) });
}

// ---------- Chẩn đoán nước ao qua ảnh ----------
const WATER_PROMPT = `Bạn là kỹ sư môi trường nuôi trồng thuỷ sản tại Việt Nam. Người nuôi gửi ảnh nước ao (màu nước, váng, bọt) hoặc ảnh que/bộ test nước, có thể kèm số đo.

Nhiệm vụ:
1. Nhận diện loại ảnh: "mau-nuoc" (ảnh mặt nước ao), "que-test" (que thử hoặc lọ test so màu), "khac" (không liên quan).
2. Với ảnh mặt nước: mô tả màu nước và suy ra tình trạng tảo, độ đục, nguy cơ (tảo tàn, tảo lam, nước đục phù sa, thiếu oxy, khí độc đáy...). Màu nước KHÔNG đo được chính xác pH, NH₃, NO₂ — chỉ nêu nguy cơ, không bịa số.
3. Với ảnh que test: đọc giá trị theo bảng màu nếu nhìn rõ; nếu không rõ thì nói rõ là không đọc được.
4. Kết hợp với số đo người dùng nhập (nếu có).
5. status: "ok" (môi trường tốt), "warn" (cần theo dõi), "bad" (cần xử lý ngay).
6. confidence 0–100 trung thực: ảnh mặt nước thường không quá 70; que test rõ nét có thể 80–90.
7. Chỉ chọn product_ids trong danh sách được cung cấp. Viết tiếng Việt, ngắn gọn, dễ hiểu.`;

const WATER_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["image_type", "water_color", "status", "confidence", "summary", "issues", "readings", "actions", "product_ids"],
  properties: {
    image_type: { type: "string", enum: ["mau-nuoc", "que-test", "khac"] },
    water_color: { type: "string", description: "Mô tả màu nước, ví dụ 'xanh lá chuối non'" },
    status: { type: "string", enum: ["ok", "warn", "bad"] },
    confidence: { type: "integer" },
    summary: { type: "string", description: "Nhận định 2–3 câu" },
    issues: { type: "array", items: { type: "string" }, description: "Các vấn đề / nguy cơ phát hiện" },
    readings: {
      type: "array",
      description: "Giá trị đọc được từ que test (để trống nếu là ảnh mặt nước)",
      items: { type: "object", additionalProperties: false, required: ["param", "value"], properties: { param: { type: "string" }, value: { type: "string" } } },
    },
    actions: { type: "array", items: { type: "string" }, description: "2–4 việc cần làm" },
    product_ids: { type: "array", items: { type: "string", enum: products.map((p) => p.id) } },
  },
};

const productListText = products.map((p) => `- ${p.id}: ${p.name} (${p.category})`).join("\n");

export function diagnoseWater({ image, species, params }) {
  const text = [
    `Loài nuôi: ${SPECIES[species] || "Không rõ"}`,
    params ? `Số đo người dùng nhập: ${params}` : "Không có số đo kèm theo.",
    `Sản phẩm có thể gợi ý:\n${productListText}`,
  ].join("\n");
  const req = { system: WATER_PROMPT, schema: WATER_SCHEMA, image, text };
  return aiProvider() === "gemini" ? askGemini(req) : askClaude(req);
}

export function diagnoseWaterDemo() {
  return {
    image_type: "khac",
    water_color: "",
    status: "warn",
    confidence: 0,
    summary: "Chưa kết nối AI phân tích ảnh nước. Kỹ thuật viên sẽ liên hệ để xem ảnh và tư vấn trực tiếp.",
    issues: [],
    readings: [],
    actions: ["Đo pH và oxy lúc 6 giờ sáng và 14 giờ chiều", "Nhập số đo vào công cụ kiểm tra nước để được đánh giá"],
    product_ids: [],
    demo: true,
  };
}

// ---------- Gọi AI dùng chung ----------
async function askGemini({ system, schema, image, text }) {
  const parts = [];
  if (image) parts.push({ inlineData: { mimeType: image.mediaType, data: image.base64 } });
  parts.push({ text });

  // Gói free hay báo 503 (quá tải) hoặc 429 (hết lượt): thử lại có giãn cách, rồi chuyển sang model dự phòng.
  const models = [...new Set([GEMINI_MODEL, GEMINI_FALLBACK_MODEL])];
  let lastErr;
  for (const model of models) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await gemini.models.generateContent({
          model,
          contents: [{ role: "user", parts }],
          config: {
            systemInstruction: system,
            responseMimeType: "application/json",
            responseJsonSchema: schema,
          },
        });
        if (!response.text) throw new Error("Gemini không trả về kết quả (có thể bị chặn bởi bộ lọc an toàn).");
        return JSON.parse(response.text);
      } catch (err) {
        lastErr = err;
        if (![429, 500, 503].includes(err.status)) throw err;
        if (err.status === 429) break; // hết lượt của model này, chuyển ngay sang model dự phòng
        console.warn(`Gemini ${model} quá tải (${err.status}), thử lại lần ${attempt + 1}…`);
        await new Promise((r) => setTimeout(r, 1500 * 2 ** attempt));
      }
    }
  }
  throw lastErr;
}

async function askClaude({ system, schema, image, text }) {
  const content = [];
  if (image) {
    content.push({
      type: "image",
      source: { type: "base64", media_type: image.mediaType, data: image.base64 },
    });
  }
  content.push({ type: "text", text });

  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
    output_config: { effort: "medium", format: { type: "json_schema", schema } },
    messages: [{ role: "user", content }],
  });

  if (response.stop_reason === "refusal") {
    throw new Error("AI từ chối xử lý yêu cầu này.");
  }
  return JSON.parse(response.content.filter((b) => b.type === "text").map((b) => b.text).join(""));
}

// Chế độ DEMO khi chưa cấu hình khoá API: so khớp từ khoá trong mô tả.
const KEYWORDS = {
  "dom-trang": ["đốm trắng", "dom trang", "chấm trắng"],
  "hoai-tu-gan-tuy": ["gan tụy", "gan tuỵ", "gan teo", "ems", "gan nhạt", "gan trắng"],
  "phan-trang": ["phân trắng", "phan trang", "ruột trắng"],
  "dau-vang": ["đầu vàng", "dau vang", "mang vàng"],
  "mem-vo": ["mềm vỏ", "mem vo", "vỏ mềm", "vỏ nhăn"],
  "den-mang": ["đen mang", "mang đen", "mang nâu"],
  "dong-rong": ["đóng rong", "nhớt", "rong bám"],
  "gan-than-mu": ["gan thận mủ", "đốm trắng gan", "mủ"],
  "xuat-huyet": ["xuất huyết", "đỏ", "lở loét"],
  "trung-banh-xe": ["trùng bánh xe", "cọ mình", "nhiều nhớt"],
  "nam-thuy-mi": ["nấm", "bông", "sợi trắng"],
  "lien-cau-khuan": ["bơi xoay", "mắt lồi", "liên cầu"],
};

export function diagnoseDemo({ description, species, hasImage }) {
  const text = (description || "").toLowerCase();
  const scored = diseases
    .filter((d) => !species || d.species.includes(species))
    .map((d) => ({ id: d.id, score: (KEYWORDS[d.id] || []).filter((k) => text.includes(k)).length }))
    .filter((d) => d.score > 0)
    .sort((a, b) => b.score - a.score);

  const top = scored[0];
  return {
    species: SPECIES[species] || "Không rõ",
    disease_id: top ? top.id : "unknown",
    confidence: top ? Math.min(55, 35 + top.score * 10) : 0,
    summary: top
      ? "Kết quả DEMO dựa trên từ khoá trong mô tả (chưa kết nối AI phân tích ảnh). Vui lòng chờ kỹ thuật viên liên hệ xác nhận."
      : "Chưa đủ dữ kiện để nhận định. Kỹ thuật viên sẽ liên hệ để hỗ trợ trực tiếp.",
    observed_signs: [],
    differentials: scored.slice(1, 4).map((d) => ({ disease_id: d.id, probability: 15 })),
    image_quality: hasImage ? "trung-binh" : "khong-co-anh",
    needs_lab_test: true,
    immediate_actions: ["Tăng cường sục khí", "Giảm 30% lượng thức ăn", "Đo các chỉ tiêu pH, kiềm, oxy, NH₃"],
    photo_tips: "",
    demo: true,
  };
}
