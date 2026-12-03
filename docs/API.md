# API máy chủ Aquora

## Chạy trên máy (không cần Docker)

```bash
npm install
npm run db      # cửa sổ 1: MongoDB trên máy, dữ liệu lưu trong data/mongo
npm run dev     # cửa sổ 2: máy chủ http://localhost:3000 (tự chạy lại khi sửa mã)
```

`.env` cần có `MONGODB_URI=mongodb://127.0.0.1:27017` và `ADMIN_PASSWORD`, `GEMINI_API_KEY`. Trang quản trị: http://localhost:3000/admin.html.
App trên iOS Simulator nối máy chủ trên máy: `flutter run --dart-define=API_BASE=http://localhost:3000`.

Máy chủ Node.js + Express. Điểm khởi động `server.js`, dựng app ở `src/app.js`, route theo nhóm trong `src/routes/`.

- Dữ liệu gửi lên dạng JSON, trừ các API có ảnh (gửi `multipart/form-data`, trường ảnh tên `image`, tối đa 4 MB, JPG/PNG/WebP/GIF).
- Lỗi luôn trả `{ "error": "câu báo tiếng Việt" }` với mã HTTP 4xx/5xx.
- **Đăng nhập:** header `Authorization: Bearer <token>` (token 64 ký tự hex, hạn 90 ngày). Cùng một kiểu token cho người dùng app và nhân sự quản trị; quyền quản trị lấy theo `role` của tài khoản.
- Số điện thoại Việt Nam: `0` hoặc `+84` + đầu số 3/5/7/8/9 + 8 số; khoảng trắng, dấu chấm, gạch được bỏ qua.

Ký hiệu quyền: — công khai · 👤 người dùng đã đăng nhập · 🛠 quản trị viên · 👑 quản trị chính.

## Cấu trúc thư mục

| File | Nội dung |
|---|---|
| `src/app.js` | Middleware chung, gắn các nhóm route theo thứ tự, xử lý lỗi |
| `src/http/common.js` | Hằng số, kiểm tra số điện thoại, nhật ký can thiệp, nhận ảnh tải lên |
| `src/http/auth.js` | `requireUser`, `requireAdmin`, `requireOwner`, `requireAccount` |
| `src/routes/public.js` | health, catalog, ảnh minh hoạ |
| `src/routes/cases.js` | chẩn đoán bệnh, chẩn đoán nước ao, yêu cầu chuyên gia |
| `src/routes/nutrition.js` | hỏi AI về dinh dưỡng |
| `src/routes/orders.js` | đặt hàng |
| `src/routes/account.js` | đăng ký, đăng nhập, ca và ảnh của tôi |
| `src/routes/admin-accounts.js` | đăng nhập quản trị, thiết lập, cấp quyền, tài khoản của tôi |
| `src/routes/admin-content.js` | thư viện bệnh, ảnh, bộ ảnh, dinh dưỡng, kiến thức (phải gắn **trước** `admin-cases`) |
| `src/routes/admin-cases.js` | ca, đơn, xét nghiệm, kho dữ liệu AI, ảnh khách gửi |
| `src/accounts.js`, `library.js`, `nutrition.js`, `knowledge.js`, `ai.js`, `store.js` | Nghiệp vụ, AI, lưu trữ (route chỉ gọi vào đây) |

## Công khai

| Phương thức | Đường dẫn | Quyền | Mô tả |
|---|---|---|---|
| GET | `/api/health` | — | `{ ok, storage, ai, otp }`: kiểm tra máy chủ còn sống và xem chế độ gửi OTP |
| GET | `/api/catalog` | — | Loài, nhóm loài, bệnh (kèm `advisorNotes`), sản phẩm, `aiEnabled`, `features.shop`, `contact`, `labThreshold`, `galleries`, `nutrition` (`feeding`, `guides`) |
| GET | `/api/media/:file` | — | Ảnh minh hoạ do chuyên gia tải lên (chỉ file `m-…`). Không bao giờ trả ảnh khách gửi |

## Ca của người nuôi

| Phương thức | Đường dẫn | Quyền | Gửi lên | Trả về |
|---|---|---|---|---|
| POST | `/api/diagnose` | — (có token thì ca gắn với tài khoản) | form: `phone`*, `name`, `species`, `speciesOther`, `description`, `pondInfo` (≤ 1500), `region`, `images` (1–4 ảnh; bản cũ gửi `image`), `clientRef` (mã yêu cầu do app tạo: gửi lặp cùng mã + số điện thoại thì trả lại ca cũ, không tạo ca mới), `trainConsent=1` (người nuôi cho phép dùng ảnh để cải thiện AI; mặc định không; cũng nhận ở `/api/water/diagnose`). Cần ảnh hoặc mô tả ≥ 10 ký tự | `{ id, result, disease, products }` |
| POST | `/api/water/diagnose` | — (như trên) | form: `phone`*, `name`, `species`, `params`, `region`, `image`* | `{ id, result, products }` |
| POST | `/api/contact` | — | `phone`*, `name`, `message`, `caseId`, `region` | `{ ok }` |
| POST | `/api/nutrition/ask` | — (20 câu mới/giờ mỗi IP) | `question`* (5–500 ký tự), `species`, `region` | `{ id, answer, tips[], askExpert }`. Câu đã hỏi (cùng loài, không phân biệt hoa thường/dấu câu) lấy từ bộ đệm 30 ngày, trả ngay kể cả khi AI tắt. 503 khi AI tắt/bận, 429 khi hỏi quá nhiều |
| POST | `/api/orders` | — | `name`*, `phone`*, `address`*, `note`, `items: [{id, qty}]`* | `{ ok, order }` (giá tính lại ở máy chủ) |

## Tài khoản người dùng

| Phương thức | Đường dẫn | Quyền | Mô tả |
|---|---|---|---|
| POST | `/api/auth/otp` | — | `phone`, `purpose` (`register` / `reset`) → `{ ok, resendIn, expiresIn, demoCode? }`. Gửi mã 6 số; gửi lại sau 60 giây, tối đa 5 mã/số/24 giờ (429). Chỉ trả `demoCode` khi `OTP_PROVIDER=demo`; trên máy chủ production, chế độ này chỉ cấp mã cho số trong `OTP_DEMO_PHONES` (phân cách bằng dấu phẩy) và chỉ cho đặt lại mật khẩu của tài khoản tạo với OTP giả lập |
| POST | `/api/auth/register` | — | `phone`, `password` (≥ 6), `name`, `otp` → `{ token, user }`. Mã sai/hết hạn: 400 kèm `otp: true`; sai 5 lần phải gửi lại mã |
| POST | `/api/auth/reset` | — | Quên mật khẩu: `phone`, `otp`, `password` (≥ 6, quản trị ≥ 8) → `{ token, user }`. Đăng xuất mọi máy cũ |
| POST | `/api/auth/login` | — | `phone`, `password` → `{ token, user }`. Sai 5 lần khoá 10 phút (429) |
| POST | `/api/auth/logout` | 👤 | Huỷ token hiện tại |
| GET | `/api/me` | 👤 | `{ user }` |
| POST | `/api/me/password` | 👤 | `current`, `password` (≥ 6): đổi mật khẩu, đăng xuất máy khác, trả `{ token, user }` mới |
| POST | `/api/me/delete` | 👤 | `password`: xoá tài khoản, phiên, mọi ca gửi khi đăng nhập và ảnh của chúng (App Store / Google Play bắt buộc). Quản trị chính không tự xoá được |
| GET | `/api/me/cases` | 👤 | Ca và yêu cầu chuyên gia đã gửi khi đăng nhập: kết quả AI, xét nghiệm, `status`, lời nhắn chuyên gia `reply` (không trả ghi chú nội bộ `note`) |
| GET | `/api/me/sync` | 👤 | Dữ liệu đã đồng bộ: `ponds` (kèm `feeds`, `water`), `history`, `historyDeleted`, `syncedAt` |
| POST | `/api/me/sync` | 👤 | Gửi toàn bộ ao, nhật ký, lịch sử trên máy (tối đa 3 MB); máy chủ gộp (`src/user-data.js`) và trả bản gộp |
| GET | `/api/me/uploads/:file` | 👤 | Ảnh của chính mình (ảnh người khác trả 404) |

## Báo cáo nội dung AI

| Phương thức | Đường dẫn | Quyền | Mô tả |
|---|---|---|---|
| POST | `/api/ai-reports` | — | `kind` (`diagnosis`, `water`, `nutrition`), `resultId`, `reason` (`unsafe`, `offensive`, `incorrect`, `other`); 20 lượt mỗi giờ theo IP |
| GET | `/api/admin/ai-reports` | 🛠 | Danh sách báo cáo cùng nội dung AI còn trên máy chủ; nhận `limit` và trả `X-Total-Count` |
| PATCH | `/api/admin/ai-reports/:id/review` | 🛠 | Đánh dấu quản trị đã xem báo cáo |

## Quản trị: tài khoản và quyền

| Phương thức | Đường dẫn | Quyền | Mô tả |
|---|---|---|---|
| GET | `/api/admin/status` | — | `{ ownerExists }` |
| POST | `/api/admin/login` | — | `phone`, `password` → `{ token, user }`; 403 nếu tài khoản chưa có quyền quản trị |
| POST | `/api/admin/logout` | 🛠 | Huỷ token |
| POST | `/api/admin/setup` | mật khẩu chung | `key` (ADMIN_PASSWORD), `phone`, `password` (≥ 8), `name`: tạo quản trị chính lần đầu, hoặc quản trị chính đặt lại mật khẩu. Sai 5 lần khoá 15 phút |
| GET | `/api/admin/me` | 🛠 | Người đang đăng nhập |
| PATCH | `/api/admin/account` | 🛠 | `name`: đổi họ tên |
| POST | `/api/admin/account/password` | 🛠 | `current`, `password`: đổi mật khẩu, đăng xuất máy khác, trả token mới |
| POST | `/api/admin/users/reset` | 🛠 | `phone`, `password` (≥ 6): đặt mật khẩu tạm cho NGƯỜI NUÔI quên mật khẩu (không áp cho tài khoản quản trị). Người nuôi phải đổi mật khẩu trước khi dùng tiếp (các API 👤 khác trả 403 `mustChangePassword`) |
| GET | `/api/admin/staff` | 👑 | Danh sách quản trị viên |
| POST | `/api/admin/staff` | 👑 | `phone`, `role` (`"admin"` hoặc `null` để thu hồi) |
| POST | `/api/admin/staff/reset` | 👑 | `phone`, `password`: đặt mật khẩu tạm; người đó phải đổi trước khi làm việc khác |

Khi chưa có quản trị chính, header `x-admin-key: <ADMIN_PASSWORD>` (chỉ nhận qua header, không nhận `?key=` trên đường dẫn) vẫn mở được các API 🛠 (giai đoạn chuyển tiếp, dùng cho test tích hợp của app).

## Quản trị: ca và đơn

| Phương thức | Đường dẫn | Quyền | Mô tả |
|---|---|---|---|
| GET | `/api/admin/leads` | 🛠 | Ca (chẩn đoán, nước ao, yêu cầu tư vấn) mới nhất trước, kèm nhật ký và thông tin AI. Chia trang `?limit=` (mặc định 200, tối đa 1000) `&skip=`; tổng số ở header `X-Total-Count` |
| GET | `/api/admin/orders` | 🛠 | Đơn hàng, chia trang như trên |
| PATCH | `/api/admin/:kind/:id` | 🛠 | `kind` = `leads` hoặc `orders`; `status`, `note` (nội bộ), `reply` (nhắn người nuôi, hiện trong app). Ghi nhật ký theo người đăng nhập |
| POST | `/api/admin/leads/:id/lab` | 🛠 | `label` (mã bệnh hoặc `healthy`/`moi-truong`/`khac`), `labelText`, `method`, `note`, `addToDataset` |
| GET | `/api/admin/ai-usage` | 🛠 | Lượt dùng AI: đang chạy, xếp hàng, tạm ngưng vì hết lượt; thống kê 14 ngày (gọi, thành công, bộ đệm, hết lượt, bận, lỗi) |
| GET | `/api/admin/dataset` | 🛠 | Kho dữ liệu AI: ảnh đã xét nghiệm xác nhận, chỉ ca người nuôi đồng ý (`trainConsent`). Mỗi ảnh một dòng, `file` = đường dẫn trong zip |
| GET | `/api/admin/dataset.csv` | 🛠 | Như trên, dạng CSV |
| GET | `/api/admin/dataset.zip` | 🛠 | Cả bộ: `images/<nhãn>/<mã ca>-<số>.jpg` + `labels.csv` |
| GET | `/api/admin/ai-accuracy` | 🛠 | Độ chính xác AI so với xét nghiệm: tổng, theo bệnh (hay nhầm sang bệnh nào), theo mức tin cậy, theo model |
| GET | `/api/admin/uploads/:file` | 🛠 | Ảnh khách gửi |

## Quản trị: nội dung

| Phương thức | Đường dẫn | Quyền | Mô tả |
|---|---|---|---|
| GET | `/api/admin/library` | 🛠 | Thư viện bệnh (cả bệnh ẩn), bộ ảnh, danh mục loài, mức độ |
| POST | `/api/admin/library` | 🛠 | Thêm bệnh |
| PUT | `/api/admin/library/:id` | 🛠 | Sửa bệnh |
| POST | `/api/admin/media` | 🛠 | form `image` → `{ file }` (ảnh minh hoạ `m-…`) |
| PUT | `/api/admin/galleries/:id` | 🛠 | `id` = `home`/`diagnose`/`water`; `items: [{file, caption}]` |
| GET | `/api/admin/nutrition` | 🛠 | Bảng khẩu phần, cẩm nang (cả bài ẩn) |
| PUT | `/api/admin/nutrition/feeding/:species` | 🛠 | `temp: [min, max]`, `molt`, `check`, `note`, `stages` (mỗi dòng `cỡ tới g \| %/ngày \| số cữ \| cỡ thức ăn \| đạm`) |
| POST | `/api/admin/nutrition/guides` | 🛠 | Thêm bài cẩm nang |
| PUT | `/api/admin/nutrition/guides/:id` | 🛠 | Sửa bài |
| GET | `/api/admin/nutrition/questions` | 🛠 | 300 câu hỏi AI gần nhất |
| GET | `/api/admin/knowledge` | 🛠 | Kinh nghiệm kỹ thuật viên |
| POST | `/api/admin/knowledge` | 🛠 | `diseaseId`, `title`, `content` (lưu nháp) |
| PATCH | `/api/admin/knowledge/:id` | 🛠 | `title`, `content`, `status` (`draft`/`published`/`archived`) |

## Biến môi trường

| Biến | Ý nghĩa |
|---|---|
| `PORT` | Cổng (mặc định 3000) |
| `ADMIN_PASSWORD` | Mật khẩu chung để thiết lập quản trị chính |
| `AI_PROVIDER`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_FALLBACK_MODEL` | AI (mặc định Gemini Flash, dự phòng Flash Lite) |
| `GEMINI_BASE_URL`, `GEMINI_PROXY_KEY` | Gọi Gemini qua Cloudflare Worker khi Google chặn IP máy chủ (`docs/HUONG-DAN-GEMINI-CLOUDFLARE.md`) |
| `ANTHROPIC_API_KEY` | AI dự phòng (Claude) |
| `AI_CONCURRENCY` (2), `AI_RPM` (10), `AI_QUEUE_WAIT_MS` (45000) | Cổng gọi AI (`src/ai-gate.js`): số lần gọi cùng lúc, số lần mỗi phút, thời gian xếp hàng tối đa. Tính theo từng tiến trình: chạy N tiến trình thì đặt `AI_RPM` = hạn mức Gemini / N |
| `MONGODB_URI`, `MONGODB_DB` (mặc định `aquora`), `MONGODB_POOL` (mặc định 20) | Lưu trữ MongoDB (máy chủ riêng), ưu tiên cao nhất |
| `AQUORA_UPLOAD_DIR` | Thư mục lưu ảnh khi dùng MongoDB (mặc định `data/uploads`) |
| (không đặt `MONGODB_URI`) | Lưu file JSON trong `data/` (hoặc `AQUORA_DATA_DIR`), chỉ để thử nhanh và chạy test |
| `FEATURE_SHOP` | `true` để bật cửa hàng |
| `CONTACT_HOTLINE`, `CONTACT_ZALO`, `LAB_ADDRESS`, `LAB_NOTE`, `LAB_THRESHOLD` | Thông tin liên hệ, gửi mẫu xét nghiệm |

## Lưu trữ

`src/store.js` có cùng một giao diện cho MongoDB, Redis và file: `add`, `get`, `findOne`, `find` (chia trang), `count`, `list`, `update`, `saveImage`, `getImage`. Bộ lọc chỉ nhận giá trị đơn (chặn chèn toán tử MongoDB). Với MongoDB:

- Mỗi bản ghi có `_id = id`; chỉ mục: `users.phone` (duy nhất), `users.role`, `sessions.userId`, `leads.createdAt`, `leads.userId + createdAt`, `leads.image`, `leads.dataset`, `orders.createdAt`, `nutrition-questions.createdAt`.
- Phiên đăng nhập hết hạn được MongoDB tự xoá (chỉ mục TTL trên trường `_expire`).
- Ảnh lưu ra ổ đĩa (`AQUORA_UPLOAD_DIR`), không nằm trong cơ sở dữ liệu.

Chuyển dữ liệu từ Redis của bản chạy trên Vercel trước đây sang MongoDB: `scripts/migrate-to-mongo.js` (xem hướng dẫn ở đầu file; chạy lại được, không tạo trùng).

## Test

`npm test`: bật một MongoDB chạy trong bộ nhớ (`test/global-setup.mjs`), chạy test với kiểu lưu file rồi chạy lại các test HTTP với MongoDB (`test/mongo/`). Lần đầu tải bản MongoDB về máy (khoảng 100 MB).

## Giới hạn số lần gọi (`src/http/rate-limit.js`)

Theo IP (IP thật sau Caddy nhờ `TRUST_PROXY`), mỗi tiến trình máy chủ: chẩn đoán + nước ao 120/giờ, liên hệ 30/giờ, đặt hàng 30/giờ, đăng ký 20/giờ, đăng nhập 60/10 phút, đăng nhập và thiết lập quản trị 30/10 phút, hỏi AI dinh dưỡng 20 câu mới/giờ. Thêm theo số điện thoại: chẩn đoán + nước ao 20/giờ. Vượt mức trả 429 kèm `Retry-After`. Mức theo IP đặt rộng vì nhà mạng di động cho nhiều thuê bao dùng chung IP. `RATE_LIMIT_SCALE` nhân mọi mức (ví dụ `2` để nới gấp đôi).

## Phiên đăng nhập và tiêu đề bảo mật

- Phiên người nuôi hết hạn khi 60 ngày không dùng; còn dùng thì tự gia hạn.
- Phiên quản trị hết hạn khi 12 giờ không dùng, và tối đa 7 ngày kể từ lúc đăng nhập.
- App giữ mã phiên trong kho bảo mật của máy (Keychain / Keystore), không sao lưu theo dữ liệu app.
- Mọi phản hồi có `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`. Trang
  quản trị chỉ chạy mã từ file của máy chủ (`script-src 'self'`); API `/api/admin/*`, `/api/me*`, `/api/auth/*`
  trả `Cache-Control: no-store`.
