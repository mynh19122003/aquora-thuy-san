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
