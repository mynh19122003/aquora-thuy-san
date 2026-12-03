# Tạo bộ cài Tôm Cá Khoẻ trên Windows

Dùng máy **Windows 10 hoặc 11, 64-bit (x64)** để tạo bộ cài. Bản thử mặc định dùng máy chủ Render tại `https://tomcakhoe.onrender.com`.

## 1. Cài công cụ một lần

1. Cài Git for Windows, giữ các lựa chọn mặc định. [Tải Git for Windows](https://git-scm.com/download/win)
2. Tải **Flutter 3.47.9 stable cho Windows x64**, đúng bản ghi trong bàn giao. Bản này đi kèm Dart 3.13.7 và đáp ứng mức tối thiểu trong `pubspec.lock`. Giải nén sao cho có thư mục `C:\src\flutter\bin`. Trong Start, tìm **Edit environment variables for your account**, mở **Path → Edit → New**, thêm `C:\src\flutter\bin`, rồi bấm **OK**. [Tải Flutter 3.47.9 x64](https://storage.googleapis.com/flutter_infra_release/releases/stable/windows/flutter_windows_3.47.9-stable.zip)
3. Cài **Visual Studio 2022 Community**. Trong Visual Studio Installer, chọn **Desktop development with C++** và giữ các thành phần mặc định, gồm MSVC, CMake, Windows SDK và thư viện Visual C++ Redistributable mà script cần. [Tải Visual Studio 2022 Community](https://aka.ms/vs/17/release/vs_community.exe) · [Thiết lập Windows cho Flutter](https://docs.flutter.dev/platform-integration/windows/setup)
4. Mở **Settings**, tìm **Developer Mode** và bật lên để Flutter tạo liên kết cho các thư viện. Trên Windows 11, mục này nằm trong **System → For developers** hoặc **System → Advanced → For developers**. Trên Windows 10, tìm trong **Update & Security → For developers**. [Hướng dẫn của Microsoft](https://learn.microsoft.com/en-us/windows/advanced-settings/developer-mode)

Đóng cửa sổ dòng lệnh đang mở, rồi mở **Windows PowerShell** mới từ Start. Kiểm tra phiên bản.

```powershell
flutter --version
```

```powershell
flutter doctor
```

Cần có dấu **✓** ở hai dòng **Windows Version** và **Visual Studio - develop Windows apps**. Có thể bỏ qua cảnh báo về Android hoặc trình duyệt khi chỉ tạo bộ cài Windows.

## 2. Lấy mã nguồn nhánh main

**Lần đầu:** lệnh sau tải mã vào `C:\src\aquora`. Nếu GitHub yêu cầu đăng nhập, dùng tài khoản đã được cấp quyền truy cập kho mã.

```powershell
git clone --branch main https://github.com/mynh19122003/aquora-thuy-san.git C:\src\aquora
```

**Các lần sau:** vào thư mục dự án, chuyển về `main` và lấy bản mới.

```powershell
Set-Location C:\src\aquora
```

```powershell
git switch main
```

```powershell
git pull --ff-only
```

Dùng khung Windows đã có trong kho mã. Bỏ qua script tạo khung cũ `app\setup.ps1`.

## 3. Tạo bộ cài bằng một lệnh

Vào thư mục `app` trong PowerShell.

```powershell
Set-Location C:\src\aquora\app
```

```powershell
powershell -ExecutionPolicy Bypass -File tool\package_windows.ps1
```

Dòng `1/4` phải hiện đúng địa chỉ máy chủ. Khi thấy dòng **Xong**, mở thư mục `C:\src\aquora\app\dist` và lấy file `TomCaKhoe-<phiên bản>-Windows.exe` vừa tạo. Với phiên bản hiện tại, tên file là `TomCaKhoe-1.0.1-Windows.exe`.

Nếu chuyển máy chủ, thay địa chỉ mẫu sau bằng địa chỉ HTTPS được cung cấp và chạy lệnh này thay cho lệnh trên.

```powershell
powershell -ExecutionPolicy Bypass -File tool\package_windows.ps1 -ApiBase https://vi-du.example
```

Địa chỉ `localhost` hoặc IP trỏ về chính máy build cần thêm `-Local`. Chỉ dùng tuỳ chọn đó để thử trên máy đang chạy máy chủ cục bộ.

**Nếu đã cài bản Aquora cũ:** trước khi cài bản mới, mở **Settings → Apps → Installed apps** (Windows 10 là **Apps & features**), tìm **Aquora** và chọn **Uninstall**. Kiểm tra lối tắt **Aquora** đã biến mất ở Desktop và Start. Nếu còn lối tắt ghim trên Start, bỏ ghim rồi chạy bộ cài mới. Ứng dụng mới cài vào `%LOCALAPPDATA%\Programs\TomCaKhoe`.

## 4. Thử nhanh trước khi gửi

Dùng máy chủ Render và dữ liệu thử. Với đăng ký, dùng số thử chưa có tài khoản trong `OTP_DEMO_PHONES` khi máy chủ bật `OTP_PROVIDER=demo`. Xem [cách chuẩn bị OTP thử](HUONG-DAN-CODEX-RENDER.md#7-đăng-ký-tài-khoản-khi-chưa-có-dịch-vụ-gửi-otp).

| # | Làm trên Windows | Kết quả cần thấy | Đạt/Hỏng |
|---|---|---|---|
| 1 | Mở file cài `.exe`. Xem cửa sổ cài và lối tắt Desktop, Start. | Hiện đúng dấu **Tôm Cá Khoẻ** và logo mới. | |
| 2 | Mở app từ lối tắt và vào Trang chủ. | Tải được danh mục. Khi Render đã thức, không có dải **Chưa kết nối được máy chủ**. | |
| 3 | Đăng ký bằng số thử. Kiểm tra ô điện thoại có sẵn `+84`. | Mã thử tự điền đủ 6 ô sau khoảng một giây và vào tài khoản. Để thử dán riêng, dùng một mã hợp lệ được cung cấp thủ công, bấm vào ô OTP rồi nhấn **Ctrl+V**. Cả 6 ô phải hiện đủ số. | |
| 4 | Đăng xuất, đăng nhập lại bằng mật khẩu, rồi đóng và mở app. | Đăng nhập thành công và phiên còn sau khi mở lại. | |
| 5 | Vào **Chẩn đoán**, dùng **Chọn ảnh từ máy** và kéo thêm một ảnh từ File Explorer vào vùng nhận ảnh. Gửi ca thử. | Cả hai ảnh có xem trước, app nhận kết quả. Trên Windows nhập triệu chứng bằng bàn phím. | |
| 6 | Vào **Nước ao**, chọn loài, nhập vài chỉ số như pH và oxy. | Có đánh giá và hướng dẫn tương ứng. | |
| 7 | Vào **Dinh dưỡng**, tạo một ao thử và tính lượng thức ăn. | Ao được lưu và hiện lượng ăn tính được. | |
| 8 | Phóng cửa sổ lên ít nhất 1280×800 rồi thu nhỏ lại. | Nội dung căn giữa ở cửa sổ rộng, đọc và cuộn được, không tràn nút hoặc chữ. | |
| 9 | Mở sẵn app, ngắt mạng rồi gửi một ca thử có ảnh. Bật lại mạng, giữ app mở và chờ. | App lưu ca chờ gửi, sau đó tự gửi và đưa kết quả vào lịch sử. | |
| 10 | Vào **Settings → Apps**, tìm **Tôm Cá Khoẻ** và chọn **Uninstall**. | Mục trong Apps, lối tắt Desktop/Start và thư mục `%LOCALAPPDATA%\Programs\TomCaKhoe` biến mất. | |

Nếu mục 3 tự điền quá nhanh để thử dán tay, có thể làm bước dán ở môi trường cấp OTP thủ công. Chế độ OTP thử trên Windows tự điền ngay trong màn hình, không có thông báo hệ điều hành.

## 5. Gửi cho người thử

Gửi đúng file `TomCaKhoe-<phiên bản>-Windows.exe` trong `dist` sau khi thử xong. Người thử chỉ cần bộ cài. File chưa ký số nên SmartScreen có thể hiện **Windows protected your PC**. Nếu đúng là file do chủ dự án gửi, chọn **More info → Run anyway**.

## 6. Lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| PowerShell báo không thấy `flutter` hoặc `git` | Kiểm tra đã cài công cụ và thêm `C:\src\flutter\bin` vào **Path**. Mở PowerShell mới. |
| Flutter báo thiếu Visual Studio, C++ hoặc script báo thiếu VC Redist | Mở **Visual Studio Installer → Modify**, bật **Desktop development with C++**. Kiểm tra MSVC, CMake, Windows SDK và Visual C++ Redistributable rồi chạy lại `flutter doctor`. |
| Báo **Building with plugins requires symlink support** | Bật **Developer Mode** theo mục 1 rồi mở lại PowerShell. |
| Lỗi đường dẫn, CMake không tìm thấy file | Đặt dự án ở `C:\src\aquora` và Flutter ở `C:\src\flutter`. Dùng đường dẫn ngắn, không dấu tiếng Việt và không có khoảng trắng. |
| `flutter pub get` báo timeout, lỗi mạng hoặc chứng chỉ | Kiểm tra mở được `https://pub.dev` bằng trình duyệt, thử lại khi mạng ổn định. Nếu dùng mạng cơ quan, nhờ IT kiểm tra proxy hoặc chứng chỉ trước khi chạy lại lệnh tạo bộ cài. |
| Cài đè báo file đang được sử dụng | Đóng app rồi chạy lại bộ cài. Với bản **Aquora** cũ, gỡ trước theo mục 3. |
| SmartScreen hoặc phần mềm chống virus chặn file | Với cảnh báo SmartScreen, xem mục 5. Nếu file bị cách ly, kiểm tra nguồn gửi và liên hệ người quản lý máy để xác nhận file. |
| Mở app báo chưa kết nối | Kiểm tra địa chỉ ở dòng `1/4` khi build. Nếu Render đang ngủ, chờ máy chủ thức rồi bấm **Thử lại**. |

## 7. Tương thích thư viện

Kết quả dưới đây dựa trên phiên bản khoá trong `app/pubspec.lock`, mã nguồn thư viện và cách app gọi chúng. Cần kiểm thử bộ cài và các chức năng trên máy Windows.

| Thư viện | Kết luận cho Windows |
|---|---|
| `smart_auth` | Chỉ Android. App kiểm tra nền tảng trước khi gọi đọc SMS. OTP demo tự điền trong Flutter, OTP thường nhập hoặc dán bằng bàn phím. |
| `speech_to_text` | Có plugin Windows beta. Bản đang khoá chỉ liệt kê tiếng Anh. App ẩn nút micro trên Windows ở Trang chủ, Chẩn đoán và Hỏi dinh dưỡng. |
| `flutter_local_notifications` | Có plugin Windows. App chỉ bật nhắc việc và thông báo OTP trên Android/iOS. |
| `flutter_secure_storage` | Có plugin Windows dùng kho thông tin xác thực của Windows để giữ phiên đăng nhập. |
| `image_picker`, `file_selector_windows` | Hộp chọn ảnh Windows dùng `file_selector_windows`, được cài qua phụ thuộc của `image_picker`. App chỉ hiện camera trên Android/iOS. App tự xử lý kích thước và giới hạn ảnh. |
| `desktop_drop` | Có plugin Windows. Màn chẩn đoán và ảnh nước ao bật vùng kéo-thả trên desktop. |
| `share_plus` | Có plugin Windows, hỗ trợ chia sẻ văn bản và file. Các đích chia sẻ phụ thuộc ứng dụng cài trên máy. |
| `url_launcher` | Có plugin Windows. HTTPS mở bằng trình duyệt mặc định. Các liên kết gọi hoặc email cần ứng dụng xử lý tương ứng. |
| `path_provider` | Có triển khai Windows, dùng thư mục dữ liệu ứng dụng để lưu ca chờ gửi. |
| `shared_preferences` | Có triển khai Windows để lưu thiết lập và dữ liệu cục bộ. |
| `provider`, `http`, `http_parser`, `image`, `timezone` | Chạy bằng Dart trên Windows, không cần plugin riêng. |
| `flutter`, `flutter_localizations` | Có trong Flutter SDK, hỗ trợ Windows. |
| `flutter_test`, `integration_test`, `flutter_lints`, `flutter_launcher_icons` | Công cụ kiểm thử, phân tích và tạo biểu tượng, chỉ dùng khi phát triển. |
