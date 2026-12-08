# Đề xuất 5: Giảm dung lượng ảnh tải lên trên mạng yếu và tối ưu tốc độ cuộn / bộ nhớ RAM

- **Ưu tiên:** 5 / 8 (Cao)
- **Màn / luồng:** Chẩn đoán bệnh (`MultiImagePickerField`), Màu nước ao (`ImagePickerField`), Trang chủ (`HomeScreen`), Thư viện bệnh (`LibraryScreen`), Lịch sử & Ao của tôi (`HistoryScreen`, `PondScreen`, `MyCasesScreen`)
- **Công sức:** M (trung bình, 1–2 ngày)
- **Trạng thái:** chờ duyệt

---

## 1. Hiện trạng

1. **Ảnh tải lên còn nặng khi gửi nhiều ảnh trên sóng 3G/4G yếu ngoài ao:**
   - `app/lib/ui/widgets.dart:914-922, 948-954, 969` (`ImagePickerField`) và `1075-1086, 1115, 1126, 1130` (`MultiImagePickerField`):
     - Chọn/chụp ảnh ở mức `maxWidth: 1600, maxHeight: 1600, imageQuality: 85`.
     - Hàm `_shrinkImage` chỉ chạy nếu `bytes.length > 1500 * 1024` (1,5 MB) và vẫn giữ cạnh dài `1600 px`, JPEG `85%`.
   - Khi gửi 4 ảnh bệnh (`MultiImagePickerField`, `max = 4` tại `widgets.dart:1059`), 4 ảnh × ~1,2–1,4 MB = **4,8–5,6 MB** trong một yêu cầu multipart (`app/lib/data/api_client.dart:85-102`). Với mạng 3G/4G yếu vùng ao (tốc độ upload thực tế 0,4–0,8 Mbps), chỉ riêng thời gian tải ảnh lên đã mất **50–100 giây**, dễ chạm ngưỡng timeout 90 giây (`api_client.dart:292`) trước khi AI kịp trả lời.
   - Tại `app/lib/ui/widgets.dart:1088-1110`, khi chọn nhiều ảnh cùng lúc, `_add` đọc và chạy `compute(_shrinkImage, bytes)` tuần tự nhưng **không có trạng thái đang xử lý** (`_processing`), nên trên điện thoại Android giá rẻ màn hình trông như đứng yên 2–4 giây.
2. **Hiển thị ảnh chưa đặt `cacheWidth`/`cacheHeight`, tốn RAM trên máy Android phổ thông:**
   - `app/lib/ui/widgets.dart:1205`: `Image.memory(img.bytes, width: 96, height: 96, fit: BoxFit.cover)` giải mã nguyên ảnh 1600×1600 thành bitmap RGBA (~10 MB RAM mỗi ảnh × 4 ảnh = ~40 MB RAM chỉ cho 4 ô nhỏ).
   - `app/lib/ui/library_screen.dart:113` (`NetImage` trong khung `54×54`), `app/lib/ui/account_screens.dart:535` (`Image.network` trong khung `76×76`), `app/lib/ui/widgets.dart:358` (`PhotoFeatureCard`), `app/lib/ui/nutrition_screen.dart:453-457` (`AssetImage(AppPhotos.pond)` lặp lại trên mọi thẻ ao): đều không đặt `cacheWidth`/`cacheHeight`.
3. **Danh sách dài dựng toàn bộ phần tử ngay lập tức và dùng `IntrinsicHeight` trên Trang chủ:**
   - `app/lib/ui/widgets.dart:89-111`: `PageList` luôn dùng `ListView(children: children)` dựng toàn bộ widget ngay trong 1 khung hình. Các màn danh sách dài như `library_screen.dart:84`, `history_screen.dart:70-73` (tới 100 mục), `nutrition_screen.dart:814,911` (tới 100 dòng cho ăn + 100 dòng chi phí), `account_screens.dart:496` không được dựng lười (lazy).
   - `app/lib/ui/home_screen.dart:100`: Bọc 2 hàng `PhotoFeatureCard` trong `IntrinsicHeight`, gây tính toán layout hai lượt trên màn hình đầu tiên của app.
4. **Font chữ gốc nặng & còn tệp font thừa trong thư mục assets:**
   - `app/pubspec.yaml:46` nạp `assets/fonts/Inter-Variable.ttf` (856 KB, chứa cả bộ ký tự Cyrillic, Hy Lạp…). Trong `app/assets/fonts/` hiện còn 4 tệp font chưa dùng (~924 KB: `Arimo-Variable.ttf`, `BeVietnamPro-*.ttf`, `Lexend-Variable.ttf`).

---

## 2. Vấn đề với người nuôi tôm cá

- **Gửi ảnh chẩn đoán ngoài ao rất chậm hoặc hay báo quá giờ (timeout):** Ảnh nặng 4–5 MB trên sóng yếu vừa tốn dung lượng 4G của người nuôi, vừa dễ rớt giữa chừng phải gửi lại.
- **Máy Android 2–3 GB RAM (phổ biến ở nông thôn) dễ giật, văng app khi mở nhiều ảnh hoặc cuộn lịch sử dài:** Giải mã nhiều bitmap độ phân giải đầy đủ cho các ô thu nhỏ 54–96 px gây tăng đột biến bộ nhớ và giật khung hình (jank).

---

## 3. Đề xuất cụ thể (đủ để lập trình viên làm)

1. **Tối ưu cấu hình nén ảnh tải lên xuống cạnh dài 1280 px, chất lượng JPEG 78% và hạ ngưỡng nén lại:**
   - Tại `app/lib/ui/widgets.dart:914-922` (`_shrinkImage`), `948-954`, `969`, `1078-1084`, `1115`, `1126`, `1130`:
     - Đặt tham số `ImagePicker`: `maxWidth: 1280, maxHeight: 1280, imageQuality: 78`.
     - Trong `_shrinkImage`: thu cạnh dài tối đa về `1280 px`, mã hoá `img.encodeJpg(resized, quality: 78)`.
     - Hạ ngưỡng tự nén lại từ `1500 * 1024` (1,5 MB) xuống **`500 * 1024` (500 KB)** (tránh trường hợp ảnh PNG/ảnh từ máy tính nặng 1,3 MB không được nén).
     - Kết quả thực tế: mỗi ảnh còn khoảng **150–320 KB** (4 ảnh chỉ ~0,8–1,2 MB — giảm **~65–75%** dung lượng truyền mà vẫn giữ rõ đốm trắng, mang, gan tuỵ và màu nước cho AI).
   - Thêm biến trạng thái `bool _processing = false` trong `_ImagePickerFieldState` và `_MultiImagePickerFieldState`: trong lúc nén ảnh, vô hiệu hoá nút chọn và hiện vòng xoay nhỏ kèm chữ *"Đang tối ưu ảnh…"* để tránh người dùng bấm lặp.
   - Hiện dung lượng gọn nhẹ dưới lưới ảnh (ví dụ: *"Đã chọn 2/4 ảnh · 420 KB"*), giúp người dùng mạng yếu yên tâm bấm gửi.

2. **Truyền `cacheWidth` (tính theo `devicePixelRatio`) cho mọi ảnh thu nhỏ và thẻ ảnh:**
   - Tạo hàm trợ giúp nhỏ trong `app/lib/ui/media.dart`:
     ```dart
     int cachePx(BuildContext context, double logicalSize) =>
         (logicalSize * MediaQuery.devicePixelRatioOf(context)).round().clamp(64, 1600);
     ```
   - Áp dụng:
     - `app/lib/ui/widgets.dart:1205`: `Image.memory(img.bytes, width: 96, height: 96, cacheWidth: cachePx(context, 96), ...)`
     - `app/lib/ui/media.dart:12-27`: Thêm tham số tuỳ chọn `double? cacheWidth` vào `NetImage`, truyền xuống `Image.network(..., cacheWidth: ...)`; tại `app/lib/ui/library_screen.dart:113` truyền `cacheWidth: 54`.
     - `app/lib/ui/account_screens.dart:535`: Thêm `cacheWidth: cachePx(context, 76)`.
     - `app/lib/ui/widgets.dart:358` (`PhotoFeatureCard`) và `app/lib/ui/nutrition_screen.dart:453` (`_PondsTab`): dùng `Image.asset(..., cacheWidth: cachePx(context, 400))` (hoặc kích thước thực tế từ `LayoutBuilder`).

3. **Bổ sung `PageList.builder` (dựng lười) cho các danh sách dài và bỏ `IntrinsicHeight` trên Trang chủ:**
   - Trong `app/lib/ui/widgets.dart:89-111`, thêm hàm dựng `PageList.builder` (hoặc hỗ trợ `CustomScrollView` với `SliverList.builder` để giữ phần đầu trang + dựng lười danh sách bên dưới) và áp dụng cho `LibraryScreen`, `HistoryScreen`, `MyCasesScreen`, danh sách nhật ký/chi phí của `PondScreen`.
   - Tại `app/lib/ui/home_screen.dart:98-107`: thay `IntrinsicHeight` + `Row` bằng `GridView.builder` không cuộn (`shrinkWrap: true, physics: NeverScrollableScrollPhysics()`) hoặc bố cục `LayoutBuilder` tính `crossAxisCount: wide ? 4 : 2` với chiều cao thẻ cố định/tỉ lệ thích ứng theo `textScaler` để bỏ hẳn lượt tính layout nội tại kép.

4. **Thu gọn dung lượng font chữ trong bản phát hành:**
   - Tạo bản subset của `Inter-Variable.ttf` chỉ gồm `latin, latin-ext, vietnamese` (bằng `pyftsubset` / `fonttools`) để giảm từ **856 KB** xuống còn khoảng **150–250 KB**; xoá các file font không dùng trong `app/assets/fonts/` để tránh nhầm lẫn khi bảo trì.

---

## 4. Nguồn tham khảo

- **Flutter Official Docs — Performance Best Practices:** Tránh `IntrinsicHeight`, sử dụng `ListView.builder` cho danh sách lớn, giảm chi phí dựng lại — https://docs.flutter.dev/perf/best-practices
- **Flutter Official Docs — Image `cacheWidth` / `ResizeImage` API:** Giải mã ảnh đúng kích thước hiển thị để giảm tiêu thụ bộ nhớ RAM — https://api.flutter.dev/flutter/widgets/Image/Image.memory.html
- **Flutter Official Docs — Measuring and Reducing App Size:** Tối ưu tài nguyên font/ảnh trong gói cài đặt — https://docs.flutter.dev/perf/app-size

---

## 5. Tiêu chí kiểm tra

- [ ] Chọn/chụp 4 ảnh độ phân giải cao (4000×3000 px, 4–8 MB/ảnh) trong `MultiImagePickerField`: mỗi ảnh sau khi xử lý có kích thước cạnh dài ≤ 1280 px và dung lượng ≤ 400 KB (tổng 4 ảnh ≤ 1,5 MB).
- [ ] Trong lúc giải mã/nén nhiều ảnh lớn, UI hiện trạng thái *"Đang tối ưu ảnh…"* và không đứng khung hình.
- [ ] Mở DevTools Memory khi xem 4 ảnh chọn trước + cuộn 20 mục trong Thư viện bệnh / Ảnh của tôi: dung lượng `ImageCache` giảm rõ rệt nhờ `cacheWidth`, không vượt quá ngân sách bộ nhớ ảnh mặc định.
- [ ] Trang chủ không còn sử dụng `IntrinsicHeight`; kiểm tra cuộn trên máy Android cấu hình thấp giữ ổn định 60 fps không rớt khung hình đỏ (jank).
