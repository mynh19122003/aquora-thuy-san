# Kịch bản demo Tôm Cá Khoẻ cho bà con (09/12/2026)

## Trước giờ demo (làm theo thứ tự)

| Khi nào | Việc | Đạt khi |
|---|---|---|
| Tối nay | Render → Manual Deploy → Deploy latest commit (bắt buộc: có bản OTP hiện mã trên app) | `https://tomcakhoe.onrender.com/assets/admin.css` không còn 404 |
| Tối nay | Cài APK mới (`app/build/app/outputs/flutter-apk/app-release.apk`) lên điện thoại demo, mở thử 1 vòng các bước bên dưới | Không màn nào trắng hay báo lỗi |
| Tối nay | Thử đăng ký 1 lần bằng số phụ (xem bước 2 kịch bản) | Màn OTP hiện ô "Mã OTP của bạn", chạm vào là vào được |
| Tối nay | Chuẩn bị 1 số điện thoại **chưa đăng ký** để demo đăng ký ngày mai (mỗi số chỉ đăng ký được 1 lần) | |
| Tối nay | Sạc đầy pin, tắt cập nhật tự động, bật chế độ không làm phiền | |
| Tối nay | Chụp sẵn 3–4 ảnh tôm bệnh rõ nét và 1 ảnh nước ao, lưu trong thư viện máy | Ảnh nét, đủ sáng |
| Sáng mai, trước 5 phút | Mở `https://tomcakhoe.onrender.com/api/health` để đánh thức máy chủ (bản miễn phí ngủ sau ~15 phút không ai dùng) | Thấy `"ok":true` |
| Sáng mai | Kiểm tra 4G/Wi‑Fi tại chỗ; mang theo điện thoại phát Wi‑Fi dự phòng | |
| Sáng mai | Phóng chữ to: Tài khoản → Chữ to (bà con lớn tuổi dễ đọc) | |

## Kịch bản 12 phút

1. **Mở app (30 giây).** Câu nói: "App giúp bà con xem tôm cá có bệnh không, nước ao tốt không, và cho ăn bao nhiêu là vừa."
2. **Đăng ký tài khoản (2 phút).**
   1. Tab **Tài khoản** → **Đăng ký** → nhập số điện thoại chưa đăng ký, họ tên, mật khẩu → **Gửi mã**.
   2. Màn nhập mã hiện ô chữ to **"Mã OTP của bạn: xxxxxx"** (và một thông báo trên điện thoại).
   3. **Chạm vào ô đó** → mã tự điền và tự xác nhận → vào tài khoản.
   4. Câu nói: "Hôm nay là bản thử nên mã hiện ngay trên màn hình. Bản chính thức mã sẽ gửi qua tin nhắn."
3. **Chẩn đoán bằng ảnh (3 phút).**
   1. Bấm tab **Chẩn đoán** → **Chọn từ thư viện** → chọn ảnh tôm bệnh đã chụp sẵn.
   2. Chọn **Tôm thẻ chân trắng**, ghi vài chữ mô tả ("bỏ ăn, gan nhạt").
   3. Bấm **Chẩn đoán** → **Đồng ý gửi**.
   4. Đọc kết quả, chỉ vào "Độ tin cậy" và cách xử lý.
   5. Nói rõ: "Kết quả để tham khảo; ca nặng thì bấm Liên hệ chuyên gia."
4. **Liên hệ chuyên gia (1 phút).** Bấm **Liên hệ chuyên gia** → **Gửi yêu cầu** → thấy "Đã gửi yêu cầu".
5. **Nước ao (2 phút).** Tab **Nước ao** → nhập pH, độ kiềm → xem đánh giá. Hoặc tab **Chụp ảnh nước** → so với thang 7 màu.
6. **Tính lượng ăn (2 phút).** Trang chủ → **Tính lượng ăn** → nhập số con, cỡ tôm → ra số kg cám mỗi ngày.
7. **Thư viện bệnh (1 phút).** Tab **Thư viện** → tìm "đốm trắng" → mở xem dấu hiệu, cách phòng.
8. **Ảnh của tôi (30 giây).** Đã đăng nhập nên ca vừa chẩn đoán nằm trong **Tài khoản → Ảnh của tôi**, xem lại được.
9. **Hỏi đáp.**

## Khi có sự cố

| Sự cố | Làm gì |
|---|---|
| Bấm Chẩn đoán quay mãi | Máy chủ đang thức dậy. Đợi 30–60 giây, nói chuyện tiếp. Không bấm lại nhiều lần |
| Mất mạng | Chuyển sang Wi‑Fi dự phòng. Tính lượng ăn và Thư viện vẫn xem được |
| Kết quả "Chưa đủ dữ kiện" | Bình thường khi ảnh mờ. Chọn ảnh rõ hơn, thêm mô tả |
| Màn OTP không hiện ô "Mã OTP của bạn" | Máy chủ chưa deploy bản mới. Bỏ qua bước đăng ký, demo tiếp; mọi tính năng chính dùng được khi chưa đăng nhập |
| "Số điện thoại này đã có tài khoản" | Dùng số khác, hoặc bấm Đăng nhập bằng số đó |
| "Số này đã nhận quá nhiều mã" | Mỗi số tối đa 5 mã/ngày. Đổi số khác |
| App treo | Vuốt tắt app, mở lại |

## Không demo ngày mai
- Cửa hàng, trang quản trị.

## Đã kiểm thử
- 08/12/2026: máy ảo Android TomCa_API28 chạy 14 kịch bản tự động, tất cả đạt (gồm đăng ký bằng ô "Mã OTP của bạn"). Kịch bản 12 (chuyên gia nhập kết quả xét nghiệm) chưa chạy thật vì thiếu tài khoản quản trị test.
- 08/12/2026 tối: thêm kho 54 bệnh (có Cua), bỏ dòng nguồn ảnh. Máy ảo iOS iPhone 16e: 13 đạt + 1 bỏ qua (kịch bản 12). APK mới build lúc 19:5x. **Cần deploy lại Render** để máy chủ có 54 bệnh.
- 08/12/2026 20:45: máy ảo Android TomCa_API28 với kho 54 bệnh: 14 kịch bản chạy hết, "All tests passed". Render đã deploy (54 bệnh).
