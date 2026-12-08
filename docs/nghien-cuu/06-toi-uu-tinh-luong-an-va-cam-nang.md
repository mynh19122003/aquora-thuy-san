# Đề xuất 6: Tối ưu Tính lượng ăn (đổi đơn vị con/kg, đưa kết quả lên trên) & tìm kiếm không dấu ở Thư viện/Cẩm nang

- **Ưu tiên:** 6 / 8 (Trung bình – Cao)
- **Màn / luồng:** Tính lượng ăn (`_FeedCalcTab`), Cẩm nang (`_GuidesTab`), Thư viện bệnh (`LibraryScreen`)
- **Công sức:** M (trung bình, 1–2 ngày)
- **Trạng thái:** chờ duyệt

---

## 1. Hiện trạng

1. **Thứ tự bố cục của màn Tính lượng ăn bị ngược và kết quả nằm khuất dưới đáy:**
   - Quan sát mã nguồn `app/lib/ui/nutrition_screen.dart:199-297` và ảnh chụp `app/build/screenshots/kieu-h/H5-TinhLuongAn-390.png`:
     - Khối **Lấy số liệu từ ao của tôi** (`nutrition_screen.dart:255-262`) bị đẩy xuống **bên dưới** ô chọn `Loài nuôi` (`202-241`) và 3 ô nhập thủ công (`Số con thả`, `Cỡ trung bình`, `Tỉ lệ sống` tại `242-254`). Người nuôi đã lỡ gõ tay rồi mới thấy nút chọn ao sẵn có.
     - Kết quả tính toán `_PlanCard` (`nutrition_screen.dart:292-295`) đặt ở **tận cuối trang**, dưới cả khối `Điều kiện ao hôm nay (không bắt buộc)` gồm 2 ô nhập + 3 công tắc (`263-291`, cao ~320 px). Khi người dùng nhập xong số con và cỡ con (nhất là lúc bàn phím số đang che nửa dưới màn hình), kết quả hoàn toàn nằm ngoài tầm nhìn.
2. **Chỉ nhận cỡ con theo `g/con` và không nhớ lần tính trước:**
   - `app/lib/ui/nutrition_screen.dart:246-250`: Ô `Cỡ trung bình` chỉ nhận `g/con`. Trong thực tế nuôi tôm Việt Nam, bà con thường ước lượng theo **`con/kg`** (ví dụ *"tôm cỡ 80 con/kg"*, *"100 con/kg"* — ngay trong `PondScreen._harvest` tại `nutrition_screen.dart:663` app cũng đã dùng đơn vị `con/kg`). Muốn dùng máy tính này, người lớn tuổi phải tự nhẩm `1000 / 80 = 12,5 g/con`.
   - `app/lib/ui/nutrition_screen.dart:134-136`: Vì `NutritionScreen` được mở bằng `Navigator.push` từ Trang chủ (`app/lib/ui/home_screen.dart:60`), mọi số liệu vừa nhập sẽ mất sạch khi bấm quay lại. Người nuôi chưa tạo "Ao của tôi" phải gõ lại số con thả và cỡ con mỗi ngày.
3. **Tìm kiếm ở Thư viện bệnh không hỗ trợ gõ tiếng Việt không dấu và thiếu nút xoá nhanh:**
   - `app/lib/ui/library_screen.dart:36-39`:
     ```dart
     final q = _query.toLowerCase();
     final list = (speciesIds == null ? catalog.diseases : catalog.diseasesFor(speciesIds))
         .where((d) => q.isEmpty || '${d.name} ${d.agent} ${d.symptoms.join(' ')}'.toLowerCase().contains(q))
         .toList();
     ```
   - Khi người nuôi gõ không dấu (rất phổ biến với người lớn tuổi hoặc khi tay ướt bấm nhanh ngoài ao) như `"dom trang"`, `"phan trang"`, `"gan tuy"`, `"do than"`, danh sách trả về **rỗng** (`Không tìm thấy bệnh phù hợp.`).
   - Ô tìm kiếm `TextField` (`library_screen.dart:46-53`) không dùng `TextEditingController` và không có nút `×` (`suffixIcon`) để xoá nhanh từ khoá vừa gõ.
4. **Thẻ thông số 3 cột trong Cẩm nang dễ bị bóp hẹp khi phóng chữ to:**
   - `app/lib/ui/nutrition_screen.dart:1189-1197` (ảnh `H4-HuongDanChoAn-390.png`): 3 thẻ `_GuideMetric` (`Ăn mạnh`, `Số cữ`, `Loại cám`) xếp cứng trên 1 `Row` — trên màn hình 360–390 px khi bật chữ to (≥ 1.4x), mỗi ô rộng chưa tới 100 px làm chữ bị ngắt dòng rời rạc.

---

## 2. Vấn đề với người nuôi tôm cá

- **Khó thấy ngay kết quả tính cám:** Nhập xong mà phải hạ bàn phím và cuộn qua 5 dòng điều kiện phụ mới thấy *"Mỗi ngày bao nhiêu kg"* dễ làm người lớn tuổi bối rối không biết máy đã tính xong chưa.
- **Dễ sai số khi phải tự quy đổi `con/kg` sang `g/con`:** Tính nhẩm sai cỡ con dẫn đến cho ăn thừa (dư cám, dơ đáy, tăng khí độc) hoặc thiếu (tôm chậm lớn).
- **Tìm bệnh không ra dù bệnh có trong thư viện:** Gõ `"dom trang"` báo không tìm thấy khiến người nuôi tưởng app không có bài về bệnh đốm trắng.

---

## 3. Đề xuất cụ thể (đủ để lập trình viên làm)

1. **Sắp xếp lại thứ tự trong `_FeedCalcTab` (`app/lib/ui/nutrition_screen.dart:199-297`) theo luồng tự nhiên từ trên xuống:**
   - **Bước 1 (nếu có ao đang nuôi):** Đặt khối **Lấy số liệu từ ao của tôi** (`lines 255-262`) ngay đầu form (dưới `ScreenHeader`, bỏ `WaveHero` lớn hoặc giảm chiều cao từ `128` xuống `84` để dành chỗ cho nội dung chính).
   - **Bước 2:** Ô chọn `Loài nuôi` + 3 ô bắt buộc (`Số con thả`, `Cỡ trung bình`, `Tỉ lệ sống`).
   - **Bước 3 (Kết quả ngay lập tức):** Đặt `_PlanCard` **ngay phía dưới 3 ô bắt buộc** (trước khối `Điều kiện ao hôm nay`) để người dùng vừa nhập xong là thấy ngay *"Mỗi ngày X kg · Y cữ · mỗi cữ Z kg"*. Ngoài ra có thể thêm 1 thanh tóm tắt gọn cố định ở `bottomNavigationBar` khi `plan != null` (hiện *"Hôm nay: X kg (Y cữ)"* + nút **Ghi vào ao** nếu đã chọn ao).
   - **Bước 4:** Thu gọn `Điều kiện ao hôm nay (không bắt buộc)` trong một `ExpansionTile` (mặc định đóng, tiêu đề phụ hiện số điều kiện đang bật như *"Đang bật 1 điều kiện giảm ăn"* khi có chọn), giúp rút ngắn chiều dài màn hình hơn 280 px.

2. **Thêm nút đổi đơn vị `g/con` ↔ `con/kg` và ghi nhớ lần tính gần nhất:**
   - Ngay trên hoặc bên cạnh ô `Cỡ trung bình` (`nutrition_screen.dart:246-250`), thêm cặp chip chọn nhỏ `g/con` | `con/kg` (`HChoiceChip` hoặc `SegmentedButton`).
   - Nếu chọn `con/kg`: đổi nhãn thành `Cỡ tôm/cá`, hậu tố `con/kg`, gợi ý *"Ví dụ: 100 con/kg (tương đương 10 g/con)"*; khi tính `planFeeding` quy đổi `weightG = 1000.0 / sizePerKg` và hiển thị dòng quy đổi nhỏ ngay dưới ô (`≈ 10 g/con`) để người dùng kiểm chứng.
   - Lưu bộ giá trị gần nhất (`species`, `count`, `weight`, `weightUnit`, `survival`) vào `SharedPreferences` (chỉ nạp lại khi người dùng mở màn và chưa chọn ao cụ thể), kèm nút `TextButton('Xoá số liệu')` ở góc nếu muốn tính mới.

3. **Bổ sung hàm chuẩn hoá bỏ dấu tiếng Việt cho tìm kiếm và nút xoá nhanh ở `LibraryScreen`:**
   - Tạo tiện ích dùng chung `foldVietnamese(String input)` (đặt trong `app/lib/data/text_search.dart` hoặc `models.dart`) chuyển chữ thường, đổi `đ → d` và khử toàn bộ dấu thanh/mũ (`áàảãạăắằẳẵặâấầẩẫậ → a`, tương tự `e, i, o, u, y`) bằng bảng ánh xạ đơn giản không cần thư viện ngoài.
   - Tại `app/lib/ui/library_screen.dart:36-39`: so sánh `foldVietnamese('${d.name} ${d.agent} ${d.symptoms.join(' ')}').contains(foldVietnamese(_query))`.
   - Thêm `TextEditingController _searchCtrl` vào `_LibraryScreenState` (`library_screen.dart:19`) và hiện `suffixIcon: IconButton(tooltip: 'Xoá từ khoá', icon: Icon(Icons.clear), onPressed: ...)` khi `_query.isNotEmpty`.

4. **Tối ưu thẻ thông số trong Cẩm nang (`_GuidesTab`):**
   - Tại `app/lib/ui/nutrition_screen.dart:1189-1197`: dùng `LayoutBuilder` kiểm tra chiều rộng và `textScaler`: nếu `constraints.maxWidth < 380` hoặc `textScaler.scale(16) >= 21`, chuyển 3 ô `_GuideMetric` sang bố cục 2 ô hàng trên + 1 ô hàng dưới (hoặc danh sách gọn) để tránh bị bóp hẹp.

---

## 4. Nguồn tham khảo

- **Material Design 3 — Segmented Buttons & Chips (chuyển đổi đơn vị nhanh, rõ ràng):** https://m3.material.io/components/segmented-buttons/guidelines
- **Material Design 3 — Accessible Design (Information Hierarchy & Progressive Disclosure):** Ưu tiên thông tin chính lên trên, thu gọn tuỳ chọn nâng cao không bắt buộc — https://m3.material.io/foundations/accessible-design
- **WCAG 2.2 — SC 3.3.2 Labels or Instructions (Level A):** Cung cấp hướng dẫn định dạng và đơn vị quen thuộc với người dùng thực tế — https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions

---

## 5. Tiêu chí kiểm tra

- [ ] Mở **Tính lượng ăn** khi đã có ít nhất 1 ao đang nuôi: chip chọn **Ao của tôi** hiện ngay đầu màn hình trước các ô nhập tay.
- [ ] Nhập `Số con thả` và `Cỡ` xong thấy ngay kết quả `kg/ngày` và `kg/cữ` mà không cần cuộn qua khối `Điều kiện ao hôm nay`.
- [ ] Chuyển đơn vị sang `con/kg`, nhập `100` → hiển thị quy đổi `≈ 10 g/con` và kết quả tính khớp đúng với nhập `10 g/con`.
- [ ] Thoát khỏi **Tính lượng ăn** rồi mở lại → các số liệu vừa tính vẫn được giữ sẵn.
- [ ] Vào **Thư viện bệnh**, gõ `"dom trang"` hoặc `"phan trang"` không dấu → tìm ra ngay **Bệnh đốm trắng** / **Bệnh phân trắng**, và bấm nút `×` trong ô tìm kiếm xoá sạch từ khoá trong 1 chạm.
