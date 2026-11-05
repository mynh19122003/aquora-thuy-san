# Phương án làm app Android, iOS và Windows

## 1. Công nghệ: Flutter

Flutter chạy được cả ba nền tảng Android, iOS và Windows. Trong các công nghệ làm app đa nền tảng, đây là lựa chọn cho hiệu năng tốt nhất.

| | Flutter | React Native |
|---|---|---|
| Cách chạy | Biên dịch ra mã máy (ARM/x64), tự vẽ giao diện bằng engine Impeller nên mượt 60–120 fps | Chạy JavaScript, gọi xuống thành phần giao diện của hệ điều hành |
| Android + iOS | Một mã nguồn | Một mã nguồn |
| Windows | Google hỗ trợ chính thức | Microsoft làm riêng, kém ổn định hơn |
| Giao diện giống nhau mọi nền tảng | Có, do tự vẽ | Mỗi hệ điều hành hiển thị hơi khác |

Mục tiêu là cả ba nền tảng dùng một mã nguồn và giao diện đồng nhất, nên chọn **Flutter (Dart)**.

Đã cài các skill chính thức của nhóm Flutter và Dart bằng `npx skills` (kho `flutter/agent-plugins` và `dart-lang/skills`) vào `.claude/skills/`. Các skill này dùng làm chuẩn khi viết code: kiến trúc phân lớp, routing, gọi HTTP, JSON, giao diện co giãn theo màn hình, kiểm thử.

## 2. Kiến trúc

```
App Flutter (Android / iOS / Windows)
   UI (màn hình) → ViewModel → Repository → ApiService (http)
                                    │
                                    ▼
Máy chủ hiện có (Express trên Vercel): /api/catalog, /api/diagnose, /api/orders …
   ├── AI (Gemini / Claude)
   └── Upstash Redis: khách hàng, đơn hàng, ảnh
                                    ▲
Website + trang quản trị cho nhân viên chăm sóc (dùng chung dữ liệu)
```

- App không gọi AI trực tiếp. App gọi API của máy chủ, nên khoá AI không nằm trong app và không bị lộ.
- Khách hàng và đơn hàng từ app hay từ web đều về chung một trang quản trị.
- Code app đặt trong thư mục `app/` của dự án này.

Gói thư viện dự kiến:

| Việc | Gói |
|---|---|
| Điều hướng | `go_router` |
| Quản lý trạng thái | `provider` |
| Gọi API | `http` |
| Chụp và chọn ảnh | `image_picker`, `camera` |
| Lưu trên máy | `shared_preferences` (giỏ hàng, số điện thoại, lịch sử) |
| Thông báo đẩy | `firebase_messaging` cho Android/iOS; `flutter_local_notifications` cho nhắc lịch, chạy được cả trên Windows |
| Ảnh mạng | `cached_network_image` |
| Tiếng Việt, định dạng tiền | `flutter_localizations`, `intl` |

## 3. Tính năng

Gồm các tính năng đã có ở web và các yêu cầu mới của chị.

| Tính năng | Web hiện tại | App | Ghi chú |
|---|---|---|---|
| Chẩn đoán bệnh bằng ảnh + AI, độ tin cậy, phác đồ, thuốc | Có | Có | Thêm chụp trực tiếp bằng camera |
| Bắt buộc nhập số điện thoại để nhân viên chăm sóc | Có | Có | Nhớ số trên máy, không phải nhập lại |
| Kiểm tra nước theo 7 chỉ tiêu | Có | Có | |
| **Chẩn đoán nước bằng ảnh** (màu nước, que hoặc bộ test) | Chưa | Có | **Mới**, cần thêm API cho cả web |
| Thư viện bệnh | Có | Có | **Chia lại nhóm loài** (xem dưới) |
| Cửa hàng, giỏ hàng, đặt hàng | Có | Có | **Tên sản phẩm mang thương hiệu tên miền** |
| Lịch sử chẩn đoán và đo nước theo ao | Chưa | Có | |
| Thông báo nhắc đo nước, nhắc dùng thuốc | Chưa | Có | |
| Font Arial / Calibri (không chân) | Đang dùng Be Vietnam Pro + Lora | Arial | **Sửa cả web** cho đồng bộ |

### Nhóm loài mới

- **Cá**
  - Nước ngọt: cá tra, cá rô phi, cá lóc, cá chép…
  - Nước mặn và lợ: cá chẽm, cá mú, cá bớp…
- **Tôm:** tôm thẻ chân trắng, tôm sú, tôm càng xanh…
- **Ốc:** ốc hương, ốc bươu…
- **Ếch**

Hiện danh mục mới có bệnh cho tôm thẻ, tôm sú, cá tra và rô phi. Cần bổ sung bệnh và thuốc cho cá nước mặn, ốc và ếch. **Nội dung này cần kỹ sư thuỷ sản bên chị cung cấp hoặc duyệt.**

## 4. Thay đổi phía máy chủ và web (làm trước app)

1. `src/catalog.js`
   - Thêm cấp nhóm, theo dạng `group → subgroup → species`.
   - Bổ sung bệnh và sản phẩm cho các loài mới.
   - Thêm trường `brand`. Tên sản phẩm hiển thị theo dạng "Men vi sinh xử lý đáy · tenmien.vn".
2. API mới `POST /api/water/diagnose`
   - Nhận ảnh nước ao hoặc que test, kèm thông số nếu có.
   - AI trả đánh giá, độ tin cậy, khuyến nghị và sản phẩm.
   - Lưu lead kèm số điện thoại giống chẩn đoán bệnh.
3. Web
   - Đổi font sang Arial.
   - Bộ lọc theo nhóm loài mới.
   - Trang quản lý nước có thêm ô tải ảnh.
4. API có thêm `version`, để app cũ vẫn chạy được khi máy chủ cập nhật.

## 5. Lộ trình

| Giai đoạn | Việc | Kết quả |
|---|---|---|
| 0. Chuẩn bị | Cài Flutter SDK, Android SDK, Visual Studio C++ (để build bản Windows); tạo dự án `app/` | Chạy được app trống trên Android và Windows |
| 1. Máy chủ | Các mục ở phần 4 | Web chạy với nhóm loài, thương hiệu và chẩn đoán nước bằng ảnh |
| 2. Khung app | Theme (Arial, tông xanh rêu), điều hướng, ApiService, model JSON | Có thanh điều hướng: Chẩn đoán · Nước · Thư viện · Cửa hàng · Giỏ |
| 3. Chẩn đoán | Camera/ảnh → gửi API → màn kết quả | Chạy chẩn đoán thật trên điện thoại |
| 4. Nước | Form 7 chỉ tiêu + chụp ảnh nước | |
| 5. Thư viện + cửa hàng | Danh mục theo nhóm, chi tiết bệnh, giỏ hàng, đặt hàng | Đơn hàng hiện trong trang quản trị |
| 6. Lịch sử + thông báo | Lưu lịch sử theo ao, nhắc lịch | |
| 7. Windows | Bố cục màn hình rộng (menu bên trái), chọn ảnh từ máy tính, bộ cài | File cài `.msix` hoặc `.exe` |
| 8. Phát hành | Build Android (AAB) lên Google Play | |
| 9. iOS (sau) | Build iOS và đưa lên App Store | Cần máy Mac hoặc dịch vụ build trên mây (Codemagic có gói miễn phí) và tài khoản Apple 99 USD/năm |

## 6. Cần chị và bạn cung cấp

1. **Tên miền chính thức.** Dùng làm thương hiệu sản phẩm và tên app; hiện "Aquora" chỉ là tên tạm.
2. Danh sách loài cụ thể trong từng nhóm, kèm bệnh, thuốc và giá cho cá mặn, ốc và ếch.
3. Logo hoặc biểu tượng app, nếu đã có.
4. Tài khoản Google Play Console (25 USD, trả một lần), đứng tên chị hoặc công ty.
5. Chọn font Arial hay Calibri. Đề xuất **Arial**: Calibri không có sẵn trên Android và iOS nên phải nhúng thêm vào app, và bản quyền Calibri thuộc Microsoft.

## 7. Rủi ro và lưu ý

- **Độ chính xác chẩn đoán nước bằng ảnh thấp hơn đo bằng thông số.** Màu nước chỉ gợi ý được tình trạng tảo và độ đục, không đo được pH hay NH₃. App sẽ ghi rõ độ tin cậy. Ảnh que test thì đọc được nếu ảnh rõ và có bảng màu.
- **Gói AI miễn phí có thể quá tải** (đã gặp lỗi 503). Khi đông người dùng, nên trả phí theo lượt.
- **Vercel gói Hobby không được dùng cho mục đích thương mại.** Khi chạy chính thức cần nâng lên gói Pro.
- **Mức 5 triệu cho cả app điện thoại và app Windows là rất thấp** so với khối lượng việc. Các tính năng ngoài danh sách trong báo giá nên tính riêng.
