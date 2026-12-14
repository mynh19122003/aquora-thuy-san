# Hướng dẫn Codex: chạy thử nội bộ MIỄN PHÍ, KHÔNG CẦN THẺ — Render + MongoDB Atlas

Chủ dự án cập nhật dịch vụ hiện có theo [hướng dẫn chạy trên Render](CHAY-TREN-RENDER.md). Tài liệu dưới đây ghi lại quy trình thử nội bộ ngày 02/12/2026.

> **Dành cho Codex (hoặc trợ lý AI khác) làm cùng chủ dự án.** Viết ngày 02/12/2026.
> Đọc trước `docs/BAN-GIAO.md` (quy tắc làm việc, kiến trúc). Làm **từng bước theo thứ tự**, xong bước nào kiểm tra
> bước đó. Trả lời chủ dự án bằng **tiếng Việt**, ngắn gọn, mỗi lệnh một khối code. Không in ra, không commit mật khẩu.

## 0. Mục tiêu và giới hạn

- **Mục tiêu:** khoảng **5 người** trong nhóm dùng thử app **Tôm Cá Khoẻ** (Android) với máy chủ trên Internet,
  **không tốn tiền, không cần thẻ**, trong lúc khách chưa có VPS/tên miền chính thức.
- **Hạ tầng:**
  - **Render** gói Free: chạy máy chủ Node từ `Dockerfile` có sẵn. Địa chỉ miễn phí, có HTTPS sẵn:
    `https://<tên-dịch-vụ>.onrender.com`.
  - **MongoDB Atlas M0** (mongodb.com) miễn phí 512 MB: cơ sở dữ liệu **và ảnh** (Render không giữ file trên ổ đĩa).
  - **UptimeRobot** miễn phí: gọi máy chủ 5 phút/lần để Render không cho máy chủ "ngủ".
- **Giới hạn phải nói rõ với chủ dự án:**
  - Render Free **tự ngủ sau 15 phút không có yêu cầu**, lần mở đầu mất ~1 phút (UptimeRobot ở bước 6 xử lý việc này).
    Gói Free có 750 giờ chạy/tháng — đủ chạy liên tục một dịch vụ.
  - Render Free: RAM 512 MB, CPU yếu → chẩn đoán có ảnh chậm hơn VPS. Đủ cho 5 người.
  - Atlas M0: 512 MB tổng cho dữ liệu + ảnh (mỗi ảnh ~200–400 KB → khoảng 1.000–2.000 ảnh).
  - OTP giả lập hiện mã trên điện thoại và tự điền trong app khi dùng số thử (bước 7).
  - Chỉ để **test nội bộ**, không cho khách thật. Bản chính thức: VPS theo `docs/HUONG-DAN-CODEX-VPS.md`.
  - Chưa xác nhận được từ nguồn chính thức rằng Render **không đòi thẻ** cho gói Free; nếu lúc đăng ký Render đòi thẻ thì
    dừng lại, báo chủ dự án (phương án thay thế: `docs/HUONG-DAN-TEST-NOI-BO-VERCEL.md`, lưu ý điều khoản phi thương mại
    của Vercel Hobby).

---

## 1. Chuẩn bị mã (trên máy Mac của chủ dự án)

Hiện trạng (02/12/2026): nhánh đang làm là `test-noi-bo-vercel`. Nhánh này đã có sẵn phần cần cho Render:
- `IMAGE_STORE=mongo` → ảnh lưu trong collection `images` của MongoDB (`src/store.js`, test `test/mongo/images-mongo.test.js`).
- `server.js` đọc cổng từ biến `PORT` (Render tự đặt) — không cần sửa.
- `Dockerfile` chạy `node cluster.js` (số tiến trình theo `WEB_INSTANCES`).

Thư mục còn **nhiều file đang sửa dở chưa commit** (tính năng "AI report": `src/routes/ai-reports.js`,
`app/lib/ui/ai_report.dart`, `app/lib/ui/permissions.dart`…). **Không xoá** thay đổi của người khác; hỏi chủ dự án phần
nào đã xong.

1. Hoàn thiện / commit phần đang sửa dở (hoặc hỏi chủ dự án được phép cất tạm bằng `git stash` không).
2. Chạy test, phải đạt hết:
   ```bash
   npm test
   ```
   ```bash
   cd app && flutter analyze && flutter test
   ```
3. Gộp vào `main` qua Pull Request trên GitHub (PR #1 `test-android-va-ban-giao`, rồi nhánh `test-noi-bo-vercel`), hoặc
   tạm cho Render chạy thẳng nhánh `test-noi-bo-vercel` nếu chủ dự án chưa muốn gộp. **Render triển khai từ nhánh nào thì
   nhánh đó phải đạt hết test.**
4. Push lên GitHub.

---

## 2. Tạo cơ sở dữ liệu MongoDB Atlas (chủ dự án bấm, Codex hướng dẫn)

1. Vào https://www.mongodb.com/cloud/atlas/register → đăng nhập bằng Google.
2. **Create a cluster** → chọn **M0 (Free)** → nhà cung cấp **AWS**, vùng **Singapore (ap-southeast-1)** → tên cụm
   `tomcakhoe` → Create.
3. **Database Access** → Add New Database User → tên `aquora`, **Autogenerate Secure Password** → chủ dự án **lưu mật
   khẩu vào trình quản lý mật khẩu** (không dán vào chat) → quyền **Read and write to any database** → Add User.
4. **Network Access** → Add IP Address → **Allow Access from Anywhere** (`0.0.0.0/0`). Lý do: gói Free của Render không
   có IP cố định. Mật khẩu ngẫu nhiên ở bước 3 là lớp bảo vệ chính.
5. **Connect → Drivers** → copy chuỗi kết nối dạng
   `mongodb+srv://aquora:<password>@tomcakhoe.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=tomcakhoe`
   → chủ dự án thay `<password>` bằng mật khẩu ở bước 3. Đây là `MONGODB_URI` (bí mật, chỉ dán vào Render).

---

## 3. Tạo dịch vụ trên Render (chủ dự án bấm, Codex hướng dẫn)

1. Vào https://render.com → **Get Started** → đăng nhập bằng **GitHub** (tài khoản chứa repo `aquora-thuy-san`).
   Cho Render quyền đọc repo `mynh19122003/aquora-thuy-san`.
2. **New → Web Service** → chọn repo `aquora-thuy-san`.
3. Điền:

| Ô | Giá trị |
|---|---|
| Name | `tomcakhoe` (thành địa chỉ `https://tomcakhoe.onrender.com`; nếu tên đã có người dùng Render tự thêm hậu tố — ghi lại địa chỉ thật) |
| Language / Runtime | **Docker** (Render tự nhận `Dockerfile` ở thư mục gốc) |
| Branch | `main` (hoặc `test-noi-bo-vercel`, xem bước 1.3) |
| Region | **Singapore** |
| Root Directory | để trống |
| Instance Type | **Free** |
| Health Check Path (mục Advanced) | `/api/health` |
| Auto-Deploy | **On Commit** (push lên nhánh là tự triển khai lại) |

4. **Environment Variables** (mục Environment) — thêm:

| Biến | Giá trị | Ghi chú |
|---|---|---|
| `MONGODB_URI` | chuỗi ở bước 2.5 | Bí mật |
| `MONGODB_DB` | `aquora-test` | Tên cơ sở dữ liệu cho bản test |
| `MONGODB_POOL` | `5` | Atlas M0 giới hạn số kết nối |
| `IMAGE_STORE` | `mongo` | **Bắt buộc.** Thiếu là ảnh mất mỗi lần Render khởi động lại |
| `WEB_INSTANCES` | `1` | Render Free chỉ 512 MB RAM; mặc định 2 tiến trình sẽ thiếu RAM |
| `TRUST_PROXY` | `1` | Lấy đúng IP người dùng sau proxy của Render (giới hạn số lần gọi) |
| `ADMIN_PASSWORD` | chuỗi ngẫu nhiên ≥ 16 ký tự | Chủ dự án tự tạo (`openssl rand -base64 24`), lưu lại; dùng một lần để thiết lập quản trị |
| `AI_PROVIDER` | `gemini` | |
| `GEMINI_API_KEY` | khoá Gemini | Bí mật. Không có thì AI chạy demo (kết quả giả) |
| `GEMINI_BASE_URL`, `GEMINI_PROXY_KEY` | địa chỉ và mật khẩu Cloudflare Worker | **Bắt buộc trên Render**: Google chặn Gemini từ IP Render ("User location is not supported"). Xem `docs/HUONG-DAN-GEMINI-CLOUDFLARE.md` |
| `OTP_PROVIDER`, `OTP_DEMO_PHONES` | `demo`, danh sách số thử | Chỉ dùng nội bộ (bước 7) |
| `FEATURE_SHOP` | `false` | |
| `CONTACT_HOTLINE`, `CONTACT_ZALO`, `CONTACT_EMAIL`, `LAB_ADDRESS` | thông tin của nhóm | Hiện trong app |

   **Không** đặt `PORT` (Render tự đặt, máy chủ đã đọc biến này). **Không** đặt `OTP_FIXED_CODE` (Dockerfile đặt
   `NODE_ENV=production` nên máy chủ bỏ qua). **Không** đặt `AQUORA_UPLOAD_DIR`.

5. **Create Web Service**. Lần build đầu mất vài phút (cài thư viện, `sharp`). Xem tab **Logs**: phải thấy
   `Lưu trữ: mongodb` và dịch vụ chuyển sang **Live**.

---

## 4. Kiểm tra máy chủ

Thay `<URL>` bằng địa chỉ Render (vd `tomcakhoe.onrender.com`):

```bash
curl -s https://<URL>/api/health
```

Phải trả `"ok":true,"storage":"mongodb"`, `"ai":true` (nếu có khoá Gemini), `"otp":"demo"` sau khi bật chế độ thử.

```bash
curl -s https://<URL>/api/catalog | head -c 300
```

Phải có danh sách loài và bệnh.

Thiết lập quản trị: mở `https://<URL>/admin.html` → **Thiết lập quản trị chính** bằng `ADMIN_PASSWORD` + số điện thoại +
mật khẩu riêng của chủ dự án. Sau đó cấp quyền cho kỹ thuật viên ở tab **Quản trị viên** (họ đăng ký trong app trước).

Kiểm tra ảnh không mất: gửi một ca chẩn đoán có ảnh từ app (bước 5) → xem ảnh trên trang quản trị → Render
**Manual Deploy → Restart service** → xem lại, ảnh còn là đúng.

---

## 5. Build app Android cho người test

Trên Mac của chủ dự án (giới hạn máy: `docs/BAN-GIAO.md` mục 3 — tắt máy ảo trước khi build):

```bash
cd app && flutter build apk --release --dart-define=API_BASE=https://<URL>
```

- Chưa có khoá ký thật thì Gradle tự ký bằng khoá debug — được cho test nội bộ.
- File: `app/build/app/outputs/flutter-apk/app-release.apk`. Gửi qua Zalo/Google Drive; người test cho phép
  "Cài ứng dụng không rõ nguồn gốc".
- Phát bản mới: tăng `version:` trong `app/pubspec.yaml` (vd `1.0.1+2`), build lại, người test cài đè.
- iPhone: không có tài khoản Apple Developer trả phí thì không phát được (xem `docs/HUONG-DAN-TEST-NOI-BO-VERCEL.md` mục 4).

---

## 6. Giữ máy chủ luôn thức (UptimeRobot)

Không làm bước này thì sau 15 phút không ai dùng, Render cho máy chủ ngủ; lần mở app kế tiếp có thể báo "Chưa kết nối
được máy chủ" (app chờ tối đa 20 giây, Render cần ~1 phút để thức), bấm "Thử lại" sau một lúc là được.

1. Vào https://uptimerobot.com → đăng ký miễn phí.
2. **Add New Monitor** → loại **HTTP(s)** → URL `https://<URL>/api/health` → chu kỳ **5 phút** → Create.
3. UptimeRobot còn gửi email báo khi máy chủ lỗi — để email của chủ dự án.

---

## 7. Đăng ký tài khoản khi chưa có dịch vụ gửi OTP

1. Trong Render, chọn dịch vụ **tomcakhoe → Environment**. Đặt `OTP_PROVIDER=demo` và
   `OTP_DEMO_PHONES` là danh sách số dành riêng cho đợt thử, cách nhau bằng dấu phẩy. Dùng số thử chưa có tài khoản.
2. Chọn **Save, rebuild, and deploy**. Khi bản triển khai ở trạng thái **Live**, kiểm tra `/api/health` có `"otp":"demo"`
   và **Logs** có cảnh báo chế độ giả lập.
3. Người test bấm **Đăng ký** hoặc **Quên mật khẩu** với tài khoản tạo trong đợt thử. App hiện thông báo nếu được cấp
   quyền, tự điền 6 số và xác nhận. Mã dùng trong 5 phút, gửi lại sau 60 giây, tối đa 5 mã/ngày/số cho mỗi mục đích.

Chế độ này không xác minh quyền sở hữu số thử. Chỉ dùng dữ liệu thử và tắt `demo` trước khi có người dùng thật.
Tài khoản tạo bằng OTP giả lập không được cấp quyền quản trị. Tài khoản có từ trước cần dùng quy trình đặt lại mật khẩu
hiện hành qua trang quản trị. Với `OTP_PROVIDER=log`, chủ dự án lấy mã từ dòng `OTP thử` trong **Logs**.

---

## 8. Danh sách cho 5 người test

Gửi kèm APK; nhờ ghi lỗi (ảnh chụp màn hình + giờ):

1. Mở app lần đầu → Bắt đầu.
2. Đăng ký bằng số thử được cấu hình (app tự điền mã OTP).
3. Chẩn đoán: chụp 1–4 ảnh / mô tả / "Nói triệu chứng" → xem kết quả.
4. Nước ao: nhập pH, oxy… → đánh giá; thử chụp ảnh nước.
5. Dinh dưỡng: tạo ao, tính lượng ăn, ghi cho ăn, biểu đồ.
6. Nhắc việc: đặt giờ cho ăn, chờ thông báo.
7. "Ảnh của tôi": kỹ thuật viên trả lời / nhập kết quả xét nghiệm trên trang quản trị → tin mới hiện trong app.
8. Đăng nhập máy thứ hai: ao và nhật ký tự đồng bộ.
9. Tắt mạng gửi chẩn đoán → bật mạng tự gửi.
10. Cuối đợt: Xoá tài khoản.

---

## 9. Xử lý sự cố

| Hiện tượng | Nguyên nhân | Cách xử lý |
|---|---|---|
| Logs: `MongoServerSelectionError` / không kết nối được | Atlas chặn IP hoặc sai mật khẩu trong `MONGODB_URI` | Atlas → Network Access có `0.0.0.0/0`; kiểm tra lại chuỗi kết nối (ký tự đặc biệt trong mật khẩu phải mã hoá URL) |
| Logs: `Out of memory` / dịch vụ khởi động lại liên tục | Quá 512 MB RAM | Kiểm tra `WEB_INSTANCES=1` |
| App báo "Chưa kết nối được máy chủ" lúc mới mở | Render đang ngủ | Làm bước 6; chờ ~1 phút rồi "Thử lại" |
| Ảnh mất sau khi Render khởi động lại | Thiếu `IMAGE_STORE=mongo` | Thêm biến, triển khai lại |
| Health check thất bại, Render không chuyển Live | Sai Health Check Path hoặc máy chủ lỗi lúc khởi động | Path là `/api/health`; đọc Logs |
| Số điện thoại chưa được bật chế độ thử nghiệm | Thiếu số trong `OTP_DEMO_PHONES` | Bước 7 |
| Atlas báo đầy 512 MB | Ảnh tích luỹ | Xoá ca test cũ trên trang quản trị; hoặc lên VPS |
| Render đòi thẻ khi đăng ký | Chính sách Render thay đổi | Dừng, báo chủ dự án |

---

## 10. Khi chuyển sang VPS chính thức

- Làm theo `docs/HUONG-DAN-CODEX-VPS.md`. Dữ liệu test thường bỏ, bắt đầu sạch trên VPS.
- Muốn giữ dữ liệu: `mongodump --uri "<MONGODB_URI của Atlas>"` rồi `mongorestore` vào MongoDB trên VPS; ảnh đang nằm trong
  collection `images` → hoặc giữ `IMAGE_STORE=mongo` trên VPS, hoặc viết script ghi ảnh ra thư mục `uploads`.
- Build lại app với `API_BASE` mới, người test cài lại.
- Xoá dịch vụ Render, cụm Atlas, monitor UptimeRobot khi không dùng nữa.

## 11. Sau khi xong

Ghi vào `docs/BAN-GIAO.md` mục 6: địa chỉ Render đang dùng (không ghi mật khẩu), ngày dựng, ai đang test. Commit (lời
commit tiếng Việt).

## 12. Tham khảo

- Render gói Free: https://render.com/docs/free
- Render chạy Docker: https://render.com/docs/docker
- Render biến môi trường: https://render.com/docs/configure-environment-variables
- MongoDB Atlas M0: https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/
- Atlas cho phép IP truy cập: https://www.mongodb.com/docs/atlas/security/ip-access-list/
- UptimeRobot: https://uptimerobot.com
