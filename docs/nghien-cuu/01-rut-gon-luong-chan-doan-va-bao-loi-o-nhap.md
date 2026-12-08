# Đề xuất 1: Rút gọn bước gửi chẩn đoán bệnh & đánh giá ảnh nước ao, tự cuộn tới ô lỗi

- **Ưu tiên:** 1 / 8 (Cao nhất)
- **Màn / luồng:** Chẩn đoán bệnh (`DiagnoseScreen`), Màu nước ao — Chụp ảnh (`WaterScreen`), Hỏi AI (`_AskTab`), Hộp thoại đồng ý AI (`permissions.dart`)
- **Công sức:** M (trung bình, 1–2 ngày)
- **Trạng thái:** chờ duyệt

---

## 1. Hiện trạng

1. **Hỏi đồng ý gửi AI lặp lại ở mọi lần gửi:**
   - `app/lib/ui/diagnose_screen.dart:54` gọi `confirmAiSharing(...)` mỗi khi bấm nút **Chẩn đoán**.
   - `app/lib/ui/water_screen.dart:58` gọi `confirmAiSharing(...)` mỗi khi bấm nút **Đánh giá nước**.
   - `app/lib/ui/nutrition_screen.dart:1342` gọi `confirmAiSharing(...)` mỗi khi bấm nút **Hỏi AI**.
   - `app/lib/ui/permissions.dart:36-42` chỉ hiện hộp thoại (`showDialog`) mà không lưu trạng thái đã đồng ý vào `SharedPreferences` (trong khi màn trò chuyện AI tại `app/lib/ui/chat_screen.dart:17,78-81` đã nhớ biến `_aiConsent` cho cả phiên).
2. **Bấm "Chẩn đoán" bị im lặng khi ô Số điện thoại nằm ngoài màn hình bị trống/sai:**
   - `app/lib/ui/diagnose_screen.dart:49`: `if (!_form.currentState!.validate()) return;` — trả về ngay mà không cuộn tới ô lỗi và không hiện thông báo.
   - `app/lib/ui/diagnose_screen.dart:250-258`: Khối **Liên hệ** (`ContactFields` chứa ô bắt buộc `Số điện thoại *`) nằm gần cuối trang cuộn, dưới khối chọn ảnh, chọn ao, chọn loài, chọn dấu hiệu, mô tả và thông tin ao.
   - `app/lib/ui/diagnose_screen.dart:270-280`: Nút **Chẩn đoán** nằm cố định ở `BottomActionBar` (xác nhận trên ảnh chụp `app/build/screenshots/kieu-h/H2-ChanDoanBenh-390.png`), nên người dùng chụp ảnh xong có thể bấm ngay khi chưa cuộn tới cuối trang.
   - Tình huống tương tự xảy ra tại `app/lib/ui/water_screen.dart:57,224-229`.
3. **Thông tin liên hệ không tự cập nhật sau khi đăng nhập/sửa hồ sơ và chiếm nhiều chỗ:**
   - `app/lib/ui/shell.dart:44` giữ các tab chính bằng `IndexedStack`. Do đó `_name`, `_phone`, `_region` khởi tạo một lần duy nhất trong `State` tại `app/lib/ui/diagnose_screen.dart:28-34` và `app/lib/ui/water_screen.dart:29-31` sẽ **không đồng bộ** nếu người nuôi đăng nhập hoặc cập nhật hồ sơ ở màn `ProfileScreen` sau khi mở app.
   - Dù đã có đủ số điện thoại + tên + vùng nuôi trong `ProfileModel`/`AuthModel`, cả 3 ô nhập trong `ContactFields` (`app/lib/ui/widgets.dart:1230-1260`) vẫn bung đầy đủ (~260–300 px) trên mọi lần mở màn hình.
4. **Nút gửi chính ở tab Chụp ảnh nước không cố định ở đáy:**
   - `app/lib/ui/water_screen.dart:234-241`: `PrimaryButton('Đánh giá nước')` nằm cuối danh sách `PageList`, không có `BottomActionBar` như `DiagnoseScreen` (`diagnose_screen.dart:270-280`), buộc người nuôi cuộn qua cả bảng màu tham khảo, hướng dẫn chụp, chọn loài và khối liên hệ mới thấy nút gửi.

---

## 2. Vấn đề với người nuôi tôm cá

- **Mất kiên nhẫn hoặc tưởng app treo:** Người nuôi đứng ngoài bờ ao (tay ướt, đang lo tôm cá nổi đầu/bỏ ăn), chụp ảnh xong bấm **Chẩn đoán** ngay ở đáy màn hình nhưng không thấy gì xảy ra vì ô báo lỗi số điện thoại đang khuất phía dưới 2 màn hình cuộn.
- **Thừa thao tác chạm:** Mỗi lần chẩn đoán lại phải đọc và bấm thêm 1 hộp thoại kỹ thuật *"Google Gemini hoặc Anthropic Claude"* (`permissions.dart:39`, ảnh `H11-DongY-390.png`) gây ngại cho người lớn tuổi.
- **Nhập lại không cần thiết:** Người đã đăng nhập hoặc vừa sửa số điện thoại trong Tài khoản vẫn bị giữ số trống/cũ ở tab Chẩn đoán và Nước ao cho tới khi tắt mở lại app.

---

## 3. Đề xuất cụ thể (đủ để lập trình viên làm)

1. **Lưu trạng thái đã đồng ý gửi dữ liệu cho AI (giảm 1 lần chạm mỗi lượt):**
   - Trong `SettingsModel` (`app/lib/state/app_state.dart:216-232`), thêm khóa `settings.aiConsentAccepted` (bool, mặc định `false`, kèm phương thức `acceptAiConsent()` và `resetAiConsent()` khi xoá tài khoản trong `clearLocal`).
   - Trong `app/lib/ui/permissions.dart:36-42`, cập nhật `confirmAiSharing(BuildContext context, String data)`: nếu `context.read<SettingsModel?>()?.aiConsentAccepted == true` thì trả `true` ngay không hiện hộp thoại; nếu người dùng bấm **Đồng ý gửi** thì gọi `acceptAiConsent()` và trả `true`.
   - Thêm dòng giải thích ngắn dưới nút gửi chính hoặc trong `ProfileScreen`: *"Ảnh và mô tả được phân tích bằng AI (đã đồng ý)"* kèm tùy chọn xem lại chính sách.
   - Áp dụng thống nhất cho cả `diagnose_screen.dart:54`, `water_screen.dart:58`, `nutrition_screen.dart:1342` và `chat_screen.dart:78` (bỏ biến toàn cục `_aiConsent` chỉ sống trong RAM).

2. **Tự cuộn tới ô lỗi và báo rõ bằng thông báo khi kiểm tra form thất bại:**
   - Tại `DiagnoseScreen` (`diagnose_screen.dart:49`) và `WaterScreen` (`water_screen.dart:57`), gắn `GlobalKey` (ví dụ `_contactKey`) vào khối `ContactFields` / `PhoneField`.
   - Khi `_form.currentState!.validate()` trả `false`:
     1. Nếu khối liên hệ đang thu gọn (xem mục 3 bên dưới), tự mở rộng ngay.
     2. Gọi `Scrollable.ensureVisible(_contactKey.currentContext!, duration: const Duration(milliseconds: 300), alignment: 0.2)` để đưa ô `Số điện thoại *` vào giữa màn hình.
     3. Gọi `showSnack(context, 'Vui lòng nhập số điện thoại để kỹ thuật viên hỗ trợ khi cần.')` và gọi `FocusScope` focus vào ô số điện thoại.

3. **Tự đồng bộ thông tin liên hệ và thu gọn thành 1 dòng tóm tắt khi đã có số điện thoại hợp lệ:**
   - Trong `DiagnoseScreen` và `WaterScreen`, lắng nghe thay đổi từ `ProfileModel` / `AuthModel` (qua `didChangeDependencies` hoặc listener đăng ký trong `initState` và huỷ trong `dispose`) để tự cập nhật `_phone`, `_name`, `_region` khi người dùng chưa tự sửa tay trong phiên đó.
   - Tạo widget tái sử dụng `CompactContactSection` (trong `widgets.dart`):
     - Nếu đã có số điện thoại hợp lệ (`validatePhone(phone) == null`) và chưa bấm "Sửa": hiển thị gọn 1 thẻ 1 dòng (`ListRowH` hoặc `Row`: *"Liên hệ: 0912 345 678 · Sóc Trăng"*, kèm nút `SoftButton` **Đổi** rộng tối thiểu 48dp).
     - Nếu chưa có số điện thoại hoặc bấm **Đổi**: bung đầy đủ `ContactFields` như hiện tại.

4. **Cố định nút "Đánh giá nước" ở đáy tab Chụp ảnh nước:**
   - Tại `app/lib/ui/water_screen.dart:197-243`, tách tab `_photoTab()` thành một `Scaffold` con (hoặc `Column` với `Expanded(child: PageList(...))` + `BottomActionBar`) để nút `PrimaryButton('Đánh giá nước')` luôn nằm cố định dưới đáy như `DiagnoseScreen`.
   - Đưa `ImagePickerField` lên ngay trên bảng màu tham khảo (hoặc thu gọn `_WaterColorReference` thành `ExpansionTile` mặc định đóng trên màn hình nhỏ `< 600px`) để nút **Chụp ảnh** hiện ngay trong khung hình đầu tiên không cần cuộn.

---

## 4. Nguồn tham khảo

- **WCAG 2.2 — SC 3.3.1 Error Identification (Level A):** Yêu cầu xác định rõ trường bị lỗi và mô tả bằng chữ để người dùng thấy ngay lỗi cần sửa — https://www.w3.org/WAI/WCAG22/Understanding/error-identification
- **WCAG 2.2 — SC 3.3.7 Redundant Entry (Level A):** Tránh bắt người dùng nhập lại thông tin đã cung cấp trước đó trong cùng quy trình — https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry
- **Material Design 3 — Accessible Design Foundations:** Nguyên tắc giảm gánh nặng nhận thức, giữ hành động chính nhất quán và rõ ràng — https://m3.material.io/foundations/accessible-design

---

## 5. Tiêu chí kiểm tra

- [ ] Người dùng mới đồng ý gửi AI 1 lần đầu; từ lần gửi thứ 2 trở đi ở cả Chẩn đoán bệnh, Màu nước ao, Hỏi AI, Trò chuyện AI không bật lại hộp thoại `confirmAiSharing`.
- [ ] Xoá tài khoản sẽ đặt lại `settings.aiConsentAccepted = false`.
- [ ] Mở màn Chẩn đoán bệnh khi chưa lưu SĐT, chụp 1 ảnh rồi bấm **Chẩn đoán** ngay ở đầu trang → màn hình tự cuộn mượt tới ô `Số điện thoại *`, hiện viền đỏ + chữ lỗi + SnackBar hướng dẫn.
- [ ] Mở tab Chẩn đoán trước, sau đó sang Tài khoản → Đăng nhập/Sửa SĐT → quay lại tab Chẩn đoán và Nước ao thấy SĐT mới tự động hiện đúng, không cần khởi động lại app.
- [ ] Khi đã có SĐT hợp lệ, khối Liên hệ chỉ chiếm 1 dòng gọn có nút **Đổi**; bấm **Đổi** mở đầy đủ 3 ô nhập.
- [ ] Trên màn hình 390×844, vào tab **Nước ao → Chụp ảnh nước**, nút **Chụp ảnh** và nút **Đánh giá nước** đều thấy ngay không phải cuộn nhiều lần.
