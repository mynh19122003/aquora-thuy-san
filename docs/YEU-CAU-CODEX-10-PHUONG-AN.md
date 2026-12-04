# Yêu cầu cho Codex: dựng 10 phương án giao diện để khách chọn

Ngày 04/12/2026. **Tạm dừng** đợt 2–7 trong `.design/tom-ca-khoe/PHAN-HOI-DUYET-2.md`. Chủ dự án xem 2 ảnh dựng thử xanh
ngọc và **chưa ưng**: đúng bố cục mẫu nhưng trông còn "app mẫu", chưa hiện đại. Việc lần này: dựng **10 phương án khác
hẳn nhau**, chụp ảnh để chủ dự án chọn 1 (hoặc ghép 2). **Chưa sửa giao diện thật của app.**

## 0. Skill bắt buộc (đã cài ở `~/.agents/skills`)

Dùng cho **từng** phương án:

| Skill | Dùng để |
|---|---|
| `frontend-design` | Mỗi phương án có một ý tưởng thẩm mỹ riêng, rõ ràng, có chủ đích; tránh giao diện "mẫu có sẵn" |
| `ui-ux-pro-max` | `python3 ~/.agents/skills/ui-ux-pro-max/scripts/search.py "<từ khoá>" --design-system` để chọn bảng màu + cặp font cho từng phương án; `--stack flutter` khi viết code; đọc `references/pro-rules.md` |
| `design-tokens` | Mỗi phương án một bộ token đầy đủ (màu, chữ, khoảng cách, bo góc, bóng) |
| `design-review` | Tự chấm từng phương án bằng ảnh chụp thật, sửa lỗi nặng trước khi gửi |

Không dùng skill `flutter-*` / `dart-*` để quyết định thiết kế.

## 1. Giữ nguyên (mọi phương án)

- Người dùng, bối cảnh, yêu cầu bắt buộc ở `docs/YEU-CAU-CODEX-GIAO-DIEN.md` mục 1–2: chữ thân ≥ 16 sp, tương phản
  ≥ 4.5:1, vùng bấm ≥ 48 dp, nút chính ≥ 52 dp, tiếng Việt có dấu đúng, nút Gửi luôn thấy.
- Nội dung, luồng, điều hướng 4 tab (Trang chủ · Chẩn đoán · Dinh dưỡng · Tài khoản) theo
  `INFORMATION_ARCHITECTURE.md`. Phương án được đổi cách **thể hiện** điều hướng (thanh nổi, thanh dưới, nút giữa…).
- Thương hiệu Tôm Cá Khoẻ, logo `app/assets/brand/logo.png`. Không bịa số liệu. Ảnh thật có giấy phép (dùng lại 4 ảnh
  đã tìm, thêm ảnh mới thì ghi nguồn vào `NGUON-ANH.md`) hoặc minh hoạ tự vẽ.
- Font phải là OFL, hỗ trợ tiếng Việt đầy đủ (thử chữ "Tôm Cá Khoẻ, ỗ ữ ặ ợ"), đóng gói trong app.

## 2. Mười hướng (gợi ý, được thay nếu có ý tốt hơn, nhưng 10 cái phải khác nhau rõ)

| # | Tên | Ý chính |
|---|---|---|
| 01 | Xanh ngọc nâng cấp | Giữ tinh thần 5 ảnh mẫu nhưng làm lại cho hiện đại: ảnh tràn viền, chữ đậm lớn, ít viền, khoảng trắng thoáng |
| 02 | Bento | Lưới ô kích thước khác nhau; ô *Chẩn đoán bằng ảnh* to nhất, các ô khác nhỏ dần theo mức quan trọng |
| 03 | Mặt nước kính | Ảnh ao làm nền cả đầu màn, thẻ kính mờ (blur) nổi lên trên; đo tương phản chữ trên kính |
| 04 | Đêm ao (nền tối) | Nền xanh than đậm, điểm nhấn ngọc sáng; phải đọc rõ ngoài nắng (đo tương phản) |
| 05 | Chữ làm chủ | Gần như không trang trí, chữ rất to và đậm, phân cấp bằng cỡ chữ; kiểu tạp chí tối giản |
| 06 | Dải màu nước | Nền chuyển màu mềm ngọc → lam (mesh gradient), thẻ trắng bo lớn, cảm giác app công nghệ |
| 07 | Camera trước tiên | Trang chủ xoay quanh một nút lớn "Chụp ảnh tôm cá" ở giữa; các việc khác là hàng gọn bên dưới |
| 08 | Material 3 Expressive | Hình khối tròn/viên thuốc lớn, màu đặc, nút to, chuyển động có chủ đích |
| 09 | Đồng quê vẽ tay | Minh hoạ phẳng tự vẽ (tôm, cá, ao, quạt nước) thay ảnh; màu xanh lá + cát + ngọc; ấm, gần gũi |
| 10 | Trợ lý AI | Trang chủ như một người trợ lý: lời chào, ô hỏi "Hôm nay ao của anh/chị thế nào?", nút gợi ý nhanh |

## 3. Mỗi phương án dựng 3 màn, cỡ 390×844

1. **Trang chủ** (có 1 kết quả gần đây giả lập, ghi rõ "dữ liệu mẫu" trong code, không hiện chữ đó trên ảnh).
2. **Chẩn đoán bệnh**: chọn loài, tải ảnh, ô tích triệu chứng, nút Gửi.
3. **Kết quả chẩn đoán**: tên bệnh, vòng/thanh tin cậy + chữ Cao/Trung bình/Thấp, 1–2 câu giải thích, *Việc nên làm*
   1-2-3, nút gọi chuyên gia.

Thêm 1 ảnh Trang chủ ở 360×780 cho mỗi phương án để thấy màn nhỏ có vỡ không.

## 4. Cách làm kỹ thuật

- **Không sửa** `app/lib/` của app thật (trừ khi cần khai báo font/ảnh trong `pubspec.yaml`). Dựng phương án trong
  `app/tool/phuong_an/`: mỗi phương án một file `pa01_xanh_ngoc.dart` … (theme + 3 màn tĩnh dùng dữ liệu giả lập),
  một golden test `app/tool/phuong_an/chup_phuong_an_test.dart` chụp tất cả, nạp font giống `tool/screenshots/chup_test.dart`.
- Script `app/tool/chup-phuong-an.sh` chạy test đó với `--update-goldens`.
- Ảnh ra `.design/tom-ca-khoe/phuong-an/NN-ten/{1-trang-chu,2-chan-doan,3-ket-qua,1-trang-chu-360}.png`.
- Font mới để `app/assets/fonts/` kèm giấy phép OFL. Ảnh mới: WebP ≤ 150 KB.
- `flutter analyze && flutter test` của app vẫn phải đạt.

## 5. Bàn giao để chủ dự án chọn

1. `.design/tom-ca-khoe/phuong-an/index.html`: một trang mở bằng trình duyệt, mỗi phương án một hàng: tên, 1 câu ý tưởng,
   bảng màu (ô màu + mã), font, rồi 3 ảnh cạnh nhau. Không cần mạng.
2. `.design/tom-ca-khoe/phuong-an/TONG-HOP.md`: bảng 10 phương án với: ý tưởng, màu chính, font, điểm `design-review`
   (thứ bậc thị giác, dễ đọc ngoài nắng, vùng bấm, tính hiện đại, hợp người nuôi 30–60 tuổi), điểm mạnh, rủi ro. Cuối
   bảng: 3 phương án Codex đề xuất và lý do.
3. Commit + push. **Dừng lại chờ chủ dự án chọn**, không áp vào app thật.
