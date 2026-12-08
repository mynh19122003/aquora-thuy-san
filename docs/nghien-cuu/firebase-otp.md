# Nghiên cứu chi phí & chính sách gửi OTP SMS qua Firebase Authentication (Phone Auth)

- **Người thực hiện:** Mây (`[TIM-TAI-LIEU]`)
- **Ngày tra cứu:** 08/12/2026
- **Nguồn chính thức đối chiếu:**
  - [Firebase Pricing](https://firebase.google.com/pricing) *(ngày cập nhật trên trang: chưa tìm thấy qua công cụ tìm kiếm web)*
  - [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing) *(ngày cập nhật trên trang: chưa tìm thấy qua công cụ tìm kiếm web)*
  - [Firebase Authentication Limits](https://firebase.google.com/docs/auth/limits) *(ngày cập nhật trên trang: chưa tìm thấy qua công cụ tìm kiếm web)*

---

## 1. Gói Spark (miễn phí) và gói Blaze (trả theo mức dùng): giá gửi SMS OTP tới Việt Nam (+84)

### 1.1. Gói Spark (miễn phí) có gửi được SMS OTP thật không?
- **Không gửi được SMS OTP thật.** Theo chính sách hiện hành của Firebase (có hiệu lực từ ngày **01/09/2024**), tính năng **Phone Authentication (gửi SMS)** không còn hỗ trợ trên gói Spark miễn phí; dự án **bắt buộc phải liên kết tài khoản Google Cloud Billing (nâng lên gói Blaze)** để bật và gửi SMS xác thực, nếu không sẽ gặp lỗi `BILLING_NOT_ENABLED` / `auth/billing-not-enabled`.
  - Nguồn: [Firebase Pricing](https://firebase.google.com/pricing), [Firebase Authentication Docs](https://firebase.google.com/docs/auth), [Firebase Support FAQ](https://firebase.google.com/support/faq).
- **Ngoại lệ khi phát triển:** Trên gói Spark chỉ có thể dùng **số điện thoại thử nghiệm (fictional test phone numbers)** khai báo sẵn trong Firebase Console — không gửi tin nhắn SMS thật (chi tiết ở mục 3).
  - Nguồn: [Firebase Authentication Docs — Phone Auth](https://firebase.google.com/docs/auth).

### 1.2. Gói Blaze (Pay-as-you-go) tính phí thế nào?
- **Mức miễn phí hằng ngày (No-cost allowance):** Khi đã ở gói **Blaze**, **10 tin SMS đầu tiên mỗi ngày** trên toàn dự án (tính gộp cho Phone Auth và SMS MFA) **không bị tính phí** (tương đương tối đa ~300 tin/tháng nếu dùng rải đều ≤10 tin/ngày). Lưu ý: dù dùng dưới 10 tin/ngày vẫn **bắt buộc gắn thẻ/tài khoản thanh toán (Blaze)**.
  - Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing), [Firebase Pricing](https://firebase.google.com/pricing).
- **Từ tin SMS thứ 11/ngày trở đi:** Tính phí **trên mỗi tin SMS được gửi đi** (per SMS sent), phụ thuộc quốc gia/vùng nhận số điện thoại. Hệ thống tính phí ngay khi gửi tin đi, kể cả khi người dùng không nhập mã OTP để hoàn tất xác thực.
  - Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing).
- **Lưu ý phân biệt phí MAU và phí SMS:** Tài khoản đăng nhập thông thường (Email, Google, Apple, Phone…) thuộc Tier 1 được miễn phí tới **50.000 người dùng hoạt động hằng tháng (MAU)** (từ 50.001–100.000 MAU là $0,0055/MAU), nhưng **chi phí gửi tin nhắn SMS OTP được tính riêng** và **không** nằm trong hạn mức 50.000 MAU miễn phí này.
  - Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing).
- **Giới hạn lưu lượng (Quota) trên gói Blaze:**
  - Firebase Authentication tiêu chuẩn: tối đa **900 SMS/phút** và **3.000 SMS/ngày**; tối đa **150 yêu cầu xác thực/IP/giờ** (chống lạm dụng).
  - Firebase Authentication with Identity Platform: không giới hạn mặc định hoặc có thể yêu cầu nâng hạn mức.
  - Nguồn: [Firebase Authentication Limits](https://firebase.google.com/docs/auth/limits).

### 1.3. Giá mỗi SMS tới số Việt Nam (+84)
- Theo bảng giá chính thức của **Google Cloud Identity Platform** (áp dụng cho Firebase Phone Authentication):
  - **Việt Nam (`VN`, `+84`):** **0,13 USD / SMS** (tính cho từng tin vượt mức 10 tin miễn phí/ngày).
  - Quy đổi tham khảo (~25.000–25.500 VNĐ/USD): khoảng **3.250 – 3.315 VNĐ / tin SMS OTP**.
  - Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing).
- *(So sánh tham khảo: Mỹ/Canada khoảng 0,01 USD/SMS; nhiều quốc gia khác dao động từ ~0,04 USD đến trên 0,46 USD/SMS tùy cước nhà mạng và mức độ rủi ro gian lận SMS pumping.)*
  - Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing), [Firebase Pricing](https://firebase.google.com/pricing).

---
## 2. Lịch sử hạn mức miễn phí (2019–2024) và lý do trước đây bạn thử "không tốn phí"

### 2.1. Các mốc thay đổi chính sách miễn phí của Firebase Phone Auth
- **Giai đoạn trước giữa năm 2023 (khoảng 2019–2023):** Firebase từng cung cấp hạn mức miễn phí rất rộng cho Phone Authentication là **10.000 lượt xác minh SMS/tháng** (trên cả gói Spark lẫn mức miễn phí mở đầu của gói Blaze). Vượt 10.000 lượt/tháng mới bắt đầu tính phí theo nhóm quốc gia.
  - Nguồn: [Firebase Pricing (lịch sử chính sách được tổng hợp từ tài liệu Firebase & cộng đồng lập trình)](https://firebase.google.com/pricing), [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing).
- **Giai đoạn giữa năm 2023 (chuyển sang mô hình Google Cloud Identity Platform):**
  - Google gửi thông báo vào tháng 4 và tháng 6/2023 về việc thay đổi biểu phí SMS, áp dụng chính thức từ **01/08/2023**: bỏ hẳn hạn mức **10.000 lượt/tháng**, rút xuống chỉ còn **10 SMS miễn phí/ngày** (~300 tin/tháng) và tính phí riêng từng quốc gia ngay từ tin thứ 11/ngày.
  - Do nhiều lập trình viên không nhận được thông báo kịp thời và bị phát sinh hóa đơn cao bất ngờ, ngày **09/08/2023** Google tạm hoàn tác đợt áp dụng đầu tiên và hoàn tiền các khoản phát sinh trong ngắn hạn, sau đó tái cấu trúc toàn bộ Firebase Authentication theo bảng giá Google Cloud Identity Platform với mức miễn phí chuẩn mới là **10 SMS/ngày** *(ngày chính xác của đợt áp dụng lại cố định sau hoàn tác: chưa tìm thấy trong nguồn chính thức hiện tại)*.
  - Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing), [Firebase Support FAQ](https://firebase.google.com/support/faq).
- **Mốc 01/09/2024 — Bắt buộc gói Blaze (Cloud Billing):**
  - Từ ngày **01/09/2024**, Firebase ngừng hỗ trợ gửi SMS thật cho Phone Authentication trên gói miễn phí **Spark** để chống lạm dụng SMS (SMS pumping / toll fraud) và nâng chất lượng dịch vụ.
  - Mọi dự án muốn gửi SMS thật đều phải gắn tài khoản **Google Cloud Billing (gói Blaze)**; nếu vẫn ở Spark sẽ nhận lỗi `auth/billing-not-enabled` / `BILLING_NOT_ENABLED`.
  - Nguồn: [Firebase Authentication Docs](https://firebase.google.com/docs/auth), [Firebase Support FAQ](https://firebase.google.com/support/faq).

### 2.2. Vì sao trước đây bạn thử gửi OTP Firebase mà "không tốn phí"?
Có 4 lý do phổ biến (có thể kết hợp cùng lúc):
1. **Thử trước giai đoạn 2023–09/2024 (hạn mức cũ):** Trước giữa năm 2023, gói **Spark** vẫn gửi được SMS thật miễn phí tới **10.000 lượt/tháng** mà không cần thẻ thanh toán. Trước **01/09/2024**, một số dự án cũ vẫn có thể gửi thử ít tin nhắn trước khi Firebase siết bắt buộc Cloud Billing.
   - Nguồn: [Firebase Pricing](https://firebase.google.com/pricing), [Firebase Support FAQ](https://firebase.google.com/support/faq).
2. **Dùng trong ngưỡng miễn phí 10 SMS/ngày trên gói Blaze:** Nếu bạn đã nâng lên Blaze nhưng khi thử chỉ gửi vài tin mỗi ngày (≤ 10 tin/ngày), Google Cloud **không tính tiền** nên hóa đơn vẫn là 0 USD.
   - Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing).
3. **Dùng số điện thoại thử nghiệm (fictional test phone numbers):** Khai báo số giả lập trong Firebase Console thì hoàn toàn miễn phí và không cần gói Blaze (không gửi SMS thật ra nhà mạng).
   - Nguồn: [Firebase Authentication Docs — Phone Auth](https://firebase.google.com/docs/auth).
4. **Dùng tín dụng miễn phí ban đầu của Google Cloud (Free Trial Credit):** Nếu tài khoản Google Cloud liên kết gói Blaze khi đó còn hạn mức khuyến mãi (ví dụ $300 dùng thử cho tài khoản mới), phí SMS phát sinh bị trừ vào credit nên thẻ không bị trừ tiền thật.
   - Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing).

---

## 3. Số điện thoại thử nghiệm (Test Phone Numbers) trong Firebase

- **Có miễn phí không?** **Có — hoàn toàn miễn phí**, không trừ vào hạn mức 10 SMS/ngày, không phát sinh cước SMS và không bị giới hạn tốc độ (throttling) như SMS thật.
  - Nguồn: [Firebase Authentication Docs — Phone Auth](https://firebase.google.com/docs/auth), [Google Cloud Identity Platform — Testing Phone Auth](https://cloud.google.com/identity-platform/docs).
- **Giới hạn bao nhiêu số?** Tối đa **10 số điện thoại thử nghiệm** cho mỗi dự án (hoặc mỗi tenant nếu bật multi-tenancy), mỗi số gắn với một **mã xác minh 6 chữ số cố định** khai báo trong Firebase Console (`Authentication > Sign-in method > Phone > Phone numbers for testing`) hoặc Google Cloud Console (`Identity Providers`).
  - Nguồn: [Firebase Authentication Docs — Phone Auth](https://firebase.google.com/docs/auth), [Google Cloud Identity Platform Docs](https://cloud.google.com/identity-platform/docs).
- **Có gửi SMS thật không?** **Không.** Khi ứng dụng gửi yêu cầu xác thực cho số thử nghiệm đã khai báo, Firebase **không gửi tin nhắn SMS qua nhà mạng**; người kiểm thử chỉ cần nhập đúng mã 6 chữ số đã cấu hình sẵn là đăng nhập thành công, tài khoản tạo ra hoạt động giống hệt người dùng thật.
  - Nguồn: [Firebase Authentication Docs — Phone Auth](https://firebase.google.com/docs/auth), [Google Cloud Identity Platform Docs](https://cloud.google.com/identity-platform/docs).
- **Yêu cầu & lưu ý kỹ thuật:**
  - Số phải viết đúng chuẩn quốc tế **E.164** (ví dụ `+1 650-555-3434`), **không được trùng với số điện thoại thật của người dùng** và chưa tồn tại trong danh sách user hiện có.
  - Không để lộ hoặc đưa mã kiểm thử dễ đoán lên môi trường sản xuất (production).
  - Nguồn: [Firebase Authentication Docs — Phone Auth](https://firebase.google.com/docs/auth), [Google Cloud Identity Platform Docs](https://cloud.google.com/identity-platform/docs).

---
## 4. Firebase có chặn/giới hạn SMS tới Việt Nam (+84) không? (SMS region policy & tỉ lệ gửi thành công)

### 4.1. Chính sách vùng SMS (SMS Region Policy)
- Firebase Authentication (qua Google Cloud Identity Platform) cung cấp tính năng **SMS region policy** trong Firebase Console (`Authentication > Settings > SMS region policy`) để chống lạm dụng SMS (SMS pumping / toll fraud).
  - Bạn chỉ được chọn **một trong hai chế độ**: **Allowlist-only** (chỉ cho phép các quốc gia được chọn) hoặc **Denylist-only** (cho phép toàn cầu trừ các quốc gia bị chặn); cấu hình có hiệu lực ngay lập tức.
  - **Không có quy định cấm vĩnh viễn Việt Nam (+84)**, nhưng Google khuyến nghị mạnh mẽ dùng **Allowlist** chỉ mở đúng thị trường hoạt động (ví dụ chỉ mở **Vietnam / VN**) để tránh bị bot tấn công đốt tiền SMS sang các nước khác.
  - Với dự án bật multi-tenancy, phải cấu hình SMS region policy riêng cho từng tenant.
  - Nguồn: [Firebase Authentication Docs — SMS Region Policy](https://firebase.google.com/docs/auth), [Google Cloud Identity Platform Docs — SMS Regions](https://cloud.google.com/identity-platform/docs).

### 4.2. Chặn tạm thời theo nhà mạng/vùng & lỗi `Error code: 39` ở Việt Nam
- **Cơ chế bảo vệ tự động của Google:** Ngay cả khi Việt Nam (`+84`) đã nằm trong Allowlist, hệ thống chống gian lận tự động của Firebase/Identity Platform liên tục theo dõi **tỉ lệ xác thực thành công** (tỉ lệ tin gửi đi được người dùng nhập mã thành công — ngưỡng lành mạnh thường khoảng **70–85%**). Nếu một nhà mạng hoặc khu vực có tỉ lệ nhận/xác thực quá thấp, bị lọc tin rác nặng hoặc có dấu hiệu bất thường, Google có thể **tạm thời chặn định tuyến SMS tới vùng/nhà mạng đó** và trả về lỗi `Error code: 39` (`auth/error-code:-39`, lỗi từ `SendVerificationCode`).
  - Nguồn: [Firebase Authentication Docs](https://firebase.google.com/docs/auth), [Google Cloud Identity Platform Docs](https://cloud.google.com/identity-platform/docs).
- **Tỉ lệ gửi thành công thực tế tại Việt Nam:** Số liệu phần trăm chính thức riêng cho từng nhà mạng Việt Nam (Viettel, VinaPhone, MobiFone): **chưa tìm thấy** trong tài liệu chính thức của Firebase/Google Cloud. Trên thực tế, cộng đồng lập trình tại Việt Nam ghi nhận đôi lúc gặp lỗi `Error code: 39` hoặc tin nhắn đến chậm/không đến ở một số đầu số/nhà mạng khi chưa bật đầy đủ **App Check (Play Integrity / DeviceCheck)**, **reCAPTCHA**, hoặc sai chuẩn định dạng **E.164** (phải bỏ số `0` đầu: `+8490xxxxxxx`).
  - Nguồn: [Firebase Authentication Docs](https://firebase.google.com/docs/auth), [Google Cloud Identity Platform Docs](https://cloud.google.com/identity-platform/docs).
- **Khuyến nghị chính thức của Firebase:** Vì tuyến nhà mạng quốc tế có thể bị chặn/lọc bất ngờ, Firebase khuyến cáo nên chuẩn bị sẵn phương thức đăng nhập dự phòng (Email/Password, đăng nhập Google/Apple, hoặc OTP qua kênh nội địa/Custom Auth).
  - Nguồn: [Firebase Authentication Docs](https://firebase.google.com/docs/auth).

---
## 5. So sánh nhanh chi phí với Zalo ZNS và eSMS / SpeedSMS tại Việt Nam

| Kênh gửi OTP | Giá tham khảo mỗi tin OTP tới số VN | Cách tính phí | Thủ tục đăng ký | Lưu ý chính |
|---|---|---|---|---|
| **Firebase Phone Auth (Blaze)** | **0,13 USD/SMS** (~3.250–3.315 VNĐ/SMS; 10 tin đầu/ngày miễn phí) | Tính trên **mỗi tin gửi đi** (kể cả khách không nhập mã) | Cần tài khoản **Google Cloud Billing** (thẻ quốc tế); **không** cần GPKD Việt Nam | Tích hợp nhanh sẵn với Firebase Auth, nhưng giá cao nhất gấp ~4–10 lần kênh nội địa; dễ gặp rủi ro phí tăng nếu bị bot quét nếu không bật App Check & Allowlist VN. Nguồn: [Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing), [Firebase Pricing](https://firebase.google.com/pricing). |
| **Zalo ZNS (mẫu Xác thực OTP)** | **300 VNĐ/tin** *(chưa gồm VAT; tính VAT 10% khoảng ~330 VNĐ/tin)* | Chỉ tính phí **tin gửi thành công**; tin OTP đến trễ >15 giây không tính phí | Bắt buộc có **Zalo OA xác thực doanh nghiệp/hộ kinh doanh** (GPKD/giấy phép hộ kinh doanh + công văn xác thực theo mẫu, duyệt ~2–3 ngày làm việc). Gói OA Cơ bản miễn phí; gói nâng cao 1–6 triệu VNĐ/năm | Rẻ nhất và rất hợp người dùng phổ thông tại Việt Nam; tuy nhiên chỉ gửi được tới số có dùng Zalo (cần kênh dự phòng SMS hoặc đăng nhập khác cho số không dùng Zalo). Nguồn: [Zalo Cloud](https://zalo.cloud), [Zalo OA](https://oa.zalo.me). |
| **eSMS.vn (ViHAT)** | - **Đầu số cố định (OTP/CSKH):** ~**450 VNĐ/SMS**<br>- **SMS Brandname CSKH/OTP:** giá theo ngành & sản lượng *(chưa công bố mức cố định chung, cần báo giá)*<br>- *(Tham khảo Brandname QC: ~520 VNĐ/SMS dưới 5.000 tin)* | Nạp tiền trước, trừ theo sản lượng gửi; miễn phí khởi tạo tài khoản web (Brandname CSKH có thể có phí duy trì theo nhà mạng) | Đăng ký Brandname cần **GPKD / hộ kinh doanh**, bản khai đăng ký tên định danh, giấy tờ chứng minh thương hiệu (nếu tên Brandname khác tên công ty) | Đi qua đường truyền nhà mạng trong nước ổn định hơn tuyến quốc tế; giá đầu số cố định rẻ hơn Firebase ~7 lần. Nguồn: [eSMS.vn](https://esms.vn). |
| **SpeedSMS.vn** | - **Đầu số ngẫu nhiên / Long Code (`sms_type=2`):** ~**300 VNĐ/SMS** (Viettel), ~**250 VNĐ/SMS** (Mobi/Vina/VNMB/Gmobile) *(đã gồm 10% VAT)*<br>- **Brandname mặc định (`Verify`/`Notify`, `sms_type=4`):** ~**750 VNĐ/SMS** *(đã gồm 10% VAT)*<br>- **Brandname riêng:** theo báo giá nhà mạng *(chưa công bố mức cố định chung)* | Nạp tiền trước; gói `Verify`/đầu số **0đ phí khởi tạo & 0đ phí duy trì** | - Dùng Brandname mặc định (`Verify`/`Notify`) hoặc đầu số: **không cần giấy tờ nhà mạng**, tạo tài khoản tại `connect.speedsms.vn`, lấy API token là chạy ngay<br>- Dùng Brandname riêng: cần GPKD + công văn đóng dấu, duyệt ~2–3 ngày làm việc | Tích hợp nhanh nhất trong các bên nội địa nếu chưa có Brandname riêng; giá vẫn rẻ hơn Firebase ~4–11 lần. Nguồn: [SpeedSMS.vn](https://speedsms.vn). |

*(Lưu ý: Bảng giá Zalo ZNS, eSMS và SpeedSMS đều mang tính tham khảo tại thời điểm tra cứu 08/12/2026 và có thể thay đổi theo chính sách VAT, sản lượng cam kết hoặc quy định nhà mạng Việt Nam; ngày cập nhật cụ thể trên từng trang giá nội địa: chưa tìm thấy.)*

---
## 6. Kết luận ngắn gọn cho app Tôm Cá Khoẻ

1. **Firebase gửi SMS OTP hiện KHÔNG còn miễn phí trên gói Spark:** từ 01/09/2024 bắt buộc gắn thẻ thanh toán (gói Blaze); mỗi ngày chỉ miễn phí 10 tin đầu, từ tin thứ 11 gửi về số Việt Nam tốn **0,13 USD/tin (~3.300 VNĐ/tin)** ([Google Cloud Identity Platform Pricing](https://cloud.google.com/identity-platform/pricing)).
2. **Với vài trăm người dùng** (nếu giữ đăng nhập lâu, chỉ gửi OTP khi tạo tài khoản mới hoặc đổi máy — khoảng 100–300 lượt OTP/tháng): nếu rải đều ≤10 tin/ngày thì gần như **0 đồng**; nếu dồn nhiều trong vài ngày cao điểm sẽ tốn khoảng **300.000 – 1.000.000 VNĐ/tháng**.
3. **Với vài nghìn người dùng** (ước tính 1.000 – 3.000 lượt gửi OTP/tháng): dùng Firebase sẽ tốn khoảng **2,3 – 9,9 triệu VNĐ/tháng** (chưa kể rủi ro phát sinh cao nếu bị spam OTP mà không khóa Allowlist Việt Nam).
4. **Gợi ý tiết kiệm cho Tôm Cá Khoẻ:** Với cùng 1.000 – 3.000 OTP/tháng, chuyển sang **Zalo ZNS (~330 VNĐ/tin gồm VAT)** chỉ tốn khoảng **330.000 – 990.000 VNĐ/tháng** (nếu có GPKD/Hộ kinh doanh để xác thực Zalo OA), hoặc dùng **SpeedSMS/eSMS (~250 – 750 VNĐ/tin)** tốn khoảng **250.000 – 2,25 triệu VNĐ/tháng** — rẻ hơn Firebase **4 đến 10 lần** ([Zalo Cloud](https://zalo.cloud), [SpeedSMS.vn](https://speedsms.vn), [eSMS.vn](https://esms.vn)).
