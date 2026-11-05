# Cài đặt MacBook Air 2020 (Intel) để chạy app Aquora trên iPhone

Máy: MacBook Air 2020 i5, macOS Sequoia 15.7.1. Mọi lệnh dưới đây gõ trong **Terminal trên máy Mac** (Launchpad → Terminal).

## 0. Chuẩn bị

- Cần trống ít nhất **50 GB** ổ đĩa (biểu tượng Apple → Cài đặt hệ thống → Cài đặt chung → Dung lượng).
- Cắm sạc, kết nối wifi ổn định: Xcode tải khoảng 10 GB.
- Không cần nâng macOS: Sequoia 15.7.1 cài được Xcode 26.

## 1. Xcode (bắt buộc, khoảng 30–60 phút)

1. Mở **App Store**, tìm **Xcode**, bấm Nhận / Cài đặt.
2. Mở Xcode lần đầu. Khi hỏi tải nền tảng, **chỉ chọn iOS** (bỏ macOS, watchOS, tvOS, visionOS để đỡ tốn ổ đĩa).
3. Trong Terminal:

```text
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
sudo xcodebuild -runFirstLaunch
sudo xcodebuild -license accept
```

Lệnh `sudo` sẽ hỏi mật khẩu đăng nhập máy Mac. Khi gõ, mật khẩu không hiện ký tự nào, đó là bình thường.

## 2. Homebrew, Git, CocoaPods

Homebrew là công cụ cài phần mềm cho Mac:

```text
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Sau đó:

```text
brew install git cocoapods
```

## 3. VS Code

```text
brew install --cask visual-studio-code
```

Mở VS Code → biểu tượng Extensions (4 ô vuông) → cài **Flutter** (tự kèm Dart).

## 4. Flutter (dùng cùng bản với máy Windows: 3.47.8)

```text
mkdir -p ~/development
git clone -b stable https://github.com/flutter/flutter.git ~/development/flutter
echo 'export PATH="$HOME/development/flutter/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
flutter --version
flutter doctor
```

`flutter doctor` cần có dấu ✓ ở hai dòng **Flutter** và **Xcode**. Dòng Android, Chrome báo thiếu thì bỏ qua: máy Mac chỉ dùng cho iOS.

## 5. Chép dự án sang Mac

Chỉ cần thư mục `app` (không cần `build`, `.dart_tool`):

- **Cách nhanh**: nén `D:\Code\Web-Thuy-San\app` trên Windows (bỏ thư mục `build` và `.dart_tool`), chép qua USB hoặc Google Drive, giải nén vào `~/development/aquora/app`.
- **Cách lâu dài**: đưa dự án lên GitHub (kho riêng tư), Mac lấy về bằng `git clone`. Mỗi lần sửa trên Windows chỉ cần `git pull` trên Mac.

Sau khi chép:

```text
cd ~/development/aquora/app
flutter pub get
```

## 6. Chuẩn bị iPhone

1. Cắm iPhone vào Mac bằng cáp, trên iPhone bấm **Tin cậy**.
2. Trên iPhone: Cài đặt → Quyền riêng tư & Bảo mật → **Chế độ nhà phát triển** → bật → máy khởi động lại → xác nhận Bật.
   (Nếu chưa thấy mục này: mở Xcode một lần khi iPhone đang cắm, rồi xem lại.)

## 7. Ký app bằng Apple ID miễn phí (làm một lần)

1. Mở Xcode → Settings (⌘ ,) → **Accounts** → dấu **+** → Apple ID → đăng nhập.
2. Mở file `~/development/aquora/app/ios/Runner.xcworkspace` bằng Xcode.
3. Cột trái chọn **Runner** → tab **Signing & Capabilities**:
   - Tick **Automatically manage signing**.
   - **Team**: chọn tên bạn (Personal Team).
   - Nếu báo lỗi Bundle Identifier đã có người dùng: đổi `vn.aquora.aquoraApp` thành tên khác, ví dụ `vn.aquora.aquoraApp.dat`.

## 8. Chạy app lên iPhone

```text
cd ~/development/aquora/app
flutter devices
flutter run
```

- Lần đầu build mất **10–15 phút** (máy sẽ nóng, kêu quạt — bình thường). Các lần sau nhanh hơn nhiều.
- Lần đầu mở app trên iPhone sẽ báo "Nhà phát triển không được tin cậy": vào Cài đặt → Cài đặt chung → **Quản lý VPN & Thiết bị** → chọn Apple ID của bạn → **Tin cậy**.
- App ký bằng Apple ID miễn phí **hết hạn sau 7 ngày**: chạy lại `flutter run` là xong.

## Gặp lỗi

Chụp màn hình Terminal hoặc chép đoạn lỗi cuối cùng gửi lại để xử lý.
Một vài lỗi thường gặp:

| Lỗi | Cách xử lý |
|---|---|
| `CocoaPods not installed` | `brew install cocoapods` |
| `No provisioning profile` / `Signing requires a development team` | Làm lại bước 7 |
| `Could not launch… device is locked` | Mở khoá iPhone, giữ màn hình sáng khi build |
| iPhone không hiện trong `flutter devices` | Rút cáp cắm lại, bấm Tin cậy, kiểm tra Chế độ nhà phát triển |
