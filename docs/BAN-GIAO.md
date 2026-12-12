# BÀN GIAO DỰ ÁN "TÔM CÁ KHOẺ" (tên mã: aquora)

> Viết lại toàn bộ ngày 12/12/2026 để **Codex (Bin)** và **Antigravity (Mây)** tiếp quản. Đọc hết file này trước khi làm.
> Mã nguồn: https://github.com/mynh19122003/aquora-thuy-san, nhánh `main`. Commit mới nhất lúc viết: `f988c80`.
> File này thay cho bản 28/11/2026 (đã lỗi thời).

---

## 0. Quy tắc bắt buộc với chủ dự án

1. **Trả lời tiếng Việt, ngắn gọn, dễ hiểu.** Chủ dự án không phải lập trình viên chuyên sâu. Mỗi lệnh để trong một khối code riêng.
2. **Không in, không commit bí mật:** `.env`, `deploy/.env`, `app/android/key.properties`, `*.jks`, `*.keystore`, `deploy/rclone/`. Khoá API (Gemini, Cloudflare…) chỉ chủ dự án tự dán vào Render. Không lặp lại mật khẩu thử trong chat.
3. **Test đạt thì tự commit và push `main`**, không hỏi lại. Lời commit tiếng Việt, cuối lời ghi tên AI làm (`(Bin)`, `(Mây)`).
4. **Phải hỏi trước khi:**
   - triển khai thật (Render, VPS); chủ dự án tự bấm deploy Render;
   - xoá dữ liệu;
   - cài hoặc tải thêm phần mềm;
   - tạo tài khoản dịch vụ ngoài.
5. **Không `dart format` cả `lib`.** Chỉ định dạng file mình sửa: `dart format -l 120 <file>`.
6. **Không sửa `docs/CAI-DAT-MAC.md`** khi chưa hỏi.
7. **Máy Mac Intel 8 GB, yếu:**
   - Không chạy máy ảo iOS và Android cùng lúc.
   - Không dùng iPhone 17 Pro, dùng **iPhone 16e**.
   - Không chạy hai việc nặng cùng lúc (Gradle, Xcode, máy ảo).
8. **Báo cáo trung thực.** Test hỏng thì nói hỏng, chưa thử thì nói chưa thử.
9. **AI chỉ làm việc được giao**, không tự đề xuất việc mới, trừ khi có cách tốt hơn rõ rệt. Bị chặn quyền thì báo chủ dự án, không lách.
10. **Không dùng ảnh có bản quyền hoặc có watermark của bên thứ ba.** Ảnh do AI tạo phải gắn nhãn "Ảnh minh hoạ".

---

## 1. Phân vai sau khi Claude rời đi

Trước đây Claude điều phối và kiểm thử, Bin code, Mây tìm tài liệu. Từ nay:

| Ai | Làm | Ghi chú |
|---|---|---|
| **Bin (Codex)** | Mọi việc code và sửa lỗi; **tự chạy test** nếu được phép chạy ngoài sandbox (xem mục 7) | Trước đây Bin chạy `codex exec -s workspace-write`: sandbox không chạy được Flutter, MongoDB test, không ghi được `.git`. Muốn tự test và commit thì cần chủ dự án cho chạy quyền đầy đủ |
| **Mây (Antigravity)** | Tìm tài liệu, nghiên cứu, **tạo ảnh** (Gemini image), kiểm thử theo yêu cầu | Ghi kết quả vào `docs/nghien-cuu/` hoặc `.phoi-hop/`. Không sửa mã khi chưa được giao |

**Luồng việc:** chủ dự án giao việc, AI làm, rồi cập nhật file bàn giao.

**File bàn giao từng việc:** `.phoi-hop/ban-giao-<id>.md`.
- Cập nhật sau mỗi bước: việc gì, xong bước nào, file đã sửa, bước tiếp theo, lệnh kiểm tra.
- Xong hẳn thì dòng đầu ghi `XONG`.
- Hết quota thì ghi dòng đầu `TẠM DỪNG — HẾT QUOTA, mở lại lúc …`.

**Lệnh gọi từ dòng lệnh (máy này):**

```bash
codex exec -s workspace-write -o .phoi-hop/<viec>-ketqua.md "<yêu cầu>" </dev/null > .phoi-hop/<viec>.log 2>&1
```
```bash
perl -e 'alarm 2400; exec @ARGV' agy --print "[TIM-TAI-LIEU] <yêu cầu>"
```

Máy không có lệnh `timeout`, nên dùng `perl -e 'alarm N; exec @ARGV'`. Riêng `flutter` không chết theo alarm, phải có vòng canh ngoài (xem mục 7.4).

**Văn phòng AI:** `node scripts/van-phong.js` là trang theo dõi các AI (thêm `VAN_PHONG_LAN=1` để xem qua mạng LAN). Không bắt buộc.

---

## 2. Dự án là gì

App cho **người nuôi thuỷ sản Việt Nam** (miền Tây, nhiều người lớn tuổi): tôm, cá, ốc, ếch, cua, nghêu sò, ba ba… Khách hàng/đối tác là chị **Mai**, người hay gặp nông dân để demo.

| Tính năng | Mô tả |
|---|---|
| **Chẩn đoán bệnh** | Chụp 1–4 ảnh hoặc mô tả bằng chữ/giọng nói, AI (Gemini) gợi ý bệnh, độ tin cậy, phác đồ. Chuyên gia gọi lại xác nhận, có thể gửi mẫu PCR |
| **Bệnh ngoài kho** | Ảnh không khớp bệnh nào trong kho thì AI tự nhận định, gắn nhãn "tham khảo". Quản trị xem để bổ sung kho (`outside_catalog`) |
| **Nhớ kết quả** | Gửi lại đúng ảnh cũ (theo dấu vân tay SHA-256 ảnh + loài) hoặc đúng mô tả cũ thì trả kết quả cũ, không gọi AI |
| **Chat AI** (nút "Hỏi AI" nổi) | Chỉ trả lời về nuôi thuỷ sản và cách dùng app. Câu ngoài phạm vi thì từ chối lịch sự (`off_topic`). Có trí nhớ cá nhân (xin đồng ý), 👍/👎, kho kinh nghiệm do chuyên gia duyệt |
| **Nước ao** | Nhập chỉ số (nhiệt độ, pH, kiềm, oxy, NH₃, NO₂, độ mặn) để đánh giá theo ngưỡng từng loài, hoặc chụp ảnh màu nước |
| **Dinh dưỡng** | Tính lượng thức ăn, nhật ký cho ăn, FCR, cân mẫu, chi phí, tổng kết vụ |
| **Ao nuôi** | Nhiều ao, biểu đồ, gắn ca chẩn đoán vào ao. Form "Thêm ao" chọn loài bằng danh sách |
| **Nhắc việc** | Thông báo giờ cho ăn, đo nước, cân mẫu |
| **Thư viện bệnh** | **223 bệnh / 42 loài / 16 sản phẩm**, lọc theo nhóm (cá, tôm, cua, nhuyễn thể hai mảnh vỏ, bò sát…) |
| **Tài khoản** | Số điện thoại + OTP 6 số, đồng bộ giữa các máy, "Ảnh của tôi", xoá tài khoản |
| **Trang quản trị web** | `/admin.html`: ca, gọi lại, kết quả xét nghiệm, kho dữ liệu AI, thư viện bệnh, nội dung, nhân sự, nhật ký |
| **Cửa hàng** | Có code nhưng **TẮT** (`FEATURE_SHOP=false`), vì chưa có giấy phép bán thuốc |

**Tên hiển thị "Tôm Cá Khoẻ".** Tên nội bộ `aquora` **giữ nguyên**:
- package Android `vn.aquora.aquora_app`;
- bundle iOS `vn.aquora.aquoraApp`;
- tên DB `aquora`;
- class `AquoraApp`.

**Thanh chức năng dưới cùng luôn hiện ở mọi màn** (app và Windows). Mỗi tab có navigator riêng, trong `app/lib/ui/shell.dart`.

---

## 3. Kiến trúc

```
app/        App Flutter 3.47 (Android, iOS, Windows)
server.js   Máy chủ Node.js 20+ / Express 4 (ESM); cluster.js chạy nhiều tiến trình
src/        Mã máy chủ
public/     Trang quản trị (admin.html), chính sách, điều khoản, xoá tài khoản, trang giới thiệu
deploy/     Docker Compose cho VPS (app + MongoDB 7 + Caddy), sao lưu, cloudflare/gemini-proxy.js
scripts/    dev-db.js (MongoDB trên máy), kiem-tra-cau-hinh.js, migrate, van-phong.js
test/       Test máy chủ (node --test), test/mongo dùng mongodb-memory-server
docs/       Tài liệu (mục 11)
.phoi-hop/  Bàn giao, log, kết quả giữa các AI (gitignore, không lên git)
```

### 3.1 Máy chủ (`src/`)

- **`app.js`:** dựng Express, gắn router trong `src/routes/`:
  - `public`, `cases`, `account`, `nutrition`, `orders`, `chat`, `ai-reports`;
  - `admin-accounts`, `admin-cases`, `admin-content`.
- **Mọi router tạo bằng `createRouter()`** trong `src/http/router.js`, để lỗi async không làm sập tiến trình.
- **`store.js`:** lưu trữ dùng chung, gồm MongoDB (thật), file JSON (dev/test), Redis (cũ).
  - `update` trên MongoDB dùng khoá lạc quan (trường `_v`).
  - Các loại có TTL: `sessions`, `ai-cache`, `login-fails`, `otp`, `audit-log`.
- **`catalog.js`:** kho bệnh, loài (`SPECIES`), sản phẩm.
  - Đây là **nguồn dữ liệu thật**: app tải danh mục từ máy chủ, nên thêm bệnh chỉ cần deploy máy chủ, không cần cài lại app.
  - Quản trị cũng sửa được thư viện (`library.js`).
- **`ai.js`:** gọi AI, xem chi tiết ở mục 4.
- **`ai-gate.js`:** giới hạn lượt gọi mỗi phút, hàng đợi, thời gian chờ.
- **`knowledge.js`:** bộ nhớ đệm kết quả theo dấu vân tay.
- **`chat-experiences.js`, `chat-privacy.js`:** trí nhớ chat, kho kinh nghiệm, xin đồng ý lưu.
  - App cũ không gửi `consent` thì vẫn trả lời, chỉ không lưu trí nhớ.
  - `consent:false` thì trả 403.
- **`accounts.js`:**
  - phiên đăng nhập 90 ngày;
  - sai 5 lần thì khoá 10 phút;
  - số điện thoại lưu dạng `0xxxxxxxxx`.
- **`otp.js`:**
  - OTP hạn 5 phút; tối đa 5 mã/ngày.
  - `OTP_PROVIDER=log`/`demo` là chế độ thử. **Chưa có nhà cung cấp SMS/Zalo thật**; chỗ gắn là hàm `deliver()`.
- **`images.js`:** `sharp` xoay đúng chiều, **xoá EXIF/GPS**, thu về 1600 px. Bản 1024 px gửi AI.
- **`audit.js`:** nhật ký quản trị, giữ 365 ngày.
- **`http/rate-limit.js`, `http/security.js`:** giới hạn số lần gọi, CSP.
- **Danh sách API đầy đủ: `docs/API.md`.**

### 3.2 App Flutter (`app/lib/`)

- **Khởi động và cấu hình:**
  - `main.dart` dựng Provider, rồi `AquoraApp`.
  - `config.dart`: `apiBase` lấy từ `--dart-define=API_BASE=...`.
- **`data/`:**
  - `api_client.dart` chứa mọi lời gọi máy chủ;
  - `models.dart`, `phone.dart`, `feeding.dart`, `water_standards.dart`.
- **`state/`:**
  - `app_state.dart` (Catalog, Nav, Profile, History, Pond, Auth, Sync…);
  - `case_updates.dart`, `pending.dart` (ca chờ gửi khi mất mạng);
  - `reminders.dart`, `token_vault.dart`.
- **`ui/`:** mỗi màn một file.
  - `shell.dart`: thanh chức năng và navigator theo tab.
  - `diagnosis_result_screen.dart`: có khối "bệnh ngoài kho".
  - `chat_screen.dart`, `library_screen.dart`, `home_screen.dart`: có chừa chỗ cho nút "Hỏi AI" nổi.
  - `widgets.dart`: `PageList`, `SectionCard`, `PhoneField`.
- **`theme.dart`:**
  - xanh rêu `#2E454B`, nền trắng ngà, điểm nhấn màu đồng;
  - font **Arimo** cho mọi chữ, kể cả nút (`fontFamily: appFontFamily`);
  - chữ to, nút to, có chế độ "Chữ to".
- **Phiên bản:** `app/pubspec.yaml`, `version: 1.0.1+2`.

---

## 4. AI: cách đang chạy (quan trọng nhất)

### 4.1 Đường đi

```
App → Render (tomcakhoe.onrender.com) → Cloudflare Worker (proxy) → Google Gemini
```

Google chặn Gemini theo IP của Render (Singapore), nên phải gọi qua Worker:
- Mã Worker: `deploy/cloudflare/gemini-proxy.js`.
- Biến môi trường `GEMINI_BASE_URL` và `GEMINI_PROXY_KEY`.
- Hướng dẫn: `docs/HUONG-DAN-GEMINI-CLOUDFLARE.md`.

### 4.2 Chuỗi model dự phòng (`src/ai.js`)

1. **Thứ tự mặc định:** `GEMINI_MODELS` = `gemini-3.8-flash` → `gemini-3.6-flash` → `gemini-3.5-flash-lite`.
   - Nếu có đặt `GEMINI_MODEL` hoặc `GEMINI_FALLBACK_MODEL` thì chúng bị **đẩy lên đầu chuỗi**. Trên Render nên xoá hai biến này.
2. **Tầng cuối:** Cloudflare Workers AI (`CF_ACCOUNT_ID`, `CF_AI_TOKEN`, `CF_AI_MODEL`, mặc định llama-4-scout).
   - Chỉ chạy khi có khoá. Hiện **chưa bật**.
3. **Xử lý lỗi:**
   - `429`: nghỉ model đó theo `retryDelay` Google báo (`geminiCooldowns`).
   - `500/502/503/504/408`/timeout: thử lại 1 lần, rồi sang model sau.
   - `400`: ném lỗi luôn.
   - `404` (model không tồn tại): sang model sau.
   - Tổng thời gian tối đa 85 giây.
4. **Gói miễn phí:** `gemini-3.8-flash` chỉ **20 lượt/ngày**, nên chuỗi tự xuống 3.6 rồi lite.
5. **Thời gian đo được:** 3.6-flash khoảng 4,7 giây; lite khoảng 2 giây; cả chuỗi khi 3.8 đã hết lượt khoảng 22 giây.

### 4.3 Chẩn đoán

- **Lời nhắc chứa danh sách bệnh ứng viên** (`diseasesForPrompt`): loài đang chọn ghi chi tiết, loài khác ghi gọn, tổng **≤ 30k ký tự**.
  - Trước đây 115–200k ký tự, gây lỗi 504.
- **`responseJsonSchema` không chứa enum dài.**
  - Enum 223 mã bệnh từng gây lỗi 400 "too many states".
  - Mã bệnh lạ AI trả về được chuẩn hoá thành `unknown`.
- **Bệnh không có trong kho:** AI trả khối `outside_catalog` (tên, mô tả, xử lý tham khảo). App hiện kèm nhãn tham khảo.
- **Cache kết quả** (`src/routes/cases.js`, `src/knowledge.js`):
  - khoá là SHA-256 của các ảnh + loài, hoặc mô tả đã chuẩn hoá + loài;
  - ảnh cũ thì trả kết quả cũ, ảnh mới thì gọi AI.
- **Không có khoá AI:** chạy chế độ demo (kết quả giả). Dùng cho test e2e.

### 4.4 Chat (`CHAT_PROMPT` trong `src/ai.js`, `src/routes/chat.js`)

- Chỉ trả lời về nuôi thuỷ sản, kèm cẩm nang dùng app (tên nút, các bước).
- Từ chối bóng đá, viết code, đóng vai, lách luật. Câu hỏi lẫn lộn thì chỉ trả lời phần thuỷ sản.
- Câu bị gắn `off_topic=true` không vào trí nhớ, không được chấm 👍/👎, không vào kho kinh nghiệm.

---

## 5. Môi trường và triển khai

### 5.1 Máy chủ thật hiện tại: Render

- **Địa chỉ:** https://tomcakhoe.onrender.com, MongoDB Atlas.
- **Deploy:** từ `main`, **chủ dự án tự bấm**. Gói free có cold-start khoảng 1 phút.
- **Biến môi trường trên Render** (chỉ ghi tên, không ghi giá trị):
  - `MONGODB_URI`, `ADMIN_PASSWORD`;
  - `GEMINI_API_KEY`, `GEMINI_BASE_URL`, `GEMINI_PROXY_KEY`, `GEMINI_MODELS` (tuỳ chọn);
  - `CF_*` (tuỳ chọn);
  - `OTP_PROVIDER`, `OTP_DEMO_PHONES`;
  - `FEATURE_SHOP`, `CONTACT_HOTLINE`, `CONTACT_ZALO`, `CONTACT_EMAIL`, `LAB_ADDRESS`…
- **Danh sách đầy đủ:** `docs/API.md` mục "Biến môi trường", `deploy/.env.example`.
- **Các biến khác có trong mã:**
  - `AI_PROVIDER`, `AI_CONCURRENCY`, `AI_RPM`, `AI_TIMEOUT_MS`, `AI_QUEUE_WAIT_MS`;
  - `IMAGE_STORE`, `AQUORA_UPLOAD_DIR`, `MONGODB_DB`, `MONGODB_POOL`;
  - `RATE_LIMIT_SCALE`, `TRUST_PROXY`, `WEB_INSTANCES`, `BRAND_DOMAIN`, `OTP_FIXED_CODE`, `LAB_THRESHOLD`, `LAB_NOTE`.
- **Hướng dẫn:** `docs/HUONG-DAN-CODEX-RENDER.md`.

### 5.2 VPS (chưa dùng)

Khách đã mua VPS ngày 30/11, chưa có tên miền.
- **Hướng dẫn:** `docs/HUONG-DAN-CODEX-VPS.md` (DuckDNS + HTTPS) và `docs/DEPLOY-VPS.md`.
- **Sao lưu:**
  - `deploy/backup.sh`;
  - `deploy/offsite.sh` (rclone crypt, cần `BACKUP_REMOTE`, `BACKUP_PASSPHRASE`).

### 5.3 Bản cài

- **APK Android:**
  ```bash
  cd app && flutter build apk --release --dart-define=API_BASE=https://tomcakhoe.onrender.com
  ```
  Ra `app/build/app/outputs/flutter-apk/app-release.apk` (khoảng 68 MB). Bản gần nhất gửi chủ dự án: `~/Desktop/TomCaKhoe-10-12-v2.apk`.
- **Windows:**
  - GitHub Actions (`.github/workflows/build-windows.yml`) tự build khi `main` đổi trong `app/`.
  - Link cố định: `https://github.com/mynh19122003/aquora-thuy-san/releases/download/windows-moi-nhat/TomCaKhoe-Windows.exe`.
  - Tải bằng: `gh release download windows-moi-nhat -R mynh19122003/aquora-thuy-san -p TomCaKhoe-Windows.exe`.
- **Google Play:** **chưa phát hành**. Xem `docs/CHPLAY.md` và `docs/google-play/`.
  - Khoá ký: `app/tool/tao-khoa-ky.sh`.
  - AAB: `app/tool/build-android-release.sh`.

**Lưu ý:** thay đổi chỉ ở máy chủ (kho bệnh, AI, chat) thì không cần cài lại app. Thay đổi trong `app/` thì phải phát bản cài mới (xem mục 9.2 về tự cập nhật).

---

## 6. Chạy trên máy Mac

**Máy:** MacBook Air 2020 Intel i5, 8 GB, macOS 15.7.
- Ổ đĩa từng đầy 93%, đã dọn ngày 09/12. Kiểm tra `df -h` trước khi build.
- Công cụ: Flutter 3.47.9, Node 26.
- Android SDK ở `~/development/android-sdk`.
- JDK 17: `JAVA_HOME=$HOME/development/jdk-17/Contents/Home`.

```bash
npm install
```
```bash
npm run db
```
```bash
npm run dev
```

- `npm run db` chạy MongoDB trên máy, cổng 27017, dữ liệu ở `data/mongo`.
- `npm run dev` chạy máy chủ ở http://localhost:3000, trang quản trị `/admin.html`.
- `.env` (không commit) cần `MONGODB_URI`, `ADMIN_PASSWORD`, `GEMINI_API_KEY`.
  - **`.env` trên máy có `GEMINI_MODEL`**, sẽ đè chuỗi dự phòng. Khi thử chuỗi thì bỏ biến này đi.
- Máy chủ thử e2e: cấu hình `e2e` trong `.claude/launch.json`.
  - cổng 3200, DB `aquora-e2e`;
  - `ADMIN_PASSWORD=e2e-thu-local`, `OTP_FIXED_CODE=246810`;
  - AI demo (khoá Gemini rỗng).
  - Chạy tay:
    ```bash
    env MONGODB_DB=aquora-e2e AQUORA_UPLOAD_DIR=/tmp/e2e-uploads ADMIN_PASSWORD=e2e-thu-local PORT=3200 GEMINI_API_KEY= AI_PROVIDER= ANTHROPIC_API_KEY= OTP_FIXED_CODE=246810 node server.js
    ```
    Cần `npm run db` đang chạy. Biến lấy từ cấu hình `e2e` trong `.claude/launch.json`.
  - Sửa máy chủ xong phải khởi động lại e2e.

---

## 7. Kiểm thử (bắt buộc trước khi commit)

| Loại | Lệnh | Mốc gần nhất |
|---|---|---|
| Máy chủ | `npm test` (cần mạng lần đầu để tải mongodb-memory-server) | **201/201** đạt (f988c80) |
| App | `cd app && flutter analyze && flutter test` | **304/304** đạt (6566ca9; sau đó app không đổi) |
| Ảnh giao diện, không cần máy ảo | `app/tool/chup-man-hinh.sh` → `app/build/screenshots/` | Ưu tiên khi sửa giao diện |
| E2E Android (14 kịch bản, `app/integration_test/app_flow_test.dart`) | `app/tool/test-android.sh` từ gốc repo | **Đạt hết** ngày 10/12 (f988c80), khoảng 28 phút |
| E2E iOS | Xem `docs/YEU-CAU-KIEM-THU-THIET-BI.md` mục "Cách đã chạy được" | Máy ảo iOS **không ổn định** trên máy này; ưu tiên Android |

### 7.1 Android e2e

- Máy ảo **TomCa_API28** (Android 9, không dịch vụ Google, 2 GB RAM), `emulator-5554`.
  - Bản có Google API không khởi động được trên máy này.
- App trong máy ảo gọi máy Mac qua `10.0.2.2`.
- **Phải bật máy chủ e2e cổng 3200 trước.** Không bao giờ chạy e2e vào máy chủ thật.
- Test xong tắt máy ảo:
  ```bash
  app/tool/may-ao-android.sh tat
  ```

### 7.2 iOS

- Dùng iPhone 16e. Máy ảo hay treo vì RAM và swap. Nếu treo: tắt CoreSimulatorService, dọn ổ đĩa.
- **Không chạy cùng Android.**

### 7.3 Đọc kết quả

```bash
grep -E "All tests passed|Some tests failed|\[E\]|Expected" <log>
```

### 7.4 Vòng canh thời gian

`flutter` không chết theo `perl alarm`, nên chạy kèm vòng canh:

```bash
(app/tool/test-android.sh > .phoi-hop/test-android.log 2>&1 & P=$!; for i in $(seq 1 270); do sleep 10; kill -0 $P 2>/dev/null || break; done; kill -0 $P 2>/dev/null && { pkill -P $P; kill $P; echo TIMEOUT; })
```

### 7.5 Khi sửa test

- Danh sách loài/nhóm dài làm hỏng test chọn loài (kịch bản 04, 14, `responsive_test`, `client_requests_test`).
- Khi sửa phải cuộn đúng hoặc chọn theo tên, không theo vị trí.

---

## 8. Quy ước mã

- Chú thích, chuỗi giao diện, lời commit: **tiếng Việt có dấu**, kiểu dấu cũ: "khoẻ", "hoà", "thuỷ".
- Lỗi API trả `{ "error": "câu tiếng Việt" }` kèm mã 4xx/5xx. App hiện nguyên câu này.
- Mỗi tính năng mới phải có test (`test/*.test.js`, `app/test/*_test.dart`).
- Dữ liệu người dùng gửi lên phải qua `clip()` (`src/http/common.js`). Ảnh phải qua `prepareImage()`.
- **Giữ tương thích APK cũ.** Bà con không cài lại ngay, nên API mới không được bắt buộc trường mà app cũ không gửi.
- Thêm quyền Android/iOS thì cập nhật `docs/CHPLAY.md`.
- Ô số điện thoại dùng `PhoneField`. Đọc số bằng `normalizePhone()` (dạng `0…`) hoặc `toE164()` (dạng `+84…`).
- Lời nhắn cho Gemini tạo ảnh: **không dùng chữ "bệnh"**, vì bộ lọc chặn. Chỉ mô tả hình ảnh.

---

## 9. Việc đang dở và việc tiếp theo

### 9.1 Đang dở

1. **Deploy Render bản mới nhất `f988c80`.** Chủ dự án tự làm.
   - Trước khi deploy: xoá `GEMINI_MODEL`/`GEMINI_FALLBACK_MODEL` trên Render nếu có.
   - Sau khi deploy: chẩn đoán thử 1 ảnh bệnh thật, gửi 2 lần để xác nhận cache, rồi chat thử 1 câu ngoài phạm vi.
2. **Ảnh minh hoạ cho thư viện bệnh** (yêu cầu của chị Mai: mỗi bệnh vài ảnh đặc trưng).
   - Mây tạo bằng Gemini image, mỗi bệnh 2 ảnh: `.phoi-hop/anh-benh/<ma-benh>-1.png`, `-2.png`.
   - **Tiến độ 10/208 ảnh**, đủ 5 bệnh: `dom-trang`, `hoai-tu-gan-tuy`, `phan-trang`, `dau-vang`, `mem-vo`.
   - Hay bị quota 429, khoảng 5 tiếng hồi một lần.
   - Tài liệu: yêu cầu `.phoi-hop/yeu-cau-may-anh-benh.md`, danh sách `.phoi-hop/danh-sach-benh.txt`, tiến độ `.phoi-hop/ban-giao-may-anh-benh.md`, script hẹn giờ `.phoi-hop/hen-gio-anh.sh`.
   - Danh sách 208 ảnh là của đợt đầu; kho hiện có 223 bệnh, cần bổ sung danh sách.
   - **Khi có đủ ảnh:**
     - gửi chủ dự án duyệt mẫu;
     - Bin đưa vào thư viện, **gắn nhãn "Ảnh minh hoạ"** (ảnh AI có thể gây hiểu nhầm);
     - nên để ảnh trên máy chủ (tải qua URL + cache) thay vì nhúng `assets/`, để thêm ảnh không phải build lại app.
3. **Tự cập nhật app.** Chủ dự án hỏi cách cập nhật không phải cài APK nhiều lần. Mây đã nghiên cứu: `docs/nghien-cuu/cap-nhat-tu-dong.md`.
   - **Đề xuất 3 lớp, miễn phí:**
     1. Nội dung và cấu hình để trên máy chủ (`GET /api/app-config`, ảnh qua URL).
     2. **Shorebird** gói free 5.000 lượt vá mỗi tháng, vá mã Dart cho cả Android và Windows.
     3. Thay đổi native: Windows lên **Microsoft Store** (miễn phí); Android hiện hộp thoại "Có bản mới" và tải APK từ GitHub Releases.
   - **Chủ dự án CHƯA chốt.** Cần hỏi:
     - (a) có cài Shorebird không, và họ tự tạo tài khoản;
     - (b) có đưa bản Windows lên Microsoft Store không;
     - (c) có lên Google Play trước 2027 không.
   - Theo Mây, từ năm 2027 Google bắt xác minh nhà phát triển cho cả APK cài tay. Chưa kiểm chứng.
   - Lớp 1 làm được ngay, không cần tài khoản ngoài.
4. **Dọn dữ liệu thử trên máy chủ thật:** ca `deb98a2b4cb7` và `30bf9053514c` (chủ dự án xoá qua trang quản trị).

### 9.2 Việc sau demo (chủ dự án đã nêu)

AI học từ hội thoại và nút chat nổi đã làm (commit `4afb2da`). Có thể còn chỉnh theo góp ý.

### 9.3 Chờ chủ dự án quyết

- **Dịch vụ OTP thật** (Zalo ZNS cùng SMS dự phòng; cần giấy phép kinh doanh).
  - Chưa có thì người dùng thật không đăng ký được.
  - Chỗ gắn: `deliver()` trong `src/otp.js`.
- **Tài khoản Google Play Console.** Loại tổ chức thì không phải chạy thử kín 12 người × 14 ngày.
- **Tên miền cho VPS**, kho sao lưu ngoài, hotline/Zalo/địa chỉ nhận mẫu.
- **Logo mới có chữ "Tôm Cá Khoẻ"** (logo cũ ghi "AIAquaCare").

### 9.4 Kỹ thuật nên làm (ưu tiên giảm dần)

1. Sao lưu ảnh chỉ chép ảnh mới.
2. Thu nhỏ ảnh ca cũ.
3. Theo dõi máy chủ còn sống (uptime).
4. Xác thực 2 lớp cho trang quản trị.
5. Rút gọn "Mã ca".
6. `desktop_drop` dùng Kotlin Gradle Plugin kiểu cũ, cần theo dõi bản mới.

---

## 10. Bẫy đã gặp (đừng lặp lại)

**AI và Gemini**
- **Lỗi 400 "too many states":** schema Gemini có enum dài. Đừng thêm enum mã bệnh hay sản phẩm vào schema.
- **504 qua Cloudflare:** do lời nhắc quá dài. Giữ lời nhắc ≤ 30k ký tự.
- **Cùng một ảnh cho kết quả khác nhau:** Gemini không ổn định, nên đã có cache. Đừng bỏ.
- **Model `*-latest` hay quá tải:** dùng tên model cụ thể.

**Tương thích app cũ**
- Server từng bắt buộc `consent:true` làm hỏng APK cũ. Luôn kiểm tra app cũ không gửi trường mới.

**Mây (agy)**
- Lỗi "unknown model key MODEL_PLACEHOLDER_…": chạy lại với lời nhắc "tiếp tục".
- Không cho agy chạy lệnh xoá.

**Máy ảo**
- iOS treo khi ổ đĩa đầy hoặc chạy nhiều việc cùng lúc. Kiểm tra `uptime` (tải < 8) và `df -h` trước.
- Kịch bản 07 từng hỏng một lần vì mạng chập chờn. Chạy lại trước khi kết luận là lỗi.
- Build Gradle trong lúc máy ảo đang chạy làm máy ảo treo. Script đã build trước rồi mới bật máy ảo.
- Impeller cho màn trắng trên máy ảo: dùng `--no-enable-impeller` (chỉ khi test máy ảo).

**Express**
- Express 4 không tự bắt lỗi async: luôn dùng `createRouter()`.

**Lệnh trên macOS**
- `sed` trên macOS khác GNU: sửa file bằng công cụ sửa file hoặc Python.
- `pkill -f` có thể bắt nhầm chính dòng lệnh đang chạy.

**Flutter**
- `flutter run` phải chạy trong terminal tương tác.
- Test widget không có font thật thì chữ thành ô vuông: nạp font như `app/tool/screenshots/chup_test.dart`.

---

## 11. Tài liệu trong `docs/`

| File | Nội dung |
|---|---|
| `API.md` | Toàn bộ API, quyền, biến môi trường, giới hạn |
| `HUONG-DAN-GEMINI-CLOUDFLARE.md` | Worker proxy Gemini, thêm `GEMINI_MODELS`, `CF_*` trên Render |
| `HUONG-DAN-CODEX-RENDER.md` | Render + MongoDB Atlas (đang dùng) |
| `HUONG-DAN-CODEX-VPS.md`, `DEPLOY-VPS.md` | Lên VPS khi có tên miền |
| `HUONG-DAN-BUILD-WINDOWS.md` | Bộ cài Windows |
| `CHPLAY.md`, `google-play/` | Nộp Google Play |
| `YEU-CAU-KIEM-THU-THIET-BI.md` | Cách chạy máy ảo iOS/Android đã thành công |
| `YEU-CAU-CODEX-*.md` | Yêu cầu từng việc đã giao Bin (lịch sử, đọc để hiểu vì sao mã như vậy) |
| `nghien-cuu/` | Tài liệu Mây tìm: bệnh thuỷ sản (đợt 2–4), AI miễn phí dự phòng, tự cập nhật app… |
| `DEMO-NGAY-MAI.md` | Kịch bản demo |
| `CAI-DAT-MAC.md` | Cài môi trường trên Mac (không tự sửa) |
| `PHUONG-AN-APP.md`, `KE-HOACH-HOAN-THIEN.md`, `HANDOFF-MAC.md`, `HUONG-DAN-TEST-NOI-BO-VERCEL.md` | Cũ, một phần lỗi thời |

---

## 12. Lịch sử chính

- **10–11/2026:** website, app Flutter, tài khoản, quản trị, dinh dưỡng. Chuyển sang Node + MongoDB + Docker. Thêm OTP, kho dữ liệu AI.
- **28/11:** đổi tên "Tôm Cá Khoẻ"; OTP 6 ô; test Android ảo 14/14.
- **02–03/12:** Render + Atlas; proxy Cloudflare cho Gemini; bản Windows tự build.
- **08/12:** chốt phân vai Claude/Bin/Mây; ảnh trang chủ; khẩu hiệu màn chào.
- **09/12:**
  - AI học từ hội thoại (`4afb2da`);
  - thanh chức năng mọi màn và 171 bệnh (`b88ec38`);
  - 223 bệnh / 42 loài (`7ca8a36`).
- **10/12:**
  - sửa lỗi 400 (`80db612`);
  - sửa lỗi 504 (`e85a2a5`);
  - bệnh ngoài kho và cache kết quả (`6566ca9`);
  - chuỗi dự phòng (`9cbf949`);
  - chat đúng phạm vi (`f988c80`).
  - E2E Android đạt hết; đã phát APK và bản Windows v2.
- **12/12:** viết lại file bàn giao này; nghiên cứu tự cập nhật app (`docs/nghien-cuu/cap-nhat-tu-dong.md`).
