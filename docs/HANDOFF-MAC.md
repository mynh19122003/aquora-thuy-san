# Bàn giao cho Claude trên MacBook

File này để phiên Claude Code trên Mac tiếp tục công việc đang làm dở ở máy Windows.
Đọc hết file trước khi làm.

## Người dùng

- Minh Đạt (thương hiệu "mynh."). Luôn trả lời bằng **tiếng Việt**, ngắn gọn, lệnh để trong khối code.
- Không tự sửa `docs/CAI-DAT-MAC.md` khi chưa hỏi (người dùng đã từ chối một lần sửa file này).
- Chỉ commit/push khi người dùng yêu cầu.

## Dự án

Aquora: chẩn đoán bệnh thuỷ sản bằng ảnh, đánh giá nước ao, cửa hàng thuốc.

- `server.js`, `src/`, `public/`: website + API Node/Express, chạy trên Vercel: https://aquora-thuy-san.vercel.app
- `app/`: app Flutter (Android đã chạy được, Windows đã có bộ cài, **iOS đang làm**).
  - Flutter trên Windows: 3.47.8 / Dart 3.13.7.
  - Địa chỉ API mặc định ở `app/lib/config.dart`.
  - Bundle ID iOS: `vn.aquora.aquoraApp` (nếu Apple ID miễn phí báo trùng, đổi thành `vn.aquora.aquoraApp.dat`).
  - Thư viện có phần native iOS: image_picker, shared_preferences (desktop_drop chỉ dùng trên Windows).
- Hướng dẫn cài Mac cho người dùng: `docs/CAI-DAT-MAC.md`.

## Máy Mac

- MacBook Air 2020, **Intel i5**, macOS Sequoia **15.7.1**. Máy yếu: tránh việc biên dịch nặng.
- Homebrew: cài **thủ công** vào `/usr/local/Homebrew` vì script chính thức đã chặn Intel (Intel là Tier 3).
  Hầu hết gói phải tự biên dịch, rất lâu.
- **Đã có**: Homebrew, `gh` 2.103.3, **Xcode 26.3** (vừa cài xong).
- **CocoaPods: CHƯA cài, cố ý bỏ qua.** `brew install cocoapods` phải biên dịch Ruby và kéo theo z3/llvm (nhiều giờ).
  Hướng đi: dùng Swift Package Manager của Flutter (`flutter config --enable-swift-package-manager`).
  Nếu Flutter vẫn bắt buộc CocoaPods thì cài Ruby qua `rbenv`/`ruby-build` hoặc cách khác nhẹ hơn, **không** dùng `brew install cocoapods`.
- Có thể có cảnh báo Command Line Tools cũ: bỏ qua, **không** chạy `sudo rm -rf /Library/Developer/CommandLineTools`.

## Việc tiếp theo

1. Kiểm tra Xcode:
   ```text
   sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
   sudo xcodebuild -runFirstLaunch
   sudo xcodebuild -license accept
   xcodebuild -version
   ```
   (`sudo` cần mật khẩu: nhờ người dùng tự gõ trong Terminal.)
2. Cài Flutter vào `~/development/flutter` (kênh stable), thêm vào PATH trong `~/.zshrc`,
   bật Swift Package Manager, chạy `flutter doctor`. Dòng Android/Chrome thiếu thì bỏ qua.
3. Trong `app/`: `flutter pub get`, `flutter analyze`, `flutter test` (8 test phải qua).
4. Ký app: người dùng đăng nhập Apple ID trong Xcode (Settings → Accounts), mở `app/ios/Runner.xcworkspace`,
   Runner → Signing & Capabilities → Automatically manage signing → chọn Personal Team.
5. iPhone (iOS 26): cắm cáp, Tin cậy, bật Chế độ nhà phát triển. Sau đó `flutter devices` rồi `flutter run`.
   Lần đầu mở app: Cài đặt → Cài đặt chung → Quản lý VPN & Thiết bị → Tin cậy.
   App ký bằng Apple ID miễn phí hết hạn sau 7 ngày.
6. Ghi lại lỗi gặp phải và cách sửa vào file này để lần sau biết.

## Việc để sau (người dùng chưa chốt)

- Áp thiết kế mới (bản thiết kế 29 màn hình trên claude.ai) vào app Flutter.
- Upstash Redis cho Vercel (hiện dữ liệu trên Vercel không lưu lâu dài).
- Đưa lên TestFlight / App Store: cần tài khoản Apple Developer trả phí.

## Nhật ký (Mac, 2026-11-06)

- Xcode phải nằm ở `/Applications/Xcode.app` rồi mới `xcode-select --switch` được. Bản Intel dùng file `Xcode_26.3_Universal.xip`, **không** dùng bản `Apple_silicon`.
- `sudo` không chạy được trong phiên Claude (không có terminal): người dùng tự gõ trong app Terminal.
- Flutter 3.47.9 đã cài, `flutter analyze` sạch, 8 test qua.
- **Không cần CocoaPods**: `flutter build ios --debug --no-codesign` thành công với Swift Package Manager (~27 phút trên máy Intel, lần đầu).
- `flutter doctor` còn báo thiếu CocoaPods, Android SDK, Chrome: bỏ qua được.

## Nhật ký (Mac, tiếp theo) — giao diện mới và Android

- Đã áp thiết kế mới: theme (`app/lib/theme.dart`), Trang chủ, Chào mừng, Kết quả chẩn đoán, Chi tiết bệnh. Thanh dưới: Trang chủ, Nước ao, Chẩn đoán, Thư viện, Cửa hàng; Giỏ hàng mở bằng biểu tượng túi hàng.
- Test responsive: `app/test/responsive_test.dart`, `app/test/screens_test.dart` (nhiều cỡ màn hình, chữ 1x và 1,3x). Test này đã bắt được lỗi tràn ở Giỏ hàng.
- **Không chạy `dart format` cho cả thư mục `lib`**: nó viết lại cả các file không liên quan. Chỉ định dạng đúng file mình sửa.
- Android đã cài ở `~/development`: JDK 17 (`jdk-17`), SDK (`android-sdk`), máy ảo `aquora_pixel` (Android 15) và `aquora_lite` (Android 11). Đã chạy `flutter config --android-sdk ... --jdk-dir ...`. Giấy phép Android SDK đã chấp nhận.
- `flutter build apk --debug` **thành công** (lần đầu ~24 phút).
- **Emulator Android không chạy ổn trên máy này** (MacBook Air Intel, 8 GB RAM): `system_server` bị kill liên tục, cài APK báo "Broken pipe" hoặc "Can't find service: package". Thử Android 15 và 11, RAM 1,5 và 2 GB, có và không cửa sổ đều không được. Nên test Android bằng **điện thoại Android thật** (bật Gỡ lỗi USB, `flutter run`).
- Cảnh báo: plugin `desktop_drop` dùng Kotlin Gradle Plugin cũ, bản Flutter sau này có thể không build được. Plugin này chỉ dùng cho kéo thả ảnh trên Windows.
- Bản release Android đang ký bằng khoá debug: cần tạo keystore riêng trước khi phát hành.
- Font Arimo tải từ Google Fonts khi chạy (`google_fonts`). Máy không có mạng ở lần mở đầu sẽ dùng font dự phòng. Nên đóng gói font vào app.

## Kiến thức kỹ thuật viên nạp vào AI (Mac, 2026-11-06)

- Kỹ thuật viên nhập cách chữa mới ở `/admin.html` → tab **Kiến thức kỹ thuật viên**. Mỗi mục có trạng thái `draft` (nháp) → `published` (xuất bản) → `archived` (gỡ). Chỉ `published` mới được AI dùng và hiện trong app.
- Mã: `src/knowledge.js` (kiểm tra dữ liệu, lưu trữ, đoạn nạp vào lời nhắc), `server.js` (API `/api/admin/knowledge`, `/api/catalog` và `/api/diagnose` kèm `advisorNotes`), `src/ai.js` (`systemWith`), app: `AdvisorNote`, `AdvisorNotesCard`.
- Không huấn luyện lại AI: nội dung được đưa vào lời nhắc Gemini mỗi lần chẩn đoán (tối đa 6000 ký tự), và app hiện **nguyên văn** nội dung đã viết, không để AI diễn đạt lại liều lượng.
- **Cần Upstash Redis trên Vercel**, nếu không dữ liệu mất khi máy chủ khởi động lại (`storageKind` sẽ là `tmp`).
- Rủi ro: AI làm theo đúng nội dung đã xuất bản, nên phải có người có chuyên môn duyệt trước khi bấm Xuất bản. Hiện chỉ có một mật khẩu admin dùng chung, chưa có phân quyền "người viết / người duyệt".
- Chạy thử cục bộ: tạo `.env` (không commit), `npm install && npm start`, `npm test` (8 test), app trỏ `--dart-define=API_BASE=http://localhost:3000`. Dữ liệu cục bộ nằm ở `data/` (Git bỏ qua).
- Chưa làm: thêm bệnh mới hoàn toàn (tên bệnh đang khoá cứng trong lược đồ AI `SCHEMA`).

## Bộ test và lỗi tìm được khi test toàn bộ (Mac, 2026-11-06)

- **Test tích hợp** (`app/integration_test/app_flow_test.dart`, 12 kịch bản, chạy trong app thật trên simulator với máy chủ cục bộ có AI thật):
  `npm start` (cần `.env`), rồi `cd app && flutter test integration_test -d <thiết bị> --dart-define=API_BASE=http://localhost:3000`.
  Các test chạy theo thứ tự và dùng chung dữ liệu lưu trên máy; có đặt hàng và gửi chẩn đoán thật nên **không chạy với máy chủ thật**.
- Tổng: 11 test Node (`npm test`), 145 test Flutter (`flutter test`, gồm kiểm tra tràn bố cục ở 6 cỡ màn hình × 2 mức chữ), 12 kịch bản tích hợp.
- Lỗi đã sửa: (1) hộp thoại sửa thông tin giải phóng ô nhập sớm gây "controller used after disposed" → hộp thoại tự quản ô nhập;
  (2) ảnh không phải nước ao bị hiện "Cần theo dõi, tin cậy 85%" kèm gợi ý mua → máy chủ ép tin cậy 0 và bỏ sản phẩm (`normalizeWaterResult`), app hiện màn "Chưa đánh giá được ảnh này";
  (3) điện thoại nằm ngang bị tràn thanh bên → chỉ dùng thanh bên khi rộng ≥ 840 và cao ≥ 520 (`Breakpoints.railMinHeight`).
- Quy tắc khi viết hộp thoại có ô nhập: không `dispose()` controller ngay sau `await showDialog`; đặt trong `State` của hộp thoại.
- Quy tắc khi viết test cuộn: `ListView` chỉ dựng phần đang thấy, phải `scrollUntilVisible` trước khi tìm ô ở cuối trang.
- Chưa kiểm tra: nhánh Claude (Anthropic) của máy chủ (đang dùng Gemini), ảnh nước ao *thật* (mới thử ảnh tôm và thác nước), Android/Windows trên thiết bị thật, camera.

## Yêu cầu của khách 18/11/2026 (đã làm)

1. **Ẩn Cửa hàng, Giỏ hàng** (chưa đăng ký kinh doanh): mặc định tắt. Bật lại bằng biến `FEATURE_SHOP=true` trên máy chủ, **không cần cập nhật app** (app đọc `features.shop` từ `/api/catalog`). Khi tắt: 4 tab, không ô Cửa hàng/Giỏ hàng, không hiện thuốc kèm giá ở kết quả, chi tiết bệnh, nước ao.
2. **AI không chắc → gửi mẫu xét nghiệm → ảnh vào kho dữ liệu AI có nhãn**:
   - Độ tin cậy ≤ `LAB_THRESHOLD` (mặc định 60) hoặc AI không xác định được → app hiện thẻ "Nên gửi mẫu xét nghiệm" kèm **mã ca** (ghi lên túi mẫu) và địa chỉ nhận mẫu.
   - Chuyên gia mở `/admin.html`, nhập tên người thao tác, bấm "Nhập kết quả xét nghiệm" ở ca đó: chọn bệnh / Khoẻ mạnh / Do môi trường / Khác, phương pháp, ghi chú cho người nuôi, tick "Đưa ảnh vào kho dữ liệu AI".
   - Tab **Kho dữ liệu AI**: ảnh + nhãn đúng + dự đoán ban đầu của AI; tải **CSV** để huấn luyện / đánh giá AI. Gemini KHÔNG tự học từ kho này: đây là bộ dữ liệu có nhãn để sau này tinh chỉnh model (vd. Vertex AI) hoặc đo độ chính xác.
3. **Ảnh chỉ admin xem; người dùng có tài khoản xem ảnh của mình**: đăng ký / đăng nhập bằng số điện thoại + mật khẩu (`src/accounts.js`, scrypt, token lưu dạng băm, khoá 10 phút sau 5 lần sai). Ảnh chỉ gắn tài khoản khi **đang đăng nhập lúc gửi** (không gắn theo số điện thoại, vì chưa có OTP). Màn "Ảnh của tôi" hiện kết quả AI và kết quả xét nghiệm.
4. **Nút "Liên hệ chuyên gia"** ở mọi màn kết quả, chi tiết bệnh, Trang chủ, Tài khoản: gọi hotline, nhắn Zalo, hoặc gửi yêu cầu gọi lại (kèm mã ca) vào `/api/contact`.
5. **Nhật ký**: mỗi ca lưu `ai` (nhà cung cấp, **model thực sự trả lời**, phiên bản lời nhắc `PROMPT_VERSION`, id kiến thức kỹ thuật viên đã nạp, kết quả thô) và `log` (AI trả kết quả, đổi trạng thái, ghi chú, kết quả xét nghiệm, vào/ra kho dữ liệu, yêu cầu chuyên gia — kèm người làm và giờ). Xem trong admin, mục "Nhật ký".

**Biến môi trường mới (điền trên Vercel và `.env`)** — khách cần cung cấp thông tin thật:
- `CONTACT_HOTLINE` số hotline chuyên gia; `CONTACT_ZALO` số Zalo; `LAB_ADDRESS` địa chỉ nhận mẫu; `LAB_NOTE` hướng dẫn lấy mẫu (tuỳ chọn)
- `LAB_THRESHOLD` (mặc định 60), `FEATURE_SHOP` (mặc định tắt)
- Chưa điền thì app vẫn chạy: nút gọi/Zalo ẩn, thẻ gửi mẫu bảo người dùng bấm Liên hệ chuyên gia để nhận địa chỉ.

**Bắt buộc trước khi dùng thật: bật Upstash Redis cho Vercel.** Không có Redis, tài khoản, ca, kết quả xét nghiệm, kho dữ liệu, nhật ký sẽ mất khi máy chủ khởi động lại.

Test: `npm test` (17), `flutter test` (160), test tích hợp 13 kịch bản (xem đầu file `app/integration_test/app_flow_test.dart`).
Lỗi tìm được và đã sửa trong đợt này: khoá đăng nhập sai không bao giờ kích hoạt; phiên đăng nhập không nạp khi mở app (ảnh không gắn tài khoản); màn đăng nhập lỗi khi đóng (controller tạo lười); trang admin hiện các khối đáng lẽ bị ẩn.

## Phản hồi của khách 20/11/2026 (đã làm)

- **Thư viện tự sửa được** (`src/library.js`, admin tab "Thư viện bệnh & ảnh"): chuyên gia sửa / thêm / ẩn bệnh, chọn đối tượng nuôi, tải ảnh minh hoạ. Bản sửa lưu trong kho dữ liệu (kind `diseases`), ghép đè lên `catalog.js`; app và **AI dùng ngay** (lời nhắc + lược đồ AI lấy từ thư viện hiện hành).
- **Loài mới**: cá chép, trắm cỏ, cá biển (mú, chẽm, bớp), ốc (bươu/nhồi, hương), ếch. Bệnh xuất huyết thêm cá chép, trắm cỏ. Ốc, ếch, cá biển **chưa có bài bệnh**: chị tự thêm trong admin (app báo "đang được kỹ sư biên soạn").
- **"Chưa rõ" → "Đối tượng khác"** + ô ghi tên đối tượng (gửi kèm chẩn đoán: `speciesOther`).
- **Vùng nuôi**: ô "Vùng nuôi (tỉnh, huyện)" ở Chẩn đoán, Nước ao, Tài khoản; gửi `region` cho máy chủ, AI và admin.
- **Giọng nói**: nút micro ở ô mô tả (Chẩn đoán) + nút "Nói triệu chứng" ở Trang chủ (`speech_to_text`, tiếng Việt). Quyền: `NSMicrophoneUsageDescription`, `NSSpeechRecognitionUsageDescription` (iOS), `RECORD_AUDIO` (Android). **iOS Simulator tự thoát khi mở micro** (lỗi CoreAudio của simulator: "RPC timeout… deadlocked"), cần thử trên máy thật.
- **Ảnh chạy (gallery)**: Trang chủ, Chẩn đoán, Nước ao, và ảnh từng bệnh. Chưa có ảnh thật thì hiện khung "Ảnh minh hoạ đang được cập nhật". Ảnh phục vụ qua `/api/media/m-….jpg` (chỉ file "m-", không bao giờ ảnh khách gửi). Admin tự thu nhỏ ảnh về 1280px trước khi tải lên.
- Bản debug Android cho phép HTTP (chỉ `src/debug`) để thử với máy chủ trên máy (`10.0.2.2:3000`); bản phát hành vẫn bắt buộc HTTPS.
- Emulator Android: Small_Phone (Android 37) không khởi động trên máy 8 GB (cần GLES 3.1, khuyến nghị 16 GB RAM). Test Android bằng điện thoại thật.
- Test: `npm test` 22, `flutter test` 164, tích hợp iOS 13/13. Trong test tích hợp, `tap()` tự cuộn phần tử ra khỏi vùng thanh điều hướng dưới trước khi bấm.

## Đăng nhập quản trị bằng số điện thoại (2026-11-21)

- Mỗi người một tài khoản (số điện thoại + mật khẩu, dùng chung bảng `users` với app). Vai trò lưu ở `users.role`: `owner` (quản trị chính) hoặc `admin` (quản trị viên).
- Lần đầu mở `/admin.html`: hiện form **Thiết lập quản trị chính**, cần mật khẩu chung `ADMIN_PASSWORD` một lần. Sau đó mật khẩu chung **không còn mở được** API quản trị; chỉ dùng để quản trị chính đặt lại mật khẩu khi quên (`POST /api/admin/setup`, phiên cũ bị huỷ). Sai 5 lần thì khoá 15 phút.
- Quản trị chính cấp / thu hồi quyền ở tab **Quản trị viên** theo số điện thoại (người đó phải đăng ký trước, trong app hoặc nút "Đăng ký" ở trang quản trị). Thu hồi có hiệu lực ngay.
- Nhật ký, người sửa thư viện, người nhập kiến thức, người xác nhận xét nghiệm lấy từ tài khoản đang đăng nhập (`Tên (số)`), không nhận tên tự khai trong body nữa.
- Ảnh khách gửi xem trong hộp xem ảnh ngay trên trang (tải bằng mã phiên), không còn `?key=` trên đường link.
- Test: `test/admin.test.js` (8 bài). Lưu ý integration test của app dùng `ADMIN_KEY` (mật khẩu chung): chỉ chạy được với dữ liệu chưa có quản trị chính.
- Tài khoản của tôi (2026-11-21): tự đổi họ tên (`PATCH /api/admin/account`) và mật khẩu (`POST /api/admin/account/password`, cần mật khẩu hiện tại, huỷ phiên ở máy khác). Quản trị chính đặt mật khẩu tạm cho quản trị viên (`POST /api/admin/staff/reset`); người đó bị chặn mọi API quản trị khác cho tới khi tự đổi. Chưa cho đổi số điện thoại (chưa có OTP).

## Dinh dưỡng (2026-11-25, theo góp ý của khách)

- Máy chủ: `src/nutrition.js` có bảng khẩu phần gốc (10 loài: % khối lượng thân/ngày theo cỡ con, số cữ, cỡ viên, độ đạm, nhiệt độ ăn mạnh, cách kiểm tra sức ăn) và 7 bài cẩm nang. Chuyên gia sửa ở tab **Dinh dưỡng** trong trang quản trị (kind `feeding`, `nutrition-guides`), có hiệu lực ngay. `/api/catalog` trả thêm `nutrition`.
- Hỏi AI: `POST /api/nutrition/ask` (Gemini/Claude, lời nhắc `dinh-duong-2026-11-25`, dùng bảng + cẩm nang của loài đó làm dữ liệu tham khảo). Giới hạn 20 câu/giờ mỗi IP. Câu hỏi và câu trả lời lưu ở kind `nutrition-questions`, chuyên gia xem trong tab Dinh dưỡng.
- App: màn `NutritionScreen` (Trang chủ → thẻ "Hôm nay cho ăn bao nhiêu?" hoặc ô "Dinh dưỡng") có 4 mục: Tính lượng ăn (tự giảm theo nhiệt độ, oxy, bệnh, lột xác, mưa; tối đa giảm 70%, oxy < 3 mg/L thì ngưng), Ao của tôi (nhật ký cho ăn, cân mẫu, thu hoạch, FCR; lưu trên máy), Cẩm nang, Hỏi AI (có micro).
- Số liệu bảng gốc là mức tham khảo phổ biến; khách / chuyên gia nên rà lại cho đúng thức ăn họ dùng. Ốc chưa có bảng.
- Test: `test/nutrition.test.js` (máy chủ), `app/test/nutrition_test.dart` (22 bài, gồm bố cục 5 cỡ màn × 2 cỡ chữ).

## Bỏ Vercel, chạy máy chủ Node.js trên máy (2026-11-25)

- Khách không cần thử trên Vercel nữa. Máy chủ chạy trên máy bằng `npm run db` (MongoDB, dữ liệu trong `data/mongo`) và `npm run dev`; sau này đưa lên VPS ở Việt Nam. Xem `docs/API.md`.
- Bỏ mọi phần dành riêng cho Vercel (biến `VERCEL`, Upstash, lưu tạm `/tmp`). Redis chỉ còn làm nguồn cho `scripts/migrate-to-mongo.js` nếu cần lấy dữ liệu cũ trên Vercel về.
- Ảnh tải lên qua `src/images.js` (sharp): kiểm tra đúng là ảnh, xoay đúng chiều, bỏ EXIF/GPS, tối đa 1600 px JPEG; bản 1024 px chỉ để gửi Gemini (tiết kiệm hạn mức). Ảnh lưu trên ổ đĩa, chia thư mục con theo 2 ký tự đầu tên file.
- Bản trên Vercel vẫn đang chạy mã cũ (chưa xoá dự án). App vẫn mặc định trỏ tới địa chỉ Vercel cho tới khi có tên miền riêng.

## Tối ưu Gemini miễn phí (2026-11-25)

- `src/ai-gate.js`: mọi lần gọi AI đi qua cổng: tối đa 2 lần cùng lúc, 10 lần/phút (đổi bằng `AI_CONCURRENCY`, `AI_RPM`), xếp hàng tối đa 45 giây. Gemini báo hết lượt (429, cả model dự phòng) thì tạm ngưng 1 phút (30 phút nếu hết hạn mức ngày); trong lúc ngưng, chẩn đoán trả kết quả theo mô tả kèm thông báo "AI đang quá tải" (app đã có sẵn), hỏi dinh dưỡng báo bận ngay.
- Lời nhắc chẩn đoán chỉ gồm bệnh (và kinh nghiệm kỹ thuật viên) của loài người nuôi chọn; "Đối tượng khác" thì gửi cả thư viện.
- Hỏi dinh dưỡng có bộ đệm 30 ngày (kind `ai-cache`, MongoDB tự xoá khi hết hạn); chuyên gia sửa cẩm nang hay bảng khẩu phần thì bộ đệm tự bỏ câu cũ. Thử thật: lần đầu 5,9 giây, lần sau 0,008 giây.
- Thống kê lượt dùng theo ngày (kind `ai-usage`), xem ở tab "Kho dữ liệu AI" trong trang quản trị và `GET /api/admin/ai-usage`.
- Lưu ý: gói Gemini miễn phí có thể dùng dữ liệu gửi lên (kể cả ảnh) để cải thiện sản phẩm của Google; nên báo khách và cân nhắc gói trả phí khi đông người dùng.

## Bộ cài VPS (2026-11-25)

- `Dockerfile` + `deploy/docker-compose.yml`: máy chủ Node (2 tiến trình qua `cluster.js`, module cluster có sẵn của Node), MongoDB 7 (tài khoản riêng cho app, chỉ đọc/ghi CSDL của app), Caddy (HTTPS tự động, nén, trả thẳng ảnh minh hoạ công khai từ ổ đĩa). Chỉ Caddy mở cổng 80/443.
- `deploy/.env.example`, `deploy/backup.sh` (sao lưu MongoDB + ảnh mỗi đêm, giữ 14 bản), hướng dẫn từng lệnh ở `docs/DEPLOY-VPS.md`.
- Đã chạy thử cả bộ trong Docker trên máy (Colima): HTTPS, chuyển http→https, nén catalog 30,7 KB → 9,5 KB, chẩn đoán có ảnh, Caddy trả ảnh minh hoạ, ảnh khách bị chặn khi chưa đăng nhập, sao lưu, khởi động lại giữ dữ liệu, khôi phục từ bản sao.
- Sửa: giới hạn hỏi AI theo IP dùng `req.ip` (TRUST_PROXY=1 sau Caddy) thay vì đọc thẳng header X-Forwarded-For (người dùng tự gửi được để lách).

## Đo tải, khoá đăng nhập dùng chung, app nhớ catalog (2026-11-25)

- Đo tải trên Mac Intel 8 GB (2 tiến trình + MongoDB): catalog 2.653 yêu cầu/giây (trễ 18 ms), kiểm tra đăng nhập 2.087/giây, "Ảnh của tôi" 1.298/giây, chẩn đoán kèm ảnh 20 KB khoảng 12 ca/giây (AI demo), không lỗi. Chỗ nghẽn thật là hạn mức Gemini miễn phí.
- Khoá đăng nhập sai (5 lần → 10 phút) lưu trong kho (kind `login-fails`, id là mã băm số điện thoại, tự xoá sau 1 giờ) nên mọi tiến trình dùng chung.
- App lưu bản catalog tải được gần nhất (`catalog.cache` trong SharedPreferences): mất mạng vẫn mở được thư viện, bảng khẩu phần, cẩm nang; có dải báo "đang dùng dữ liệu đã lưu" và nút Thử lại.
- Lưu ý khi chạy máy chủ thử trên máy: đặt `AQUORA_UPLOAD_DIR` riêng, nếu không ảnh thử ghi vào `data/uploads` của máy chủ chính.

## Đợt 1 trước khi phát hành (2026-11-25)

- **Xoá tài khoản trong app** (Tài khoản → Xoá tài khoản, cần mật khẩu): xoá tài khoản, phiên, ca gửi khi đăng nhập và ảnh; câu hỏi dinh dưỡng bỏ liên kết. `POST /api/me/delete`.
- **Chính sách quyền riêng tư** (`/chinh-sach-rieng-tu.html`) và **Điều khoản sử dụng** (`/dieu-khoan.html`), link ở chân trang web, màn Tài khoản và màn Đăng ký. Nội dung viết đúng theo những gì hệ thống làm (kể cả gửi ảnh tới Google Gemini gói miễn phí) nhưng **cần khách / người có chuyên môn pháp lý duyệt**, và bổ sung tên doanh nghiệp, địa chỉ, liên hệ chính thức.
- **Quên mật khẩu (người nuôi)**: nút "Quên mật khẩu?" mở yêu cầu chuyên gia gọi lại; chuyên gia xác minh qua điện thoại rồi đặt mật khẩu tạm ở trang quản trị (tab Khách hàng → "Người nuôi quên mật khẩu"); người nuôi đăng nhập bằng mật khẩu tạm thì bắt buộc đổi mật khẩu mới. Có thêm "Đổi mật khẩu" trong màn Tài khoản.

## Đợt 2: đồng bộ và trạng thái yêu cầu chuyên gia (2026-11-25)

- **Đồng bộ ao, nhật ký cho ăn, lịch sử** lên tài khoản (`SyncModel` trong app, `src/user-data.js` + `/api/me/sync` ở máy chủ). Tự đồng bộ khi đăng nhập, mở app, và 3 giây sau mỗi thay đổi. Gộp: ao lấy bản sửa mới hơn, nhật ký cho ăn và lịch sử gộp theo mã từng mục, có dấu xoá. Máy giữ dữ liệu của tài khoản khác thì xoá trên máy trước khi đồng bộ (không trộn). Chưa đăng nhập thì vẫn chỉ lưu trên máy.
- **"Ảnh của tôi"** hiện cả yêu cầu chuyên gia, trạng thái xử lý và lời nhắn của chuyên gia (ô "Nhắn người nuôi" trong trang quản trị, chỉ hiện với ca của người đã đăng nhập).
- Test tích hợp 14/14 trên iOS Simulator với máy chủ thử riêng (`aquora-e2e`, thư mục ảnh riêng, đã xoá sau khi chạy).

## Đợt 3: chẩn đoán chính xác hơn (2026-11-25)

- **1–4 ảnh mỗi ca** (`MultiImagePickerField`; máy chủ nhận trường `images`, vẫn nhận `image` của app cũ). Ca lưu `images` + `image` (ảnh đầu, cho kho dữ liệu). AI nhận mọi ảnh trong một lần gọi.
- **Gắn ca với ao**: màn Chẩn đoán chọn ao → tự điền loài và tóm tắt ao (`pondSummary`: ngày nuôi, mật độ, cỡ con, lượng ăn 3 ngày, nước đo trong 7 ngày). Màn Nước ao có "Lưu vào ao"; nhật ký nước (`Pond.water`) đồng bộ lên tài khoản.
- **Hàng chờ khi mất mạng** (`lib/state/pending.dart`, thêm thư viện `path_provider`): lỗi mạng khi gửi → lưu ca + ảnh vào thư mục app, tự gửi lại mỗi phút / khi mở app, kết quả vào Lịch sử. `clientRef` giúp máy chủ không tạo ca trùng khi gửi lặp.
- Lỗi đã sửa: gộp đồng bộ bỏ qua giới hạn khi ao chỉ có ở một máy; gửi quá 4 ảnh báo sai "vượt 4 MB".
- Test: máy chủ 106/106, app 217/217, tích hợp 14/14.

## Đợt 4: nhắc việc, chia sẻ, biểu đồ (2026-11-25)

- **Nhắc việc trên máy** (`lib/state/reminders.dart`, `RemindersScreen`; thư viện flutter_local_notifications + timezone): giờ cho ăn (tối đa 6 cữ), đo nước mỗi ngày, cân mẫu mỗi tuần; giờ Việt Nam; chế độ không cần giờ chính xác (không xin quyền báo thức chính xác). Chỉ Android/iOS (Windows không lặp lịch được, app ghi rõ).
  - Android: bật desugaring, `compileSdk = 37`, **AGP 9.1.1** (bản 9.1.0 không nhận gói SDK tên `android-37.0`), thêm quyền POST_NOTIFICATIONS, RECEIVE_BOOT_COMPLETED và 2 receiver trong AndroidManifest.
- **Chia sẻ kết quả** (share_plus, `lib/ui/share.dart`): nút chia sẻ ở kết quả chẩn đoán và đánh giá nước, kèm ảnh.
- **Biểu đồ trong chi tiết ao** (`lib/ui/charts.dart`, vẽ bằng CustomPainter): lượng ăn 14 ngày, tăng trưởng (nhật ký cân mẫu `Pond.weights`, đồng bộ lên tài khoản), chỉ số nước có tô vùng tối ưu.
- Chưa làm (cần dịch vụ ngoài): gợi ý theo thời tiết; thông báo từ máy chủ (Firebase + Apple Developer).
- Test: máy chủ 107/107, app 229/229, tích hợp iOS 14/14, build APK release thành công.
