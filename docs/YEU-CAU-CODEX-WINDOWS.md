# Yêu cầu cho Codex: chuẩn bị bản Windows để chủ dự án tự build

Ngày 03/12/2026. Làm trên máy Mac, nhánh `main`. **Không build được bản Windows trên Mac** (Flutter không biên dịch chéo).
Vì vậy việc của Codex là: sửa những gì sai trước khi build, kiểm tra hết những gì làm được trên Mac, rồi viết hướng dẫn
và script để chủ dự án chạy **một lệnh** trên máy Windows là có file cài `.exe`.

Đọc trước: `docs/BAN-GIAO.md` (quy tắc mục 0), `docs/HUONG-DAN-CODEX-RENDER.md`.

---

## 1. Hiện trạng (đã kiểm tra ngày 03/12)

| Phần | Trạng thái |
|---|---|
| `app/windows/` | Có sẵn. Tiêu đề cửa sổ đã là "Tôm Cá Khoẻ" (`windows/runner/main.cpp`) |
| `app/windows/CMakeLists.txt` | `BINARY_NAME "Aquora"` → file chạy tên `Aquora.exe` |
| `app/windows/runner/Runner.rc` | CompanyName, OriginalFilename… vẫn là "Aquora" |
| `app/tool/package_windows.ps1` | Đóng gói thành 1 file cài `.exe`. **Không truyền `API_BASE`** → app trỏ về `http://localhost:3000`, máy người test không dùng được |
| `app/tool/installer/Setup.cs` | Bộ cài tự viết (C#). Tên, thư mục cài, lối tắt đều là "Aquora" |
| `app/setup.ps1` | Script tạo khung cũ (đổi tên về "Aquora"). **Không chạy lại**: sẽ ghi đè tên mới |
| OTP giả lập | Trên Windows không hiện thông báo (`reminders.dart`: chỉ Android/iOS), nhưng **6 ô vẫn tự điền** sau 1 giây |
| Nhắc việc | Chỉ Android/iOS, Windows ẩn đi (đúng thiết kế) |

---

## 2. Việc cần làm

### 2.1 Sửa lỗi nghiêm trọng: `package_windows.ps1` nhận địa chỉ máy chủ

- Thêm tham số `-ApiBase` (mặc định `https://tomcakhoe.onrender.com`), truyền vào
  `flutter build windows --release --dart-define=API_BASE=$ApiBase`.
- In ra địa chỉ máy chủ ở bước 1 để người build thấy rõ.
- Từ chối `http://localhost…` trừ khi có thêm `-Local` (tránh gửi nhầm bản trỏ về máy build).

### 2.2 Đổi tên hiển thị sang "Tôm Cá Khoẻ"

Giữ tên nội bộ ASCII để tránh lỗi đường dẫn tiếng Việt trên Windows:

| Chỗ | Giá trị mới |
|---|---|
| Tên file chạy (`BINARY_NAME`) | `TomCaKhoe` |
| Thư mục cài | `%LOCALAPPDATA%\Programs\TomCaKhoe` |
| Khoá gỡ cài đặt | `...\Uninstall\TomCaKhoe` |
| Tên hiện trên lối tắt Desktop/Start, Settings > Apps, hộp thoại cài | `Tôm Cá Khoẻ` |
| `Runner.rc`: FileDescription, ProductName | `Tôm Cá Khoẻ` (CompanyName giữ ASCII cũng được) |
| File cài xuất ra | `dist\TomCaKhoe-<phiên bản>-Windows.exe` |

- `Setup.cs` biên dịch với `/codepage:65001`: kiểm tra chuỗi tiếng Việt hiển thị đúng, không lỗi dấu.
- **Nâng cấp từ bản "Aquora" cũ:** nếu máy đã cài bản Aquora, bộ cài mới nên gỡ/ghi đè (xoá lối tắt "Aquora" cũ). Tối
  thiểu: ghi chú cách gỡ bản cũ trong hướng dẫn.
- Chạy `dart run flutter_launcher_icons` (đã cấu hình `windows: generate: true`) để `app_icon.ico` là logo mới. Kiểm
  tra file `.ico` có đủ cỡ 16/32/48/256.
- Sửa `setup.ps1`: bỏ các dòng đổi tên về "Aquora" (hoặc ghi rõ ở đầu file là không dùng nữa).

### 2.3 Kiểm tra tương thích Windows (trên Mac, bằng đọc code)

Đi qua từng thư viện trong `pubspec.yaml` và ghi kết luận vào bảng ở hướng dẫn (mục 3):

- `smart_auth` (chỉ Android), `speech_to_text`, `flutter_local_notifications`, `flutter_secure_storage`,
  `image_picker` (Windows cần `file_selector`), `desktop_drop`, `share_plus`, `url_launcher`, `path_provider`.
- Mọi chỗ gọi thư viện chỉ có trên điện thoại phải có kiểm tra nền tảng (`Platform.isAndroid`…) để Windows không bị lỗi
  `MissingPluginException`. Thiếu thì thêm, kèm test nếu được.
- Nút "Chụp ảnh" trên Windows: không có camera → phải mở chọn file (hoặc ẩn), không được lỗi.
- Nút micro (nói triệu chứng): nếu `speech_to_text` không chạy trên Windows thì ẩn nút.
- Kéo-thả ảnh vào cửa sổ (`desktop_drop`) vẫn hoạt động ở màn chẩn đoán.
- Ô số điện thoại `+84` và 6 ô OTP: dán mã bằng Ctrl+V phải điền đủ 6 ô.
- Cửa sổ rộng (1280×800 trở lên): bố cục không bị kéo giãn xấu; nếu có `widgets.dart:384` (nhận diện desktop) thì kiểm
  tra nó được dùng đúng.

### 2.4 Test trên Mac

```bash
cd app && flutter analyze && flutter test
```

Phải đạt hết. Nếu được, chạy thử bản macOS **không cần thiết** (dự án không có thư mục `macos/`, đừng tạo thêm).

### 2.5 Viết hướng dẫn `docs/HUONG-DAN-BUILD-WINDOWS.md`

Viết cho chủ dự án (không phải lập trình viên), từng bước có lệnh copy được:

1. **Cài một lần trên máy Windows** (Windows 10/11 64-bit):
   - Git, Flutter (đúng phiên bản trong `docs/BAN-GIAO.md`/`pubspec.lock`), Visual Studio 2022 Community với
     workload **"Desktop development with C++"** (bắt buộc, kể cả thư viện VC Redist script cần).
   - Bật **Developer Mode** (Settings → System → For developers) vì Flutter cần symlink cho plugin.
   - `flutter doctor` phải có dấu ✓ ở Windows và Visual Studio.
2. **Lấy mã nguồn**: `git clone` hoặc `git pull` nhánh `main`.
3. **Build một lệnh** (PowerShell, trong thư mục `app`):
   `powershell -ExecutionPolicy Bypass -File tool\package_windows.ps1`
   → ra `app\dist\TomCaKhoe-<phiên bản>-Windows.exe`.
4. **Thử nhanh trước khi gửi** (bảng 10 mục, xem 2.6).
5. **Gửi cho người test**: file `.exe` chưa ký số nên Windows SmartScreen hiện "Windows protected your PC" → bấm
   **More info → Run anyway**. Ghi rõ điều này cho người test.
6. **Lỗi thường gặp** và cách sửa: thiếu Visual Studio C++, chưa bật Developer Mode, đường dẫn thư mục dự án có dấu
   tiếng Việt/khoảng trắng (nên để ở `C:\src\aquora`), `flutter pub get` lỗi mạng, antivirus chặn file cài.

### 2.6 Bảng test tay trên Windows (đưa vào hướng dẫn)

Chủ dự án tự chạy trên máy Windows với Render, ghi Đạt/Hỏng:

1. Cài từ file `.exe` → có lối tắt "Tôm Cá Khoẻ" ở Desktop và Start, icon logo mới.
2. Mở app → trang chủ tải được danh mục (không có dải "Chưa kết nối được máy chủ").
3. Đăng ký bằng số trong `OTP_DEMO_PHONES` → 6 ô tự điền → vào tài khoản.
4. Đăng xuất, đăng nhập lại bằng mật khẩu.
5. Chẩn đoán: chọn ảnh từ máy (và kéo-thả ảnh vào cửa sổ) → có kết quả.
6. Nước ao: nhập chỉ số → có đánh giá.
7. Dinh dưỡng: tạo ao, tính lượng ăn.
8. Phóng to/thu nhỏ cửa sổ → bố cục không vỡ.
9. Tắt mạng, gửi chẩn đoán, bật mạng → tự gửi.
10. Gỡ trong Settings → Apps → không còn lối tắt và thư mục cài.

---

## 3. Kết thúc

- `flutter analyze` + `flutter test` đạt → commit + push `main` (quy tắc mục 0 trong BAN-GIAO).
- Cập nhật `docs/BAN-GIAO.md`: thêm dòng về bản Windows và trỏ tới `HUONG-DAN-BUILD-WINDOWS.md`.
- Báo cáo cho chủ dự án: những gì đã sửa, bảng tương thích thư viện, những gì **chưa kiểm được vì không có máy
  Windows** (phải chủ dự án test theo mục 2.6).
- Không commit mật khẩu, khoá, `.env`.
