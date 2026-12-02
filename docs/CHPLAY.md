# Nộp Tôm Cá Khoẻ lên Google Play

Thứ tự: dựng VPS + tên miền (docs/DEPLOY-VPS.md) → đóng gói app trỏ về tên miền → nộp Google Play.
Google Play duyệt bản đầu thường mất vài ngày; tài khoản nhà phát triển **cá nhân** mới tạo phải cho 12 người
dùng thử kín 14 ngày trước khi phát hành công khai (tài khoản **tổ chức** không cần bước này).

## 1. Việc chủ dự án làm (cần thông tin, tiền hoặc giấy tờ của bạn)

- [ ] Tài khoản Google Play Console (phí một lần 25 USD). Nên đăng ký loại **Tổ chức** (cần mã số D-U-N-S, miễn phí)
      để không phải chạy thử kín 14 ngày.
- [ ] Chạy `app/tool/tao-khoa-ky.sh` một lần, tự đặt mật khẩu. **Sao lưu thư mục `~/aquora-keys`** ra nơi khác.
- [ ] Số hotline / Zalo chăm sóc khách, địa chỉ nhận mẫu xét nghiệm → điền `CONTACT_HOTLINE`, `CONTACT_ZALO`,
      `LAB_ADDRESS` trong `deploy/.env`.
- [ ] Dịch vụ gửi mã OTP thật (Zalo ZNS hoặc SMS). Chưa có thì người dùng **không đăng ký được**.
      Đăng ký mẫu tin đúng như `smsText` trong `src/otp.js` (không dấu, mã 6 số tách riêng) để Android tự điền mã
      (SMS User Consent, không cần quyền đọc SMS) và iPhone tự gợi ý mã. Máy chủ gửi số dạng +84.
- [ ] Email hỗ trợ hiện trên trang Google Play và `CONTACT_EMAIL` cho người cần xoá tài khoản mà quên mật khẩu.

## 2. Đóng gói

```
cd app
tool/build-android-release.sh https://<tên miền>
```

Script từ chối nếu địa chỉ không phải HTTPS, máy chủ không trả lời, hoặc chưa có khoá ký. Kết quả:
`app/build/app/outputs/bundle/release/app-release.aab`. Giữ thư mục `app/build/symbols` (đọc báo lỗi).
Mỗi lần nộp bản mới: tăng `version:` trong `app/pubspec.yaml` (ví dụ `1.0.1+2`, số sau dấu + phải tăng).

## 3. Thông tin trên trang Google Play

- Tên app: **Tôm Cá Khoẻ - Chẩn đoán bệnh** (28/30 ký tự). Tên dưới biểu tượng trên máy: **Tôm Cá Khoẻ**
- Mô tả ngắn (≤ 80 ký tự): *Chụp ảnh tôm cá để AI gợi ý bệnh, đo nước ao, tính lượng ăn, hỏi chuyên gia.*
- Mô tả dài: chẩn đoán bằng ảnh (tối đa 4 ảnh) và giọng nói; đánh giá nước ao theo chỉ số hoặc ảnh; tính lượng ăn,
  nhật ký ao, chi phí, tổng kết vụ; nhắc việc; thư viện bệnh; liên hệ chuyên gia, kết quả xét nghiệm.
  Ghi rõ: *Kết quả AI chỉ mang tính tham khảo, không thay xét nghiệm.*
- Danh mục: **Kinh doanh** hoặc **Năng suất** (không chọn Y tế: app không phục vụ sức khoẻ con người).
- Chính sách quyền riêng tư: `https://<tên miền>/chinh-sach-rieng-tu.html`
- Ảnh: biểu tượng 512×512 ở `app/assets/icon/google-play-512.png`. Ảnh bìa 1024×500 và ảnh chụp điện thoại để nộp nằm trong `docs/google-play/`.

## 4. Khai báo An toàn dữ liệu (Data safety)

| Loại dữ liệu | Thu thập | Chia sẻ | Mục đích | Bắt buộc |
|---|---|---|---|---|
| Họ tên | Có | Không | Chức năng app, quản lý tài khoản | Không bắt buộc |
| Số điện thoại | Có | Xác nhận với nhà cung cấp OTP trước khi khai | Chức năng app, quản lý tài khoản, liên lạc | Bắt buộc khi đăng ký, gửi chẩn đoán hoặc yêu cầu gọi lại |
| Mã tài khoản | Có | Không | Quản lý tài khoản, đồng bộ ca và nhật ký | Khi dùng tài khoản |
| Ảnh | Có | Dịch vụ AI đã cấu hình | Chức năng app | Tuỳ tính năng; chẩn đoán bệnh có thể dùng mô tả |
| Nội dung người dùng nhập (mô tả triệu chứng, câu hỏi và số liệu ao gửi để phân tích) | Có | Dịch vụ AI đã cấu hình | Chức năng app | Tuỳ tính năng |
| Ao, nhật ký và lịch sử đồng bộ | Có khi đăng nhập | Không | Đồng bộ giữa các máy | Tuỳ chọn |
| Báo cáo nội dung AI | Có khi gửi | Không | Xem xét nội dung AI | Tuỳ chọn |
| Vị trí, danh bạ, tài chính, sức khoẻ con người | Không | | | |

- Dữ liệu được mã hoá khi truyền: **Có** (HTTPS).
- Người dùng yêu cầu xoá được: **Có**. Trong app: Tài khoản → Xoá tài khoản. Trên web:
  `https://<tên miền>/xoa-tai-khoan.html`. Điền URL HTTPS thật vào Data safety sau khi trang hoạt động công khai.
- Xoá trong app dọn cả bản cục bộ trên thiết bị đang dùng. Bản sao lưu xoay vòng theo cấu hình, mặc định 14 ngày trên máy chủ và 60 ngày ở kho ngoài.
- Giọng nói: app dùng bộ nhận giọng nói của điện thoại để chuyển thành chữ; app không lưu, không gửi âm thanh về
  máy chủ của app.
- App xin đồng ý trước khi gửi ảnh, mô tả hoặc câu hỏi cho dịch vụ AI. Các trường tên và số điện thoại không gửi tới dịch vụ AI. Quyền dùng ảnh cho kho dữ liệu AI là một lựa chọn riêng.
- Đối chiếu mục «Chia sẻ» với thoả thuận của nhà cung cấp AI và OTP thực tế trước khi gửi biểu mẫu. Xem xét cả dịch vụ nhận dạng giọng nói trên bản phát hành.

## 5. Quyền app xin (giải thích khi Google hỏi)

| Quyền | Dùng để |
|---|---|
| INTERNET | Gửi ảnh chẩn đoán, đồng bộ ao |
| RECORD_AUDIO | Nút "Nói triệu chứng" (chỉ khi bấm) |
| POST_NOTIFICATIONS | Nhắc giờ cho ăn, đo nước, cân mẫu |
| RECEIVE_BOOT_COMPLETED | Đặt lại lịch nhắc sau khi điện thoại khởi động lại |
| Camera | Chụp ảnh qua ứng dụng Camera của máy (không xin quyền trực tiếp) |

## 6. Phân loại nội dung, đối tượng

- Bảng câu hỏi phân loại: không bạo lực, không nội dung người lớn, không cờ bạc → mức **Mọi lứa tuổi**.
- Đối tượng mục tiêu: **18 tuổi trở lên** (người nuôi thuỷ sản), không nhắm tới trẻ em.
- Quảng cáo: **Không**. Mua trong app: **Không** (cửa hàng đang tắt).
- Tài khoản để Google duyệt: tạo sẵn một tài khoản thử trên máy chủ thật và ghi vào mục "App access"
  (khi OTP thật đã chạy, Google cần đăng nhập được mà không phải nhận mã).
- Từ kết quả chẩn đoán, đánh giá ảnh nước hoặc trả lời dinh dưỡng, người dùng có thể báo cáo nội dung. Quản trị viên xem và đánh dấu xử lý trong tab **Báo cáo AI**.

## 7. Kiểm tra cuối trước khi bấm phát hành

- [ ] Lệnh kiểm tra cấu hình trong docs/DEPLOY-VPS.md (bước 3) không còn lỗi
- [ ] Sao lưu ra ngoài VPS đã chạy thử được (docs/DEPLOY-VPS.md mục 6), mật khẩu mã hoá đã cất riêng
- [ ] `https://<tên miền>/api/health` trả `"otp"` khác `"log"`, `"ai": true`
- [ ] Cài file .aab qua "Kiểm thử nội bộ" trên một điện thoại Android thật: đăng ký (nhận mã thật), chụp ảnh bằng
      camera, chẩn đoán, nhắc việc hiện thông báo, xoá tài khoản
