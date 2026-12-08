# Yêu cầu Codex — Thay ảnh 4 ô chức năng trang chủ cho đúng nội dung (Claude giao Bin, 08/12/2026)
Đọc CLAUDE.md trước. Chỉ làm đúng việc dưới. Không xoá file ảnh cũ (có thể còn dùng ở màn khác).

Góp ý người dùng: ảnh 4 ô trên trang chủ (app/lib/ui/home_screen.dart, dòng ~31–58) không khớp chức năng.
Mây đã tìm nguồn ảnh + giấy phép: **docs/nghien-cuu/anh-trang-chu.md** (đọc kỹ từng mục, nhất là mục 0 và 5).

| Ô | Hiện tại | Cần |
|---|---|---|
| Chẩn đoán bệnh | ca.webp (cá bơi) | cá BỆNH thấy rõ vết XUẤT HUYẾT đỏ (khuyên dùng: USGS VHS, Public Domain; dự phòng: MatsyaDx-BD cá trắm cỏ CC BY 4.0) |
| Màu nước ao | nuoc.webp (gợn sóng) | mặt ao thấy rõ màu nước (khuyên dùng: Louisiana Catfish Ponds; CC0 dự phòng Fish_Farming_Ponds) |
| Hướng dẫn cho ăn | an.webp | người rải cám cho cá (khuyên dùng: Fishery_employee_feeds_fish, Public Domain) |
| Tính lượng ăn | ao.webp | cân/đong cám viên (khuyên dùng: Weighing_fish_food, CC BY 2.0; hoặc cam-vien.webp đã có) |

## Việc làm
1. Tải ảnh ứng viên (dùng link trong file của Mây) vào thư mục tạm riêng `app/tool/phuong_an/photos/tai-ve/` (KHÔNG commit thư mục này — thêm vào .gitignore nếu chưa có).
   Chỉ tải từ wikimedia.org, usgs.gov / amazonaws của USGS, usda.gov, data.mendeley.com.
2. MỞ XEM từng ảnh (xem ảnh thật), chọn tấm rõ nội dung nhất ở cỡ nhỏ ~160×100 dp, không lộ mặt người rõ, không có chữ/logo/nhãn A-B-C.
   Ô Chẩn đoán: vết đỏ xuất huyết phải nhìn thấy rõ khi thu nhỏ. Nếu ứng viên khuyên dùng không rõ thì thử ứng viên khác.
3. Cắt khung 16:10 tập trung vào chủ thể, xuất WebP ~800×500, chất lượng ~80, mỗi ảnh ≤ 80 KB (dùng công cụ có sẵn trên máy: sips/cwebp/python PIL — không cài thêm; thiếu công cụ thì báo lại).
   Đặt tên mới: `benh-xuat-huyet.webp`, `mau-nuoc-ao.webp`, `rai-cam.webp`, `can-cam.webp` trong app/assets/photos/.
4. Thêm hằng số mới trong AppPhotos (app/lib/theme.dart) kèm nhãn mô tả tiếng Việt cho trình đọc màn hình, và đổi 4 ô trang chủ sang ảnh mới. Không đổi ảnh ở các màn khác.
5. Ảnh CC BY: thêm ghi công vào LicenseRegistry trong app/lib/main.dart (như ảnh tôm bệnh), KHÔNG hiện trên màn hình. Ghi đủ nguồn vào app/tool/phuong_an/photos/NGUON-ANH.md (tác giả, link gốc, giấy phép, "đã cắt khung").
6. Cập nhật test nếu có test kiểm tra tên file/nhãn ảnh trang chủ.
7. Chỉ dart format file đã sửa. Cập nhật `.phoi-hop/ban-giao-bin-anh-trang-chu.md` sau mỗi bước; xong dòng đầu ghi XONG + 4 ảnh đã chọn (nguồn, giấy phép, dung lượng).
Không tìm/tải được ảnh đạt yêu cầu cho ô nào thì giữ ảnh cũ cho ô đó và ghi rõ lý do.
