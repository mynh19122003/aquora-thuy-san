# BÀN GIAO DỰ ÁN "TÔM CÁ KHOẺ" (tên mã: Aquora)

> File này để **bất kỳ trợ lý AI nào** (Claude, ChatGPT, Codex…) hoặc lập trình viên mới đọc một lần là làm tiếp được.
> Đọc **toàn bộ** file trước khi sửa gì. Cập nhật lần cuối: 28/11/2026. Mã nguồn: https://github.com/mynh19122003/aquora-thuy-san (nhánh `main`).
>
> **Lưu ý nhánh:** file này và bản sửa test Android nằm ở nhánh `test-android-va-ban-giao`, PR
> https://github.com/mynh19122003/aquora-thuy-san/pull/1 (chưa gộp vào `main`). Việc đầu tiên: gộp PR này (hoặc
> `git switch test-android-va-ban-giao`) rồi làm tiếp từ đó.

---

## 0. Quy tắc làm việc với chủ dự án (bắt buộc)

1. **Luôn trả lời bằng tiếng Việt**, ngắn gọn, dễ hiểu (chủ dự án không phải lập trình viên chuyên sâu). Lệnh để trong khối code, mỗi lệnh một khối.
2. **Không in ra, không commit bí mật**: `.env`, `deploy/.env`, `app/android/key.properties`, `*.jks`, `*.keystore`, `deploy/rclone/`. Không gõ hộ mật khẩu thật của người dùng (mật khẩu thử ở máy local thì được).
3. **Test đạt thì tự commit + push lên `main`**, không cần hỏi lại. Lời commit tiếng Việt, mô tả "vì sao". Riêng **triển khai thật lên VPS, xoá dữ liệu thật, tải file lớn, mua dịch vụ** thì phải hỏi trước.
4. **Không chạy `dart format` cho cả thư mục `lib`**, chỉ định dạng file mình sửa (`dart format -l 120 <file>`), tránh diff rác.
5. **Không sửa `docs/CAI-DAT-MAC.md`** khi chưa hỏi.
6. Sửa xong phải chạy test (mục 7). Sửa giao diện thì xem ảnh chụp (mục 7.3) trước khi báo xong.
7. Báo cáo trung thực: test hỏng thì nói hỏng, chưa kiểm tra thì nói chưa kiểm tra.

---

## 1. Dự án là gì

App điện thoại cho **người nuôi tôm, cá, ốc, ếch ở Việt Nam** (chủ yếu miền Tây, nhiều người lớn tuổi):

| Tính năng | Mô tả ngắn |
|---|---|
| Chẩn đoán bệnh bằng ảnh | Chụp 1–4 ảnh hoặc mô tả bằng chữ/giọng nói → AI (Google Gemini) gợi ý bệnh, độ tin cậy, phác đồ. Kỹ thuật viên gọi lại xác nhận; có thể gửi mẫu xét nghiệm (PCR). |
| Nước ao | Nhập chỉ số (nhiệt độ, pH, kiềm, oxy, NH₃, NO₂, độ mặn) → đánh giá ngay theo ngưỡng từng loài; hoặc chụp ảnh nước → AI đánh giá màu nước. |
| Dinh dưỡng | Tính lượng thức ăn theo loài/cỡ/số con, nhật ký cho ăn, FCR, cân mẫu, chi phí và tổng kết vụ, cẩm nang, hỏi AI. |
| Ao nuôi | Quản lý nhiều ao, biểu đồ, gắn ca chẩn đoán với ao. |
| Nhắc việc | Thông báo trên máy: giờ cho ăn, đo nước, cân mẫu. |
| Thư viện bệnh | Danh mục bệnh theo nhóm (cá, tôm, ốc, ếch), triệu chứng, ảnh. |
| Tài khoản | Đăng ký bằng số điện thoại + **mã OTP**, đồng bộ ao/nhật ký/lịch sử giữa các máy, "Ảnh của tôi" (ca đã gửi, lời nhắn chuyên gia, kết quả xét nghiệm), xoá tài khoản. |
| Chuyên gia (trang quản trị web) | Xem ca, gọi lại, trả lời, nhập kết quả xét nghiệm, kho dữ liệu AI, sửa thư viện bệnh, nội dung dinh dưỡng, quản lý nhân sự, nhật ký đăng nhập. |
| Cửa hàng | Có code nhưng **đang TẮT** (`FEATURE_SHOP=false`) vì khách chưa có giấy phép kinh doanh thuốc. |

**Tên hiển thị: "Tôm Cá Khoẻ"** (đổi từ "Aquora" ngày 28/11/2026). Tên nội bộ vẫn là `aquora` ở nhiều chỗ — **giữ nguyên**: package Android `vn.aquora.aquora_app` (đổi là mất app trên Google Play), bundle iOS `vn.aquora.aquoraApp`, tên DB `aquora`, tên thư mục, class `AquoraApp`.

---

## 2. Kiến trúc

```
app/        App Flutter (Android, iOS, Windows) — giao diện người nuôi
server.js   Máy chủ Node.js 20+ / Express 4 (ESM)
src/        Mã máy chủ: routes, lưu trữ, AI, tài khoản, OTP…
public/     Trang web tối thiểu: trang quản trị (admin.html), chính sách, điều khoản, xoá tài khoản, trang giới thiệu
deploy/     Docker Compose cho VPS: app + MongoDB 7 + Caddy (HTTPS tự động), sao lưu
scripts/    Công cụ: MongoDB chạy trên máy (dev-db.js), kiểm tra cấu hình, chuyển dữ liệu
test/       Test máy chủ (node --test)
docs/       Tài liệu (xem mục 10)
```

### 2.1 Máy chủ (`src/`)

- `src/app.js` dựng Express, gắn route theo nhóm trong `src/routes/` (`public`, `cases`, `account`, `nutrition`, `orders`, `admin-accounts`, `admin-cases`, `admin-content`).
- **Mọi router tạo bằng `createRouter()` trong `src/http/router.js`** (bọc handler async để lỗi không làm sập tiến trình). Thêm route mới phải dùng hàm này, không dùng `express.Router()` trực tiếp.
- `src/store.js`: lớp lưu trữ chung, 3 kiểu: **MongoDB** (thật), file JSON (dev/test), Redis (cũ). API: `get/find/findOne/count/add/update/remove`, ảnh `saveImage/getImage/removeImage`. `update` trên MongoDB dùng **khoá lạc quan** (trường `_v`, thử lại tối đa 40 lần) để ghi song song không mất dữ liệu. Loại có hạn dùng (TTL): `sessions`, `ai-cache`, `login-fails`, `otp`, `audit-log`.
- `src/accounts.js`: tài khoản, phiên (token 64 hex, 90 ngày), khoá 10 phút sau 5 lần sai (giữ lượt trước khi kiểm tra mật khẩu để chặn thử song song). Số điện thoại lưu dạng `0xxxxxxxxx` (`+84`/`84` tự đổi về `0`).
- `src/otp.js`: OTP 6 số, hạn 5 phút, sai tối đa 5 lần, gửi lại sau 60 giây, tối đa 5 mã/ngày/số. `OTP_PROVIDER=log` là **chế độ thử** (in mã ra log). Chỗ gắn dịch vụ thật: hàm `deliver()` — gửi tới `toE164(phone)` (dạng `+84…`) với nội dung `smsText(code)` (không dấu, mã 6 số tách riêng để Android/iPhone tự điền).
- `src/ai.js`, `src/ai-gate.js`: gọi Gemini (mặc định) hoặc Anthropic; có cổng giới hạn số lần gọi/phút, hàng đợi, bộ đệm, thời gian chờ. Không có khoá AI thì chạy **chế độ demo** (kết quả giả).
- `src/images.js`: dùng `sharp` kiểm tra ảnh, xoay đúng chiều, **xoá EXIF (có GPS)**, thu về 1600 px JPEG; bản 1024 px gửi AI.
- `src/audit.js`: nhật ký bảo mật trang quản trị (đăng nhập đúng/sai, cấp quyền, đặt lại mật khẩu), giữ 365 ngày.
- `src/http/rate-limit.js`: giới hạn số lần gọi theo IP (trong bộ nhớ từng tiến trình).
- `src/http/security.js`: tiêu đề bảo mật, CSP.
- Danh sách API đầy đủ: **`docs/API.md`**.

### 2.2 App Flutter (`app/lib/`)

- `main.dart`: `buildApp()` dựng các Provider (state) rồi `AquoraApp` (MaterialApp, tiếng Việt).
- `config.dart`: `appName = 'Tôm Cá Khoẻ'`, `apiBase` lấy từ `--dart-define=API_BASE=...` (mặc định `http://localhost:3000`).
- `data/`: `api_client.dart` (mọi lời gọi máy chủ; API đăng nhập/OTP gửi số dạng `+84`), `models.dart`, `phone.dart` (chuẩn hoá số, `PhoneNationalFormatter`), `feeding.dart`, `water_standards.dart`.
- `state/`: `app_state.dart` (Catalog, Nav, Cart, Profile, History, Settings, Pond, Auth, Sync…), `case_updates.dart` (tin mới từ chuyên gia), `pending.dart` (ca chờ gửi khi mất mạng), `reminders.dart` (thông báo), `token_vault.dart` (mã phiên trong Keychain/Keystore).
- `ui/`: mỗi màn một file. `widgets.dart` chứa widget dùng chung (`PageList`, `SectionCard`, **`PhoneField`** có sẵn +84…). `otp_screen.dart` có `OtpBoxes` (6 ô mã; một ô nhập ẩn phía trên để dán/tự điền chạy) và tự đọc SMS trên Android bằng `smart_auth` (SMS User Consent API, không xin quyền đọc SMS).
- `theme.dart`: màu (`AppColors`), bo góc (`AppShape`), font **Arimo** cho mọi chữ (kể cả nút) để giống nhau trên mọi máy.
- Thiết kế: tối giản kiểu châu Âu, xanh rêu `#2E454B`, nền trắng ngà, điểm nhấn màu đồng. Người dùng lớn tuổi → chữ to, nút to, ít bước, có chế độ "Chữ to".

---

## 3. Chạy trên máy (Mac của chủ dự án)

Máy: **MacBook Air 2020 Intel i5 10 W, 8 GB RAM**, macOS 15.7. **Máy yếu**: không chạy hai việc nặng cùng lúc (Gradle, Xcode, máy ảo iPhone, máy ảo Android).

```bash
npm install
```
```bash
npm run db      # cửa sổ 1: MongoDB trên máy (dữ liệu ở data/mongo)
```
```bash
npm run dev     # cửa sổ 2: máy chủ http://localhost:3000, trang quản trị /admin.html
```

`.env` ở thư mục gốc (không commit) cần: `MONGODB_URI=mongodb://127.0.0.1:27017`, `ADMIN_PASSWORD`, `GEMINI_API_KEY` (không có thì AI chạy demo). Danh sách biến: `docs/API.md` mục "Biến môi trường" và `deploy/.env.example`.

Công cụ (Flutter 3.47.9, Node 26 trên Mac; Android SDK ở `~/development/android-sdk`, JDK 17 ở `~/development/jdk-17`, cần `JAVA_HOME=$HOME/development/jdk-17/Contents/Home`).

### 3.1 Chạy app

| Việc | Lệnh | Ghi chú |
|---|---|---|
| iPhone ảo | `app/tool/may-ao.sh chay` | Phải chạy trong **Terminal thật** (cần phím r/R/q). Build lần đầu sau khi đổi phần gốc iOS ~12 phút, sau đó ~1–2 phút. |
| Android ảo (mượt) | `app/tool/may-ao-android.sh muot` | Android 9 không dịch vụ Google, ~3 phút. Không hot reload. |
| Android ảo (hot reload) | `app/tool/may-ao-android.sh chay` | Bản debug, giật. |
| Tắt hết, trả RAM | `app/tool/may-ao.sh tat` rồi `app/tool/may-ao-android.sh tat` | Luôn tắt sau khi test. |
| Xem giao diện **không cần máy ảo** | `app/tool/chup-man-hinh.sh` | ~1 phút, ~0,8 GB RAM; ảnh ra `app/build/screenshots/*.png`. **Ưu tiên cách này.** |

**Bài học về máy ảo Android trên máy này (đừng thử lại cái đã hỏng):**
- Bản Android có dịch vụ Google (google_apis API 30/35) **không khởi động được** (Watchdog giết system_server vì quá chậm). Dùng máy ảo `TomCa_API28` (Android 9 `default`), tạo bằng `app/tool/may-ao-android.sh tao`.
- Build Gradle cùng lúc máy ảo đang chạy → máy ảo treo. Script đã build trước rồi mới bật máy ảo.
- Máy ảo bị buộc tắt → lần sau kẹt ở hộp thoại báo lỗi. Script đã bật với `-crash-report-mode disabled`.
- Bộ vẽ Impeller cho màn trắng trên đồ hoạ phần mềm → chạy với `--no-enable-impeller` (chỉ khi test máy ảo).
- App trong máy ảo Android gọi máy chủ Mac qua **`10.0.2.2`**, máy ảo iPhone qua `localhost`.
- Tự điền OTP và camera chỉ thử được trên điện thoại thật.

Cấu hình riêng cho máy này (không nằm trong repo): `~/.gradle/gradle.properties` giới hạn Gradle 2,5 GB (repo đặt 8 GB cho máy Windows), Xcode 3 tác vụ biên dịch song song, Simulator đồ hoạ thấp.

---

## 4. Triển khai thật (khách đã mua VPS 30/11/2026, chưa có tên miền → làm theo `docs/HUONG-DAN-CODEX-VPS.md`)

Hướng dẫn từng bước: **`docs/DEPLOY-VPS.md`**. Tóm tắt:

- VPS Việt Nam **2 vCPU / 4 GB / 60–80 GB SSD, Ubuntu 24.04** (BizFly, Viettel IDC, VNPT… khoảng 250–450 nghìn/tháng) + tên miền.
- `deploy/docker-compose.yml`: `app` (Node, `NODE_ENV=production`, `TRUST_PROXY=1`), `mongo:7.0.14`, `caddy:2.8.4` (HTTPS tự động, giới hạn 18 MB/yêu cầu).
- Điền `deploy/.env` từ `deploy/.env.example`, kiểm tra bằng `scripts/kiem-tra-cau-hinh.js` (báo LỖI/CẢNH BÁO, không in mật khẩu).
- Sao lưu mỗi đêm: `deploy/backup.sh` (MongoDB + ảnh, giữ 14 ngày) và `deploy/offsite.sh` (chép **bản mã hoá** ra kho ngoài bằng rclone crypt, giữ 60 ngày; `--list`, `--get` để khôi phục). Cần `BACKUP_REMOTE`, `BACKUP_PASSPHRASE` (≥ 20 ký tự, **mất là không giải mã được**).
- Máy chủ production **từ chối** mật khẩu quản trị mặc định khi chưa đặt `ADMIN_PASSWORD`.

## 5. Phát hành Google Play (CHƯA làm)

Hướng dẫn: **`docs/CHPLAY.md`** (checklist, mô tả cửa hàng, bảng Data safety, quyền, phân loại nội dung).

- Tạo khoá ký một lần: `app/tool/tao-khoa-ky.sh` (sinh `~/aquora-keys/aquora-upload.jks` + `app/android/key.properties`; **sao lưu thư mục này**).
- Đóng gói: `app/tool/build-android-release.sh https://<tên miền>` → `app/build/app/outputs/bundle/release/app-release.aab`.
- Tên trên Google Play: **"Tôm Cá Khoẻ - Chẩn đoán bệnh"**. Biểu tượng 512 px: `app/assets/icon/google-play-512.png`; logo gốc: `app/assets/icon/logo-goc.png` (chữ trên logo vẫn là "AIAquaCare", nên làm lại logo có chữ "Tôm Cá Khoẻ").
- Quyền Android: INTERNET, RECORD_AUDIO, POST_NOTIFICATIONS, RECEIVE_BOOT_COMPLETED, VIBRATE. **Không có quyền đọc SMS** (đã gỡ USE_BIOMETRIC/USE_FINGERPRINT mà thư viện kéo theo, trong `AndroidManifest.xml`).
- Bắt buộc: trang `https://<tên miền>/chinh-sach-rieng-tu.html` và `/xoa-tai-khoan.html`.
- targetSdk 36, minSdk 24, `applicationId vn.aquora.aquora_app` (không đổi được sau khi phát hành).

---

## 6. Trạng thái hiện tại (28/11/2026)

**Đã xong và đã test:** toàn bộ tính năng ở mục 1 (trừ cửa hàng đang tắt), rà soát bảo mật backend (async crash, ghi song song, brute-force OTP/đăng nhập, mật khẩu mặc định, ảnh hỏng, thời gian chờ AI), sao lưu mã hoá ra ngoài, nhật ký đăng nhập quản trị, OTP 6 ô + tự điền + số +84, rà UX (nội dung chính lên đầu màn, hồ sơ theo đúng tài khoản, tự hết báo mất kết nối), đổi tên + biểu tượng mới, công cụ test nhẹ cho máy yếu, máy ảo Android chạy được.

**Máy chủ thử nội bộ (02/12/2026):** [tomcakhoe.onrender.com](https://tomcakhoe.onrender.com), triển khai từ `main`
với MongoDB Atlas. Chủ dự án bật `OTP_PROVIDER=demo` và điền `OTP_DEMO_PHONES` theo mục 7 của hướng dẫn Render để
nhóm thử nhận mã qua thông báo và tự điền. Dùng dữ liệu thử và tắt `demo` trước khi có người dùng thật.

**Bản Windows (03/12/2026).** Script tạo bộ cài `TomCaKhoe-<phiên bản>-Windows.exe` kết nối Render theo mặc định.
Xem [hướng dẫn tạo bộ cài và 10 mục thử trên Windows](HUONG-DAN-BUILD-WINDOWS.md).

**Chủ dự án phải tự làm / quyết định (đang chờ):**
1. Mua VPS + tên miền, gửi IP và tên miền để triển khai.
2. Tài khoản Google Play Console (nên loại **Tổ chức** — cần mã D-U-N-S — để khỏi chạy thử kín 12 người × 14 ngày).
3. Chọn dịch vụ gửi OTP: đề xuất **Zalo ZNS (~400 đ/tin) + SMS dự phòng** (eSMS, SpeedSMS, Vietguys…). Cần giấy phép kinh doanh. **Chưa có thì người dùng không đăng ký được trên bản thật.**
4. Số hotline, Zalo, địa chỉ nhận mẫu xét nghiệm, email hỗ trợ → điền `deploy/.env`.
5. Chạy `app/tool/tao-khoa-ky.sh` và sao lưu `~/aquora-keys`.
6. Có giữ khung "ảnh chờ" khi chưa có ảnh minh hoạ không (khách yêu cầu ngày 20/11; hiện đang ẨN khi chưa có ảnh thật).
7. Kho lưu sao lưu ngoài (S3/Backblaze/Google Drive) + mật khẩu mã hoá.

**Việc kỹ thuật nên làm tiếp (theo thứ tự ưu tiên):**
1. Khi có nhà cung cấp OTP: viết phần gửi thật trong `deliver()` của `src/otp.js` (`OTP_PROVIDER=zalo|sms`), thử trên điện thoại Android thật (hộp "Cho phép đọc tin nhắn" của `smart_auth`).
2. Sao lưu ảnh **chỉ chép ảnh mới** (rclone copy thư mục uploads) thay vì nén toàn bộ mỗi đêm × 14 bản (sẽ đầy ổ khi ảnh nhiều).
3. Thu nhỏ ảnh của ca cũ (> 6 tháng, không nằm trong kho dữ liệu AI) về 1024 px.
4. Theo dõi máy chủ còn sống (uptime) + báo khi sao lưu lỗi.
5. Xác thực 2 lớp cho quản trị (sau khi có OTP thật).
6. Rút gọn "Mã ca" hiển thị (đang là chuỗi 12 ký tự khó đọc qua điện thoại) — phải sửa cả ô tìm của trang quản trị.
7. Nút "Gọi chuyên gia" ngay trên ca có kết quả xét nghiệm dương tính.
8. Trang chủ: lưới "Tính năng" lặp lại thanh điều hướng dưới — cân nhắc rút gọn.
9. Làm lại logo có chữ "Tôm Cá Khoẻ"; ảnh minh hoạ thật cho thư viện bệnh và các băng ảnh (tải lên trong trang quản trị).
10. `desktop_drop` dùng Kotlin Gradle Plugin kiểu cũ — Flutter sau này sẽ báo lỗi build; theo dõi bản mới.
11. Dữ liệu thử trên máy: tài khoản `0912000111` (mật khẩu thử local `thuapp123`) có ao "Ao số 2" đã thu hoạch và một ca có kết quả xét nghiệm. Chỉ ở MongoDB local.

---

## 7. Kiểm thử

### 7.1 Máy chủ
```bash
npm test
```
135 test (node --test), gồm test MongoDB thật trong bộ nhớ (`mongodb-memory-server`): ghi song song, OTP/đăng nhập song song, quyền quản trị, nhật ký bảo mật, sao lưu cấu hình…

### 7.2 App
```bash
cd app && flutter analyze && flutter test
```
248 test widget/đơn vị (kể cả bố cục ở 6 cỡ màn hình × 2 cỡ chữ).

### 7.3 Ảnh chụp giao diện (không cần máy ảo)
```bash
app/tool/chup-man-hinh.sh
```
Chụp 7 màn (chào mừng, 4 tab chính, đăng ký, nhập mã) ra `app/build/screenshots/`. Có máy chủ ở `localhost:3000` thì dùng danh mục thật. File test: `app/tool/screenshots/chup_test.dart` (nạp font thật nên ảnh có chữ).

### 7.4 Test tích hợp (bấm như người dùng thật, 14 kịch bản)
File `app/integration_test/app_flow_test.dart`. Chạy với máy chủ thử riêng (`e2e` trong `.claude/launch.json`: cổng 3200, DB `aquora-e2e`, `OTP_FIXED_CODE=246810`, `ADMIN_PASSWORD=e2e-thu-local`, AI demo).

- **Trên Android ảo** (máy yếu, dùng bản profile build sẵn): `app/tool/test-android.sh` (xem đầu file).
- Trên iPhone ảo: `flutter test integration_test -d <id> --dart-define=API_BASE=http://localhost:3200 --dart-define=ADMIN_KEY=e2e-thu-local --dart-define=OTP_CODE=246810`.
- **Không** chạy với máy chủ thật (có tạo tài khoản, gửi ca, nhập kết quả xét nghiệm).

**Kết quả trên máy ảo Android 9 (28/11/2026):**
- Lần chạy đầu: 4/14 đạt, từ kịch bản 04 hỏng dây chuyền. Nguyên nhân ở **bộ test**, không phải app: test tích hợp
  không bật sẵn bộ giả lập bàn phím nên `t.enterText()` không tới ô nhập trên Android. Đã sửa bằng
  `binding.testTextInput.register()` ở đầu `app_flow_test.dart`; thêm hệ số chờ `SLOW` (mặc định 1, script Android dùng 3).
- Lần 3: Android trong máy ảo **sập** ở kịch bản 05 (`am_low_memory`, Watchdog giết system_server) vì máy ảo chỉ có
  1,5 GB RAM. Đã nâng máy ảo lên **2 GB RAM, 3 nhân** (`tool/may-ao-android.sh`) → chạy trọn, nhanh hơn (6,5 phút).
- Lần 4: **10/14 đạt** (01–04, 06–09, 14). Hỏng 05, 10 (+11–13 hỏng theo vì 10 không tạo được tài khoản). Cả hai do
  **bộ test lỗi thời**, không phải lỗi app:
  - 05: màn 780 dp thấp hơn iPhone, cuộn xuống xem kết quả thì ô pH bị bỏ khỏi cây widget → đã thêm `toTop()` cuộn lên
    trước khi gõ lại.
  - 10: ô số điện thoại giờ có sẵn `+84` nên chỉ hiện 9 số (`984…`), test còn chờ `0984…` → đã sửa thành
    `testPhone.substring(1)`.
- Lần 5 (xác nhận sau khi sửa 05, 10): **chưa có kết quả** — kẹt ở bước cài APK lên máy ảo hơn 5 phút, đã dừng theo yêu
  cầu chủ dự án. **Việc cần làm tiếp:** chạy lại `app/tool/test-android.sh` (khởi động lại máy ảo nếu cài APK bị kẹt:
  `app/tool/may-ao-android.sh tat` rồi chạy lại), mong đợi 14/14; nếu kịch bản nào còn hỏng thì xem lỗi trong log
  (`grep -E "\[E\]|Expected|Không thấy|Không cuộn"`) và sửa. Có thể chạy cùng bộ test trên iPhone ảo (lệnh ở trên) để
  đối chiếu: trước các thay đổi ngày 28/11 iPhone ảo đạt 14/14.

**Xác nhận ngày 02/12/2026: 14/14 đạt** trên Android 9 với MongoDB thử trên Mac, OTP cố định và AI giả lập.
Hai kịch bản chẩn đoán đã được sửa để bắt đúng thông báo ngắn và cuộn tới nhãn kết quả thử. Android Emulator
36.3.10 chạy không mở cửa sổ mất khoảng 5 phút cho bộ test sau khi cài APK.

---

## 8. Quy ước mã

- Chú thích, chuỗi giao diện, lời commit: **tiếng Việt có dấu**. Chính tả theo kiểu cũ đang dùng trong app: "khoẻ", "hoà", "thuỷ" (dấu đặt trên chữ thứ hai).
- Báo lỗi API: `{ "error": "câu tiếng Việt" }` + mã 4xx/5xx; app hiện nguyên câu này.
- Mỗi tính năng mới phải có test (máy chủ: `test/*.test.js`; app: `app/test/*_test.dart`).
- Trường người dùng gửi lên phải qua `clip()` (`src/http/common.js`) — cắt độ dài, ép kiểu chuỗi.
- Ảnh luôn qua `prepareImage()` (xoá EXIF/GPS).
- Không thêm quyền Android/iOS mới mà không cập nhật `docs/CHPLAY.md` (bảng quyền + Data safety).
- Ô số điện thoại trong app dùng `PhoneField`; đọc giá trị bằng `normalizePhone()` (dạng `0…`) hoặc `toE164()` (dạng `+84…`).
- Chữ trong theme phải có `fontFamily: appFontFamily` (nếu không nút sẽ dùng font hệ thống).

## 9. Bẫy đã gặp (đừng lặp lại)

- Express 4 không tự bắt lỗi trong handler async → luôn dùng `createRouter()`.
- `sed` trên macOS khác GNU (không có `0,/re/`, `-i` cần `''`) → sửa file bằng công cụ sửa file hoặc Python.
- `pkill -f` trong script có thể bắt nhầm chính dòng lệnh đang chạy → kiểm tra mẫu.
- Máy chủ dev (`npm run db`, `npm run dev`) hay tắt khi app/IDE khởi động lại → kiểm tra `curl localhost:3000/api/health` trước khi test.
- `flutter run` phải chạy trong terminal tương tác; chạy kiểu "lệnh một lần" sẽ bị dừng ngay.
- Ảnh logo nguồn có nền hơi xám → khi làm biểu tượng phải làm trắng nền (đã làm trong `app/assets/icon/`).
- Test widget không có font thật → chữ thành ô vuông; muốn ảnh có chữ thì nạp font như `chup_test.dart`.

## 10. Tài liệu khác trong `docs/`

| File | Nội dung |
|---|---|
| `API.md` | Toàn bộ API máy chủ, quyền, biến môi trường, lưu trữ, giới hạn gọi |
| `DEPLOY-VPS.md` | Dựng VPS, tên miền, HTTPS, sao lưu, khôi phục, cập nhật |
| `CHPLAY.md` | Nộp Google Play từ A đến Z |
| `HUONG-DAN-CODEX-RENDER.md` | **Test nội bộ miễn phí, không cần thẻ** (~5 người): Render + MongoDB Atlas M0 + UptimeRobot |
| `HUONG-DAN-BUILD-WINDOWS.md` | Cài công cụ, tạo bộ cài Tôm Cá Khoẻ và thử trên Windows |
| `HUONG-DAN-CODEX-VPS.md` | **Đang dùng:** đưa lên VPS của khách khi chưa có tên miền (DuckDNS + HTTPS), từng bước cho Codex |
| `HUONG-DAN-TEST-NOI-BO-VERCEL.md` | Dựng bản test nội bộ trên Vercel + MongoDB Atlas miễn phí (trước khi có VPS) | — không dùng nữa
| `CAI-DAT-MAC.md` | Hướng dẫn cài môi trường trên Mac cho chủ dự án (không tự sửa) |
| `PHUONG-AN-APP.md`, `KE-HOACH-HOAN-THIEN.md` | Kế hoạch ban đầu (một phần đã lỗi thời: Vercel/Redis không còn dùng) |
| `HANDOFF-MAC.md` | Bàn giao cũ khi chuyển từ Windows sang Mac (lỗi thời, giữ để tham khảo) |

## 11. Lịch sử chính (git log rút gọn)

- 10–11/2026: website + app Flutter → tài khoản, quản trị nhiều người → dinh dưỡng → bỏ Vercel, chuyển Node + MongoDB + Docker → đồng bộ, nhiều ảnh/ca, nhắc việc, biểu đồ → OTP → kho dữ liệu AI → tin mới từ chuyên gia, chi phí vụ nuôi.
- 27/11: chuẩn bị Google Play + VPS; bỏ website người nuôi (chỉ còn trang vận hành); rà soát backend; sao lưu mã hoá; nhật ký quản trị.
- 28/11: OTP 6 ô + tự điền + +84; rà UX; đổi tên **Tôm Cá Khoẻ** + biểu tượng mới; công cụ test nhẹ; máy ảo Android chạy được; test toàn bộ trên Android ảo.
