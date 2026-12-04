# Phản hồi duyệt đợt 1 (lần 2): DUYỆT hướng xanh ngọc, làm tiếp đợt 2–7

> **Tạm dừng (04/12/2026):** chủ dự án chưa ưng hướng này. Xem `docs/YEU-CAU-CODEX-10-PHUONG-AN.md`.

Ngày 04/12/2026. Xem 2 ảnh dựng thử `screenshots/01-trang-chu-390x844.png`, `screenshots/02-chan-doan-benh-390x844.png`.
**Duyệt hướng thiết kế.** Bố cục đã khớp 5 ảnh mẫu và các mục C của `PHAN-HOI-DUYET-1.md`. Làm tiếp đợt 2–7 theo
`docs/YEU-CAU-CODEX-GIAO-DIEN.md`, kèm các chỉnh sửa dưới đây (gộp vào đợt tương ứng, không cần gửi duyệt lại).

## Đã đạt
- Trang chủ: logo + tên + mô tả, ảnh toàn cảnh ao có mép sóng, lưới 2×2 thẻ có ảnh, ô icon `brandSoft`, thanh 4 tab có viên thuốc.
- Chẩn đoán: đầu gọn + nút quay lại + Lịch sử, chuyển *Bệnh tôm cá | Nước ao*, dải ảnh thấp có khung ngắm, chip loài có
  icon, thẻ Tải ảnh (nút đặc + nút nhạt), ô tích triệu chứng, nút Gửi dính đáy màn.
- Ảnh thật có nguồn và giấy phép Pexels/Unsplash.

## Phải sửa
1. **Ảnh chưa vào app.** `ao.webp`, `ca.webp`, `nuoc.webp`, `an.webp` và `NGUON-ANH.md` đang nằm trong
   `app/build/screenshots/duyet-lai/app/assets/photos/` (thư mục build, không lên git). Đợt 2: chuyển sang
   `app/assets/photos/`, khai báo trong `pubspec.yaml`, kiểm tra mỗi ảnh ≤ 150 KB, tổng ≤ 2 MB.
2. **Thẻ "Tính lượng ăn" chưa có ảnh.** Tìm ảnh thật về thức ăn/cám viên hoặc rải cám ở ao (Pexels/Unsplash), ghi
   nguồn. Chưa tìm được thì giữ minh hoạ nhưng làm cho cùng chiều cao và cảm giác với 3 thẻ ảnh.
3. **Tên thẻ Trang chủ xuống 2 dòng** ("Chẩn đoán / bệnh", "Hướng dẫn / cho ăn"): thu khoảng cách ô icon–chữ–mũi tên
   hoặc bỏ mũi tên trong thẻ ảnh để tên nằm 1 dòng ở 390 dp; ở 360 dp và chế độ Chữ to được xuống dòng nhưng không cắt chữ.
4. **Nút "Chọn từ thư viện" bị xuống 2 dòng.** Đổi chữ thành "Chọn ảnh có sẵn" hoặc xếp 2 nút chồng nhau ở màn hẹp.
   Không để chữ trong nút xuống dòng.
5. **Chip loài thấp (~36 dp).** Vùng bấm phải ≥ 48 dp (chip có thể nhìn 40 dp nhưng vùng chạm đủ 48).
6. **"Kết quả gần đây" khi trống** chỉ ghi "Kết quả chẩn đoán sẽ hiện ở đây." → nói cách bắt đầu và có nút
   "Chụp ảnh chẩn đoán" (theo mục 2 "Trạng thái đủ").
7. Màn kết quả (đợt 4) theo đúng mẫu `02`: thẻ *Nhận định của AI*, tên bệnh to màu `brand`, vòng tin cậy lấy đúng
   `confidence` + chữ Cao/Trung bình/Thấp, *Việc nên làm* 1-2-3, nút gọi chuyên gia; AI không xác định được thì nói rõ
   bước tiếp theo, không hiện "0%".
8. Mỗi đợt chụp lại 2 cỡ điện thoại + Windows 1280×800, lưu vào `.design/tom-ca-khoe/screenshots/`.
