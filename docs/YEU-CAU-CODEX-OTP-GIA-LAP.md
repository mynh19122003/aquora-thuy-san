# Yêu cầu cho Codex: OTP giả lập qua thông báo + tự điền mã, rồi test toàn bộ với máy chủ Render

> Viết ngày 02/12/2026. Đọc trước `docs/BAN-GIAO.md` (quy tắc) và `docs/HUONG-DAN-CODEX-RENDER.md` (máy chủ đang chạy).
> Trả lời chủ dự án bằng **tiếng Việt**, ngắn gọn. Làm **theo thứ tự**, xong phần nào test phần đó.

## 0. Bối cảnh

- Máy chủ test nội bộ đang chạy: **https://tomcakhoe.onrender.com** (Render Free, nhánh `main`, tự triển khai khi push
  `main`; MongoDB Atlas; UptimeRobot giữ thức; trang quản trị đã thiết lập quản trị chính).
- Chưa có dịch vụ gửi SMS/Zalo. Hiện `OTP_PROVIDER=log`: mã chỉ in ra Logs của Render, chủ dự án phải đọc rồi nhắn cho
  người test — bất tiện.
- **Mục tiêu:** khi bật chế độ giả lập, người test bấm Đăng ký → điện thoại hiện **thông báo** "Mã xác minh … là 123456"
  **và** mã **tự điền vào 6 ô** rồi tự xác nhận. Dùng cho khoảng 5 người test nội bộ.

## 1. Thiết kế (làm đúng như sau)

### 1.1 Máy chủ — chế độ `OTP_PROVIDER=demo`

- Thêm giá trị mới `demo` cho `OTP_PROVIDER` trong `src/otp.js` (giữ nguyên `log`, `zalo`, `sms`):
  - `deliver()` với `demo`: giống `log` (in `[OTP thử] …` ra nhật ký) — không gửi tin thật.
  - `sendOtp()` trả thêm `demoCode: "<6 số>"` **chỉ khi** provider là `demo`. Với mọi provider khác **tuyệt đối không**
    trả mã ra ngoài.
- `POST /api/auth/otp` (`src/routes/account.js`) trả `{ ok, resendIn, expiresIn, demoCode? }`. Mọi giới hạn cũ giữ nguyên:
  hạn 5 phút, sai tối đa 5 lần, gửi lại sau 60 giây, 5 mã/ngày/số, giới hạn theo IP.
- `/api/health` trả `"otp":"demo"` để biết đang ở chế độ nào. Khi khởi động với `demo`, in cảnh báo rõ:
  `CẢNH BÁO: OTP chế độ GIẢ LẬP (demo) — ai cũng đăng ký được số bất kỳ. Chỉ dùng test nội bộ.`
- `scripts/kiem-tra-cau-hinh.js`: `OTP_PROVIDER=demo` là **LỖI** (cấu hình VPS chính thức không được để demo).
- Cập nhật chú thích đầu `src/otp.js`, `docs/API.md` (trường `demoCode`), `deploy/.env.example` (giải thích `demo`).
- **Lý do giới hạn:** ở chế độ demo, ai biết địa chỉ máy chủ cũng tạo được tài khoản cho số điện thoại không phải của mình.
  Chấp nhận được cho 5 người test nội bộ, **phải tắt** (về `log`, rồi `zalo`/`sms`) trước khi có người dùng thật.

### 1.2 App — nhận mã, hiện thông báo, tự điền

- `ApiClient.requestOtp` (`app/lib/data/api_client.dart`) trả cả `resendIn` và `demoCode` (null nếu không có). Sửa mọi chỗ
  gọi (`account_screens.dart` đăng ký, `otp_screen.dart` quên mật khẩu và **Gửi lại mã**).
- Khi có `demoCode`:
  1. **Hiện thông báo trên máy ngay** bằng `flutter_local_notifications` (đã có trong dự án, xem
     `app/lib/state/reminders.dart` — dùng chung plugin/kênh hoặc tạo kênh riêng "Mã xác minh"). Tiêu đề `Tôm Cá Khoẻ`,
     nội dung `Mã xác minh của bạn là 123456 (thử nghiệm, dùng trong 5 phút).` Chưa được cấp quyền thông báo thì xin quyền
     như phần Nhắc việc đang làm; người dùng từ chối thì bỏ qua thông báo, **vẫn tự điền** (bước 2).
  2. Trên màn nhập mã (`OtpScreen`), sau khoảng 1 giây **tự điền 6 ô** và **tự xác nhận** — giống cách `_listenSms()` đang
     làm với SMS (`_code.text = code; _confirm();`). Nếu mã sai/hết hạn thì hiện lỗi như bình thường.
  3. Hiện dòng nhỏ dưới 6 ô: `Chế độ thử nghiệm: mã đã được điền tự động.` để người test biết vì sao không cần gõ.
- Không có `demoCode` (máy chủ `log`/`zalo`/`sms`) thì app chạy **y hệt hiện tại** (iPhone gợi ý mã, Android đọc SMS).
- Truyền `demoCode` vào `OtpScreen` qua tham số (vd `demoCode`), không lưu xuống máy.

### 1.3 Test bắt buộc

Máy chủ (`test/otp.test.js`, `test/routes.test.js`):
- `demo`: `/api/auth/otp` trả `demoCode` 6 số; đăng ký bằng mã đó thành công; giới hạn gửi lại 60 giây vẫn đúng.
- `log` (kể cả `NODE_ENV=production`): **không** có `demoCode` trong phản hồi.
- `/api/health` trả `otp: "demo"` khi bật.
- `kiem-tra-cau-hinh.js` báo LỖI với `OTP_PROVIDER=demo`.

App (`app/test/account_test.dart`):
- Máy chủ giả trả `demoCode` → màn OTP tự điền đúng 6 số và tự gửi đăng ký; có dòng "Chế độ thử nghiệm…".
- Không có `demoCode` → không tự điền, giữ hành vi cũ (các test hiện có vẫn đạt).
- Lệnh hiện thông báo được gọi (dùng lớp giả cho bộ lập lịch thông báo, như test nhắc việc đang làm).

```bash
npm test
```
```bash
cd app && flutter analyze && flutter test
```

Phải đạt **toàn bộ**. Định dạng chỉ các file đã sửa: `dart format -l 120 <file>` (không chạy cho cả `lib`).

## 2. Đưa lên máy chủ Render

1. Commit (tiếng Việt, nói rõ vì sao), push lên `main` → Render tự triển khai (xem tab Events/Deploys).
2. **Chủ dự án** đổi trên Render → Environment: `OTP_PROVIDER` = `demo` → Save, rebuild, and deploy.
3. Kiểm tra:
   ```bash
   curl -s https://tomcakhoe.onrender.com/api/health
   ```
   Phải có `"otp":"demo"`. Logs của Render có dòng cảnh báo chế độ giả lập.

## 3. Test toàn bộ — gắn địa chỉ máy chủ Render

Máy Mac yếu (Intel 8 GB): **không** chạy máy ảo iPhone và Android cùng lúc; build khi máy ảo đang tắt
(`docs/BAN-GIAO.md` mục 3). Server local/dev phải tắt trừ khi cần.

### 3.1 Bộ test tự động 14 kịch bản (với máy chủ THỬ trên máy, không dùng Render)

Bộ `app/integration_test/app_flow_test.dart` tạo tài khoản, gửi ca, dùng mật khẩu chung để nhập kết quả xét nghiệm (chỉ
chạy được khi **chưa có** quản trị chính) → **không chạy với Render** (Render đã có quản trị chính và là dữ liệu test của
nhóm). Chạy với máy chủ thử trên máy như `docs/BAN-GIAO.md` mục 7.4: `app/tool/test-android.sh` (Android) hoặc lệnh
iPhone ảo. Có thể thêm kịch bản dùng `OTP_PROVIDER=demo` cho phần đăng ký. Mong đợi **14/14**; hỏng thì sửa (bộ test hay
lỗi thời — xem các bẫy đã ghi trong `docs/BAN-GIAO.md`).

### 3.2 Test tay với máy chủ Render (bắt buộc trước khi gửi APK)

Build và chạy app trỏ tới Render trên máy ảo Android:

```bash
cd app && API_BASE=https://tomcakhoe.onrender.com tool/may-ao-android.sh muot
```

(Script đọc `API_BASE`; bản profile mượt hơn. Máy ảo Android 9 không có dịch vụ Google: thông báo vẫn hiện được.)

Kiểm từng mục, chụp màn hình (`adb emu screenrecord screenshot <file>.png`) và ghi Đạt/Hỏng:

1. Mở app lần đầu → Bắt đầu → Trang chủ tải được danh mục (không có dải "Chưa kết nối được máy chủ").
2. **Đăng ký bằng số thử** (vd `0912 999 001`): bấm Đăng ký → **thông báo hiện mã** → **6 ô tự điền** → vào tài khoản.
3. Quên mật khẩu với số đó → thông báo + tự điền → đặt mật khẩu mới → đăng nhập lại được.
4. Chẩn đoán bằng mô tả (và bằng ảnh nếu máy ảo chọn được ảnh) → có kết quả AI.
5. Nước ao: nhập chỉ số → có đánh giá.
6. Dinh dưỡng: tạo ao, tính lượng ăn, ghi cho ăn.
7. Trang quản trị `https://tomcakhoe.onrender.com/admin.html` (chủ dự án đăng nhập): thấy ca vừa gửi → trả lời → trong app
   "Ảnh của tôi" có tin mới.
8. Tắt mạng máy ảo gửi chẩn đoán → bật mạng → tự gửi.
9. Cuối cùng **Xoá tài khoản** thử trong app (dọn dữ liệu trên Atlas).

Hỏng mục nào: sửa, test lại (mục 1.3), push `main`, chờ Render triển khai, kiểm lại mục đó.

### 3.3 Đóng gói cho 5 người test

```bash
cd app && flutter build apk --release --dart-define=API_BASE=https://tomcakhoe.onrender.com
```

Tăng `version:` trong `app/pubspec.yaml` trước khi build. File: `app/build/app/outputs/flutter-apk/app-release.apk` → gửi
chủ dự án (đường dẫn đầy đủ).

## 4. Báo cáo và cập nhật tài liệu

- Báo chủ dự án: kết quả `npm test`, `flutter test`, bộ 14 kịch bản, bảng 9 mục test tay (Đạt/Hỏng + ảnh), đường dẫn APK.
- Cập nhật `docs/HUONG-DAN-CODEX-RENDER.md` mục 7 (giờ dùng `demo`: mã tự hiện + tự điền), `docs/BAN-GIAO.md` mục 6
  (máy chủ Render đang chạy `demo`, **phải tắt trước khi có người dùng thật**).
- Commit + push.
