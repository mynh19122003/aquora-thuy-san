# Yêu cầu Codex: thay ảnh minh hoạ theo góp ý thử máy thật (08/12/2026)

Người thử app trên Android góp ý 4 chỗ ảnh minh hoạ chưa đúng nội dung màn hình. Làm đúng phạm vi dưới đây, không đổi
bố cục hay chữ khác.

## Hiện trạng (đã kiểm tra mã)

Ảnh nằm ở `app/assets/photos/`, khai báo trong `AppPhotos` (`app/lib/theme.dart`), hiển thị bằng `WaveHero`
(`app/lib/ui/widgets.dart`). Nguồn ảnh ghi ở `app/tool/phuong_an/photos/NGUON-ANH.md`.

| # | Màn hình | Mã hiện tại | Ảnh đang dùng | Góp ý |
| --- | --- | --- | --- | --- |
| 1 | Dinh dưỡng → tab **Tính lượng ăn** | `nutrition_screen.dart:200` `WaveHero(asset: AppPhotos.pond, height: 128)` | `ao.webp`: ao nuôi nhìn từ trên cao | Thay bằng ảnh **thức ăn công nghiệp dạng viên** (cám viên cho cá/tôm) |
| 2 | Dinh dưỡng → tab **Cẩm nang** (Hướng dẫn cho ăn) | `nutrition_screen.dart:1113` `WaveHero(asset: AppPhotos.feeding, height: 154)` | `an.webp`: đàn cá koi tranh ăn (không phải cá nuôi thương phẩm) | Thay bằng ảnh **người nông dân đang cho cá ăn** (rải cám xuống ao) |
| 3 | **Chẩn đoán bệnh** | `diagnose_screen.dart:143` `WaveHero(asset: AppPhotos.fish, height: 122)` | `ca.webp`: cá rô phi khoẻ đang bơi | Thay bằng ảnh **cận cảnh con tôm bị bệnh thật** (người dùng chốt 08/12: tôm thay cho cá) |
| 4 | **Nước ao** → tab Nhập chỉ số, bấm "Ảnh màu nước" | `water_screen.dart:100` `_waterGallery()`; tab ảnh `water_screen.dart:177–180` | Tab Nhập chỉ số chỉ hiện bộ ảnh từ máy chủ (`galleries['water']`). Máy chủ đang trả **rỗng**, nên không có ảnh nào. Tab ảnh chỉ có `nuoc.webp` là gợn sóng mặt nước, không giúp người nuôi biết chụp gì. | Phải có ảnh minh hoạ cho chức năng màu nước |

## Việc cần làm

### 1–3. Ba ảnh mới
- **Tìm ảnh thật có giấy phép dùng thương mại**, không cần ghi công bắt buộc là tốt nhất: Unsplash, Pexels, Pixabay, hoặc
  Wikimedia Commons (CC0 / CC BY / CC BY-SA). **Không** dùng ảnh do AI tạo, ảnh lấy từ Google Images hay ảnh có logo
  hoặc nhãn hiệu cám.
- **Ưu tiên ảnh hợp bối cảnh nuôi trồng Việt Nam / Đông Nam Á** (ao đất, lồng bè, cá tra, cá rô phi, tôm).
- **Ảnh 3 (tôm bệnh):**
  - Phải là bệnh thật, nhìn rõ: xuất huyết, lở loét, nấm, đốm trắng…
  - Không ghê rợn quá mức (không mổ phanh).
  - `semanticLabel` ghi đúng loài và dấu hiệu, vd "Tôm thẻ bị đốm trắng trên vỏ". Không đoán bừa tên bệnh.
- **Xử lý ảnh:**
  - Cắt theo khung ngang (hero cao 122–154 dp, rộng toàn màn hình). Chủ thể nằm giữa, không bị sóng ở đáy che.
  - Xuất `.webp` rộng 840 px, mỗi tệp **≤ 100 KB**, bỏ dữ liệu EXIF/GPS.
- **Tên tệp mới:** `cam-vien.webp`, `cho-an.webp`, `tom-benh.webp` trong `app/assets/photos/`.
- **Hằng số mới trong `AppPhotos`:** `feedPellets`, `farmerFeeding`, `sickShrimp`, mỗi hằng có `…Label` đi kèm.
- **Chỉ đổi 3 chỗ ở bảng trên.** Giữ nguyên các thẻ ở Trang chủ (`home_screen.dart`) và màn chào. Không xoá `ao.webp`,
  `ca.webp`, `an.webp` vì còn dùng ở nơi khác.
- **Ghi nguồn từng ảnh** vào `app/tool/phuong_an/photos/NGUON-ANH.md`: tác giả, link ảnh gốc, link giấy phép. Ảnh CC BY /
  CC BY-SA còn phải thêm ghi công vào màn hình giấy phép/giới thiệu của app nếu có. Nếu chưa có màn đó thì chọn ảnh
  không cần ghi công.

### 4. Ảnh minh hoạ cho Màu nước ao
- **Tab Nhập chỉ số:**
  - Khi `galleries['water']` rỗng thì hiện `WaveHero` giống các màn khác, không để trống.
  - Có ảnh từ máy chủ thì vẫn ưu tiên bộ ảnh như hiện nay.
  - Áp dụng cùng cách cho mọi chỗ gọi `_waterGallery()`.
- **Tab Chụp ảnh nước:**
  - Thay ảnh gợn sóng bằng **ảnh mặt nước ao nuôi thật có màu xanh lá/xanh nâu** (nước có tảo). Tìm như mục 1–3, tên
    tệp `nuoc-ao.webp`.
  - Thêm dưới ảnh một **dải "màu nước tham khảo" vẽ bằng mã** (không dùng ảnh), mỗi ô một màu kèm nhãn ngắn:
    - Xanh nõn chuối: tốt
    - Vàng nâu (tảo khuê): tốt
    - Xanh lá đậm: tảo dày, cần theo dõi
    - Trong veo: thiếu thức ăn tự nhiên
    - Đen / nâu đen: đáy bẩn, cần xử lý
  - **Lấy nội dung các mức từ dữ liệu màu nước đang có của app/máy chủ** (tìm `water` trong `src/` và `app/lib/`) để
    khớp với kết quả AI. Nếu chưa có dữ liệu thì dùng 5 mức trên và ghi rõ "tham khảo".
  - Mỗi ô có `Semantics` đọc được tên màu và ý nghĩa.
  - Màu chữ trên ô đạt tương phản ≥ 4.5:1. Nếu không đạt thì đặt nhãn dưới ô, không đặt trên ô.

## Ràng buộc
- **Phạm vi được sửa:** chỉ `app/lib/ui/` (nutrition_screen, diagnose_screen, water_screen, widgets nếu cần),
  `app/lib/theme.dart`, `app/assets/photos/`, `app/pubspec.yaml` (nếu khai báo theo thư mục thì không cần sửa),
  `NGUON-ANH.md`.
- **Không sửa:** `app/lib/data/`, `app/lib/state/`, server. Không đổi route, khoá lưu trữ, chữ của các màn.
- **Định dạng:** chỉ `dart format` các file mình sửa, **không** format cả `lib`.
- **Chữ to:** chạy được khi bật chữ to (`textScaler` 1.3), dải màu không tràn. Màn hẹp 360 dp thì cho xuống dòng hoặc
  cuộn ngang.
- **Không commit:** `.env`, `key.properties`, `*.jks`, `*.keystore`.

## Kiểm tra trước khi báo xong
1. `cd app && flutter analyze` sạch, `flutter test` đạt hết.
2. Chạy công cụ chụp màn hình kiểu H (`app/tool/screenshots/kieu_h_test.dart`, dùng
   `API_BASE=https://tomcakhoe.onrender.com` để có danh mục thật). Gửi ảnh 4 màn: Tính lượng ăn, Cẩm nang, Chẩn đoán,
   Nước ao (cả 2 tab). Thêm một ảnh tab ảnh nước ở `textScaler` 1.3.
3. Liệt kê kích thước từng tệp ảnh mới (≤ 100 KB) và dán phần đã thêm vào `NGUON-ANH.md`.
