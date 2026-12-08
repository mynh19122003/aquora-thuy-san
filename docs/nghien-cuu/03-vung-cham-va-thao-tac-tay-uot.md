# Đề xuất 3: Tối ưu thao tác tay ướt — chống xoá nhầm, tách cử chỉ vuốt và mở rộng vùng chạm

- **Ưu tiên:** 3 / 8 (Rất cao)
- **Màn / luồng:** Chẩn đoán bệnh (`MultiImagePickerField`), Ao của tôi (`PondScreen`), Cẩm nang (`_GuidesTab`), Nước ao (`WaterScreen`), Nhắc việc (`RemindersScreen`), Đăng ký (`LegalNote`)
- **Công sức:** S (nhỏ, 0.5–1 ngày)
- **Trạng thái:** chờ duyệt

---

## 1. Hiện trạng

1. **Nút xoá nằm sát mép cuộn, bấm 1 chạm xoá ngay không có xác nhận hoặc Hoàn tác (Undo):**
   - `app/lib/ui/nutrition_screen.dart:816-828`: Mỗi dòng **Nhật ký cho ăn** dùng `ListTile(dense: true, ...)` kèm `IconButton(icon: Icons.close, onPressed: () => removeFeed(p.id, f))` ở mép phải — chạm nhầm khi cuộn sẽ xoá mất bản ghi ngay lập tức.
   - `app/lib/ui/nutrition_screen.dart:913-922`: Mỗi dòng **Chi phí** (ví dụ khoản mua thức ăn vài triệu đồng) cũng dùng `dense: true` và nút `Icons.close` xoá tức thì không có Hoàn tác.
   - `app/lib/ui/widgets.dart:1200-1216`: Trong `MultiImagePickerField`, mỗi ảnh thu nhỏ `96×96` có nút `IconButton.filledTonal` (`48×48`) đặt ở `top: 2, right: 2`, che tới **1/4 diện tích ảnh** và xoá ngay không có Hoàn tác.
   - `app/lib/ui/reminders_screen.dart:82-96`: Nút đổi giờ `TextButton(t.label)` nằm sát ngay bên trái nút `IconButton` bỏ cữ ăn (khoảng cách = `0px`) và xoá ngay lập tức.
2. **Xung đột cử chỉ vuốt ngang trên màn hình có tay ướt / nước nhỏ giọt:**
   - `app/lib/ui/nutrition_screen.dart:66` dùng `TabBarView` (cho phép vuốt ngang đổi tab) nhưng bên trong `_GuidesTab` (`nutrition_screen.dart:1123-1134`) lại lồng `SingleChildScrollView(scrollDirection: Axis.horizontal)` cho hàng chip chọn loài. Khi người dùng vuốt ngang chọn loài (hoặc tay ướt trượt nhẹ lúc cuộn dọc), app dễ nhảy sang tab **Ao của tôi** hoặc **Hỏi AI** ngoài ý muốn.
   - `app/lib/ui/water_screen.dart:108`: `TabBarView` giữa `Nhập chỉ số` và `Chụp ảnh nước` cũng dễ bị vuốt nhầm sang tab bên cạnh khi đang cuộn/chạm vào 7 ô nhập chỉ số ngoài ao.
3. **Một số vùng chạm nhỏ hơn chuẩn 48×48 dp hoặc khoảng cách quá khít:**
   - `app/lib/ui/nutrition_screen.dart:1525-1533`: Hàng chip chọn chỉ số nước trong biểu đồ dùng `visualDensity: VisualDensity.compact`, làm chiều cao vùng chạm giảm xuống dưới 48 dp.
   - `app/lib/ui/account_screens.dart:210-213`: Liên kết `Điều khoản sử dụng` và `Chính sách quyền riêng tư` trong `LegalNote` chỉ có `EdgeInsets.symmetric(vertical: 6)` quanh chữ `14px` → chiều cao vùng chạm chỉ ~31 dp (< 48 dp).
   - `app/lib/ui/diagnose_screen.dart:196` (`runSpacing: 6`) và `app/lib/ui/nutrition_screen.dart:1116` (`runSpacing: 4`): khoảng cách dọc giữa các hàng chip hẹp hơn mức khuyến nghị 8 dp của Material 3.

---

## 2. Vấn đề với người nuôi tôm cá

- **Mất dữ liệu nhật ký/chi phí vì tay ướt hoặc trượt ngón:** Người nuôi cầm điện thoại một tay bên bờ ao, dùng ngón cái tay phải vuốt cuộn danh sách nhật ký cho ăn / chi phí rất dễ chạm vào nút `×` ở mép phải — mất sạch dòng ghi chép mà không biết vừa xoá dòng nào để nhập lại.
- **Mất ảnh vừa chụp khó nhọc:** Bắt tôm lên chụp giữa nắng rồi chạm nhầm góc ảnh thu nhỏ làm mất ảnh ngay, phải chụp lại từ đầu.
- **Nhảy tab bất ngờ:** Khi màn hình dính giọt nước hoặc ngón tay trơn, vuốt dọc hơi xiên sẽ kích hoạt `TabBarView` chuyển sang tab khác, làm người lớn tuổi tưởng màn hình vừa nhập bị mất.

---

## 3. Đề xuất cụ thể (đủ để lập trình viên làm)

1. **Thêm cơ chế Hoàn tác (Undo) hoặc xác nhận cho mọi thao tác xoá 1 chạm:**
   - Tại `app/lib/ui/nutrition_screen.dart:816-828` và `913-922`:
     - Bỏ `dense: true` (đảm bảo chiều cao hàng ≥ 56 dp cho ngón tay ướt).
     - Khi bấm xoá một dòng `FeedLog` hoặc `CostLog`, hoặc giữ hộp thoại xác nhận nhẹ cho khoản chi lớn, **tối thiểu** hiện `SnackBar` kéo dài 6 giây có nút hành động **Hoàn tác**:
       ```dart
       ScaffoldMessenger.of(context)
         ..hideCurrentSnackBar()
         ..showSnackBar(SnackBar(
           duration: const Duration(seconds: 6),
           content: Text('Đã xoá ${formatKg(f.kg)}'),
           action: SnackBarAction(
             label: 'Hoàn tác',
             onPressed: () => model.addFeed(p.id, f.kg, date: f.date, note: f.note),
           ),
         ));
       ```
       (Làm tương tự cho `removeCost` và xoá giờ nhắc ăn tại `reminders_screen.dart:94`, thêm `SizedBox(width: 8)` giữa nút giờ và nút `×`).
   - Tại `app/lib/ui/widgets.dart:1200-1216` (`MultiImagePickerField`):
     - Tăng kích thước ảnh thu nhỏ từ `96×96` lên `112×112` (hoặc dạng thẻ rộng hơn khi có 1–2 ảnh), tách nút **Bỏ** ra ngoài hoặc đặt thanh nhỏ dưới ảnh (`TextButton('Bỏ ảnh')`), tránh đặt đè lên 1/4 ảnh. Khi bỏ ảnh, hiển thị `SnackBar` kèm nút **Hoàn tác** khôi phục lại `PickedImage` vừa bỏ.

2. **Tắt vuốt ngang mặc định trên `TabBarView` và bỏ cuộn ngang lồng nhau:**
   - Tại `app/lib/ui/water_screen.dart:108` và `app/lib/ui/nutrition_screen.dart:66`: đặt `physics: const NeverScrollableScrollPhysics()` cho `TabBarView` để việc đổi tab chỉ xảy ra khi bấm rõ ràng vào thanh `TabBar` phía trên (tránh đổi tab ngoài ý muốn do tay ướt/giọt nước).
   - Tại `app/lib/ui/nutrition_screen.dart:1123-1134` (`_GuidesTab`): thay `SingleChildScrollView(scrollDirection: Axis.horizontal, child: Row(...))` bằng `Wrap(spacing: 8, runSpacing: 10, ...)` giống `SpeciesPicker` (`widgets.dart:880`) để người nuôi thấy hết các loài nuôi ngay mà không phải vuốt ngang.

3. **Đảm bảo mọi vùng chạm ≥ 48×48 dp và khoảng cách tối thiểu 8–10 dp:**
   - Tại `app/lib/ui/nutrition_screen.dart:1528`: bỏ `visualDensity: VisualDensity.compact`, tăng `Wrap(spacing: 8, runSpacing: 10)`.
   - Tại `app/lib/ui/account_screens.dart:210-213` (`LegalNote`): tăng padding dọc của `InkWell` lên `EdgeInsets.symmetric(vertical: 12, horizontal: 4)` hoặc dùng `TextButton` nhỏ với `minimumSize: Size(48, 48)`.
   - Tại `app/lib/ui/diagnose_screen.dart:196` và `app/lib/ui/nutrition_screen.dart:1116`: nâng `runSpacing` lên tối thiểu `10` (và `spacing: 10`) để tay ướt không bấm dính 2 chip gần nhau.
   - Thêm rung phản hồi nhẹ (`HapticFeedback.selectionClick()`) khi bấm chip chọn loài/triệu chứng/màu nước để người dùng tay ướt hoặc nhìn ngoài nắng biết chắc máy đã nhận cú chạm.

---

## 4. Nguồn tham khảo

- **Material Design 3 — Accessible Design (Touch Targets & Spacing):** Kích thước vùng chạm tối thiểu 48×48 dp và khoảng cách tối thiểu 8 dp giữa các mục liền kề — https://m3.material.io/foundations/accessible-design
- **WCAG 2.2 — SC 2.5.8 Target Size (Minimum) & SC 2.5.1 Pointer Gestures:** Tránh phụ thuộc cử chỉ vuốt phức tạp, đảm bảo kích thước và khoảng cách vùng chạm an toàn — https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- **Material Design 3 — Snackbar Guidelines (Undo action):** Khuyến nghị cung cấp nút Hoàn tác cho các hành động xoá nhanh — https://m3.material.io/components/snackbar/guidelines

---

## 5. Tiêu chí kiểm tra

- [ ] Xoá một dòng trong Nhật ký cho ăn, Chi phí, Giờ nhắc ăn hoặc Bỏ 1 ảnh trong `MultiImagePickerField` đều hiện SnackBar có nút **Hoàn tác** hoạt động đúng (bấm Hoàn tác khôi phục lại nguyên trạng bản ghi/ảnh).
- [ ] Ở màn Nước ao và màn Dinh dưỡng (`NutritionScreen`), vuốt ngang trên phần thân không tự nhảy tab; bấm vào tiêu đề tab ở trên chuyển tab bình thường.
- [ ] Ở Cẩm nang (`_GuidesTab`), danh sách loài nuôi hiển thị dạng `Wrap` nhiều dòng, nhìn thấy hết không cần vuốt ngang.
- [ ] Kiểm tra bằng Flutter DevTools Layout Inspector / `WidgetTester`: mọi nút, chip, liên kết (`LegalNote`, chip biểu đồ nước, nút giờ nhắc) đều có kích thước hit-test ≥ 48×48 dp và khoảng cách tối thiểu 8 dp.
