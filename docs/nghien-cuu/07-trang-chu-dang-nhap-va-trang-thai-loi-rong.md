# Đề xuất 7: Làm rõ lối vào Ao của tôi, hiện lỗi đăng nhập tại chỗ và thêm nút hành động ở trạng thái rỗng/lỗi

- **Ưu tiên:** 7 / 8 (Trung bình)
- **Màn / luồng:** Trang chủ (`HomeScreen`), Đăng nhập / Đăng ký (`AuthScreen`, `DeleteAccountDialog`), Lịch sử (`HistoryScreen`), Ảnh của tôi (`MyCasesScreen`), Thư viện (`LibraryScreen`), Thông báo lỗi (`widgets.dart`)
- **Công sức:** S (nhỏ, 0.5–1 ngày)
- **Trạng thái:** chờ duyệt

---

## 1. Hiện trạng

1. **Trang chủ thiếu lối vào trực tiếp cho "Ao của tôi" và chưa hiển thị trạng thái tài khoản:**
   - `app/lib/ui/home_screen.dart:29-62, 126-152` (ảnh `app/build/screenshots/kieu-h/H1-TrangChu-390.png`): Trên lưới 4 thẻ và cả danh sách lối tắt phía dưới (*Nói triệu chứng, Ảnh của tôi, Chuyên gia, Lịch sử, Hỏi AI*), hoàn toàn **không có mục "Ao của tôi"** hay **"Nhắc việc"**. Để ghi nhật ký cho ăn/cân mẫu hằng ngày, người nuôi phải bấm **Tính lượng ăn** rồi mới chuyển sang tab **Ao của tôi** (`nutrition_screen.dart:24,28`).
   - `app/lib/ui/home_screen.dart:87-91`: Nút góc trên phải chỉ là biểu tượng `Icons.person_outline` — không cho biết đang đăng nhập hay chưa, và không báo chấm đỏ/vàng khi `SyncModel.error != null` hoặc đang dùng mật khẩu tạm (`mustChangePassword`).
2. **Màn Đăng nhập báo lỗi bằng `SnackBar` thoáng qua và nhãn chuyển sang Đăng ký chưa rõ ngữ cảnh:**
   - `app/lib/ui/account_screens.dart:86-88`: Khi sai mật khẩu, sai SĐT hoặc mất mạng, lỗi chỉ hiện qua `showSnack(context, e.message)` ở đáy màn hình (biến mất sau 4 giây và dễ bị bàn phím che hoặc bỏ lỡ), khác với `OtpScreen` (`otp_screen.dart:296-300`) vốn hiện lỗi cố định ngay dưới ô nhập.
   - `app/lib/ui/account_screens.dart:176-180` (ảnh `H07-DangNhap-390.png`): Nút chuyển chế độ dưới thẻ đăng nhập chỉ ghi vỏn vẹn `Đăng ký` — đứng trơ trọi khiến người lớn tuổi dễ phân vân với nút chính `Đăng nhập`.
   - `app/lib/ui/account_screens.dart:383-390`: Ô nhập mật khẩu trong `DeleteAccountDialog` đặt cứng `obscureText: true`, thiếu nút con mắt hiện/ẩn mật khẩu như ở `AuthScreen` (`147-151`) và `ChangePasswordScreen` (`270-274`).
3. **Các trạng thái rỗng và lỗi chưa dẫn dắt bước tiếp theo; `SnackBar` tắt quá nhanh:**
   - `app/lib/ui/history_screen.dart:67-69`: Khi chưa có lịch sử chỉ hiện câu *"Chưa có lần chẩn đoán nào."* không có nút hành động.
   - `app/lib/ui/account_screens.dart:485-493`: Khi `Ảnh của tôi` rỗng chỉ hiện đoạn chữ xám không có nút mở Chẩn đoán / Nước ao.
   - `app/lib/ui/home_screen.dart:154-155`: Mục `Gần đây` khi rỗng chỉ là văn bản tĩnh.
   - `app/lib/ui/library_screen.dart:76-82`: Khi tìm bệnh không thấy kết quả, chỉ có hộp `Notice` mà không có nút **Xoá bộ lọc** hay **Chụp ảnh chẩn đoán**.
   - `app/lib/ui/widgets.dart:82-83`: `showSnack` để thời lượng mặc định 4 giây và không có nút đóng (`showCloseIcon: true`), quá ngắn cho các thông báo dài 2–3 dòng như `diagnose_screen.dart:104`.
   - `app/lib/ui/widgets.dart:1262-1281`: `ErrorRetry` chưa hiển thị gợi ý kiểm tra sóng 4G/Wi-Fi hoặc lối gọi chuyên gia khi cần gấp.

---

## 2. Vấn đề với người nuôi tôm cá

- **Khó tìm thấy sổ ghi chép ao của mình:** Người nuôi đã tạo ao để ghi cám hằng ngày nhưng quay lại Trang chủ không thấy nút "Ao của tôi" đâu, phải mò qua mục "Tính lượng ăn".
- **Không kịp đọc lỗi đăng nhập / thông báo dài:** Người lớn tuổi nhìn màn hình ngoài nắng mất 5–6 giây để đọc hết câu báo lỗi; `SnackBar` tắt sau 4 giây khiến họ không hiểu vì sao không đăng nhập được.
- **Màn rỗng cụt đường (dead-end):** Khi vào Lịch sử, Ảnh của tôi hoặc tìm bệnh không thấy, người dùng không có nút rõ ràng để đi tiếp.

---

## 3. Đề xuất cụ thể (đủ để lập trình viên làm)

1. **Thêm lối tắt "Ao của tôi" (kèm tóm tắt số ao đang nuôi) và trạng thái tài khoản trên Trang chủ:**
   - Tại `app/lib/ui/home_screen.dart:126-152`: thêm dòng `ListRowH` ở đầu danh sách lối tắt (hoặc 1 thẻ gọn ngay dưới lưới 4 thẻ khi người dùng đã tạo ao):
     - Tiêu đề: **Ao của tôi** — phụ đề động: nếu đã có ao đang nuôi thì hiện *"2 ao đang nuôi · bấm để ghi cám, cân mẫu"*, nếu chưa thì *"Ghi lượng cám hằng ngày, tính FCR"*, bấm vào mở `NutritionScreen(initialTab: NutritionScreen.ponds)`.
     - Thêm dòng **Nhắc việc** (`RemindersScreen`) trong danh sách lối tắt nếu có ít nhất 1 nhắc việc đang bật hoặc để người nuôi dễ bật giờ cho ăn.
   - Tại `app/lib/ui/home_screen.dart:87-91`: nếu `auth.loggedIn`, hiển thị chữ cái đầu tên người nuôi (như avatar nhỏ `36px` hoặc `Badge` màu xanh/cảnh báo khi `sync.error != null || auth.user?.mustChangePassword == true`) và cập nhật `tooltip` thành `'Tài khoản (đã đăng nhập)'` / `'Tài khoản (chưa đăng nhập)'`.

2. **Hiện lỗi đăng nhập/đăng ký ngay trong thẻ form và làm rõ lời dẫn chuyển chế độ:**
   - Trong `_AuthScreenState` (`app/lib/ui/account_screens.dart:24-91`): thêm `String? _error;`. Khi bắt `ApiException`, gán `setState(() => _error = e.message)` thay vì chỉ gọi `showSnack`, và hiển thị `if (_error != null) Notice(_error!, tone: NoticeTone.bad)` ngay phía trên nút `PrimaryButton` (tự xoá `_error` khi người dùng sửa ô SĐT/mật khẩu hoặc chuyển tab).
   - Tại `app/lib/ui/account_screens.dart:176-180`: đổi nhãn nút chuyển chế độ thành `'Chưa có tài khoản? Tạo tài khoản mới'` và `'Đã có tài khoản? Đăng nhập'`.
   - Tại `app/lib/ui/account_screens.dart:337-390` (`DeleteAccountDialog`): thêm biến `bool _show = false;` và `suffixIcon` hiện/ẩn mật khẩu giống `AuthScreen`.

3. **Tạo widget `EmptyStateCard` có nút hành động rõ ràng và nâng cấp `showSnack` / `ErrorRetry`:**
   - Trong `app/lib/ui/widgets.dart`, tạo `EmptyStateCard({required IconData icon, required String title, String? subtitle, Widget? action})` và áp dụng cho:
     - `home_screen.dart:154-155` (mục Gần đây rỗng → nút **Chẩn đoán ngay** / **Đo nước ao**).
     - `history_screen.dart:67-69` (rỗng → nút **Đi tới Chẩn đoán** hoặc **Xem tất cả** nếu đang lọc).
     - `account_screens.dart:485-493` (`Ảnh của tôi` rỗng → nút **Gửi ảnh chẩn đoán**).
     - `library_screen.dart:76-82` (không tìm thấy bệnh → nút **Xoá từ khoá** + **Chụp ảnh chẩn đoán**).
   - Tại `app/lib/ui/widgets.dart:82-83` (`showSnack`):
     - Tự động tính thời lượng hiển thị theo độ dài chữ: câu dài > 50 ký tự giữ **6 giây**, câu ngắn giữ **4 giây**, kèm `showCloseIcon: true` và `ScaffoldMessenger.of(context).hideCurrentSnackBar()` trước khi hiện thông báo mới (tránh xếp hàng dài).
   - Tại `app/lib/ui/widgets.dart:1262-1281` (`ErrorRetry`): thêm dòng hướng dẫn ngắn *"Kiểm tra lại 4G/Wi-Fi rồi thử lại."* và nếu có `hotlineOf(context)` khác rỗng, hiển thị thêm nút `OutlinedButton` gọi đường dây nóng hỗ trợ.

---

## 4. Nguồn tham khảo

- **Material Design 3 — Empty States & Error Handling / Snackbar Guidelines:** Tránh thông báo tự biến mất quá nhanh cho lỗi biểu mẫu; ưu tiên hiện lỗi tại chỗ và cung cấp hành động khắc phục rõ ràng — https://m3.material.io/components/snackbar/guidelines
- **WCAG 2.2 — SC 3.3.1 Error Identification & SC 2.2.1 Timing Adjustable:** Không ẩn thông báo lỗi quá nhanh trước khi người dùng kịp đọc — https://www.w3.org/WAI/WCAG22/Understanding/error-identification
- **Material Design 3 — Accessible Design Foundations:** Đảm bảo nhãn nút tự giải thích rõ hành động cho người ít dùng công nghệ — https://m3.material.io/foundations/accessible-design

---

## 5. Tiêu chí kiểm tra

- [ ] Từ **Trang chủ**, người nuôi mở được **Ao của tôi** trong 1 chạm (không phải đi vòng qua Tính lượng ăn).
- [ ] Nhập sai mật khẩu ở màn **Đăng nhập** → lỗi hiển thị cố định trong thẻ form (`Notice` đỏ) ngay trên nút **Đăng nhập**, không tự biến mất sau 4 giây, và tự ẩn khi gõ lại mật khẩu.
- [ ] Hộp thoại **Xoá tài khoản** có nút con mắt hiện/ẩn mật khẩu hoạt động bình thường.
- [ ] Các màn rỗng ở **Trang chủ (Gần đây)**, **Lịch sử**, **Ảnh của tôi** và **Thư viện bệnh (khi tìm không thấy)** đều có nút hành động đưa người nuôi đi tiếp trong 1 chạm.
- [ ] Thông báo `SnackBar` dài (ví dụ báo đã lưu ca offline) hiển thị tối thiểu 6 giây và có nút đóng `×`.
