# Chạy Tôm Cá Khoẻ trên Render

Render chạy API và trang quản trị từ nhánh `main` trên GitHub. MongoDB Atlas giữ dữ liệu và ảnh. App Android, iOS và Windows kết nối với API qua HTTPS. Bản APK cục bộ trong gói ZIP kết nối qua USB, nên hãy dùng bộ cài trỏ đến Render khi thử qua Internet.

## Cập nhật dịch vụ đang dùng

1. Mở [Render Dashboard](https://dashboard.render.com/), chọn dịch vụ **tomcakhoe**. Trong **Settings**, kiểm tra repo là `mynh19122003/aquora-thuy-san`, nhánh `main`, **Health Check Path** là `/api/health` và **Auto-Deploy** là **Off** để chủ dự án chọn thời điểm cập nhật.
2. Mở **Environment** và đối chiếu bảng bên dưới. Giữ nguyên `MONGODB_URI`, cơ sở dữ liệu, mật khẩu chung và cấu hình AI của dịch vụ đang dùng. Nếu chỉ lưu cấu hình để triển khai sau, chọn **Save only**. [Tài liệu biến môi trường của Render](https://render.com/docs/configure-environment-variables)
3. Khi sẵn sàng, vào **Deploys → Manual Deploy → Deploy latest commit**. Ghi lại commit đang chạy trước khi bấm. Chờ trạng thái **Live**, rồi thực hiện các bước kiểm tra bên dưới. [Tài liệu triển khai của Render](https://render.com/docs/deploys#manual-deploys)

## Tạo dịch vụ khi cần triển khai mới

1. Trong Render, bấm **New → Web Service**, kết nối repo GitHub `mynh19122003/aquora-thuy-san`. Chọn **Docker**, nhánh `main`, vùng **Singapore** theo cấu hình dự án, để trống **Root Directory**. Dùng `Dockerfile` ở gốc repo và lệnh khởi động có sẵn trong đó. Đặt **Health Check Path** là `/api/health` và **Auto-Deploy** là **Off**. Gói **Free** phù hợp để thử nội bộ. [Web Services](https://render.com/docs/web-services) · [Giới hạn gói Free](https://render.com/docs/free)
2. Chuẩn bị cụm Atlas và tài khoản cơ sở dữ liệu có quyền đọc/ghi cơ sở dữ liệu của dịch vụ. Trong Atlas, lấy chuỗi kết nối từ **Connect → Drivers**, rồi đưa vào biến `MONGODB_URI` trên Render. Dùng cơ sở dữ liệu riêng cho đợt thử, ví dụ `aquora-test`.
3. Thêm biến môi trường trong bảng và tạo dịch vụ. Trên trang dịch vụ Render, lấy các dải địa chỉ trong **Connect → Outbound**, rồi thêm chúng vào **IP Access List** của dự án Atlas. Quay lại Render và kiểm tra `/api/catalog` để xác nhận kết nối cơ sở dữ liệu. [Địa chỉ IP đi ra của Render](https://render.com/docs/outbound-ip-addresses) · [Danh sách IP truy cập Atlas](https://www.mongodb.com/docs/atlas/security/ip-access-list/)

## Biến môi trường trên Render

| Biến | Cách đặt |
| --- | --- |
| `MONGODB_URI` | Chuỗi kết nối Atlas. Chủ dự án dán trực tiếp trong Render. |
| `MONGODB_DB` | Dùng đúng tên cơ sở dữ liệu đã có. Với dịch vụ thử mới, có thể dùng `aquora-test`. Mặc định của mã là `aquora`. |
| `IMAGE_STORE` | `mongo` để lưu ảnh cùng Atlas. Nếu dịch vụ cũ đã lưu ảnh trên đĩa, kiểm tra phương án chuyển ảnh trước khi đổi chế độ. |
| `ADMIN_PASSWORD` | Mật khẩu chung để thiết lập hoặc khôi phục quản trị chính. Chủ dự án tự đặt và lưu riêng. |
| `WEB_INSTANCES` | `1` trên gói Free. |
| `MONGODB_POOL` | `5` cho dịch vụ thử nhỏ. |
| `TRUST_PROXY` | `1` theo cấu hình Render của dự án. |
| `FEATURE_SHOP` | `false` trong cấu hình hiện tại của dự án. |
| `AI_PROVIDER`, `GEMINI_API_KEY`, `GEMINI_BASE_URL`, `GEMINI_PROXY_KEY` | Chọn `gemini` và thiết lập theo [hướng dẫn Gemini qua Cloudflare](HUONG-DAN-GEMINI-CLOUDFLARE.md) khi cần AI thật. Với dịch vụ thử mới, có thể để trống khoá AI để chạy chế độ minh hoạ. |
| `OTP_PROVIDER`, `OTP_DEMO_PHONES` | Để thử luồng đăng ký, dùng `demo` và danh sách số thử cách nhau bằng dấu phẩy. Chế độ này chỉ dành cho nhóm thử nội bộ. |

Để Render cấp `PORT` theo cấu hình dịch vụ. Nếu dịch vụ đã đặt riêng `PORT` và đang hoạt động, giữ nguyên giá trị đó. Với cấu hình lưu ảnh trong Atlas, có thể để trống `AQUORA_UPLOAD_DIR`. Ổ đĩa của Render Free là tạm thời. [Cổng của dịch vụ Render](https://render.com/docs/web-services#port-binding) · [Lưu trữ gói Free](https://render.com/docs/free)

## Kiểm tra sau triển khai

1. Kiểm tra API tại địa chỉ HTTPS của dịch vụ. Thay tên miền trong các lệnh nếu dùng dịch vụ khác.

```sh
curl -fsS --max-time 90 https://tomcakhoe.onrender.com/api/health
```

Kết quả cần có `"ok":true` và `"storage":"mongodb"`. Trường `ai` cho biết máy chủ đã nhận cấu hình AI. Nếu dùng gói Free, lần gọi đầu sau 15 phút không có truy cập có thể mất khoảng một phút. [Cách Render Free khởi động lại khi có truy cập](https://render.com/docs/free#spinning-down-on-idle)

```sh
curl -fsS --max-time 90 https://tomcakhoe.onrender.com/api/catalog
```

Kiểm tra lệnh thứ hai trả danh mục loài và bệnh. Bước này kiểm tra được kết nối Atlas, trong khi `/api/health` chỉ báo trạng thái tiến trình và loại lưu trữ.

2. Mở `/admin.html` trên cùng tên miền, đăng nhập bằng tài khoản hiện có. Nếu cơ sở dữ liệu mới, chọn **Thiết lập quản trị chính** và dùng `ADMIN_PASSWORD` làm mật khẩu chung. Với dịch vụ thử riêng, gửi một ca kèm ảnh rồi xác nhận mở lại được ca và ảnh sau khi dịch vụ khởi động lại.
3. Mở ứng dụng đã trỏ đến Render, tải thư viện và thử một ca chẩn đoán bằng dữ liệu thử. Nếu vừa cấu hình Gemini, ca này giúp kiểm tra đường gọi qua Cloudflare.

## Dùng ứng dụng với Render

Nếu bản cài hiện tại đã trỏ vào đúng tên miền thì mở lại để thử. Nếu cần đổi địa chỉ, chạy lệnh sau từ thư mục gốc dự án và thay URL cho đúng dịch vụ.

```sh
cd app && flutter build apk --release --dart-define=API_BASE=https://tomcakhoe.onrender.com
```

APK nằm ở `app/build/app/outputs/flutter-apk/app-release.apk`. Trên Windows, dùng `-ApiBase` khi chạy script đóng gói. [Hướng dẫn build Windows](HUONG-DAN-BUILD-WINDOWS.md)

## Nếu gặp lỗi

| Hiện tượng | Kiểm tra |
| --- | --- |
| Deploy báo lỗi | Xem **Logs**. Xác nhận đang dùng Web Service loại Docker, đúng nhánh và Dockerfile ở gốc. |
| Health trả `storage: file` | Kiểm tra `MONGODB_URI` đã được áp dụng trên bản đang chạy. |
| Health đạt nhưng danh mục lỗi | Đối chiếu tài khoản Atlas, chuỗi kết nối, `MONGODB_DB` và các dải IP đi ra của Render. |
| AI được cấu hình nhưng chẩn đoán lỗi | Kiểm tra log, địa chỉ Worker và các khoá theo [hướng dẫn Gemini](HUONG-DAN-GEMINI-CLOUDFLARE.md). |
| Bản mới gặp lỗi sau khi lên Live | Chọn **Manual Deploy → Deploy a specific commit** với commit hoạt động đã ghi lại. Kiểm tra lại biến môi trường nếu vừa đổi cấu hình. [Cách chọn commit trên Render](https://render.com/docs/deploys#deploying-a-specific-commit) |
