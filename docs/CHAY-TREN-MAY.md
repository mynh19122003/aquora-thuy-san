# Chạy Tôm Cá Khoẻ trên một máy

Máy cá nhân chạy API, trang quản trị và lưu dữ liệu. Địa chỉ mặc định là `http://127.0.0.1:3000` và chỉ nhận kết nối trên chính máy đó. Chế độ này chạy được khi mất mạng, dùng kết quả AI minh hoạ và ghi mã OTP thử vào Terminal.

Để dùng ứng dụng qua Internet, xem [hướng dẫn chạy trên Render](CHAY-TREN-RENDER.md).

## 1. Mở gói trên Mac Intel

Giải nén gói ZIP và mở `Chay-Tom-Ca-Khoe.command`. Bạn cũng có thể mở Terminal trong thư mục vừa giải nén rồi chạy lệnh dưới đây. Gói Mac Intel đã có Node.js và thư viện để chạy API.

```sh
./runtime/bin/node scripts/chay-noi-bo.js
```

Giữ cửa sổ Terminal này mở khi sử dụng. Bấm `Ctrl+C` để dừng. Khi mở lại, chạy cùng lệnh trong cùng thư mục để dùng lại dữ liệu.

## 2. Chạy từ mã nguồn trên máy khác

Dùng Node.js 22 trở lên và npm phù hợp với hệ điều hành. Bước chuẩn bị thư viện một lần cần mạng.

```sh
npm ci --omit=dev
```

```sh
node scripts/chay-noi-bo.js
```

## 3. Vào trang quản trị

1. Mở [trang quản trị cục bộ](http://127.0.0.1:3000/admin.html). Trang `/` là trang giới thiệu.
2. Lần đầu chạy, chương trình tạo tệp ẩn `.env.noi-bo`. Mở tệp bằng trình soạn thảo trên máy và dùng giá trị `ADMIN_PASSWORD` làm **mật khẩu chung** khi thiết lập quản trị chính.
3. Tạo tài khoản quản trị chính bằng số điện thoại và mật khẩu riêng. Sau đó dùng cặp này để đăng nhập.
4. [Trang kiểm tra API](http://127.0.0.1:3000/api/health) sẽ báo `ok: true`, `storage: "file"`, `ai: false` và `otp: "log"` với cấu hình mặc định.

## 4. Dùng ứng dụng với API cục bộ

### Windows

Xem [hướng dẫn chạy toàn bộ mã nguồn trên Windows](CHAY-MA-NGUON-TREN-WINDOWS.md) nếu dùng gói đầy đủ hoặc muốn chạy và sửa code trên Windows.

**Nếu dùng gói Windows nội bộ:** giải nén toàn bộ ZIP vào thư mục có quyền ghi, rồi mở `Chay-Tom-Ca-Khoe.cmd`. Gói x64 đã có ứng dụng, Node.js và các thư viện chạy API. Giữ cửa sổ dòng lệnh mở khi dùng. Bản đóng gói kết nối với cổng 3000 trên cùng máy và lưu thiết lập ứng dụng trong thư mục riêng mang tên **Tôm Cá Khoẻ Nội Bộ**. Mở `http://127.0.0.1:3000/admin.html` để vào quản trị.

**Nếu tự build từ mã nguồn:** làm theo các bước dưới đây.

Trên chính máy Windows chạy API, dùng Flutter và bộ công cụ Windows trong [hướng dẫn build Windows](HUONG-DAN-BUILD-WINDOWS.md). Từ thư mục `app`, tạo bộ cài trỏ về máy đó.

```powershell
powershell -ExecutionPolicy Bypass -File tool\package_windows.ps1 -Local -ApiBase http://127.0.0.1:3000
```

Bộ cài xuất hiện trong `app/dist`. Mở Terminal chạy API trước khi mở ứng dụng Windows.

### Android qua USB

Trong thiết lập thử trên máy phát triển đã có Flutter và Android SDK, kết nối điện thoại thử qua USB, bật gỡ lỗi USB và mở Terminal thứ hai. Dùng `adb` trong Android SDK để chuyển tiếp cổng về máy.

```sh
adb reverse tcp:3000 tcp:3000
```

Nếu gói có `Android/TomCaKhoe-NoiBo.apk`, dùng thiết bị thử Android 64-bit chưa cài Tôm Cá Khoẻ. Từ thư mục gốc của gói, cài APK rồi mở **Tôm Cá Khoẻ** trên thiết bị.

```sh
adb install Android/TomCaKhoe-NoiBo.apk
```

Nếu dùng mã nguồn, vào thư mục `app` và chạy bản debug trỏ vào cổng vừa chuyển tiếp. Cấu hình debug của dự án cho phép HTTP cục bộ.

```sh
flutter run --debug --dart-define=API_BASE=http://127.0.0.1:3000
```

Dùng điện thoại thử hoặc thiết bị Android ảo riêng vì bản debug dùng cùng mã ứng dụng với bản phát hành. Bản cài đã cấu hình Render sẽ tiếp tục gọi Render. Nếu đổi cổng API, cập nhật cả hai lệnh Android hoặc địa chỉ trong lệnh build Windows.

### iOS Simulator

Trên Mac đã có Flutter và Xcode, mở iPhone 16e trong Simulator. Lấy mã thiết bị rồi chạy từ thư mục `app`, trong lúc API đang chạy trên cùng máy.

```sh
flutter devices
```

```sh
flutter run -d <MA-THIET-BI> --dart-define=API_BASE=http://127.0.0.1:3000
```

## 5. Giữ dữ liệu và xử lý lỗi

- Chế độ mặc định lưu bản ghi và ảnh trong `data/noi-bo/`. Khi sao lưu, dừng API rồi sao chép thư mục này và giữ riêng `.env.noi-bo`.
- Để dùng MongoDB bền vững trên chính máy, chạy MongoDB cục bộ trước rồi thêm cấu hình dưới đây vào `.env.noi-bo`. Có thể dùng `npm run db` khi đã có đủ thư viện phát triển và MongoDB trong bộ nhớ đệm dự án. API dùng cơ sở dữ liệu `aquora-noi-bo` và tiếp tục lưu ảnh trong `data/noi-bo/uploads/`. Sao lưu cả MongoDB lẫn thư mục ảnh. Việc chuyển giữa lưu file và MongoDB cần chuyển dữ liệu riêng.

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017
```

- Nếu cổng 3000 đang bận, thêm `PORT=3001` vào `.env.noi-bo`, khởi động lại và mở địa chỉ tương ứng.
- Khi thử đăng ký, xem mã OTP trong Terminal đang chạy API. Kết quả chẩn đoán AI ở chế độ này là dữ liệu minh hoạ.
