# Đề xuất 8: Hoàn thiện trợ năng (Semantics, cấu trúc tiêu đề, thông báo trực tiếp và phản hồi micro)

- **Ưu tiên:** 8 / 8 (Trung bình)
- **Màn / luồng:** Trang chủ (`PhotoFeatureCard`), Thanh điều hướng (`HNavigationBar`), Chẩn đoán & Nhập giọng nói (`VoiceInputButton`), Kết quả (`ConfidenceMeter`), Nước ao & Tính lượng ăn (`_WaterEvaluation`, `_PlanCard`), Toàn app (`SectionTitle`, `_OfflineBar`)
- **Công sức:** S (nhỏ, 0.5–1 ngày)
- **Trạng thái:** chờ duyệt

---

## 1. Hiện trạng

1. **Thẻ tính năng trên Trang chủ (`PhotoFeatureCard`) gây đọc lặp và tách rời trên TalkBack / VoiceOver:**
   - `app/lib/ui/widgets.dart:354-385`: Trong `Stack`, lớp ảnh (`Image.asset(..., semanticLabel: semanticLabel)` ở dòng 358), lớp chữ (`title`, `description` ở dòng 362–364) và lớp bấm `Positioned.fill(child: Material(... InkWell(..., child: Semantics(label: title, button: true))))` ở dòng 376–383 nằm **ngang hàng nhau** (sibling).
   - Khi bật trình đọc màn hình, người dùng phải vuốt qua tới **4 điểm dừng** cho 1 thẻ (*"Cá rô phi đang bơi"* → *"Chẩn đoán bệnh"* → *"Chụp ảnh tôm, cá để kiểm tra bệnh"* → *"Chẩn đoán bệnh, nút"*), vừa trùng lặp vừa làm nút cuối mất phần mô tả.
2. **Tiêu đề mục (`SectionTitle`) chưa đánh dấu `header: true`:**
   - `app/lib/ui/widgets.dart:193` đã gắn `Semantics(header: true)` cho `ScreenHeader`, nhưng `app/lib/ui/widgets.dart:664-674` (`SectionTitle`) chưa có. Trên các màn dài như `DiagnosisResultScreen`, `DiseaseScreen`, `WaterScreen`, `PondScreen`, người dùng khiếm thị hoặc dùng TalkBack không thể nhảy nhanh giữa các mục lớn (*Việc cần làm ngay*, *Phác đồ điều trị*, *Kinh nghiệm từ kỹ thuật viên*).
3. **Thiếu `liveRegion: true` cho các thay đổi trạng thái động (chưa đạt WCAG 4.1.3 Status Messages):**
   - Trong khi `AnalyzingScreen` (`app/lib/ui/analyzing_screen.dart:48`) đã dùng `liveRegion: true`, các vị trí cập nhật động quan trọng khác lại thiếu:
     - `app/lib/ui/shell.dart:127`: Thanh báo mất mạng `_OfflineBar`.
     - `app/lib/ui/water_screen.dart:290-300`: Khối `_WaterEvaluation` tự nhảy từ *"Môi trường tốt"* sang *"Cần xử lý ngay"* khi người dùng gõ số đo.
     - `app/lib/ui/nutrition_screen.dart:310-327`: Thẻ kết quả `_PlanCard` xuất hiện tự động khi đủ số liệu.
     - `app/lib/ui/otp_screen.dart:296-300`: Dòng lỗi đỏ khi nhập sai mã OTP.
4. **Nút nhập giọng nói (`VoiceInputButton`) thiếu phản hồi trạng thái rõ ràng cả bằng chữ lẫn âm thanh/trợ năng:**
   - `app/lib/ui/voice.dart:119-130`: Khi bật micro (`_listening == true`), nút chỉ đổi nền sang màu đỏ và icon `stop_rounded`; `IconButton` đặt `tooltip: null` bên trong `Tooltip`, không có `Semantics(button: true, toggled: _listening, liveRegion: true)` để báo *"Đang nghe, hãy nói triệu chứng"*. Ngoài ao nắng/ồn, người lớn tuổi dễ không nhận ra máy đang ghi âm hay đã tự tắt sau 5 giây im lặng (`pauseFor: 5s` ở dòng 108).
5. **Một số thành phần tự vẽ tách rời ngữ nghĩa hoặc thiếu thông tin vị trí tab:**
   - `app/lib/ui/widgets.dart:740-764`: `ConfidenceMeter` tách rời 4 điểm dừng (tiêu đề, phần trăm, `LinearProgressIndicator` không có `semanticsLabel`, câu diễn giải), trong khi `ConfidenceRing` (`widgets.dart:1293-1295`) đã gộp gọn 1 nút ngữ nghĩa.
   - `app/lib/ui/widgets.dart:1496-1532`: `HNavigationBar` tự dựng dùng `Semantics(button: true, selected: ...)` nhưng không đọc chỉ số thẻ (ví dụ *"Thẻ 1 trên 4"* theo `MaterialLocalizations.tabLabel` của Material 3 `NavigationBar`).

---

## 2. Vấn đề với người nuôi tôm cá

- **Người lớn tuổi thị lực kém (dùng TalkBack/VoiceOver hoặc phóng to màn hình):** Gặp khó khăn khi điều hướng Trang chủ vì mỗi thẻ bị đọc lặp 3–4 lần; không biết kết quả đo nước/tính cám vừa cập nhật hay lỗi OTP vừa hiện.
- **Dùng tính năng "Nói triệu chứng" ngoài ao dễ hụt nhịp:** Không thấy chữ *"Đang nghe…"* rõ ràng bên cạnh ô nhập nên không biết lúc nào bắt đầu nói và lúc nào micro đã ngừng nghe.

---

## 3. Đề xuất cụ thể (đủ để lập trình viên làm)

1. **Gộp ngữ nghĩa cho `PhotoFeatureCard` (`app/lib/ui/widgets.dart:354-385`):**
   - Bọc toàn bộ thẻ trong `Semantics(button: true, label: '$title. $description', excludeSemantics: true, child: AppCard(...))` và bỏ `Semantics(label: title, button: true)` lẻ ở lớp `InkWell` bên trong (vì ảnh minh hoạ trên thẻ tính năng là ảnh trang trí hỗ trợ tiêu đề).
   - Mỗi thẻ trở thành đúng **1 điểm dừng** duy nhất: *"Chẩn đoán bệnh. Chụp ảnh tôm, cá để kiểm tra bệnh. Nút."*

2. **Đánh dấu tiêu đề mục và gộp ngữ nghĩa `ConfidenceMeter`:**
   - Tại `app/lib/ui/widgets.dart:664-674` (`SectionTitle`): bọc `Text` bằng `Semantics(header: true, child: Text(...))`.
   - Tại `app/lib/ui/widgets.dart:740-764` (`ConfidenceMeter`): bọc toàn bộ `Column` trong `Semantics(container: true, label: 'Độ tin cậy $confidence phần trăm. $label', excludeSemantics: true, child: ...)` giống `ConfidenceRing` (`widgets.dart:1293-1295`).

3. **Bổ sung `Semantics(liveRegion: true)` cho trạng thái động & thông báo lỗi tại chỗ:**
   - Bọc `Semantics(liveRegion: true, child: ...)` quanh:
     - Văn bản trong `_OfflineBar` (`app/lib/ui/shell.dart:127`).
     - Tiêu đề + tóm tắt trong `_WaterEvaluation` (`app/lib/ui/water_screen.dart:293-299`).
     - Tóm tắt lỗi trong `OtpBoxes` (`app/lib/ui/otp_screen.dart:296-300`) và lỗi đăng nhập tại chỗ (từ Đề xuất 7).
     - Nhãn trạng thái đang nghe của `VoiceInputButton`.

4. **Cải thiện phản hồi trực quan và trợ năng cho `VoiceInputButton` (`app/lib/ui/voice.dart:118-130`):**
   - Gắn `Semantics(button: true, toggled: _listening, label: _listening ? 'Đang nghe, bấm để dừng' : 'Nói triệu chứng')` (bỏ `tooltip: null` lồng `Tooltip` rườm rà, dùng thẳng `tooltip` trên `IconButton`).
   - Khi `_listening == true`, ngoài đổi màu nút, hiển thị một dải báo nhỏ hoặc `StatusPill('Đang nghe… bấm dừng khi xong', tone: NoticeTone.bad)` ngay dưới/trên ô nhập (thông qua callback tuỳ chọn `ValueChanged<bool>? onListeningChanged` ở `diagnose_screen.dart:233` và `nutrition_screen.dart:1402`) kèm rung nhẹ `HapticFeedback.mediumImpact()` khi bắt đầu và kết thúc nghe.

5. **Bổ sung nhãn vị trí tab chuẩn Material 3 cho `HNavigationBar` (`app/lib/ui/widgets.dart:1496-1532`):**
   - Lấy `final loc = MaterialLocalizations.of(context);` và đặt:
     ```dart
     Semantics(
       button: true,
       selected: index == selectedIndex,
       label: '${dest.label}, ${loc.tabLabel(tabIndex: index + 1, tabCount: destinations.length)}',
       excludeSemantics: true,
       child: ...
     )
     ```

---

## 4. Nguồn tham khảo

- **Flutter Official Docs — Accessibility (`Semantics`, `MergeSemantics`, `liveRegion`, `header`):** https://docs.flutter.dev/ui/accessibility-and-internationalization/accessibility
- **WCAG 2.2 — SC 4.1.3 Status Messages (Level AA):** Yêu cầu thông báo trạng thái động được trình đọc màn hình tự động đọc mà không cướp focus — https://www.w3.org/WAI/WCAG22/Understanding/status-messages
- **WCAG 2.2 — SC 1.3.1 Info and Relationships (Level A):** Đánh dấu cấu trúc tiêu đề (`header: true`) và nhóm thông tin liên quan bằng ngữ nghĩa chuẩn — https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships
- **Material Design 3 — Accessible Design Foundations (Screen Readers & Labeling):** https://m3.material.io/foundations/accessible-design

---

## 5. Tiêu chí kiểm tra

- [ ] Bật TalkBack (Android) hoặc VoiceOver (iOS) trên **Trang chủ**: vuốt qua 4 thẻ tính năng chỉ dừng đúng 1 lần mỗi thẻ, đọc đủ cả tiêu đề + mô tả + vai trò nút.
- [ ] Trong TalkBack/VoiceOver, chuyển chế độ điều hướng theo **Tiêu đề (Headings)** trên `DiagnosisResultScreen` và `DiseaseScreen`: nhảy đúng qua từng `SectionTitle`.
- [ ] Ở `HNavigationBar`, trình đọc màn hình đọc rõ tên tab, trạng thái đã chọn và vị trí (vd. *"Trang chủ, Thẻ 1 trên 4, Đã chọn"*).
- [ ] Bấm nút micro **Nói triệu chứng**: điện thoại rung nhẹ, hiện rõ chữ *"Đang nghe…"* trên màn hình và trình đọc màn hình thông báo trạng thái; khi hết 5 giây im lặng hoặc bấm dừng có phản hồi rõ ràng.
- [ ] Viết widget test dùng `tester.ensureSemantics()` + `meetsGuideline(labeledTapTargetGuideline)` và `meetsGuideline(androidTapTargetGuideline)` chạy xanh cho các màn chính.
