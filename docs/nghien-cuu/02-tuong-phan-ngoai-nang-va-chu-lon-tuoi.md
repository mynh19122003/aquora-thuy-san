# Đề xuất 2: Nâng tương phản ngoài nắng, gỡ trần phóng chữ 1.3x và bỏ chữ nhỏ 11–13px cho người lớn tuổi

- **Ưu tiên:** 2 / 8 (Rất cao)
- **Màn / luồng:** Toàn app — `theme.dart`, `main.dart`, Nước ao (`WaterScreen`), Chẩn đoán (`DiagnoseScreen`), Nhập OTP (`OtpScreen`), Ảnh của tôi (`MyCasesScreen`), Biểu đồ (`charts.dart`), Thanh điều hướng (`HNavigationBar`)
- **Công sức:** M (trung bình, 1–2 ngày)
- **Trạng thái:** chờ duyệt

---

## 1. Hiện trạng

1. **Giới hạn trần phóng chữ hệ thống ở 1.3x (thấp hơn chuẩn WCAG 200%):**
   - `app/lib/main.dart:88-92`:
     ```dart
     final system = MediaQuery.textScalerOf(context).clamp(minScaleFactor: 0.9, maxScaleFactor: 1.3);
     ...
     textScaler: largeText ? TextScaler.linear((system.scale(1) * 1.15).clamp(1.0, 1.5)) : system,
     ```
   - Nếu người nuôi lớn tuổi đã chỉnh cỡ chữ hệ thống Android/iOS lên 150%–200%, app ép thu nhỏ lại còn **130%** (ngay cả khi bật thêm "Chữ to, dễ đọc" trong `app/lib/ui/profile_screen.dart:182-189` cũng bị chặn ở **150%**).
2. **Độ tương phản viền nút/chip/ô nhập quá thấp khi xem ngoài nắng (không đạt WCAG 1.4.11 ≥ 3:1):**
   - `app/lib/theme.dart:224-234`: `chipTheme` đặt `backgroundColor: AppColors.surface` (`#FFFFFF`) và `side: BorderSide.none`. Khi đặt trong `SectionCard` nền trắng (`AppColors.surface`), chip chưa chọn (như **"Cá tra", "Cá rô phi", "Tôm sú"** trên ảnh `app/build/screenshots/kieu-h/H16-NhapNuoc-390.png`, hay **"Ao số 1"** trên `H2-ChanDoanBenh-390.png`) có độ tương phản viền với nền card bằng **1.00:1** — chỉ dựa vào bóng đổ mờ (`elevation: 1`), dưới nắng chói ngoài ao trông giống chữ trơn không bấm được.
   - `app/lib/ui/otp_screen.dart:310`, `app/lib/ui/widgets.dart:785,1024,1183`: Viền 6 ô nhập OTP, viền bộ đếm `QtyStepper` và viền khung tải ảnh dùng `AppColors.line` (`#E3ECEE`) trên nền trắng (`#FFFFFF`) → độ tương phản chỉ **1.20:1** (chuẩn WCAG 1.4.11 yêu cầu ≥ **3.0:1**).
   - `app/lib/ui/widgets.dart:301-314`: `AppCard` nền `#FFFFFF` trên `AppColors.bg` (`#F2F8F9`, tương phản **1.07:1**) chỉ tách biệt bằng bóng đổ mờ `Color(0x140E505A)` (8% alpha), rất dễ bị loá mờ thành một mảng trắng khi nhìn ngoài trời nắng gắt.
   - `app/lib/theme.dart:52`: Cuối dải màu nút chính `Color(0xFF0F7E76)` với chữ trắng đạt **4.92:1**, `AppColors.warn` (`#9A5B00`) trên `warnSoft` (`#FFF1D6`) đạt **4.86:1**, `AppColors.ok` (`#14783A`) trên `okSoft` (`#E3F5E8`) đạt **4.90:1** — đạt mức tối thiểu trong nhà (AA 4.5:1) nhưng dưới mức khuyến nghị ngoài nắng / người lớn tuổi (AAA 7.0:1).
3. **Nhiều chữ cố định cỡ nhỏ 11–13px, không đồng bộ thang chữ `AppType`:**
   - `app/lib/ui/widgets.dart:1484`: Nhãn thanh điều hướng dưới `HNavigationBar` cố định `labelSize = 12.0`.
   - `app/lib/ui/widgets.dart:761` (`ConfidenceMeter` `12.5px`), `1378` (`NumberedSteps` số thứ tự `12px`), `1434` (`AdvisorNotesCard` tác giả `12px`), `1463` (`TrainConsentTile` phụ đề `12.5px`).
   - `app/lib/ui/account_screens.dart:555,561,574,576,578,599,614`: Màn **Ảnh của tôi** dùng hàng loạt cỡ chữ `11px` (nhãn "Mới"), `12px` (ngày/mã ca/loại ca), `12.5px` (độ tin cậy), `13px`.
   - `app/lib/ui/charts.dart:97,159,162,164`: Nhãn trục biểu đồ `fontSize: 11`, riêng `_TrendPainter` (`charts.dart:96-101`) không truyền `textScaler` vào `TextPainter` nên chữ trên biểu đồ không phóng to theo cài đặt máy.
   - `app/lib/ui/water_screen.dart:150-158,320`: Bảng kết quả nước dùng `fontSize: 13`; ô nhập 2 cột dùng `FittedBox(fit: BoxFit.scaleDown)` làm nhãn bị thu nhỏ lại khi người dùng phóng chữ to.
4. **Cài đặt "Chữ to, dễ đọc" ẩn sâu:**
   - `app/lib/ui/profile_screen.dart:182-189`: Nằm tận nửa dưới màn `Tài khoản`; màn chào mừng (`welcome_screen.dart`) và màn chính chưa gợi ý bật.

---

## 2. Vấn đề với người nuôi tôm cá

- **Đứng ngoài ao nắng gắt không nhìn rõ đâu là nút bấm:** Chip không viền trên nền trắng và khung OTP viền `#E3ECEE` gần như biến mất khi màn hình điện thoại bị chói nắng.
- **Người trên 50 tuổi phải nheo mắt:** Các nhãn `11–12.5px` (mã ca, độ tin cậy, nhãn tab dưới, thông số biểu đồ) rất khó đọc khi không đeo kính lão; lại bị app kìm trần phóng chữ ở 1.3x dù máy đã chỉnh chữ lớn.

---

## 3. Đề xuất cụ thể (đủ để lập trình viên làm)

1. **Nâng viền nhận diện các thành phần tương tác đạt chuẩn WCAG 1.4.11 (≥ 3:1):**
   - Trong `app/lib/theme.dart:224-234` (`chipTheme`): đổi `backgroundColor` khi chưa chọn thành `AppColors.brandWash` (`#EAF7F5`) hoặc giữ `AppColors.surface` **kèm viền** `side: const BorderSide(color: AppColors.controlBorder, width: 1.2)` (tương phản `#65838D` trên `#FFFFFF` đạt **4.05:1** — vượt chuẩn 3:1). Khi `selected == true`, đổi viền về `BorderSide.none`.
   - Trong `app/lib/ui/otp_screen.dart:310`, `app/lib/ui/widgets.dart:785,1024,1183`: thay viền `AppColors.line` bằng `AppColors.controlBorder` (`#65838D`, 4.05:1).
   - Trong `app/lib/ui/widgets.dart:303-308` (`AppCard`): thêm viền mảnh `Border.all(color: AppColors.border, width: 1)` hoặc nâng độ rõ viền ở chế độ ngoài nắng để các thẻ tách biệt rõ khỏi nền `#F2F8F9`.

2. **Thêm tuỳ chọn "Tương phản cao / Ngoài nắng" (hoặc tối ưu bảng màu mặc định theo hướng AAA):**
   - Tối ưu màu mặc định trong `app/lib/theme.dart:6-24`:
     - Đậm hoá `buttonGradient` thành `[Color(0xFF085754), Color(0xFF0B6E6B)]` để chữ trắng đạt **6.07:1 – 8.39:1** toàn nút.
     - Đậm hoá `warn` từ `#9A5B00` → `#7A4400` (trên `warnSoft #FFF1D6` đạt **7.08:1**, vượt AAA 7:1) và `ok` từ `#14783A` → `#0D5A2A` (trên `okSoft #E3F5E8` đạt **7.39:1**, vượt AAA 7:1).
   - Trong `SettingsModel` (`app/lib/state/app_state.dart:216`), thêm cờ `highContrast` (`settings.highContrast`, có thể tự bật cùng `MediaQuery.highContrastOf(context)`): tăng độ dày viền điều khiển lên `1.5–2px`, dùng chữ `AppColors.text` (`#0F2E3D`, 14.2:1) thay cho `muted`, và giảm độ mờ nền hero.
   - Đặt nút chuyển nhanh **Chữ to** (và **Ngoài nắng**) dễ thấy hơn: giữ ở `ProfileScreen` nhưng đưa lên đầu phần cài đặt, đồng thời hiển thị 1 nút gọn ở màn `WelcomeScreen` (`welcome_screen.dart:63`) để người lớn tuổi bật ngay từ lần mở đầu.

3. **Gỡ trần phóng chữ 1.3x → hỗ trợ tới 1.8x–2.0x an toàn không vỡ bố cục:**
   - Tại `app/lib/main.dart:88-92`: nâng `maxScaleFactor` hệ thống từ `1.3` lên `1.8` (và `2.0` khi bật `largeText`, tránh nhân chồng quá mức: `final base = MediaQuery.textScalerOf(context).clamp(minScaleFactor: 0.9, maxScaleFactor: 2.0);` và khi `largeText` bật dùng `TextScaler.linear(math.max(base.scale(1), 1.25).clamp(1.0, 2.0))`).
   - Kiểm tra & chuyển các bố cục dễ tràn khi chữ ≥ 1.6x:
     - `app/lib/ui/water_screen.dart:139`: khi `textScaler.scale(16) >= 22` (tức scale ≥ 1.375) hoặc `c.maxWidth < 360`, chuyển lưới nhập chỉ số nước từ 2 cột sang **1 cột** (bỏ cần `FittedBox(scaleDown)` làm bé chữ).
     - `app/lib/ui/nutrition_screen.dart:318-324, 1189-1197`: khi `textScaler.scale(16) >= 22`, chuyển 3 thẻ `_FeedMetric` và `_GuideMetric` từ 1 `Row` 3 cột sang `Wrap` 2 cột hoặc xếp dọc.

4. **Chuẩn hoá cỡ chữ tối thiểu toàn app ≥ 14px:**
   - Nâng `AppType.label` (`app/lib/theme.dart:80`) từ `13px` lên `14px` (hoặc giữ `13.5px` riêng cho thanh điều hướng dưới khi 5 tab, nhưng nâng `HNavigationBar` `labelSize` từ `12.0` lên `13.0` khi 4 tab — là chế độ mặc định vì `shopEnabled = false`).
   - Thay toàn bộ cỡ chữ cứng `11, 12, 12.5, 13` tại `account_screens.dart:555-614`, `widgets.dart:761,1378,1434,1463`, `water_screen.dart:320` bằng `AppType.caption` (`14px`) hoặc `AppType.label` (`14px` đậm).
   - Tại `app/lib/ui/charts.dart:35,95-103,159-164`: truyền `MediaQuery.textScalerOf(context)` vào `_TrendPainter` → `TextPainter(..., textScaler: textScaler)` và nâng cỡ chữ trục từ `11px` lên `13px`.

---

## 4. Nguồn tham khảo

- **WCAG 2.2 — SC 1.4.4 Resize Text (Level AA):** Yêu cầu phóng chữ lên 200% không mất nội dung/chức năng — https://www.w3.org/WAI/WCAG22/Understanding/resize-text
- **WCAG 2.2 — SC 1.4.11 Non-text Contrast (Level AA):** Viền ô nhập, nút, chip và thành phần đồ hoạ cần tương phản tối thiểu 3:1 — https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast
- **WCAG 2.2 — SC 1.4.6 Contrast (Enhanced — Level AAA):** Tương phản 7:1 cho chữ thường, đặc biệt hữu ích cho người lớn tuổi và môi trường ánh sáng mạnh — https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced
- **Material Design 3 — Accessible Design Foundations:** Hướng dẫn độ tương phản, chữ lớn và chế độ tương phản cao — https://m3.material.io/foundations/accessible-design

---

## 5. Tiêu chí kiểm tra

- [ ] Mọi chip chưa chọn (`HChoiceChip`, `ChoiceChip`), ô OTP (`OtpBoxes`), khung chọn ảnh (`ImagePickerField`/`MultiImagePickerField`) và `QtyStepper` có viền đạt tương phản ≥ 3:1 với nền liền kề.
- [ ] Tỉ lệ tương phản chữ trên `PrimaryButton`, `StatusPill` (`ok`/`warn`/`bad`) đạt ≥ 7:1 ở chế độ ngoài nắng (và ≥ 6:1 ở chế độ mặc định).
- [ ] Chỉnh cỡ chữ hệ thống lên 180%–200% (hoặc bật "Chữ to, dễ đọc") không bị kìm về 130%, chạy qua tất cả 5 luồng chính trên màn 360×800 và 390×844 không xuất hiện lỗi tràn `RenderFlex overflowed`.
- [ ] Không còn dòng chữ thông tin nào (mã ca, độ tin cậy, nhãn biểu đồ, trạng thái nước) nhỏ hơn `13px` (chữ nội dung/phụ đề ≥ `14px`).
- [ ] Chữ trên `TrendChart` tự phóng to đúng theo `MediaQuery.textScalerOf(context)`.
