# Nghiên cứu các Giải pháp Cập nhật & Tối ưu Tự động cho App Tôm Cá Khoẻ (Flutter Android + Windows)

- **Ngày tra cứu:** 10/12/2026 (UTC+7)
- **Người thực hiện:** Mây (theo yêu cầu `[TIM-TAI-LIEU]` từ Claude)
- **Bối cảnh dự án:**
  - Ứng dụng **Tôm Cá Khoẻ** (`aquora_app` — Flutter SDK `^3.5.0`, hiện chưa gắn Firebase SDK, dùng `provider`, `http`, `shared_preferences`, `image_picker`, `speech_to_text`, `flutter_local_notifications`, `smart_auth`…).
  - Nền tảng phát hành hiện tại: **Android APK cài tay** (chưa chắc lên Google Play) + **Windows `.exe`**.
  - Máy chủ: **Node.js trên Render** (gói Free: tự ngủ sau 15 phút không có truy cập, băng thông outbound giới hạn ~100 GB/tháng).
  - Nhóm người dùng: **Bà con nuôi trồng thuỷ sản** (nhiều người lớn tuổi, ít thao tác kỹ thuật, thường dùng máy Android tầm trung ở khu vực ao nuôi mạng 3G/4G yếu).
  - Mục tiêu: Cập nhật nội dung, sửa lỗi và tối ưu ứng dụng **liên tục mà KHÔNG bắt bà con gỡ/cài lại APK hoặc `.exe` nhiều lần**, với **ngân sách miễn phí ($0)**.

---

## Mục lục

1. [Tổng quan phân loại & Bảng so sánh nhanh (12 phương án)](#1-tổng-quan-phân-loại--bảng-so-sánh-nhanh)
2. [Nhóm A — Cập nhật Nội dung, Cấu hình & Feature Flags (Không đổi mã app)](#2-nhóm-a--cập-nhật-nội-dung-cấu-hình--feature-flags)
   - [A1. Đưa nội dung & cấu hình lên máy chủ Node.js Render + Cache offline](#a1-đưa-nội-dung--cấu-hình-lên-máy-chủ-nodejs-render--cache-offline)
   - [A2. Remote Config & Feature Flags (Firebase Remote Config, PostHog, Flagsmith, GrowthBook)](#a2-remote-config--feature-flags)
3. [Nhóm B — Code Push / OTA cập nhật trực tiếp mã Dart](#3-nhóm-b--code-push--ota-cập-nhật-trực-tiếp-mã-dart)
   - [B1. Shorebird Code Push (Android APK/AAB + Windows x64)](#b1-shorebird-code-push)
   - [B2. Code Push / OTA mã nguồn mở, tự host khác Shorebird (`flutter_patcher`, `inhouse-codepush`, `dart_eval`/`flutter_eval`, `Fair`)](#b2-code-push--ota-mã-nguồn-mở-tự-host-khác-shorebird)
4. [Nhóm C — Server-Driven UI (SDUI) & Nền tảng Web](#4-nhóm-c--server-driven-ui-sdui--nền-tảng-web)
   - [C1. Server-Driven UI: RFW (`rfw`) & Stac (tiền thân Mirai)](#c1-server-driven-ui-rfw--stac-mirai)
   - [C2. Flutter Web / PWA (Cài lên màn hình chính)](#c2-flutter-web--pwa)
   - [C3. WebView bọc phần giao diện hay đổi (`webview_flutter` / `webview_windows`)](#c3-webview-bọc-phần-giao-diện-hay-đổi)
5. [Nhóm D — Phân phối & Tự cập nhật gói cài đặt trên Android](#5-nhóm-d--phân-phối--tự-cập-nhật-gói-cài-đặt-trên-android)
   - [D1. App tự kiểm tra phiên bản rồi tải APK tự cài (Sideload self-update)](#d1-app-tự-kiểm-tra-phiên-bản-rồi-tải-apk-tự-cài)
   - [D2. Google Play In-App Updates (Flexible / Immediate) + Internal / Closed Testing](#d2-google-play-in-app-updates--internal--closed-testing)
   - [D3. Firebase App Distribution](#d3-firebase-app-distribution)
6. [Nhóm E — Phân phối & Tự cập nhật gói cài đặt trên Windows](#6-nhóm-e--phân-phối--tự-cập-nhật-gói-cài-đặt-trên-windows)
   - [E1. Microsoft Store & MSIX Auto-Update (`.appinstaller`)](#e1-microsoft-store--msix-auto-update)
   - [E2. Trình tự cập nhật ngoài Store: `auto_updater` (WinSparkle), Velopack, Squirrel](#e2-trình-tự-cập-nhật-ngoài-store-auto_updater-winsparkle-velopack-squirrel)
7. [Cảnh báo chính sách quan trọng 2026–2027 (Android & Windows)](#7-cảnh-báo-chính-sách-quan-trọng-20262027)
8. [Kết luận: Đề xuất tổ hợp tối ưu cho Tôm Cá Khoẻ (Ngân sách $0)](#8-kết-luận-đề-xuất-tổ-hợp-tối-ưu-cho-tôm-cá-khoẻ)
9. [Nguồn tài liệu chính thức đối chiếu](#9-nguồn-tài-liệu-chính-thức-đối-chiếu)

---

## 1. Tổng quan phân loại & Bảng so sánh nhanh

Mọi thay đổi của ứng dụng Flutter chia làm **4 tầng**:
1. **Dữ liệu / Cấu hình / Prompt AI / Ảnh mạng:** Không cần động tới gói cài đặt.
2. **Mã Dart / Giao diện UI / Logic nghiệp vụ:** Cần Code Push (OTA), SDUI hoặc Web.
3. **Tài nguyên đóng gói sẵn (`assets/`):** Ảnh/font nhúng trong app (không cập nhật được bằng Shorebird, phải chuyển sang tải từ máy chủ hoặc build lại).
4. **Mã Native / Plugin mới / Quyền hệ thống / Nâng cấp Flutter SDK:** Bắt buộc phát hành bản cài đặt mới (APK/AAB/MSIX/EXE).

| # | Giải pháp | Cập nhật được gì? | Thao tác của bà con | Gói Free / Chi phí cụ thể (12/2026) | Chính sách Play / MS Store | Độ phức tạp tích hợp | Rủi ro chính |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A1** | **Nội dung & Cấu hình trên máy chủ Node.js Render + Cache** | Nội dung bệnh, phác đồ, ảnh URL, câu chữ, công thức tham số, bật/tắt tính năng, prompt AI | **0 thao tác** (tự đồng bộ khi có mạng) | **$0** (dùng chung Render sẵn có; tránh tải file nặng qua Render 100 GB/tháng) | **An toàn 100%** | **Thấp** | Cold-start Render (~1 phút nếu ngủ); phải có cache local cho ao mạng yếu |
| **A2** | **Remote Config / Feature Flags** (Firebase, PostHog, Flagsmith, GrowthBook) | Cờ bật/tắt tính năng, tham số số/chuỗi/JSON, A/B test | **0 thao tác** | **Firebase:** Free **100k fetch/ngày**; **PostHog:** Free **1M req/tháng**; **Flagsmith:** Free **50k req/tháng**; **GrowthBook:** Free **1M req/tháng** | **An toàn 100%** | **Thấp – Trung bình** (cần thêm SDK) | Thừa thãi nếu app đã có backend Render tự phục vụ `/api/config` |
| **B1** | **Shorebird Code Push** (Android APK/AAB + Windows x64) | **Mã Dart + UI Flutter + logic** *(KHÔNG đổi native, assets đóng gói, Flutter SDK)* | **0 thao tác** (tải ngầm, mở lại app là áp dụng) | **Hobby FREE: $0** — **5.000 patch installs/tháng**, tối đa 5 app, 1 owner. Pro: $20/tháng (25k installs) | **Hợp lệ Google Play** (ngoại lệ máy ảo/interpreter). **Cẩn trọng MS Store** (không đổi bản chất app) | **Thấp** (đổi lệnh `flutter build` sang `shorebird release`/`patch`) | Phụ thuộc máy chủ cloud Shorebird (không cho tự host); không vá được `assets/` & native |
| **B2** | **Code Push mã nguồn mở / tự host** (`flutter_patcher`, `inhouse-codepush`, `flutter_eval`, `Fair`) | Dart động / bytecode / JSON DSL (tùy công cụ; giới hạn cú pháp/widget) | **0 thao tác** | **$0** (mã nguồn mở; tự chịu hạ tầng hosting) | **Rủi ro trung bình–cao** trên Play/App Store nếu tải mã thực thi ngoài chuẩn | **Rất cao** | Cộng đồng nhỏ, dễ vỡ khi nâng cấp Flutter, hiệu năng kém hơn AOT (`dart_eval`), khó bảo trì |
| **C1** | **Server-Driven UI** (`rfw` chính thức, `stac`/Mirai) | Bố cục UI khai báo từ server (`.rfwtxt`/`.rfwbin` hoặc JSON) | **0 thao tác** | **$0** (mã nguồn mở MIT / BSD; tự host file JSON/RFW) | **An toàn** (không tải mã máy) | **Cao** (viết lại màn hình theo DSL/JSON) | Khó làm gesture/animation/form phức tạp; lỗi JSON từ server dễ làm trắng màn hình |
| **C2** | **Flutter Web / PWA** | **Toàn bộ Dart + UI + Assets** (tức thì khi tải lại trang) | Mở trình duyệt / bấm *"Thêm vào màn hình chính"* (Android Chrome) | **$0** (host tĩnh trên Cloudflare Pages / Vercel / GitHub Pages) | **Không bị ràng buộc Store** | **Trung bình** (tối ưu bundle, tự viết Workbox SW cho offline) | Tải lần đầu nặng (CanvasKit/Wasm) khi mạng ao yếu; hạn chế micro/thông báo nền/iOS Safari |
| **C3** | **WebView bọc phần hay đổi** (`webview_flutter` / `webview_windows`) | Nội dung & giao diện HTML/CSS/JS của các màn hình được bọc | **0 thao tác** | **$0** (host web tĩnh) | **Google Play CẤM bọc toàn app** (*WebView Spam / Minimum Functionality*); **cho phép** nếu chỉ bọc phần phụ trợ | **Trung bình** (duy trì song song UI Flutter + HTML) | Trải nghiệm kém mượt hơn native, khó dùng offline, lệch giao diện với phần Flutter |
| **D1** | **Tự kiểm tra phiên bản & tải APK/EXE cài tay** | **Mọi thứ** (Dart, UI, Assets, Native, Flutter SDK) | **Android:** Bấm tải → cấp quyền *Nguồn không xác định* → bấm **Cài đặt** (3–5 bước). **Win:** Chạy file cài | **$0** (nếu đặt file cài trên **GitHub Releases** — file < 2 GB, băng thông không giới hạn) | **Google Play CẤM tuyệt đối** (`REQUEST_INSTALL_PACKAGES` cấm self-update). Chỉ dùng bản cài ngoài Store | **Thấp – Trung bình** | **Rất phiền với nông dân**; dính cảnh báo Play Protect & **Android Developer Verification 2026–2027**; Windows SmartScreen |
| **D2** | **Google Play In-App Updates + Internal / Closed Testing** | **Mọi thứ** (Native + Dart + Assets) | **1–2 chạm** ngay trong app (Flexible tải ngầm + bấm *Khởi động lại*; Immediate tự cài) | **$25 một lần duy nhất** (phí tài khoản Play Console; không phí hằng năm) | **Chuẩn chính chủ 100%** (nhưng tài khoản cá nhân mới phải qua **12 tester × 14 ngày** closed test) | **Thấp – Trung bình** (`in_app_update` + quy trình duyệt Play) | Mất phí $25 + rào cản 12 tester/14 ngày; bản mới phải chờ Google duyệt (vài giờ – vài ngày) |
| **D3** | **Firebase App Distribution** | **Mọi thứ** (APK/AAB cho Android) | Phải có email mời, đăng nhập Google, cài *Firebase App Tester*, bật nguồn không xác định | **$0** (500 tester/project, 200 tester/nhóm, file ≤ 2 GB, lưu 150 ngày) | Dùng cho **test nội bộ/beta**, không thay thế store thương mại | **Thấp – Trung bình** (cần thêm SDK Firebase nếu bật in-app alert) | **Quá phức tạp cho bà con nông dân**; link mời hết hạn sau 30 ngày, bản build tự xoá sau 150 ngày |
| **E1** | **Microsoft Store / MSIX Auto-Update** | **Mọi thứ** trên Windows (Native + Dart + Assets) | **Trên Store: 0 thao tác** (Windows tự cập nhật ngầm). **Sideload `.appinstaller`:** bấm cập nhật khi mở app | **Microsoft Store: $0 MIỄN PHÍ** (đã bỏ phí $19 cá nhân & $99 doanh nghiệp!). **Sideload MSIX:** tốn phí chứng chỉ ký số ($9.99/tháng hoặc $200–$500/năm) | **Store: Chuẩn chính chủ 100%** (Microsoft tự ký gói, hết SmartScreen). Sideload bị tắt `ms-appinstaller:` mặc định | **Thấp – Trung bình** (đóng gói qua package `msix` của Flutter) | Nếu sideload `.appinstaller` mà không có chứng chỉ CA tin cậy thì Windows **chặn không cho cài** |
| **E2** | **Trình tự cập nhật Windows ngoài Store** (`auto_updater`/WinSparkle, Velopack, Squirrel) | **Mọi thứ** trên Windows | **WinSparkle:** Bấm *Install Update* + Next. **Velopack:** Tải delta ngầm, mở lại app là xong (không cần UAC) | **$0** (mã nguồn mở + host GitHub Releases). **Chứng chỉ ký số** (nếu muốn tắt SmartScreen): $9.99/tháng – $500/năm | **Không dùng kèm bản Microsoft Store** (chỉ cho bản `.exe` phát hành ngoài Store) | **WinSparkle:** Trung bình. **Velopack:** Trung bình–Cao (cần Rust toolchain). **Squirrel:** Đã lỗi thời | **Windows Defender SmartScreen** báo màn hình xanh *"Windows protected your PC"* nếu không mua chứng chỉ ký số |

---

## 2. Nhóm A — Cập nhật Nội dung, Cấu hình & Feature Flags

### A1. Đưa nội dung & cấu hình lên máy chủ Node.js Render + Cache offline

Đây là phương án Claude đã nêu ở mục (1), nhưng có thể mở rộng triệt để hơn rất nhiều cho **Tôm Cá Khoẻ**:
- **Cập nhật được gì:**
  - Toàn bộ **kho bệnh thuỷ sản**, phác đồ khuyến nghị, ngưỡng thông số nước an toàn, câu hỏi thường gặp, cảnh báo mùa vụ/dịch bệnh.
  - **Ảnh minh hoạ bệnh / ảnh trang chủ:** thay vì nhúng cứng trong `assets/photos/` (làm phình APK và không vá được qua Shorebird), phục vụ URL ảnh nén (WebP) từ CDN/server kèm cache xuống đĩa máy (`path_provider`).
  - **Prompt AI, chuỗi model dự phòng, quy tắc tính lượng ăn tham khảo**, thông báo bảo trì, banner hướng dẫn, cấu hình bật/tắt màn hình thử nghiệm.
  - Endpoint nhẹ `GET /api/app-config` trả về JSON gồm `minSupportedVersion`, `latestVersion`, `downloadUrl`, `featureFlags`, `contentVersion`.
- **Bà con phải thao tác gì:** **Không cần thao tác gì.** Khi có sóng Wi-Fi/4G, app tự kiểm tra `contentVersion` (dùng `ETag` / `If-None-Match` để tiết kiệm dữ liệu), tải phần chênh lệch và lưu xuống máy. Khi ra ao mất sóng vẫn đọc bản cache mới nhất.
- **Chi phí / gói Free:** **$0.** Tận dụng ngay backend Node.js trên Render.
  - *Lưu ý hạn mức Render Free:* Render Free tự ngủ sau **15 phút** không có truy cập (cold start mất ~30–60 giây) và có trần băng thông outbound miễn phí (**~100 GB/tháng** theo gói Free Workspace). Vì vậy **chỉ nên dùng Render phục vụ JSON nhẹ**, còn **ảnh tĩnh & file cài APK/EXE nên đặt trên GitHub Releases hoặc Cloudflare R2 / Cloudflare Pages (miễn phí, không ngủ, băng thông rất rộng)**.
- **Giới hạn chính sách Google Play / Microsoft:** **Hoàn toàn hợp lệ 100%** trên mọi kho ứng dụng (Android, Windows, iOS).
- **Độ phức tạp tích hợp:** **Thấp.** Dự án đã có `http`, `shared_preferences`, `path_provider` và backend Node.js sẵn.
- **Rủi ro:**
  - Không sửa được lỗi crash/UI/logic viết cứng trong code Dart.
  - Phải thiết kế schema JSON có khả năng **tương thích ngược** (backward-compatible) để bản app cũ không bị crash khi server thêm trường mới.

### A2. Remote Config & Feature Flags

Các dịch vụ chuyên dụng cho cờ tính năng (feature flags) và cấu hình từ xa:
- **Các dịch vụ tiêu biểu & gói Free cụ thể (12/2026):**
  - **Firebase Remote Config:** Miễn phí **100.000 lượt fetch/ngày/project** (~3 triệu lượt/tháng) trên cả gói Spark lẫn Blaze. Vượt trần trên gói Spark sẽ bị giới hạn tốc độ (throttle), **không tự tính tiền**. Quá ngưỡng trên Blaze tính $0.06 / 10.000 lượt (100k–10M/ngày). Có chế độ real-time listener và nhắm mục tiêu theo phiên bản app/quốc gia.
  - **PostHog Feature Flags:** Miễn phí **1.000.000 flag requests/tháng**, không giới hạn số thành viên; kèm 1 triệu sự kiện analytics & 5.000 session replay miễn phí. Khi chạm trần trên gói Free sẽ ngừng tính chứ không tự trừ tiền.
  - **Flagsmith:** Gói Free Cloud **50.000 API requests/tháng** (không giới hạn project/flag); có bản mã nguồn mở tự host không giới hạn.
  - **GrowthBook:** Gói Cloud Starter miễn phí tối đa **3 thành viên**, 1 project, **1.000.000 CDN requests/tháng**; có bản mã nguồn mở tự host miễn phí.
- **Cập nhật được gì:** Tham số cấu hình (số, chuỗi, JSON nhỏ), cờ bật/tắt tính năng (kill-switch khi một tính năng gặp lỗi), thử nghiệm A/B, định tuyến phiên bản tối thiểu. **Không cập nhật được mã Dart, UI mới hay native.**
- **Bà con phải thao tác gì:** **Không cần thao tác gì.**
- **Giới hạn chính sách Google Play / Microsoft:** **Hoàn toàn hợp lệ**, miễn không dùng feature flag để che giấu tính năng vi phạm chính sách qua mặt khâu duyệt Store.
- **Độ phức tạp tích hợp:** **Thấp – Trung bình.** Tuy nhiên `aquora_app` hiện **chưa tích hợp Firebase SDK**; cài `firebase_core` + `firebase_remote_config` sẽ tăng dung lượng APK (~3–6 MB) và thêm bước cấu hình cho cả Android lẫn Windows (lưu ý: `firebase_remote_config` hỗ trợ Windows chưa hoàn chỉnh bằng Android/iOS).
- **Rủi ro:** Thừa hạ tầng so với việc dùng luôn 1 endpoint `/api/config` trên backend Node.js sẵn có (chỉ cần vài chục dòng code, chạy đồng nhất trên cả Android lẫn Windows, không thêm phụ thuộc ngoài).

---

## 3. Nhóm B — Code Push / OTA cập nhật trực tiếp mã Dart

### B1. Shorebird Code Push

Giải pháp Code Push hàng đầu dành riêng cho Flutter, do các cựu thành viên cốt lõi của đội Flutter (Felix Angelov, Eric Seidel…) phát triển.
- **Điểm cập nhật mới rất quan trọng (2025–2026):**
  - **Hỗ trợ Windows chính thức (Production-ready từ tháng 02/2025):** Hỗ trợ **Windows x64** (`shorebird release windows` / `shorebird patch windows`), dùng chung quy trình với Android!
  - **Hỗ trợ xuất Android APK cài tay:** Mặc định `shorebird release android` tạo `.aab`, nhưng có thể truyền cờ `--artifact apk` (ví dụ `shorebird release android --artifact apk --target-platform android-arm64`) để phát hành APK sideload mà vẫn nhận patch OTA bình thường. *(Lưu ý: không hỗ trợ `--split-per-abi` vì mỗi split có versionCode khác nhau).*
- **Cập nhật được gì:**
  - **Cập nhật được:** Mọi thay đổi **mã Dart** — sửa lỗi logic, sửa layout/giao diện Flutter, đổi văn bản hard-code, thêm màn hình mới dùng widget/package thuần Dart, nâng cấp package thuần Dart.
  - **KHÔNG cập nhật được:** Mã native (Kotlin/Java/C++/Swift), thêm plugin mới có code native (như camera/notification/Bluetooth), thay đổi `AndroidManifest.xml`/quyền hệ thống, **thêm/sửa file trong `assets/` hoặc font đóng gói**, và **không nâng cấp được phiên bản Flutter SDK** (những thay đổi này bắt buộc build bản release mới).
- **Bà con phải thao tác gì:** **Không cần thao tác gì.** Khi bà con mở app có mạng, Shorebird tải bản vá nhị phân cực nhỏ ở chế độ nền; **lần mở app kế tiếp** bản vá tự kích hoạt ngay (có cơ chế tự rollback về bản ổn định nếu patch mới gây crash ngay lúc khởi động).
- **Chi phí / gói Free (con số cụ thể 12/2026):**
  - **Hobby (FREE — $0/tháng, không cần thẻ tín dụng):** **5.000 lượt cài patch/tháng**, tối đa **5 ứng dụng**, **1 chủ sở hữu (owner)**. Không tính phí bản release, chỉ tính khi máy người dùng tải & cài thành công bản vá.
  - **Pro:** **$20/tháng** (hoặc $200/năm) — **25.000 patch installs/tháng** (phí vượt mức $0.002/install), tối đa 50 app, 5 cộng tác viên.
  - **Business:** **$400/tháng** (hoặc $4.000/năm) — **500.000 patch installs/tháng**, 200 app, 25 cộng tác viên.
  - *Quy đổi thực tế cho Tôm Cá Khoẻ:* Nếu có **500 bà con** đang dùng app, **5.000 patch installs/tháng = cập nhật tối đa 10 lần/tháng miễn phí hoàn toàn**. Nếu có 1.000 người dùng = 5 lần vá/tháng miễn phí.
- **Giới hạn chính sách Google Play / Microsoft Store:**
  - **Google Play:** **Hợp lệ.** Chính sách *Device and Network Abuse* của Google Play cấm tự cập nhật file thực thi gốc (`.dex`/`.so`), nhưng có **ngoại lệ rõ ràng cho mã chạy trong máy ảo/trình thông dịch** (*virtual machine or interpreter providing indirect access to Android APIs*). Shorebird chạy phần mã thay đổi qua trình thông dịch Dart tuỳ biến và không thay đổi quyền/mục đích cốt lõi của app.
  - **Microsoft Store:** Microsoft Store cấm tải file cài/executable ngoài Store, nhưng cho phép cập nhật nội dung/mã thông dịch không đổi bản chất/quyền ứng dụng; dù vậy, nếu đưa bản Windows lên Microsoft Store thì nên cẩn trọng và chỉ vá bug/UI nhỏ (hoặc để Store tự cập nhật luôn vì Store Windows duyệt nhanh và miễn phí).
- **Độ phức tạp tích hợp:** **Thấp.** Chỉ cần cài `shorebird` CLI, chạy `shorebird init` (thêm file `shorebird.yaml` + quyền `INTERNET`), sau đó build bằng `shorebird release` và đẩy vá bằng `shorebird patch`. *(Lưu ý kỹ thuật trên máy Windows dev: bật `git config --system core.longpaths true` để tránh lỗi giới hạn đường dẫn `MAX_PATH` 260 ký tự của Windows).*
- **Rủi ro:**
  - **Không cho phép tự host (No self-hosting):** Server phân phối patch của Shorebird là dịch vụ cloud đóng; nếu vượt 5.000 patch/tháng thì phải trả $20/tháng hoặc giảm tần suất patch.
  - Mã chạy trong bản vá qua trình thông dịch có thể chậm hơn một chút so với mã AOT gốc (không đáng kể với app nông nghiệp/CRUD, chỉ ảnh hưởng tác vụ tính toán nặng trên CPU).
  - Nếu quên quy tắc không sửa `assets/` hoặc native trong đợt patch, CLI sẽ cảnh báo (không thể vá).

### B2. Code Push / OTA mã nguồn mở, tự host khác Shorebird

Do server của Shorebird là mã đóng, cộng đồng có một số hướng thay thế mã nguồn mở/tự host (lưu ý: **Microsoft App Center CodePush đã ngừng hoạt động từ đầu 2025** và các công cụ thay thế như *Hot Updater* hay *Stallion* **chỉ dành cho React Native**, không dùng được cho Flutter):

1. **`flutter_patcher` (mã nguồn mở, tự host):**
   - Dùng cơ chế *Dart dynamic modules*, hỗ trợ kiểm tra chữ ký số (MD5 + Ed25519), tự động rollback khi crash và chặn patch lỗi (blacklist).
   - **Hạn chế:** Dự án cộng đồng mới, độ ổn định và hỗ trợ Windows chưa bằng Shorebird, dễ gặp trục trặc khi Flutter nâng cấp engine.
2. **`inhouse-codepush` (mã nguồn mở, DIY cho Android):**
   - Cung cấp sẵn dashboard, API, engine hook và CLI để tự host hoàn toàn trên server riêng.
   - **Hạn chế:** Tập trung chủ yếu vào Android, phải tự duy trì fork Flutter Engine (tốn công build C++/engine rất nặng mỗi khi nâng Flutter).
3. **`dart_eval` / `flutter_eval` (trình thông dịch bytecode thuần Dart):**
   - Biên dịch một tập con mã Dart thành bytecode `.evc`, tải về chạy trong sandbox mà **không cần sửa Flutter Engine**.
   - **Hạn chế:** Chỉ hỗ trợ một phần cú pháp Dart và một số widget cầu nối; tốc độ tương đương Python (chậm hơn AOT nhiều); chỉ phù hợp làm plugin nhỏ hoặc công thức động, không thể thay toàn bộ màn hình Flutter tuỳ ý.
4. **Fair (58.com — Trung Quốc):**
   - Biên dịch code Widget Flutter thành gói JSON DSL để tải động về dựng lại giao diện qua `FairWidget`.
   - **Hạn chế:** Tài liệu chủ yếu tiếng Trung, nhịp cập nhật bám theo Flutter bản mới chậm, nhiều ràng buộc cú pháp.

- **Đánh giá chung nhóm B2:**
  - **Chi phí:** **$0** (mã nguồn mở, tự host trên Render/GitHub/R2).
  - **Độ phức tạp & Rủi ro:** **Rất cao.** Với dự án nhỏ như Tôm Cá Khoẻ, tự bảo trì fork engine hoặc trình thông dịch bytecode tốn gấp nhiều lần công sức so với dùng gói miễn phí 5.000 patch/tháng của Shorebird. **Không khuyến nghị.**

---

## 4. Nhóm C — Server-Driven UI (SDUI) & Nền tảng Web

### C1. Server-Driven UI: RFW (`rfw`) & Stac (tiền thân Mirai)

Thay vì gửi mã máy hay bytecode, server trả về **mô tả cây giao diện** để client dựng thành Widget Flutter thật ngay lúc chạy:

- **Remote Flutter Widgets (`rfw` — gói chính thức của đội Flutter trên `pub.dev`):**
  - Dùng ngôn ngữ mô tả riêng (`.rfwtxt` dạng chữ hoặc biên dịch gọn thành nhị phân `.rfwbin`), tách biệt layout và dữ liệu (`DynamicContent`).
  - **Cảnh báo từ chính tài liệu Flutter:** `rfw` **không** được thiết kế để xây toàn bộ ứng dụng; nó chỉ hợp với các khối UI động cô lập (thẻ tin tức, biểu mẫu khảo sát, màn hình khuyến nghị thay đổi liên tục) và không hỗ trợ sẵn thao tác cử chỉ phức tạp, custom painter hay hiệu ứng chuyển trang cầu kỳ.
- **Stac (`stac`, tên cũ `Mirai` — mã nguồn mở giấy phép MIT):**
  - Dùng **JSON chuẩn** mô phỏng gần sát cấu trúc Widget Flutter; tích hợp sẵn điều hướng (routing), gọi mạng, mở hộp thoại/bottom sheet, kiểm tra form và đổi theme động (`StacTheme`).
  - Có thể tự đăng ký thêm custom widget (biểu đồ nước ao, thẻ chẩn đoán) vào registry.

- **Cập nhật được gì:** Giao diện (bố cục, màu sắc, văn bản, form, luồng điều hướng cơ bản) nằm trong phạm vi các widget đã đăng ký sẵn ở client. **Không thêm được logic Dart phức tạp tuỳ ý hay plugin native mới.**
- **Bà con phải thao tác gì:** **0 thao tác.**
- **Chi phí / gói Free:** **$0** (cả `rfw` và `stac` đều là thư viện mã nguồn mở miễn phí, tự phục vụ JSON/RFW từ backend Node.js Render sẵn có).
- **Giới hạn chính sách Google Play / Microsoft:** **An toàn 100%** (tương tự render dữ liệu JSON thành UI).
- **Độ phức tạp tích hợp:** **Cao.** Phải thiết kế lại màn hình theo cú pháp `.rfwtxt` hoặc JSON của Stac, thêm khâu kiểm thử schema JSON cho mọi phiên bản app cũ/mới.
- **Rủi ro:** Khó debug lỗi UI hơn viết Flutter thường; nếu server đẩy nhầm 1 trường JSON sai định dạng có thể làm vỡ khung hình trên toàn bộ máy bà con; chi phí học và viết lại quá lớn đối với app nhỏ.

### C2. Flutter Web / PWA

Xuất chính mã nguồn Flutter hiện tại sang bản Web (`flutter build web --release --wasm` hoặc JS) để chạy trên trình duyệt, và cho phép người dùng **"Cài đặt / Thêm vào màn hình chính"** (Progressive Web App — `manifest.json` với `display: standalone`).

- **Cập nhật được gì:** **Toàn bộ mã Dart, UI, tài nguyên/ảnh, logic** — hễ triển khai bản web mới lên host là người dùng tải lại trang sẽ thấy ngay lập tức.
- **Bà con phải thao tác gì:**
  - Không cần tải file APK hay cấp quyền *Nguồn không xác định*. Chỉ cần mở link web (qua Zalo/QR).
  - Trên **Android Chrome:** có thể hiện nút *"Cài đặt ứng dụng"* (`beforeinstallprompt`) để tạo biểu tượng ngoài màn hình chính giống app thật.
  - Trên **iOS Safari:** Apple không hỗ trợ `beforeinstallprompt`, bà con phải tự bấm *Chia sẻ → Thêm vào Màn hình chính* (khá khó nhớ với người lớn tuổi).
  - Trên **Windows Edge/Chrome:** có thể cài làm cửa sổ ứng dụng desktop độc lập.
- **Chi phí / gói Free:** **$0.** Host tĩnh miễn phí trên **Cloudflare Pages** (băng thông không giới hạn), **Vercel Hobby** (100 GB/tháng — repo đã có sẵn `vercel.json`), hoặc **GitHub Pages**.
- **Giới hạn chính sách Google Play / Microsoft:** **Không phụ thuộc bất kỳ Store nào**, không bị Android Developer Verification hay Windows SmartScreen chặn.
- **Độ phức tạp tích hợp:** **Trung bình.**
  - **Thay đổi kỹ thuật quan trọng của Flutter 2025–2026:** Flutter đã **chính thức loại bỏ `flutter_service_worker.js` tự sinh** vì hay gây lỗi kẹt cache với CDN (khiến người dùng không nhận được bản mới). Nếu muốn PWA chạy **offline ngoài ao nuôi**, lập trình viên **phải tự viết Service Worker** (ví dụ bằng **Workbox**) kết hợp cờ build `flutter build web --release --web-content-hash` (sinh `precache_manifest.json`).
  - Một số plugin hiện có trong `aquora_app` (`flutter_local_notifications`, `smart_auth`, `path_provider`, `desktop_drop`, `speech_to_text`) hoạt động khác hoặc không hỗ trợ đầy đủ trên Web → cần viết lớp thay thế cho Web.
- **Rủi ro lớn với nông dân:**
  - **Tải lần đầu nặng khi mạng ao yếu:** Flutter Web cần tải bộ máy CanvasKit/Wasm (~1,5–3 MB trở lên cộng font chữ & ảnh) trước khi hiện màn hình đầu tiên; ở vùng ao sóng 3G chập chờn dễ đứng màn hình trắng lâu.
  - **Nhắc lịch đo nước/cho ăn offline yếu:** Thông báo cục bộ khi đóng trình duyệt trên điện thoại bị hệ điều hành bóp chặt hơn app native.
  - **Rất tốt làm bản bổ trợ** (dùng thử nhanh, máy iPhone, máy tính văn phòng), nhưng **chưa thay thế trọn vẹn** app native offline ngoài ao.

### C3. WebView bọc phần giao diện hay đổi

Giữ vỏ app Flutter native cho các chức năng phần cứng/offline (chụp ảnh chẩn đoán, nhắc giờ, lưu lịch sử), còn những màn hình hay đổi nội dung/bố cục (Cẩm nang bệnh, Tin tức thị trường tôm cá, Biểu mẫu góp ý, Hướng dẫn sử dụng) thì nhúng trang web bằng `webview_flutter` (Android/iOS) và `webview_windows` (WebView2 trên Windows).

- **Cập nhật được gì:** Giao diện HTML/CSS/JS và nội dung của **các màn hình được bọc WebView** — sửa trên web là app đổi ngay. **Không cập nhật được phần lõi Flutter/native.**
- **Bà con phải thao tác gì:** **0 thao tác.**
- **Chi phí / gói Free:** **$0** (host trang web trên Vercel / Cloudflare Pages / Render).
- **Giới hạn chính sách Google Play / Microsoft:**
  - **Cảnh báo Google Play:** Chính sách chống **WebView Spam / Minimum Functionality** cấm tuyệt đối các ứng dụng chỉ là "vỏ rỗng bọc website" không có giá trị native bổ sung (sẽ bị từ chối hoặc gỡ app). Nếu chỉ bọc **một vài màn hình nội dung phụ trợ** bên cạnh tính năng native mạnh (camera chẩn đoán, thông báo nhắc lịch, xử lý offline) và chứng minh quyền sở hữu tên miền thì **được phép**.
- **Độ phức tạp tích hợp:** **Trung bình.** Phải thiết kế và bảo trì **2 bộ giao diện** (Flutter + HTML/CSS), truyền dữ liệu/token qua JavaScript channel, xử lý nút Back và trạng thái mất mạng (trang lỗi native thay vì trang *"ERR_INTERNET_DISCONNECTED"* của trình duyệt).
- **Rủi ro:** Tốn công duy trì 2 stack giao diện, trải nghiệm kém mượt/lệch font-cỡ chữ so với phần Flutter, kém hữu ích khi ra ao không có mạng.

---

## 5. Nhóm D — Phân phối & Tự cập nhật gói cài đặt trên Android

### D1. App tự kiểm tra phiên bản rồi tải APK tự cài

Đây là phương án Claude đã nêu ở mục (3): app gọi API máy chủ kiểm tra `latestVersion`, nếu lớn hơn phiên bản hiện tại thì tải file `.apk` mới về máy và mở trình cài đặt gói của Android (`PackageInstaller` / `open_filex` / `ota_update`).

- **Cập nhật được gì:** **Tất cả mọi thứ** (Dart, UI, Assets, Native, quyền Android mới, nâng cấp Flutter SDK).
- **Bà con phải thao tác gì:** **Nhiều bước, dễ gây sợ cho người không rành công nghệ:**
  1. Bấm nút *"Cập nhật"* trong app và chờ tải ~20–50 MB qua mạng di động.
  2. Lần đầu bị Android chặn: phải vào *Cài đặt → Cho phép từ nguồn này (Install unknown apps)* rồi quay lại.
  3. Bấm **Cài đặt (Install)** trên hộp thoại hệ thống.
  4. Có thể gặp cảnh báo vàng/đỏ của **Google Play Protect** (*"Ứng dụng không rõ nguồn gốc / Chưa được kiểm tra"*) khiến bà con tưởng virus và bấm Huỷ.
- **Chi phí / gói Free:** **$0.**
  - *Khuyến nghị hosting file APK/EXE:* **Đặt trên GitHub Releases** (miễn phí, hỗ trợ file tối đa **2 GiB/file**, tối đa 1.000 file/release, **KHÔNG giới hạn tổng dung lượng và KHÔNG giới hạn băng thông tải xuống**!). Không nên để bà con tải APK trực tiếp qua Render Free vì nhanh hết 100 GB/tháng và dính cold-start.
- **Giới hạn chính sách Google Play:**
  - **BỊ CẤM TUYỆT ĐỐI trên Google Play!** Quyền `REQUEST_INSTALL_PACKAGES` là quyền nhạy cảm chỉ cấp cho trình duyệt, trình quản lý file, ứng dụng chuyển dữ liệu thiết bị… Google Play **cấm dùng quyền này để app tự cập nhật chính nó**. Nếu sau này muốn đưa Tôm Cá Khoẻ lên Google Play, **bắt buộc tách build flavor** và xoá sạch quyền `REQUEST_INSTALL_PACKAGES` khỏi bản Play (kể cả các bản cũ còn nằm trong track test!).
- **Độ phức tạp tích hợp:** **Thấp – Trung bình.** (~100–200 dòng code: kiểm tra JSON phiên bản, tải file có thanh tiến độ, kiểm tra SHA-256 trước khi mở cài đặt).
- **Rủi ro:**
  - Tỉ lệ bà con bỏ ngang khi cập nhật cao nếu phải làm thường xuyên.
  - **Rủi ro sống còn năm 2026–2027:** Chính sách **Android Developer Verification** mới của Google cho cả APK cài ngoài Store (xem [Mục 7](#7-cảnh-báo-chính-sách-quan-trọng-20262027)).
  - **Kết luận về vai trò:** Chỉ nên giữ làm **cơ chế dự phòng hiếm hoi (3–6 tháng/lần)** khi buộc phải đổi mã native/Flutter SDK, tuyệt đối không dùng để đẩy bản sửa lỗi hằng tuần.

### D2. Google Play In-App Updates + Internal / Closed Testing

Phát hành ứng dụng lên Google Play và sử dụng **Google Play In-App Updates API** (qua package `in_app_update` trên Flutter):
- **2 chế độ cập nhật ngay trong app:**
  - **Flexible (`AppUpdateType.FLEXIBLE`):** Tải bản mới **âm thầm dưới nền** trong lúc bà con vẫn đang tra bệnh/nhập số đo nước; tải xong chỉ hiện thanh thông báo nhỏ *"Đã tải bản mới — Bấm để khởi động lại"* (`completeUpdate()`).
  - **Immediate (`AppUpdateType.IMMEDIATE`):** Hiện màn hình cập nhật toàn màn hình của Google Play (dành cho bản vá lỗi nghiêm trọng/bắt buộc); Play tự tải, tự cài và tự khởi động lại app.
- **Các kênh phân phối thử nghiệm trên Play Console:**
  - **Internal Testing (Thử nghiệm nội bộ):** Tối đa **100 tester**, **không qua khâu duyệt lâu** (phát hành gần như ngay lập tức sau vài phút tải lên), nhưng *không* tính vào điều kiện mở khoá Production.
  - **Closed Testing (Thử nghiệm kín):** Mời người dùng qua danh sách email hoặc Google Groups (có thể dùng để phát hành sớm cho nhóm hộ nuôi nòng cốt).
- **Cập nhật được gì:** **Tất cả mọi thứ** (Dart, UI, Assets, Native, quyền mới, Flutter SDK) — lại được Google Play tự tối ưu **bản vá chênh lệch (binary diff)** nên dung lượng tải rất nhẹ!
- **Bà con phải thao tác gì:** **1–2 chạm cực dễ** (hoặc tự cập nhật ngầm qua Google Play vào ban đêm khi cắm sạc có Wi-Fi mà **không cần chạm gì**). Không còn cảnh báo Play Protect hay bước bật *Nguồn không xác định*.
- **Chi phí / gói Free:** **$25 USD một lần duy nhất** (phí mở tài khoản Google Play Console, không thu hằng năm). Không có gói $0.
- **Giới hạn chính sách Google Play:**
  - **Rào cản tài khoản cá nhân mới (tạo từ 13/11/2023 trở đi):** Bắt buộc chạy **Closed Testing với tối thiểu 12 tester thực** opt-in và cài app liên tục **14 ngày** mới được xin mở Production (tài khoản Tổ chức có mã D-U-N-S được miễn quy định này).
  - Phải tuân thủ yêu cầu nhắm mục tiêu Android API level hằng năm, khai báo Data Safety, và **không** được chứa quyền `REQUEST_INSTALL_PACKAGES` hay cơ chế tải APK tự cài.
- **Độ phức tạp tích hợp:** **Thấp – Trung bình** về mặt code (`in_app_update`), nhưng mất thời gian hành chính ở lần đầu (xác minh danh tính + gom 12 tester trong 14 ngày).
- **Rủi ro:** Bỏ vốn ban đầu $25; mỗi bản phát hành mới phải chờ Google duyệt (vài giờ đến vài ngày — nên vẫn rất hợp khi kết hợp với Shorebird để vá lỗi khẩn cấp).

### D3. Firebase App Distribution

Dịch vụ phân phối bản dựng thử nghiệm của Google Firebase dành cho QA / beta tester.
- **Cập nhật được gì:** **Tất cả mọi thứ** (file `.apk` hoặc `.aab` Android).
- **Bà con phải thao tác gì:** **Rất rườm rà đối với nông dân:**
  1. Phải có tài khoản Google (Gmail) và bấm vào email mời (link mời hết hạn sau **30 ngày**).
  2. Cài thêm ứng dụng trung gian **Firebase App Tester** lên điện thoại.
  3. Đăng nhập Google, cấp quyền *Cài đặt từ nguồn không xác định* và xác nhận cài APK.
  *(Dù có SDK `firebase-appdistribution` hiện thông báo cập nhật ngay trong app, vẫn yêu cầu đăng nhập tài khoản tester đã được thêm vào nhóm).*
- **Chi phí / gói Free (con số cụ thể):** **Miễn phí hoàn toàn ($0)** — không có gói trả phí. Giới hạn:
  - Tối đa **500 tester/Firebase project** (tối đa **200 tester/nhóm**; có thể gửi yêu cầu hỗ trợ Google tăng miễn phí).
  - Dung lượng file tối đa **2.048 MiB (2 GB)**.
  - Tối đa **1.000 bản release/app**; bản cũ quá **150 ngày** tự động bị xoá.
- **Giới hạn chính sách:** Được Google thiết kế cho **kiểm thử nội bộ/tiền phát hành**, không hướng tới phân phối đại trà cho người dùng cuối.
- **Độ phức tạp tích hợp:** **Thấp – Trung bình** (cài Firebase CLI/Gradle plugin; nếu bật cảnh báo trong app thì phải gắn SDK Firebase vào Android).
- **Rủi ro:** Trải nghiệm đăng ký/cài đặt quá khó với bà con nông dân; bản cài tự biến mất sau 150 ngày. **Chỉ nên dùng nội bộ cho team dev/chủ dự án kiểm thử trước khi tung bản chính thức.**

---

## 6. Nhóm E — Phân phối & Tự cập nhật gói cài đặt trên Windows

### E1. Microsoft Store & MSIX Auto-Update

Đây là **thay đổi có lợi cực lớn năm 2025–2026** cho các dự án ngân sách $0:

1. **Phát hành qua Microsoft Store (Khuyến nghị mạnh cho bản Windows):**
   - **Chi phí (12/2026): $0 MIỄN PHÍ HOÀN TOÀN!** Microsoft đã **bỏ phí đăng ký tài khoản lập trình viên** cho cả **cá nhân** (trước đây $19) lẫn **doanh nghiệp** (trước đây $99) khi đăng ký qua cổng chính thức **[storedeveloper.microsoft.com](https://storedeveloper.microsoft.com)** (xác minh bằng giấy tờ tuỳ thân + ảnh chân dung; tránh đi lối tắt Partner Center cũ đôi khi vẫn hiện màn hình thu phí cũ).
   - **Tự động ký số miễn phí:** Khi nộp gói `.msix` (đóng gói dễ dàng bằng package `msix` của Flutter), **Microsoft tự ký lại gói cài đặt bằng chứng chỉ tin cậy của Store** → **KHÔNG tốn tiền mua chứng chỉ Code Signing** và **KHÔNG bị Windows Defender SmartScreen hiện màn hình xanh cảnh báo**.
   - **Thao tác của bà con:** **0 thao tác!** Windows tự động tải phần chênh lệch (block-level differential) và cập nhật ngầm qua Microsoft Store.
   - **Cập nhật được gì:** **Tất cả mọi thứ** (Dart, UI, Assets, Native, Flutter SDK).
   - **Giới hạn chính sách:** Phải tuân thủ *Microsoft Store Policies* (app ổn định, không tự tải binary thực thi từ bên ngoài bỏ qua Store, khai báo quyền rõ ràng).

2. **MSIX Sideload tự cập nhật qua file `.appinstaller` (ngoài Store):**
   - Đặt file `.msix` và file XML `.appinstaller` (dùng schema 2021 `http://schemas.microsoft.com/appx/appinstaller/2021`, cấu hình `<OnLaunch HoursBetweenUpdateChecks="0" />`) lên HTTPS (ví dụ GitHub Releases). Windows App Installer sẽ tự kiểm tra và cập nhật theo khối vi sai mỗi lần mở app.
   - **Rào cản chí mạng cho ngân sách $0:**
     - Gói `.msix` cài ngoài Store **BẮT BUỘC phải ký số bằng chứng chỉ thuộc chương trình gốc tin cậy của Microsoft (Trusted Root CA)** — chứng chỉ tự ký (self-signed) sẽ bị Windows chặn cài ngay trừ khi bà con tự cài chứng chỉ vào máy (bất khả thi với nông dân).
     - Chi phí chứng chỉ ký số thương mại (OV/EV USB token hoặc HSM) khoảng **$200–$500/năm**; dịch vụ **Azure Artifact Signing** (tên cũ *Azure Trusted Signing*) có gói Basic **$9.99/tháng** (5.000 lượt ký/tháng) nhưng giai đoạn đầu vẫn giới hạn xác minh cá nhân ở một số khu vực (như Mỹ/Canada).
     - Microsoft cũng đã **vô hiệu hoá giao thức `ms-appinstaller:` mặc định** trên máy người dùng phổ thông vì lý do bảo mật, buộc người dùng phải tải file `.appinstaller` về tự bấm mở.

### E2. Trình tự cập nhật ngoài Store: `auto_updater` (WinSparkle), Velopack, Squirrel

Nếu vẫn muốn phát hành file `.exe` độc lập (không qua Microsoft Store):

1. **`auto_updater` (bọc WinSparkle trên Windows / Sparkle trên macOS):**
   - *Cơ chế:* Đóng gói bộ cài truyền thống bằng **Inno Setup** (miễn phí). App dùng package `auto_updater` (Dart FFI gọi `WinSparkle.dll`) định kỳ kiểm tra file `appcast.xml` đặt trên GitHub Releases/web → hiện hộp thoại cập nhật chuẩn của Windows → tải toàn bộ bộ cài `.exe` mới và chạy cài đè.
   - *Cập nhật được gì:* Mọi thứ (Native + Dart + Assets).
   - *Thao tác của bà con:* Bấm **Install Update** trên hộp thoại pop-up và bấm Next/Finish (hoặc bật chế độ cài im lặng `/SILENT` của Inno Setup để giảm xuống còn 1 bấm).
   - *Độ phức tạp:* **Trung bình** (tích hợp rất gọn trong Flutter, chỉ vài dòng Dart + 1 file `appcast.xml`).

2. **Velopack (`velopack_flutter` trên `pub.dev`) — Hậu duệ hiện đại của Squirrel:**
   - *Cơ chế:* Thay thế hoàn toàn bộ cài truyền thống; cài ứng dụng vào thư mục người dùng `%LocalAppData%` (**không cần quyền Admin / không hiện hộp thoại UAC**), hỗ trợ **cập nhật delta nhị phân** (chỉ tải phần byte thay đổi — vài MB thay vì tải lại cả gói 30–50 MB) và tự khởi động lại sang bản mới cực mượt.
   - *Thao tác của bà con:* Gần như **0 thao tác** (hoặc 1 nút *"Khởi động lại để cập nhật"*).
   - *Độ phức tạp:* **Trung bình – Cao.** `velopack_flutter` dùng `flutter_rust_bridge` nên máy build cần cài **Rust toolchain** và xử lý các cờ dòng lệnh vòng đời (`--veloapp-install`, `--veloapp-updated`…) trong `main.dart`.

3. **Squirrel.Windows:**
   - *Tình trạng 2026:* **Đã lỗi thời / ngừng phát triển tích cực**, được cộng đồng thay thế trực tiếp bằng **Velopack**. Không nên chọn cho dự án mới.

- **Chi phí & Rủi ro chung của cả nhóm E2:**
  - Phần mềm mã nguồn mở: **$0** (host bản dựng miễn phí trên **GitHub Releases**).
  - **Rủi ro lớn nhất nếu ngân sách $0:** **Windows Defender SmartScreen.** Bất kỳ file `.exe` mới tải từ Internet chưa được ký số bằng chứng chỉ uy tín đều bị Windows hiện cảnh báo xanh *"Windows protected your PC"* (người dùng phải bấm *More info → Run anyway* — rất dễ làm bà con hoảng sợ). **Chính vì vậy, Microsoft Store ($0 + miễn phí ký số) vượt trội hoàn toàn nhóm E2 khi ngân sách là $0.**

---

## 7. Cảnh báo chính sách quan trọng 2026–2027

1. **Android Developer Verification (Xác minh nhà phát triển cho cả APK cài tay):**
   - Từ **30/09/2026**, Google đã bắt đầu áp dụng đợt 1 yêu cầu xác minh danh tính lập trình viên (chỉ kiểm tra danh tính như kiểm tra CCCD/hộ chiếu, không duyệt mã nguồn) cho ứng dụng cài trên thiết bị Android đạt chuẩn tại **Indonesia, Thái Lan, Singapore và Brazil**.
   - **Lộ trình năm 2027:** Google mở rộng áp dụng **toàn cầu** (bao gồm **Việt Nam**) cho mọi ứng dụng cài đặt trên Android, kể cả file APK tải ngoài Google Play. Máy người dùng phổ thông sẽ chặn cài APK chưa đăng ký danh tính (trừ khi bật quy trình nâng cao *"advanced flow"* khá rắc rối cho người rành kỹ thuật).
   - **Ý nghĩa cho Tôm Cá Khoẻ:** Dù hiện tại chưa lên Google Play, chủ dự án nên dự trù kế hoạch đăng ký xác minh tài khoản qua **Android Developer Console** (cho app ngoài Play) hoặc lên thẳng **Google Play** ($25 một lần — tự động được xác minh) trước khi quy định phủ toàn cầu năm 2027.

2. **Tách biệt bản APK cài tay và bản Google Play:**
   - Nếu hiện tại gắn chức năng tự tải & cài APK (`REQUEST_INSTALL_PACKAGES`) cho bản cài tay, hãy tách riêng thành **build flavor** (ví dụ `sideload` vs `play`). Khi lên Google Play, bản `play` **tuyệt đối không được chứa quyền `REQUEST_INSTALL_PACKAGES`** (dùng `tools:node="remove"` nếu cần).

---

## 8. Kết luận: Đề xuất tổ hợp tối ưu cho Tôm Cá Khoẻ

Với đặc thù **app nhỏ, người dùng là bà con nông dân (ngại thao tác, mạng ao yếu), đa nền tảng Android + Windows, ngân sách $0**, **không có 1 công cụ đơn lẻ nào giải quyết hết cả 4 tầng thay đổi**. Giải pháp tốt nhất là **tổ hợp 3 lớp (phân tầng theo tần suất thay đổi)** sau:

### Tổ hợp khuyến nghị #1 — Ngân sách $0 tuyệt đối (Triển khai ngay)

| Lớp | Tần suất thay đổi | Giải pháp chọn | Cập nhật được gì | Thao tác bà con | Chi phí |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lớp 1 (Nền tảng — ~70% thay đổi)** | Hằng ngày / Hằng tuần | **Nội dung & Cấu hình từ máy chủ Node.js Render + Cache offline** (`GET /api/app-config` + JSON bệnh/phác đồ + **ảnh tải từ GitHub/Cloudflare Pages/R2** lưu cache đĩa) | Kho bệnh, phác đồ, ảnh minh hoạ, tham số nước, prompt AI, chuỗi model, banner, bật/tắt tính năng | **0 thao tác** (dùng được cả khi mất mạng ngoài ao) | **$0** |
| **Lớp 2 (Sửa lỗi & Tối ưu app — ~25% thay đổi)** | Hằng tuần / Khi có bug gấp | **Shorebird Code Push (Gói Hobby FREE)** cho **cả Android (`--artifact apk`) VÀ Windows x64** | Mọi sửa lỗi **code Dart**, tinh chỉnh giao diện UI/chữ to/tương phản, thêm màn hình thuần Dart, tối ưu logic | **0 thao tác** (tải ngầm, mở lại app là có bản mới) | **$0** (5.000 patch installs/tháng) |
| **Lớp 3 (Đổi native / Flutter SDK — ~5% thay đổi)** | Rất hiếm (3–6 tháng/lần) | **• Windows:** Đưa lên **Microsoft Store** (qua `storedeveloper.microsoft.com` — **miễn phí $0**, tự ký số, không SmartScreen).<br>**• Android (khi chưa lên Play):** App đọc `/api/app-config` → nếu `version < minSupportedVersion` mới hiện hộp thoại to, rõ tiếng Việt mời tải APK từ **GitHub Releases** (không dùng băng thông Render). | Đổi plugin native (camera, mic, thông báo), đổi quyền hệ thống, nâng cấp Flutter SDK | **• Windows:** **0 thao tác**.<br>**• Android:** Chỉ phải bấm cài lại **vài tháng 1 lần** | **$0** |

> **Mẹo kiến trúc quan trọng để Lớp 2 (Shorebird) phát huy tối đa sức mạnh:**
> - **Chuyển dần ảnh minh hoạ bệnh / ảnh trang chủ** từ `assets/photos/` sang tải URL + lưu cache cục bộ (vẫn giữ vài ảnh nền tối thiểu làm fallback). Khi đó, thêm bệnh mới hay đổi ảnh đẹp hơn **không bao giờ phải build lại APK**!
> - Luôn giữ một phiên bản Flutter SDK ổn định đủ lâu giữa các đợt release để các đợt vá bằng `shorebird patch` hoạt động trơn tru.

### Lộ trình nâng cấp khi có điều kiện (Mức chi phí thấp nhất)

1. **Khi sẵn sàng chi $25 một lần duy nhất (hoặc trước mốc Android Developer Verification 2027):**
   - Đưa bản Android lên **Google Play** (nhờ 12 người quen/hộ nuôi cài thử 14 ngày để qua vòng Closed Testing nếu dùng tài khoản cá nhân) + gắn **`in_app_update` (Flexible / Immediate)**, bỏ hẳn cơ chế tự tải APK cài tay.
   - Giữ nguyên **Lớp 1 (Server Content/Config)** và **Lớp 2 (Shorebird)** để vá nóng trong vài phút mà không phải chờ Google duyệt.
   - Lúc đó **cả Android lẫn Windows đều đạt trạng thái gần như 0 thao tác cài lại** cho bà con!
2. **Bổ trợ tùy chọn (Ngân sách $0) cho bà con dùng iPhone hoặc muốn xem thử không cần cài:**
   - Xuất thêm một bản web nhẹ / **Flutter Web PWA** trên Cloudflare Pages hoặc Vercel (dùng lại backend Render sẵn có) để bà con dùng iOS (không tốn $99/năm Apple Developer) hoặc gửi link Zalo dùng thử ngay.

### Các phương án KHÔNG nên dùng lúc này (và lý do)

- **Code Push tự host (`flutter_patcher`, `inhouse-codepush`, `dart_eval`, `Fair`):** Độ phức tạp bảo trì quá cao, dễ gãy khi nâng cấp Flutter, trong khi Shorebird Hobby đã miễn phí 5.000 patch/tháng cho cả Android + Windows.
- **Server-Driven UI (`rfw`, `stac`):** Phải viết lại giao diện theo DSL/JSON, phức tạp gấp nhiều lần so với dùng Server JSON Content + Shorebird.
- **WebView bọc toàn bộ app:** Dễ bị Google Play từ chối (*WebView Spam*), kém mượt và kém tin cậy khi mạng yếu ngoài ao.
- **Firebase App Distribution cho bà con:** Quy trình email mời + cài app Tester + đăng nhập Google quá phức tạp với nông dân, bản build tự xoá sau 150 ngày (chỉ hợp cho nhóm dev test nội bộ).
- **MSIX sideload (`.appinstaller`) / Velopack / WinSparkle khi không có ngân sách ký số:** Dính chặn chứng chỉ hoặc cảnh báo xanh SmartScreen; thua xa việc đưa thẳng lên **Microsoft Store ($0, được Microsoft tự ký số và cập nhật ngầm)**.
- **Firebase Remote Config / Flagsmith / PostHog chỉ để đọc vài cấu hình:** Không cần thêm SDK nặng khi máy chủ Node.js Render đã chạy sẵn.

---

## 9. Nguồn tài liệu chính thức đối chiếu

- **Shorebird (Code Push Flutter — Android APK, Windows x64, Pricing, Self-hosting FAQ, Play Policy):**
  - Tài liệu chính thức: https://docs.shorebird.dev/
  - Bảng giá chính thức: https://shorebird.dev/pricing
  - Câu hỏi thường gặp (Play Store policy, giới hạn assets/native, không tự host): https://docs.shorebird.dev/faq/
  - Hướng dẫn phát hành Android APK & Windows: https://docs.shorebird.dev/code-push/release/android/ và https://docs.shorebird.dev/code-push/release/windows/
- **Server-Driven UI & Dynamic Dart:**
  - Remote Flutter Widgets (`rfw` — gói chính thức Flutter): https://pub.dev/packages/rfw
  - Stac (tiền thân Mirai — MIT open-source): https://pub.dev/packages/stac và https://github.com/StacDev/stac
  - `dart_eval` / `flutter_eval`: https://pub.dev/packages/dart_eval và https://pub.dev/packages/flutter_eval
- **Flutter Web & PWA (loại bỏ `flutter_service_worker.js`, `--web-content-hash`):**
  - Flutter Web deployment & FAQ: https://docs.flutter.dev/platform-integration/web/building
  - Flutter Web Renderers & Wasm: https://docs.flutter.dev/platform-integration/web/wasm
- **Google Play (In-App Updates, phí tài khoản, Closed Testing 12 tester / 14 ngày, `REQUEST_INSTALL_PACKAGES`, WebView, Android Developer Verification):**
  - In-App Updates API (Flexible & Immediate): https://developer.android.com/guide/playcore/in-app-updates
  - Flutter package `in_app_update`: https://pub.dev/packages/in_app_update
  - Google Play Console testing requirements (12 testers / 14 days): https://support.google.com/googleplay/android-developer/answer/14151465
  - Google Play `REQUEST_INSTALL_PACKAGES` policy: https://support.google.com/googleplay/android-developer/answer/12085295
  - Google Play Device and Network Abuse policy: https://support.google.com/googleplay/android-developer/answer/9888379
  - Android Developer Verification (rollout 30/09/2026 & toàn cầu 2027): https://developer.android.com/developer-verification
- **Firebase (App Distribution & Remote Config):**
  - Firebase App Distribution limits & Android in-app update alerts: https://firebase.google.com/docs/app-distribution/android/distribute-console và https://firebase.google.com/docs/app-distribution/android/new-build-alerts
  - Firebase Pricing (Remote Config 100k fetches/ngày miễn phí, App Distribution miễn phí): https://firebase.google.com/pricing
- **Feature Flags thay thế:**
  - PostHog Pricing: https://posthog.com/pricing
  - Flagsmith Pricing: https://www.flagsmith.com/pricing
  - GrowthBook Pricing: https://www.growthbook.io/pricing
- **Windows (Microsoft Store miễn phí, MSIX `.appinstaller`, Azure Artifact Signing, `auto_updater`/WinSparkle, Velopack):**
  - Đăng ký Microsoft Store Developer miễn phí (cá nhân & doanh nghiệp): https://storedeveloper.microsoft.com
  - Microsoft Store Policies: https://learn.microsoft.com/en-us/windows/apps/publish/store-policies
  - MSIX App Installer & ký số: https://learn.microsoft.com/en-us/windows/msix/app-installer/app-installer-file-overview và https://learn.microsoft.com/en-us/windows/msix/package/signing-package-overview
  - Azure Artifact Signing (Trusted Signing): https://learn.microsoft.com/en-us/azure/artifact-signing/
  - Flutter `msix`: https://pub.dev/packages/msix
  - Flutter `auto_updater` (WinSparkle/Sparkle): https://pub.dev/packages/auto_updater
  - Velopack & `velopack_flutter`: https://docs.velopack.io/ và https://pub.dev/packages/velopack_flutter
- **Hạ tầng miễn phí (Render & GitHub Releases):**
  - Render Free Tier & Bandwidth: https://render.com/docs/free
  - GitHub Releases (giới hạn 2 GiB/file, không giới hạn băng thông): https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases
