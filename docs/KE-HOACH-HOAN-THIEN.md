# Kế hoạch hoàn thiện, giao diện hiện đại và hiệu ứng

Áp dụng cho app Android, iOS, Windows và website. Cập nhật 29/10/2026.

**Nguyên tắc thiết kế (theo yêu cầu của chị):** phong cách châu Âu, tối giản, chuyên nghiệp, tránh màu mè. "Hiện đại hơn" ở đây là:

- Bố cục thoáng hơn.
- Ảnh và minh hoạ rõ ràng hơn.
- Chuyển động mượt và nhẹ.

Không dùng gradient sặc sỡ, không dùng nhiều màu, không dùng hoạt hình vui nhộn. Giữ nguyên tông xanh rêu, nền trắng ngà và điểm nhấn màu đồng.

---

## Giai đoạn 1: Hoàn thiện chức năng còn thiếu so với báo giá

Ưu tiên cao nhất. Đây là phần đã hứa trong báo giá.

| # | Việc | Hiện trạng | Ghi chú |
|---|---|---|---|
| 1.1 | **Lưu trữ dữ liệu thật trên máy chủ** (Upstash Redis) | Chưa xong. Trên Vercel, khách hàng và đơn hàng **có thể bị mất** | Bạn cần chấp nhận điều khoản Upstash trên Vercel. Bắt buộc làm trước khi có khách thật |
| 1.2 | Tên miền chính thức, làm thương hiệu sản phẩm và tên app | Đang dùng tạm "aquora.vn" / "Aquora" | Chị cung cấp tên miền |
| 1.3 | Nội dung bệnh cho cá nước mặn, ốc, ếch | Mới có tôm và cá nước ngọt | Kỹ sư bên chị cung cấp; mình nhập vào hệ thống |
| 1.4 | Ảnh sản phẩm thật | Chưa có ảnh, đang dùng hình vẽ minh hoạ hộp thuốc | Chị gửi ảnh, mình xử lý nền và đưa vào |
| 1.5 | **Quản lý ao**: lịch sử chẩn đoán và đo nước theo từng ao | Lịch sử đang chung, chưa chia theo ao | Có trong báo giá (B5) |
| 1.6 | **Thông báo**: nhắc đo nước, nhắc lịch dùng thuốc | Chưa có | Android/iOS dùng Firebase (miễn phí); Windows dùng thông báo hệ thống |
| 1.7 | **Theo dõi trạng thái đơn hàng** trong app | Đặt được đơn nhưng chưa xem lại được | Cần đăng nhập bằng số điện thoại (1.8) |
| 1.8 | Đăng nhập nhanh bằng số điện thoại | Hiện chỉ nhớ số trên máy | Có mã OTP (SMS mất phí khoảng 500–800 đ/tin) hoặc không OTP. Cần chị chọn |
| 1.9 | Website: chẩn đoán nước bằng ảnh, lọc theo nhóm loài | App đã có, web chưa có | Dùng lại API đã làm |
| 1.10 | Trang quản trị: lọc theo loại yêu cầu (bệnh / nước / tư vấn), xem ảnh nước | Đang xem chung một danh sách | Giúp nhân viên chăm sóc nhanh hơn |
| 1.11 | Phát hành | APK và bộ cài Windows đang ký thử | Khoá ký Android, file AAB cho Google Play, build iOS (cần máy Mac hoặc Codemagic), ký số bản Windows (tuỳ chọn) |

---

## Giai đoạn 2: Giao diện hiện đại hơn

### 2.1 App: màn hình chính mới (Trang chủ)

Hiện tại app mở thẳng vào form chẩn đoán. Sẽ thêm màn **Trang chủ** gồm:

- Lời chào và nút lớn **"Chụp ảnh chẩn đoán"** (hành động chính).
- Thẻ **"Nước ao hôm nay"**: lần đo gần nhất, chấm trạng thái tốt / theo dõi / cần xử lý.
- **Nhắc việc**: "Đo pH lúc 14:00", "Ngày 2/3 dùng thuốc".
- Bệnh hay gặp theo mùa và sản phẩm gợi ý (cuộn ngang).

### 2.2 Chẩn đoán theo từng bước

| Bước | Nội dung |
|---|---|
| 1. Ảnh | Màn camera có **khung căn** và gợi ý "Đặt tôm vào khung, đủ sáng". Chụp được 1–3 ảnh |
| 2. Loài và mô tả | Chọn loài bằng thẻ có hình minh hoạ; mô tả bằng các **gợi ý chạm nhanh** ("Bỏ ăn", "Gan nhạt", "Đốm trắng"…) để người nuôi đỡ phải gõ |
| 3. Liên hệ | Đã nhớ số điện thoại thì bỏ qua bước này |

### 2.3 Màn kết quả

- Ảnh đã chụp ở đầu màn, bên dưới là tên bệnh.
- **Vòng tròn độ tin cậy** thay cho thanh ngang.
- Các phần (việc cần làm, phác đồ, dấu hiệu) **thu gọn / mở rộng** được.
- Nút cố định dưới màn hình: **"Thêm cả phác đồ vào giỏ"** (một chạm thêm hết thuốc).

### 2.4 Nước ao

- Mỗi chỉ tiêu có **thanh khoảng**: vùng an toàn màu xanh và dấu chấm vị trí giá trị đo, nhìn là biết lệch bao nhiêu.
- **Biểu đồ xu hướng** pH, oxy và kiềm theo 7 / 30 ngày, lấy từ các lần đo đã lưu.

### 2.5 Cửa hàng

- Thẻ sản phẩm có ảnh, dạng lưới 2 cột trên điện thoại, 3–4 cột trên Windows.
- Trang chi tiết sản phẩm: ảnh lớn, liều dùng, bệnh dùng được, sản phẩm thường mua kèm.

### 2.6 Chung

- Thang chữ và khoảng cách thống nhất: lưới 8px, bo góc 14–16px, **đổ bóng rất nhẹ thay cho viền**.
- **Onboarding 3 màn** cho lần mở đầu: giới thiệu và xin quyền camera kèm giải thích.
- Hình minh hoạ đơn sắc cho trạng thái trống (giỏ trống, chưa có lịch sử, mất mạng).
- Chế độ tối (tuỳ chọn).
- **Windows**:
  - Bố cục hai cột: danh sách bên trái, chi tiết bên phải.
  - Hiệu ứng khi rê chuột.
  - **Ctrl+V để dán ảnh** cho chẩn đoán.
  - Phím tắt chuyển tab.

### 2.7 Website

- Trang chủ có ảnh lớn ở phần đầu trang và một đoạn mô phỏng app đang chẩn đoán.
- Khu tải app: Google Play, App Store, bản Windows.
- Thẻ sản phẩm có ảnh thật.

---

## Giai đoạn 3: Hiệu ứng (tinh tế, không màu mè)

| Chỗ | Hiệu ứng | Mục đích |
|---|---|---|
| **Lúc AI đang phân tích** (10–40 giây) | Ảnh vừa chụp hiện mờ, có **vệt quét** chạy qua, chữ đổi lần lượt: "Đang xem mang…", "Đang so khớp dấu hiệu…" | Quan trọng nhất: người dùng thấy app đang làm việc, không tưởng bị treo |
| Mở kết quả | Các phần hiện lần lượt (fade + trượt nhẹ 8px); vòng độ tin cậy chạy từ 0 lên % | Cảm giác "kết quả vừa ra" |
| Chuyển màn | Kiểu *fade-through* / *shared axis* của Material | Mượt, thống nhất |
| Danh sách → chi tiết | Ảnh và tiêu đề **bay** từ thẻ sang trang chi tiết (Hero) | Giữ mạch nhìn |
| Thêm vào giỏ | Biểu tượng giỏ **nảy nhẹ** và số tăng; rung nhẹ trên điện thoại | Xác nhận đã thêm, không cần thông báo |
| Đang tải dữ liệu | Khung xám nhấp nháy nhẹ (skeleton) thay cho vòng xoay | Trông nhanh hơn |
| Kéo xuống | Làm mới danh mục và giá | Quen tay người dùng điện thoại |
| Nhập chỉ số nước | Chấm trạng thái đổi màu mượt, thanh khoảng trượt tới giá trị | Thấy ngay kết quả |
| Website | Nội dung hiện dần khi cuộn; nút và thẻ có hiệu ứng khi rê chuột | Hiện đại, nhẹ |

**Quy tắc:**

- Thời lượng 150–300 ms, nhẹ nhàng (ease-out).
- Không hiệu ứng nào chặn thao tác.
- Máy có bật "Giảm chuyển động" thì tự tắt hiệu ứng.

**Thư viện dự kiến:**

| Thư viện | Dùng cho |
|---|---|
| `flutter_animate` | Hiệu ứng xuất hiện |
| `animations` | Chuyển màn chuẩn Material |
| `fl_chart` | Biểu đồ nước |
| `camera` | Màn chụp có khung căn |
| `firebase_messaging`, `flutter_local_notifications` | Thông báo |

Không dùng Lottie / hoạt hình nhiều màu.

---

## Giai đoạn 4: Kiểm thử và phát hành

1. Kiểm thử trên máy Android cấu hình thấp (2–3 GB RAM), mạng 3G/4G yếu, mất mạng giữa chừng.
2. Kiểm thử Windows 10 và 11 trên máy chưa cài gì.
3. Phát hành:
   - Google Play: thử nội bộ, rồi chính thức.
   - App Store.
   - Bộ cài Windows có ký số.

---

## Thứ tự và thời gian dự kiến

| Thứ tự | Phần | Thời gian | Ghi chú |
|---|---|---|---|
| 1 | 1.1 Lưu trữ thật | Vài giờ | Cần bạn chấp nhận điều khoản Upstash |
| 2 | Giai đoạn 2.1–2.3 + hiệu ứng lúc phân tích và màn kết quả | 4–5 ngày | Thay đổi người dùng thấy rõ nhất |
| 3 | 1.5–1.8 Ao, thông báo, đơn hàng, đăng nhập | 4–6 ngày | Cần chị chọn có OTP hay không |
| 4 | Phần còn lại của giai đoạn 2–3 (nước, cửa hàng, Windows, web) | 4–5 ngày | |
| 5 | 1.9–1.11 và giai đoạn 4 | 3–4 ngày | |

**Tổng: khoảng 3–4 tuần làm việc.**

Lưu ý: báo giá 5 triệu đã gồm giai đoạn 1. Phần giao diện và hiệu ứng nâng cao (giai đoạn 2–3) vượt khá nhiều so với báo giá hiện tại. Bạn cân nhắc tính thêm hoặc chọn một phần.

## Cần chị và bạn cung cấp

1. Tên miền chính thức.
2. Ảnh sản phẩm (nền trơn, chụp thẳng) và danh sách giá cập nhật.
3. Nội dung bệnh và thuốc cho cá nước mặn, ốc, ếch.
4. Có cần mã OTP khi đăng nhập không (mất phí SMS).
5. Chấp nhận điều khoản Upstash trên Vercel (để lưu dữ liệu thật).
