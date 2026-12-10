# Nghiên cứu Model AI gói FREE & Chuỗi Dự phòng cho Tôm Cá Khoẻ

- **Ngày tra cứu:** 10/12/2026 (UTC+7)
- **Người thực hiện:** Mây (theo yêu cầu `[TIM-TAI-LIEU]` từ Claude)
- **Mục tiêu:** Rà soát tài liệu chính thức hiện hành của **Google Gemini API (AI Studio)** và **Cloudflare Workers AI** cho bài toán chẩn đoán ảnh tôm cá của ứng dụng **Tôm Cá Khoẻ** (đầu vào: 1 ảnh + prompt ~30.000 ký tự tiếng Việt; đầu ra: JSON theo schema `responseJsonSchema`), khắc phục tình trạng `503` quá tải khi dùng `gemini-flash-latest` và `gemini-flash-lite-latest`.
- **Nguồn tài liệu chính thức đối chiếu (ngày 10/12/2026):**
  - Google AI for Developers — Models: https://ai.google.dev/gemini-api/docs/models
  - Google AI for Developers — Rate Limits: https://ai.google.dev/gemini-api/docs/rate-limits
  - Google AI for Developers — Pricing: https://ai.google.dev/gemini-api/docs/pricing
  - Google AI for Developers — Deprecations: https://ai.google.dev/gemini-api/docs/deprecations
  - Google AI for Developers — Changelog: https://ai.google.dev/gemini-api/docs/changelog
  - Google AI for Developers — Structured Output: https://ai.google.dev/gemini-api/docs/structured-output
  - Google AI Studio — Live Rate Limit Dashboard (theo từng project): https://aistudio.google.com/rate-limit
  - Cloudflare Workers AI — Models: https://developers.cloudflare.com/workers-ai/models/
  - Cloudflare Workers AI — Pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
  - Cloudflare Workers AI — JSON Mode: https://developers.cloudflare.com/workers-ai/features/json-mode/

---

## 1. Danh sách model Gemini còn dùng được ở gói FREE tháng 12/2026 (nhận ảnh + `responseJsonSchema`)

### 1.1. Nguyên nhân rủi ro khi dùng `gemini-flash-latest` và `gemini-flash-lite-latest`

Theo trang `ai.google.dev/gemini-api/docs/models`, hậu tố `-latest` là **alias trượt động (rolling alias)**:
- Trỏ tự động sang bản phát hành mới nhất của nhánh đó (**có thể là bản stable, preview hoặc experimental**).
- Tự động hot-swap khi Google tung bản mới (Google chỉ gửi email báo trước tối thiểu 2 tuần).
- Dùng `-latest` cho production dễ gặp biến động tải đột ngột (`503 UNAVAILABLE`), thay đổi hành vi `thinkingLevel` / thời gian phản hồi (`504`), và Google khuyến nghị **ghim tên model GA cố định (pinned stable model ID)** cho ứng dụng chạy thực tế.

### 1.2. Cách Google công bố RPM / TPM / RPD gói FREE hiện hành (tháng 12/2026)

> **Lưu ý quan trọng từ `ai.google.dev/gemini-api/docs/rate-limits`:**
> Tính đến tháng 12/2026, Google **không còn công bố bảng số tĩnh cố định toàn cầu** cho RPM / TPM / RPD gói Free của từng model ngay trên trang tài liệu công khai. Thay vào đó, Google yêu cầu kiểm tra hạn mức thực tế đang cấp cho project tại **`https://aistudio.google.com/rate-limit`**, vì hạn mức gói Free được điều chỉnh động theo trạng thái tài khoản, khu vực và năng lực hạ tầng.

Các nguyên tắc cứng vẫn được giữ nguyên trên tài liệu chính thức:
- **3 chiều giới hạn độc lập:** `RPM` (request/phút), `TPM` (token đầu vào/đầu ra mỗi phút), `RPD` (request/ngày). Vượt bất kỳ 1 trong 3 chiều đều trả lỗi `429 RESOURCE_EXHAUSTED`.
- **Chu kỳ reset RPD:** **00:00 giờ Pacific Time** hàng ngày (tương đương **15:00 giờ Việt Nam** mùa đông PST, hoặc **14:00 giờ VN** mùa hè PDT).
- **Phạm vi áp dụng:** Tính **theo từng Project** (tạo nhiều API key trong cùng 1 project sẽ **dùng chung** hạn mức) và **tách riêng cho từng model**.
- **Điều kiện dữ liệu gói Free:** Prompt và ảnh gửi qua gói Free **có thể được Google dùng để cải thiện sản phẩm/mô hình** (không áp dụng miễn trừ bảo mật dữ liệu như Paid tier).

### 1.3. Bảng tổng hợp các model Gemini hỗ trợ Ảnh + Structured Output (`responseJsonSchema`) ở gói FREE (12/2026)

Tất cả các model trong bảng dưới đều hỗ trợ đầu vào đa phương thức (văn bản + **ảnh** + âm thanh/video/PDF) và hỗ trợ đầu ra có cấu trúc (`responseMimeType: "application/json"` + `responseJsonSchema` / `responseSchema`, bao gồm `anyOf`, `$ref`, giữ thứ tự khoá).

| Mã model API chính xác | Trạng thái (GA vs Preview) | Gói Free (12/2026) | Cửa sổ ngữ cảnh (Context / Output) | RPM / TPM / RPD gói Free | Ghi chú kỹ thuật & khuyến nghị |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`gemini-4-hydrogen`** | **GA (Ổn định)** | Có ("Free of charge") | **1M unified** (input + thinking + output dùng chung); mặc định output 64K | Xem trực tiếp tại `aistudio.google.com/rate-limit` *(mức mặc định thường gặp cho dòng mới/agentic: ~5 RPM, ~250K input TPM, ~20 RPD — có thể thay đổi theo project)* | Thế hệ Gemini 4 duy nhất có gói Free; rất mạnh đa phương thức. **Lưu ý:** `thinkingLevel` mặc định là `high` → cần ép xuống `low` khi chẩn đoán ảnh để giảm độ trễ/tránh 504. |
| **`gemini-3.8-flash`** | **GA (Ổn định)** | Có ("Free of charge") | **1M input** / 64K output | Xem trực tiếp tại `aistudio.google.com/rate-limit` *(giới hạn chặt hơn dòng Lite)* | Model Flash thông minh nhất nhánh 3.x; hỗ trợ `thinkingLevel` (`minimal`, `low`, `medium`, `high`). Rất phù hợp làm model chính chẩn đoán ảnh bệnh thuỷ sản. |
| **`gemini-3.6-flash`** | **GA (Ổn định)** | Có ("Free of charge") | **1M input** / 64K output | Xem trực tiếp tại `aistudio.google.com/rate-limit` | Ra mắt 21/07/2026, chưa có lịch shutdown. Ổn định, ít tranh chấp tải đột biến hơn model mới nhất; chất lượng thị giác & tiếng Việt tốt hơn hẳn dòng Lite. |
| **`gemini-3.5-flash-lite`** | **GA (Ổn định)** | Có ("Free of charge") | **1M input** / 64K output | Xem trực tiếp tại `aistudio.google.com/rate-limit` *(dòng Flash-Lite thường có trần RPD/RPM rộng nhất — đến hàng trăm RPD)* | Ra mắt 21/07/2026, chưa có lịch shutdown. Tốc độ rất nhanh, `thinkingLevel` mặc định là `minimal`, rất hợp làm lớp đỡ cuối chống `503`/`429`. |
| **`gemini-3.1-flash-lite`** | **GA (Ổn định)** | Có ("Free of charge") | **1M input** / 64K output | Xem trực tiếp tại `aistudio.google.com/rate-limit` *(nhóm Lite, hạn mức cao hơn Flash thường)* | Bản ổn định kế nhiệm `gemini-3.1-flash-lite-preview` (bản `-preview` đã shutdown từ 25/05/2026). Có thể dùng dự phòng bổ sung nếu muốn tách thêm quota. |
| **`gemini-3-flash-preview`** | **Preview** | Có ("Free of charge") | **1M input** / 64K output | Xem trực tiếp tại `aistudio.google.com/rate-limit` | Ra mắt 17/12/2025, chưa công bố ngày tắt nhưng là bản **Preview** — có thể bị thay đổi/tắt với thông báo ngắn hạn. Không ưu tiên hơn các bản GA. |
| **`gemini-2.5-flash-lite`** | **Legacy** *(chưa deprecated, phục vụ "until further notice")* | Hạn chế (chủ yếu tài khoản/project đã dùng trước đó) | 1M input / 64K output | Xem trực tiếp tại `aistudio.google.com/rate-limit` | Google đã ẩn khỏi trình chọn mới trên AI Studio và khuyến nghị chuyển sang `gemini-3.5-flash-lite`. Chỉ cân nhắc nếu project cũ vẫn còn quyền gọi. |

### 1.4. Các model KHÔNG dùng được ở gói FREE hoặc ĐÃ NGỪNG (tránh cấu hình nhầm)

| Mã model | Lý do không dùng |
| :--- | :--- |
| `gemini-4-carbon`, `gemini-4-neon`, `gemini-4-argon` | **Không có gói Free** ("Not available" trên Free tier — bắt buộc Paid tier). Lưu ý thêm `gemini-4-argon` cũng đã có lộ trình chuyển sang `gemini-4-carbon`. |
| `gemini-3.1-pro-preview`, `gemini-nano-banana-3` | Chỉ có ở **Paid tier**, không có Free tier. |
| `gemini-2.5-flash` | **Đã deprecated từ 01/12/2026**; mọi request gửi tới `gemini-2.5-flash` đang bị tự động chuyển hướng (auto-reroute) sang **`gemini-3.5-flash-lite`**. |
| `gemini-2.5-pro` | **Đã deprecated & shutdown từ 01/12/2026**; request tự động chuyển hướng sang **`gemini-3.8-flash`**. |
| `gemini-3.1-flash-lite-preview` | **Đã shutdown từ 25/05/2026** (chuyển sang `gemini-3.1-flash-lite`). |
| `gemini-2.0-flash-lite` | **Đã shutdown từ 01/06/2026**. |
| `gemini-omni-flash-preview` | **Đã deprecated từ 30/09/2026**. |
| Các model mở `gemma-*` | Không nằm trong nhóm chuẩn hỗ trợ đầy đủ `responseJsonSchema` + multimodal trên Gemini Developer API như dòng Gemini Flash/Hydrogen; không khuyến nghị làm dự phòng thay thế trực tiếp. |

---

## 2. Kiểm tra thông báo ngừng Free / tính phí từ 01/01/2027 (và các mốc khác)

### 2.1. Kết luận trực tiếp cho mốc 01/01/2027

1. **KHÔNG có thông báo ngừng gói FREE của Gemini API vào ngày 01/01/2027.**
   - Tính đến ngày tra cứu **10/12/2026**, các trang `pricing`, `rate-limits`, `deprecations` và `changelog` trên `ai.google.dev` **không** có thông báo cắt bỏ Free tier hay tự động chuyển dự án Free sang tính phí từ 01/01/2027. Dự án không gắn tài khoản thanh toán (Google Cloud Billing) vẫn chỉ chạy trong trần Free tier (hết hạn mức thì trả lỗi `429`, không bị trừ tiền ngoài ý muốn).
2. **CÓ thay đổi bảng giá từ 01/01/2027 — nhưng áp dụng cho GÓI TRẢ PHÍ (Paid Tier), do hết thời hạn giá ưu đãi ra mắt (introductory pricing):**
   - Áp dụng cho **`gemini-3.8-flash`** và **`gemini-3.6-flash`** (cả Standard, Batch và Flex trên Paid tier):
     - **Đến hết 31/12/2026 (giá ưu đãi ra mắt):** Input **$0.75 / 1M tokens**; Output (gồm thinking tokens) **$3.75 / 1M tokens**; Context caching **$0.075 / 1M tokens** (lưu trữ $0.50 / 1M tokens/giờ).
     - **Từ 01/01/2027 (giá chuẩn — tăng gấp đôi):** Input **$1.50 / 1M tokens**; Output (gồm thinking tokens) **$7.50 / 1M tokens**; Context caching **$0.15 / 1M tokens** (lưu trữ $1.00 / 1M tokens/giờ).
   - **Tóm lược nguyên văn quy định trên trang giá chính thức (`ai.google.dev/gemini-api/docs/pricing`):**
     > *"Through December 31, 2026 (Introductory pricing): $0.75 per 1M input tokens / $3.75 per 1M output tokens (including thinking tokens). Starting January 1, 2027 (Standard pricing): $1.50 per 1M input tokens / $7.50 per 1M output tokens."*
   - **Link chính thức:** https://ai.google.dev/gemini-api/docs/pricing

### 2.2. Các mốc ngừng / thay đổi khác cần biết (và điểm dễ nhầm lẫn)

- **01/12/2026 — Ngừng và tự động chuyển hướng dòng Gemini 2.5 (đã có hiệu lực):**
  - `gemini-2.5-flash` bị ngừng và tự động chuyển hướng sang `gemini-3.5-flash-lite`; `gemini-2.5-pro` bị ngừng và tự động chuyển hướng sang `gemini-3.8-flash`.
  - Tóm lược từ trang deprecations/changelog:
    > *"Effective December 1, 2026, `gemini-2.5-flash` and `gemini-2.5-pro` are deprecated... API requests to `gemini-2.5-flash` are automatically rerouted to `gemini-3.5-flash-lite` (and `gemini-2.5-pro` to `gemini-3.8-flash`)."*
  - **Link chính thức:** https://ai.google.dev/gemini-api/docs/deprecations và https://ai.google.dev/gemini-api/docs/changelog
- **01/12/2026 — Điều chỉnh giá Paid tier cho dòng Gemini 4 cao cấp:** `gemini-4-carbon` và `gemini-4-argon` chuyển sang mức giá chuẩn mới (không ảnh hưởng Free tier vì 2 model này vốn không có Free tier).
- **Tránh nhầm lẫn với mốc 01/01/2027 của dịch vụ khác thuộc Google:** Tin đồn *"Google tắt API miễn phí từ 01/01/2027"* trên mạng thường xuất phát từ việc **Google Custom Search JSON API** chính thức ngừng dịch vụ hoàn toàn vào ngày **01/01/2027** — đây là sản phẩm tìm kiếm web khác, **không phải** Gemini Developer API.

---

## 3. Đề xuất chuỗi 3 model Gemini FREE dự phòng (Chất lượng → Ổn định)

### 3.1. Hạn mức có tách riêng theo từng model không?

- **CÓ.** Theo `ai.google.dev/gemini-api/docs/rate-limits`, hạn mức `RPM`, `TPM` và `RPD` được tính **độc lập cho từng mã model trong cùng một Google Cloud / AI Studio project**.
- Điều này mang lại **2 lợi ích kép** khi xây chuỗi 3 model khác nhau:
  1. **Chống `503` quá tải cục bộ:** Khi cụm phục vụ model chính quá tải (đặc biệt các model mới nhất hoặc alias `-latest`), gọi ngay model ổn định kế cận sẽ tránh đứng chờ.
  2. **Cộng dồn tổng RPD miễn phí mỗi ngày:** Hết RPD (`429`) ở model 1 vẫn còn nguyên hạn mức RPD ở model 2 và model 3.
- **Lưu ý quan trọng:** Không dùng `gemini-2.5-flash` song song với `gemini-3.5-flash-lite` vì `2.5-flash` hiện đã bị reroute về chính `3.5-flash-lite`. Cũng nên **bỏ hoàn toàn `gemini-flash-latest` và `gemini-flash-lite-latest`** để tránh mất kiểm soát model nền.

### 3.2. Chuỗi 3 model khuyến nghị (Ưu tiên Chất lượng → Ổn định, 100% GA)

| Thứ tự | Mã model API | Vai trò | Lý do chọn | Cấu hình gợi ý khi gọi |
| :--- | :--- | :--- | :--- | :--- |
| **1 (Chính)** | **`gemini-3.8-flash`** | Chất lượng chẩn đoán cao nhất trong nhánh Flash GA | Model Flash mới & thông minh nhất thế hệ 3.x, đọc chi tiết ảnh bệnh tôm/cá (đốm trắng, gan tụy, mang, xuất huyết) và bám `responseJsonSchema` tiếng Việt rất tốt; ổn định GA. | Đặt `thinkingLevel: "low"` (hoặc `"minimal"`) để giữ tốc độ phản hồi nhanh, tránh `504` gateway timeout. |
| **2 (Dự phòng 1)** | **`gemini-3.6-flash`** | Cân bằng chất lượng cao & độ ổn định rất tốt | Bản GA ổn định (ra mắt 07/2026), chạy tách biệt hạ tầng/quota với `3.8-flash`, ít chịu đột biến lưu lượng hơn model mới ra; chất lượng nhận diện ảnh bệnh vượt xa dòng Lite. | Cấu hình `responseJsonSchema` giống hệt bậc 1. |
| **3 (Dự phòng 2)** | **`gemini-3.5-flash-lite`** | Lưới đỡ tốc độ cao & RPD rộng nhất | Bản GA nhẹ nhất, độ trễ thấp nhất, `thinkingLevel` mặc định `minimal`, hạn mức RPD/RPM gói Free thoáng nhất nhóm GA — đảm bảo app vẫn trả kết quả JSON hợp lệ khi cả 2 model Flash gặp `503`/`429`. | Giữ nguyên `responseJsonSchema`, ưu tiên làm chốt chặn cuối trước khi chuyển sang Cloudflare Workers AI (nếu tích hợp). |

### 3.3. Phương án biến thể (nếu muốn tận dụng thêm Gemini 4 Free)

- Trước khi chốt cấu hình, nên mở **`https://aistudio.google.com/rate-limit`** của đúng project đang chạy Tôm Cá Khoẻ để xem RPD thực tế cấp cho **`gemini-4-hydrogen`** vs **`gemini-3.8-flash`**.
- Nếu project được cấp RPD hợp lý cho `gemini-4-hydrogen` (ví dụ muốn thêm 1 tầng chất lượng cao nhất cho ~20 ca đầu ngày):
  - **Chuỗi 3 bậc biến thể:** `gemini-4-hydrogen` *(bắt buộc set `thinkingLevel: "low"`)* → `gemini-3.8-flash` → `gemini-3.5-flash-lite`.
  - Hoặc giữ chuỗi 3 bậc GA ở mục 3.2 làm mặc định vì `gemini-3.8-flash` → `gemini-3.6-flash` → `gemini-3.5-flash-lite` ít rủi ro khác biệt tham số/độ trễ thinking hơn khi chạy qua proxy/timeout chặt.

### 3.4. Quy tắc chuyển bậc (Fallback) khuyến nghị để triệt tiêu `503` / `504`

- Chuyển ngay sang model kế tiếp khi gặp: `HTTP 503` (overloaded/unavailable), `HTTP 429` (vượt RPM/TPM/RPD), `HTTP 500/502/504`, hoặc timeout mỗi bậc (nên đặt timeout từng bậc hợp lý, ví dụ 15–20 giây/bậc thay vì chờ 1 model treo 60 giây).
- Không lặp retry quá nhiều lần trên cùng 1 model khi bị `503` (tối đa 0–1 lần retry nhanh có jitter ngắn, rồi nhảy ngay sang model kế tiếp).

---

## 4. Cloudflare Workers AI — Model Vision, Structured JSON & Ước tính Neurons

### 4.1. Danh sách model Vision (`@cf/...`) còn hoạt động tháng 12/2026

> **Cảnh báo model cũ đã ngừng (KHÔNG dùng):**
> - `@cf/llava-hf/llava-1.5-7b-hf` — **Deprecated từ 20/11/2026** (Cloudflare khuyến nghị chuyển sang `@cf/moondream/moondream3.1-9B-A2B`).
> - `@cf/unum/uform-gen2-qwen-500m` — **Deprecated từ 30/05/2026**.

Các model Vision / Multimodal còn hoạt động trên Cloudflare Workers AI (đều dùng được trong hạn mức miễn phí **10.000 Neurons/ngày**):

| Mã model chính xác (`@cf/...`) | Context window | Hỗ trợ ảnh | Structured JSON (`response_format`) | Đơn giá chính thức (Neurons / 1M tokens) | Ghi chú triển khai |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`@cf/meta/llama-4-scout-17b-16e-instruct`** | **131K tokens** | Có (natively multimodal, MoE 17B active / 109B total) | Có (`json_object` & `json_schema`, không hỗ trợ `stream: true`) — *cần kiểm thử schema phức tạp* | **Input:** 24.545 Neurons ($0.270/M)<br>**Output:** 77.273 Neurons ($0.850/M) | **Ứng viên cân bằng tốt nhất** trên CF về suy luận ảnh + context dài 131K + JSON schema. |
| **`@cf/meta/llama-3.2-11b-vision-instruct`** | **128K tokens** | Có (Text + Image) | Hỗ trợ `json_object` (hạn chế với `json_schema` lồng sâu → nên ép JSON qua prompt + validate) | **Input:** 4.410 Neurons ($0.049/M)<br>**Output:** 61.493 Neurons ($0.676/M) | **Tiết kiệm Neuron nhất** (rẻ input gấp ~5,5 lần Llama 4 Scout). **Bắt buộc** gọi 1 lần `"prompt": "agree"` để chấp nhận giấy phép Meta trước khi dùng. |
| **`@cf/mistralai/mistral-small-3.1-24b-instruct`** | **128K tokens** | Có (Text + Vision) | Hỗ trợ `response_format` chuẩn OpenAI (không thuộc nhóm cam kết cứng mọi schema phức tạp → cần fallback parser) | **Input:** 31.876 Neurons ($0.351/M)<br>**Output:** 50.488 Neurons ($0.555/M) | 24B đặc (dense), hiểu ảnh và đa ngôn ngữ tốt, hỗ trợ function calling & zero data retention. |
| **`@cf/google/gemma-3-12b-it`** | **128K tokens** | Có (Text + Vision) | Không nằm trong danh sách cam kết cứng JSON Mode chính thức → ép JSON qua prompt/OpenAI endpoint + validate | **Input:** 31.371 Neurons ($0.345/M)<br>**Output:** 50.545 Neurons ($0.556/M) | Tiếng Việt tốt nhờ họ Gemma 3, nhưng input neuron cao ngang Mistral Small 3.1. |
| **`@cf/moondream/moondream3.1-9B-A2B`** | **32K tokens** | Có (MoE 9B/2B active, tối ưu ảnh) | Có hỗ trợ structured outputs (`response_format`) | **Input:** ~27.273 Neurons ($0.30/M)<br>**Output:** ~90.909 Neurons ($1.00/M) | Tốc độ rất nhanh (TTFT ~20–30 ms), mạnh về OCR/phát hiện vật thể hơn là suy luận bệnh lý thuỷ sản tiếng Việt dài. |
| **`@cf/qwen/qwen3.8-27b`** | **262K tokens** | Có (Text + Vision + Reasoning) | Có (`json_schema` / `json_object` qua `/ai/v1/chat/completions`) | **Input:** ~40.909 Neurons ($0.45/M)<br>**Output:** ~290.909 Neurons ($3.20/M)<br>**Cache read:** ~4.545 Neurons ($0.05/M) | Rất mạnh về phân tích ảnh + suy luận, nhưng **rất tốn Neuron output** (đặc biệt nếu bật `reasoning_effort`). Chỉ hiệu quả nếu hạ reasoning xuống `low` và tận dụng prefix cache. |

### 4.2. Đánh giá thực tế về Structured JSON Output trên Cloudflare Workers AI

- Cloudflare Workers AI hỗ trợ OpenAI-compatible `response_format` với cả hai chế độ `{"type": "json_object"}` và `{"type": "json_schema", "json_schema": {...}}` (bắt buộc `stream: false`).
- **Điểm cần đặc biệt lưu ý theo `developers.cloudflare.com/workers-ai/features/json-mode/`:**
  1. Trang JSON Mode chính thức của Cloudflare hiện chỉ liệt kê cứng một số model thuần text (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`, `@cf/meta/llama-3.1-8b-instruct`, `@cf/deepseek-ai/deepseek-r1-distill-qwen-32b`, ...).
  2. Ngay cả với các model hỗ trợ JSON Mode, Cloudflare cảnh báo rằng với **schema phức tạp**, hệ thống có thể trả lỗi **`JSON Mode couldn't be met`**.
  3. Do đó, khi dùng bất kỳ model Vision nào trên Cloudflare làm tầng dự phòng ngoài Gemini, cần:
     - Gửi kèm hướng dẫn cấu trúc JSON rõ ràng trong system prompt + dùng `response_format` (test thực tế với schema của Tôm Cá Khoẻ trước khi bật production).
     - Luôn có lớp hậu xử lý (strip markdown code fence nếu có, `JSON.parse`, kiểm tra trường bắt buộc) ở backend.

### 4.3. Ước tính chi phí Neuron cho 1 ca (1 ảnh + prompt ~30.000 ký tự) & số ca từ 10.000 Neurons/ngày

#### Cơ sở quy đổi token cho 1 ca chẩn đoán Tôm Cá Khoẻ:
- **Prompt ~30.000 ký tự tiếng Việt (gồm hướng dẫn + danh mục bệnh + mô tả schema):**
  - Tiếng Việt có dấu tốn nhiều token hơn tiếng Anh (~2,5–3,3 ký tự/token thay vì ~4 ký tự/token).
  - Do đó 30.000 ký tự ≈ **9.000 – 12.000 input tokens** (lấy mốc điển hình: **10.000 tokens**).
- **1 ảnh tôm/cá đầu vào (đã nén độ phân giải hợp lý ~768–1024 px):**
  - Khoảng **500 – 2.000 image tokens** tuỳ vision encoder/tiling (lấy mốc điển hình: **1.500 tokens**).
  - ⇒ **Tổng Input điển hình ≈ 11.500 tokens/ca** (biên độ: 9.500 – 14.000 tokens).
- **JSON Output kết quả chẩn đoán tiếng Việt:**
  - Khoảng **400 – 1.000 output tokens** (lấy mốc điển hình: **700 tokens**; riêng model có thinking/reasoning như `qwen3.8-27b` có thể phát sinh thêm 500–1.500 output tokens nếu bật suy luận).
- **Hạn mức Free Cloudflare Workers AI:** **10.000 Neurons / ngày** (dùng chung toàn tài khoản, reset lúc **00:00 UTC = 07:00 sáng giờ VN**; vượt trần trên gói Paid tính **$0.011 / 1.000 Neurons**).

#### Bảng ước tính Neurons/ca và số ca miễn phí mỗi ngày:

*(Tính theo mốc điển hình: **11.500 input tokens + 700 output tokens / ca**)*

| Model Cloudflare Workers AI | Neurons Input (11,5K tok) | Neurons Output (700 tok) | Tổng Neurons / ca (điển hình) | Biên độ thực tế / ca | **Số ca miễn phí / ngày (10.000 Neurons)** |
| :--- | ---: | ---: | ---: | ---: | :---: |
| **`@cf/meta/llama-3.2-11b-vision-instruct`** | 50,7 | 43,0 | **~94 Neurons** | 70 – 130 | **~106 ca/ngày** *(75 – 140 ca)* |
| **`@cf/meta/llama-4-scout-17b-16e-instruct`** | 282,3 | 54,1 | **~336 Neurons** | 250 – 410 | **~29 ca/ngày** *(24 – 40 ca)* |
| **`@cf/moondream/moondream3.1-9B-A2B`** | 313,6 | 63,6 | **~377 Neurons** | 280 – 460 | **~26 ca/ngày** *(21 – 35 ca)* |
| **`@cf/google/gemma-3-12b-it`** | 360,8 | 35,4 | **~396 Neurons** | 300 – 480 | **~25 ca/ngày** *(20 – 33 ca)* |
| **`@cf/mistralai/mistral-small-3.1-24b-instruct`** | 366,6 | 35,3 | **~402 Neurons** | 305 – 485 | **~24 ca/ngày** *(20 – 32 ca)* |
| **`@cf/qwen/qwen3.8-27b`** *(reasoning thấp / bật reasoning)* | 470,5 | 203,6 – 494,5 | **~674 – 965 Neurons** | 550 – 1.100+ | **~10 – 14 ca/ngày** *(tăng lên ~30–40 ca nếu prompt cố định ăn prefix cache)* |

### 4.4. Nhận xét chiến lược để dùng Cloudflare Workers AI hiệu quả cho Tôm Cá Khoẻ

1. **Vai trò phù hợp nhất:** Dùng Cloudflare Workers AI làm **lớp dự phòng khẩn cấp (tầng 4 — khác nhà cung cấp)** khi cả 3 model Gemini API đều lỗi `503`/`429` hoặc mất kết nối Google.
   - Ưu tiên **chất lượng chẩn đoán ảnh & tiếng Việt:** `@cf/meta/llama-4-scout-17b-16e-instruct` (~29 ca free/ngày) hoặc `@cf/mistralai/mistral-small-3.1-24b-instruct` (~24 ca free/ngày).
   - Ưu tiên **số lượng ca dự phòng tối đa:** `@cf/meta/llama-3.2-11b-vision-instruct` (~106 ca free/ngày, nhưng chất lượng suy luận bệnh lý & tiếng Việt kém hơn Llama 4 Scout / Mistral Small 3.1).
2. **Đòn bẩy tối ưu lớn nhất nằm ở kích thước prompt ~30.000 ký tự:**
   - Trên `llama-4-scout`, `gemma-3-12b-it`, `mistral-small-3.1`, **phần input prompt chiếm tới 84%–91% tổng chi phí Neuron mỗi ca**.
   - Nếu app lọc danh mục bệnh theo **loài người dùng đã chọn** (ví dụ chỉ gửi nhóm bệnh tôm thẻ/tôm sú hoặc nhóm bệnh cá tra thay vì toàn bộ kho bệnh ~30.000 ký tự), prompt giảm còn ~8.000–10.000 ký tự (~3.000–3.500 tokens):
     - Trên `llama-4-scout`: giảm từ ~336 xuống còn **~170 Neurons/ca** → tăng gấp đôi lên **~55–60 ca/ngày** miễn phí.
     - Đồng thời trên Gemini API cũng giảm mạnh TPM tiêu thụ và giảm thời gian xử lý (giảm nguy cơ `504`/`503`).

---

## 5. Tóm tắt hành động khuyến nghị (không sửa code trong đợt này)

1. Mở **`https://aistudio.google.com/rate-limit`** trên đúng project của Tôm Cá Khoẻ để ghi lại con số RPM/TPM/RPD thực tế đang cấp cho `gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3.5-flash-lite` (và `gemini-4-hydrogen`).
2. Thay 2 alias `-latest` bằng chuỗi **3 model GA cố định tách quota**:
   - **`gemini-3.8-flash`** → **`gemini-3.6-flash`** → **`gemini-3.5-flash-lite`** *(đặt `thinkingLevel: "low"`/`"minimal"` ở các model có thinking)*.
3. Giữ tâm lý yên tâm về mốc **01/01/2027**: Free tier không bị cắt; chỉ cần lưu ý nếu sau này nâng lên **Paid tier** thì `gemini-3.8-flash` và `gemini-3.6-flash` sẽ chuyển từ giá ưu đãi sang giá chuẩn gấp đôi ($1.50 in / $7.50 out) kể từ 01/01/2027.
4. Nếu cần tầng dự phòng khác nhà cung cấp hoàn toàn, cân nhắc **`@cf/meta/llama-4-scout-17b-16e-instruct`** (~29 ca/ngày ở prompt 30k ký tự; ~55–60 ca/ngày nếu lọc prompt theo loài) hoặc **`@cf/meta/llama-3.2-11b-vision-instruct`** (~106 ca/ngày, cần gửi `"prompt": "agree"` 1 lần và test kỹ đầu ra JSON tiếng Việt).
