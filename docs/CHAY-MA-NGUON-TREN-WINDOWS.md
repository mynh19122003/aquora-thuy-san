# Chạy toàn bộ mã nguồn Tôm Cá Khoẻ trên Windows

Gói **Tôm Cá Khoẻ đầy đủ cho Windows x64** gồm mã nguồn backend, trang quản trị, Flutter, các bài kiểm thử và tài liệu. Gói cũng có Node.js, thư viện backend cho Windows và ứng dụng Windows đã build.

## 1. Chạy ngay trên Windows

Giải nén toàn bộ ZIP vào một thư mục có quyền ghi, ví dụ `C:\TomCaKhoe`.

- Mở **`Chay-Tom-Ca-Khoe.cmd`** để khởi động backend rồi mở ứng dụng Windows.
- Mở **`Chay-Backend.cmd`** nếu chỉ cần backend và trang quản trị. Có thể mở riêng ứng dụng đã build từ `Windows\TomCaKhoe.exe` sau khi backend chạy.

Mỗi lần chỉ chạy một trong hai tệp trên vì cả hai dùng cổng 3000. Giữ cửa sổ dòng lệnh mở trong lúc dùng. Bấm **Ctrl+C** để dừng backend. Lần đầu, tệp `.env.noi-bo` được tạo với mật khẩu chung dùng để thiết lập quản trị chính. [Mở trang quản trị](http://127.0.0.1:3000/admin.html) · [Thiết lập quản trị và sao lưu](CHAY-TREN-MAY.md#3-vào-trang-quản-trị)

Backend nhận kết nối từ chính máy Windows. Dữ liệu và ảnh mặc định nằm trong `data\noi-bo`. Chế độ chạy cục bộ dùng kết quả AI minh hoạ và in OTP thử trong cửa sổ dòng lệnh.

## 2. Sửa và chạy lại backend từ mã nguồn

| Đường dẫn | Nội dung |
| --- | --- |
| `server.js`, `src\` | Điểm khởi động và mã backend |
| `public\` | Trang web và trang quản trị |
| `scripts\chay-noi-bo.js` | Cấu hình và điểm chạy backend trên máy |
| `app\` | Toàn bộ mã nguồn Flutter, gồm cấu hình build Windows, Android và iOS |
| `Windows\`, `runtime\`, `node_modules\` | Ứng dụng Windows đã build, Node.js và thư viện chạy backend |

Sau khi sửa `src` hoặc `public`, dừng cửa sổ đang chạy rồi mở lại tệp khởi động. Bạn cũng có thể chạy riêng backend từ PowerShell hoặc Terminal tại thư mục gốc.

```powershell
.\runtime\node.exe .\scripts\chay-noi-bo.js
```

Nếu nhận mã nguồn qua Git hoặc thay đổi `package-lock.json`, dùng Node.js 22 trở lên và npm trên Windows để chuẩn bị lại thư viện ở thư mục gốc. Bước này cần mạng.

```powershell
npm ci --omit=dev
```

```powershell
node .\scripts\chay-noi-bo.js
```

## 3. Chạy app Flutter sau khi sửa mã

Dùng Flutter và bộ công cụ C++ trên Windows theo phần chuẩn bị trong [hướng dẫn build Windows](HUONG-DAN-BUILD-WINDOWS.md#1-cài-công-cụ-một-lần). Bật backend bằng `Chay-Backend.cmd` trước khi chạy app từ mã nguồn.

Để bản Flutter tự build dùng cùng vùng thiết lập với bản Windows nội bộ, đặt `ProductName` trong `app\windows\runner\Runner.rc` thành `Tôm Cá Khoẻ Nội Bộ`. Từ thư mục gốc, chạy từng lệnh trong PowerShell.

```powershell
Set-Location .\app
```

```powershell
flutter pub get
```

```powershell
flutter run -d windows --dart-define=API_BASE=http://127.0.0.1:3000
```

Khi bàn giao gói sang máy khác, giữ thư mục dữ liệu và `.env.noi-bo` riêng nếu cần chuyển dữ liệu đã nhập. Dữ liệu trong backend chỉ được tạo khi chạy gói trên máy.
