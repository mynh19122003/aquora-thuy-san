# Yêu cầu cho Codex: thiết kế lại toàn bộ giao diện Tôm Cá Khoẻ

Ngày 04/12/2026. Làm trên máy Mac, nhánh `main`. Đọc trước `docs/BAN-GIAO.md` (quy tắc mục 0).

## 0. Skill bắt buộc dùng (đã cài ở `~/.agents/skills`)

Dùng **đúng các skill thiết kế dưới đây, theo đúng thứ tự**. **Không** dùng các skill `flutter-*` / `dart-*` để quyết định
giao diện (chúng chỉ nói cách viết code, không nói thiết kế). Code vẫn viết bằng Flutter như cũ.

| Thứ tự | Skill | Dùng để |
|---|---|---|
| suốt quá trình | `ui-ux-pro-max` (nextlevelbuilder, 158k★) | Kho tra cứu: bảng màu, cặp font, 141 quy tắc UX, quy tắc riêng cho **Flutter**. Chạy `python3 ~/.agents/skills/ui-ux-pro-max/scripts/search.py "<từ khoá>" --design-system` khi chọn hướng thiết kế, `--stack flutter` khi viết code, `--domain ux` khi kiểm tra một vấn đề cụ thể. Đọc `references/pro-rules.md` và làm đủ checklist trước khi bàn giao |
| 1 | `design-brief` | Viết bản mô tả thiết kế (người dùng, việc chính, cảm giác, ràng buộc) |
| 2 | `information-architecture` | Sắp lại điều hướng, nhóm tính năng, thứ tự trên từng màn |
| 3 | `design-tokens` | Hệ màu, chữ, khoảng cách, bo góc, độ nổi: một bộ token duy nhất |
| 4 | `frontend-design` | Định hướng thẩm mỹ riêng cho app, tránh giao diện "mẫu có sẵn" |
| 5 | `design-review` | Tự chấm điểm bằng **ảnh chụp màn hình thật**, sửa, chụp lại |

Lưu sản phẩm của bước 1–3 vào `.design/tom-ca-khoe/` (`DESIGN_BRIEF.md`, `INFORMATION_ARCHITECTURE.md`,
`DESIGN_TOKENS.md`) và commit cùng code.

**Chụp màn hình cho `design-review`:** app là Flutter nên không dùng Playwright. Dùng công cụ có sẵn:

```bash
cd app && API_BASE=https://tomcakhoe.onrender.com tool/chup-man-hinh.sh
```

Ảnh ra `app/build/screenshots/`. Thêm vào `tool/screenshots/chup_test.dart` đủ các màn ở mục 3 và đủ 3 cỡ:
**điện thoại nhỏ 360×780**, **điện thoại 390×844**, **Windows 1280×800** (`TargetPlatformVariant({TargetPlatform.windows})`).
Chụp **trước khi sửa** (lưu `app/build/screenshots/truoc/`) và **sau khi sửa** để so sánh.

---

## 1. Người dùng và bối cảnh (đưa vào design brief)

- **Ai dùng:** người nuôi tôm, cá, ốc, ếch ở Việt Nam, đa số 30–60 tuổi, quen Zalo/Facebook nhưng không rành công nghệ.
  Kỹ thuật viên/đại lý thuỷ sản dùng bản Windows ở cửa hàng.
- **Dùng ở đâu:** ngoài bờ ao, nắng gắt, tay ướt hoặc bẩn, điện thoại Android tầm trung (màn 360–400 dp), mạng 4G chập
  chờn. Bản Windows: máy bàn, cửa sổ 1280×800 trở lên, dùng chuột.
- **Việc chính, theo thứ tự quan trọng:**
  1. Tôm/cá có dấu hiệu lạ → chụp ảnh → nhận kết quả AI + kỹ thuật viên gọi lại.
  2. Đo nước ao → nhập chỉ số → biết ao có ổn không, cần làm gì.
  3. Hôm nay cho ăn bao nhiêu → ghi nhật ký ao.
  4. Tra bệnh trong thư viện, xem lịch sử, liên hệ chuyên gia.
- **Cảm giác cần có:** đáng tin như một kỹ thuật viên quen, rõ ràng, bình tĩnh, không màu mè. Gần với nghề nuôi
  (nước ao, bờ đất, lưới, sổ ghi chép), không giống app ngân hàng hay app mạng xã hội.

## 2. Yêu cầu bắt buộc

- **Đọc được ngoài nắng:** chữ thân ≥ 16 sp, tương phản ≥ 4.5:1 (chữ lớn ≥ 3:1), không dùng chữ xám nhạt trên nền kem.
- **Bấm được bằng ngón tay ướt:** vùng bấm ≥ 48×48 dp, nút chính cao ≥ 52 dp, khoảng cách giữa các nút ≥ 8 dp.
- **Một việc chính mỗi màn:** nút hành động chính luôn thấy được (dính đáy màn nếu form dài), không bắt cuộn mới thấy nút Gửi.
- **Chữ tiếng Việt có dấu hiển thị đúng** ở mọi cỡ, mọi độ đậm. Font phải đóng gói trong app (không tải mạng). Được đổi
  font Arimo sang font khác có giấy phép OFL và hỗ trợ tiếng Việt tốt (ví dụ Be Vietnam Pro), nhưng vẫn giữ quy tắc: mọi
  `TextStyle` đặt `fontFamily: appFontFamily`.
- **Chế độ "Chữ to, dễ đọc"** (đã có trong Tài khoản) phải vẫn chạy và không vỡ bố cục.
- **Chế độ tối:** nếu làm thì làm đủ mọi màn; không làm thì giữ sáng, đừng làm nửa vời.
- **Ngôn ngữ:** tiếng Việt đời thường của người nuôi, câu ngắn. Không dùng từ kỹ thuật ("đồng bộ", "phiên", "token").
  Nút ghi rõ việc sẽ xảy ra ("Gửi ảnh cho kỹ thuật viên", không ghi "Tiếp tục").
- **Trạng thái đủ:** đang tải, lỗi mạng (có nút Thử lại), trống (nói cách bắt đầu), thành công. Không để màn trắng.

## 3. Phạm vi: toàn bộ màn hình

Chào mừng · Trang chủ · Chẩn đoán (chọn ảnh, điền thông tin, đang phân tích, kết quả, xin đồng ý gửi AI) ·
Nước ao (nhập chỉ số, chụp ảnh nước, kết quả) · Dinh dưỡng (tính lượng ăn, ao của tôi, chi tiết ao, cẩm nang, hỏi AI) ·
Thư viện bệnh (danh sách, chi tiết bệnh) · Lịch sử · Ảnh của tôi · Tài khoản (đăng nhập/đăng ký, OTP 6 ô, quên mật khẩu,
đổi mật khẩu, xoá tài khoản) · Nhắc việc · Liên hệ chuyên gia · dải báo mất mạng · các hộp thoại.

### Vấn đề đã thấy, phải giải quyết

1. **Bản Windows trống trải** (ảnh `app/build/screenshots/windows-*.png`): thanh bên rộng mà chỉ 4 mục, không logo,
   không Tài khoản; nội dung một cột hẹp giữa khoảng trắng lớn; lưới "Tính năng" 7 ô chia 6 cột để 1 ô lẻ; màn Chẩn
   đoán một cột dài phải cuộn mới thấy nút Gửi. → Thiết kế bố cục riêng cho màn rộng (≥ 1000 dp): thanh bên đủ mục +
   Tài khoản + hotline ở đáy; form chia 2 cột (ảnh | thông tin); trang chủ tận dụng chiều ngang.
2. **Trang chủ điện thoại** lặp lối vào: thẻ lớn + lưới tính năng + thanh dưới cùng trỏ tới cùng chỗ. Sắp lại theo
   `information-architecture`.
3. **Kết quả chẩn đoán** phải đọc được trong 5 giây: tên bệnh, mức tin cậy (bằng chữ: Cao/Trung bình/Thấp, không chỉ
   %), việc cần làm ngay, nút gọi chuyên gia. Khi AI không xác định được: nói rõ bước tiếp theo, không chỉ hiện "0%".
4. Các thẻ cùng một kiểu bo góc/đổ bóng ở mọi nơi → phân cấp lại (cái gì quan trọng mới nổi bật).

## 4. Ràng buộc kỹ thuật

- **Không đổi chức năng, API, luồng dữ liệu.** Chỉ đổi giao diện và cách sắp xếp.
- Giữ các `Key(...)` mà test dùng (ví dụ `Key('otp-code')`). Đổi chữ trên nút/nhãn thì **sửa test theo**:
  `app/test/`, `app/integration_test/app_flow_test.dart`, `app/tool/screenshots/chup_test.dart`.
- Token đặt tập trung trong `app/lib/theme.dart` (màu, chữ, khoảng cách, bo góc); widget dùng token, không viết số cứng.
- Không `dart format` cả `lib`, chỉ định dạng file đã sửa.
- Máy Mac Intel 8 GB: không chạy 2 máy ảo cùng lúc; build trước rồi mới bật máy ảo.

## 5. Cách làm và nghiệm thu

Làm theo từng đợt nhỏ, mỗi đợt một commit, test đạt mới push:

1. Brief + kiến trúc thông tin + token (chưa sửa code) → push. **Dừng lại, gửi chủ dự án 3 file trong
   `.design/tom-ca-khoe/` và ảnh "trước" để duyệt hướng thiết kế** trước khi sửa code.
2. Theme + widget dùng chung (`theme.dart`, `widgets.dart`).
3. Trang chủ + khung điều hướng (điện thoại và Windows).
4. Chẩn đoán + kết quả.
5. Nước ao, Dinh dưỡng.
6. Thư viện, Lịch sử, Ảnh của tôi, Tài khoản, OTP, Nhắc việc, hộp thoại.
7. `design-review` toàn bộ: chụp lại 3 cỡ màn hình, sửa đến khi không còn lỗi mức "nghiêm trọng".

Mỗi đợt phải đạt:

```bash
cd app && flutter analyze && flutter test
```

Đợt cuối chạy thêm bộ 14 kịch bản trên máy ảo Android (`app/tool/test-android.sh`, xem `docs/BAN-GIAO.md` mục 7.4).

**Báo cáo cuối cho chủ dự án:**
- Bảng ảnh **trước / sau** cho mỗi màn, cả 3 cỡ.
- Kết quả `design-review` (điểm từng mục, lỗi đã sửa, lỗi còn lại).
- Kết quả test.
- Push `main` → GitHub tự build bản Windows (link cố định trong `.github/workflows/build-windows.yml`).
  Build APK mới với `API_BASE=https://tomcakhoe.onrender.com` (`app/tool/build-android-release.sh`), gửi đường dẫn file.
- Cập nhật `docs/BAN-GIAO.md`: hệ thiết kế mới nằm ở đâu, quy tắc dùng token.
