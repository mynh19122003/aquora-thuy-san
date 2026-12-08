# Yêu cầu Antigravity 1: kiểm thử toàn bộ app trên iOS và Android

Người làm: **Antigravity 1** (vai kiểm thử). **Chỉ kiểm thử và báo lỗi, KHÔNG sửa mã**, không commit.
Báo cáo ghi vào `.phoi-hop/kiem-thu-thiet-bi.md`. Claude đọc, kiểm chứng rồi giao Codex sửa.

## Điều kiện trước khi chạy (Claude lo)
- Mọi thay đổi đã commit. `cd app && flutter analyze` sạch, `flutter test` đạt.
- **Máy chủ thử cục bộ** đang chạy ở `http://localhost:3200`:
  - DB `aquora-e2e`, OTP cố định `246810`, AI demo (không gọi AI thật), mật khẩu quản trị thử `e2e-thu-local`.
  - Trong Claude: preview "db" rồi "e2e".
  - Kiểm tra: `curl -fsS http://localhost:3200/api/health`.
- **Không AI nào khác đang chạy `flutter test` hay build** (Mac Intel 8 GB).

## Quy tắc máy yếu (bắt buộc)
- **Thứ tự:** iOS trước, Android sau. **Không bao giờ bật máy ảo iOS và Android cùng lúc.**
- **Giữa hai nền tảng:** chạy `app/tool/may-ao.sh tat` để trả RAM.
- **Máy ảo treo hoặc build hết RAM:** tắt máy ảo, chờ 30 giây, thử lại **1 lần**. Vẫn hỏng thì ghi vào báo cáo và
  chuyển phần tiếp theo, không lặp mãi.
- **Không chạy với máy chủ thật** (`tomcakhoe.onrender.com`): test tích hợp tạo tài khoản, gửi ca, nhập xét nghiệm.

## Cách đã chạy được (Bin kể lại, đạt 14/14 ngày 28/11 và 02/12/2026)

> Bằng chứng: phiên Codex `~/.codex/sessions/2026/11/28/rollout-2026-11-28T14-41-25-…jsonl`, `docs/BAN-GIAO.md` mục 3.1. Lần 08/12 bị đơ vì dùng iPhone 17 Pro + nhiều AI chạy cùng lúc (tải máy > 80).

- **Mỗi lúc chỉ một việc nặng:** không AI nào khác build/test; tắt preview không cần; tải máy (`uptime`) dưới 8 mới bắt đầu.
- **iOS:** dùng **iPhone 16e** (máy ảo mặc định của `tool/may-ao.sh`, nhẹ hơn iPhone 17 Pro):
  ```bash
  curl -fsS --max-time 10 http://127.0.0.1:3200/api/health && app/tool/may-ao.sh bat && cd app && \
  flutter test --no-pub integration_test -d 700DD517-AEB6-477B-B941-481E0E045BC4 \
    --dart-define=API_BASE=http://localhost:3200 --dart-define=ADMIN_KEY=e2e-thu-local \
    --dart-define=OTP_CODE=246810 --reporter expanded
  ```
  Build ~2,5 phút, chạy ~3 phút. Xong: `xcrun simctl shutdown 700DD517-AEB6-477B-B941-481E0E045BC4` rồi `app/tool/may-ao.sh tat`.
- **Android:** AVD **TomCa_API28** (Android 9, không dịch vụ Google, 2 GB RAM), `emulator-5554`, chạy `app/tool/test-android.sh` từ gốc repo (build APK profile khi máy ảo còn tắt → `gradlew --stop` → bật máy ảo → `flutter drive --profile --no-enable-impeller`). Nếu bước cài APK treo:
  `adb -s emulator-5554 install --no-streaming -t -r app/build/app/outputs/flutter-apk/app-profile.apk`, mở app bằng
  `adb shell am start … --ez enable-impeller false --ez enable-dart-profiling true`, lấy VM Service URL từ logcat,
  `adb forward tcp:0 tcp:<cổng>`, rồi `flutter drive --no-pub --profile -d emulator-5554 --driver=test_driver/integration_test.dart --target=integration_test/app_flow_test.dart --use-existing-app=<url>`.
  Máy ảo chạy `-no-window`, `swiftshader_indirect`. Xong: `app/tool/may-ao-android.sh tat`.
- **iOS và Android không bao giờ chạy cùng lúc.** Tắt Android trước khi mở iOS và ngược lại.

## Phần 1. iOS (máy ảo iPhone 16e)
1. Bật máy ảo:
   ```bash
   cd app && tool/may-ao.sh bat   # iPhone 16e mặc định
   ```
2. Chạy 14 kịch bản test tích hợp:
   ```bash
   flutter test integration_test -d <UDID> \
     --dart-define=API_BASE=http://localhost:3200 --dart-define=ADMIN_KEY=e2e-thu-local --dart-define=OTP_CODE=246810
   ```
   Ghi kết quả từng kịch bản: đạt/hỏng, thông báo lỗi, ảnh chụp lúc hỏng nếu có.
3. **Thử bằng tay** (chạy `flutter run -d <UDID> --dart-define=API_BASE=http://localhost:3200`, chụp màn hình bằng
   `xcrun simctl io <UDID> screenshot .phoi-hop/kiem-thu-thiet-bi/ios-<man>.png`):
   - **Chào mừng → Trang chủ:** 4 thẻ tính năng, ảnh hiện đủ.
   - **Chẩn đoán:**
     - Ảnh đầu màn là tôm bệnh màu, có dòng ghi công.
     - Chọn ảnh từ thư viện máy ảo, chọn loài, bấm Chẩn đoán ra kết quả.
   - **Nước ao:**
     - Tab Nhập chỉ số: nhập số đo, ra kết quả.
     - Tab Chụp ảnh nước: có ảnh ao nuôi và thang 7 màu.
     - Màn kết quả đánh dấu đúng màu.
   - **Dinh dưỡng:**
     - Tính lượng ăn: ảnh cám viên, tính ra kg.
     - Ao của tôi.
     - Cẩm nang: ảnh người nuôi rải cám, chọn giai đoạn và loài.
     - Hỏi AI.
   - **Thư viện bệnh:** mở một bệnh xem chi tiết.
   - **Liên hệ chuyên gia:**
     - Trò chuyện AI: hỏi 1 câu.
     - Nhắn chuyên gia: khi chưa đăng nhập thì phải mời đăng nhập.
   - **Tài khoản:**
     - Đăng ký bằng OTP `246810`, đăng nhập, đăng xuất.
     - Ảnh của tôi, đổi mật khẩu.
     - Xoá tài khoản: chỉ mở hộp thoại, không xác nhận, trừ tài khoản vừa tạo để thử.
   - **Mất mạng:** tắt máy chủ thử một lúc, app phải báo lỗi dễ hiểu, không treo.
   - **Chữ to:**
     ```bash
     xcrun simctl ui <UDID> content_size extra-extra-large
     ```
     Đi lại Trang chủ, Nước ao, Chẩn đoán xem có tràn hay bị cắt chữ không. Xong thì trả về `medium`.
4. Tắt máy ảo:
   ```bash
   tool/may-ao.sh tat
   ```

## Phần 2. Android
- **Có điện thoại thật cắm USB** (`adb devices` thấy máy) thì ưu tiên điện thoại thật.
  - Dùng `--dart-define=API_BASE=http://<IP-LAN-của-Mac>:3200`.
  - Hoặc chạy `adb reverse tcp:3200 tcp:3200` rồi dùng `http://localhost:3200`.
- **Không có điện thoại:**
  1. Chạy `cd app && tool/test-android.sh`. Script tự build bản profile, bật máy ảo, chạy 14 kịch bản. Máy ảo dùng địa
     chỉ `10.0.2.2:3200`.
  2. Sau đó thử bằng tay các màn chính như phần iOS (chụp bằng
     `adb exec-out screencap -p > .phoi-hop/kiem-thu-thiet-bi/android-<man>.png`).
  3. Chữ to: `adb shell settings put system font_scale 1.3`. Xong trả về `1.0`.
- **Máy ảo Android không chạy nổi** (máy này hay bị) thì ghi rõ trong báo cáo. Claude sẽ nhờ người dùng cắm điện thoại
  thật.
- **Xong:** `tool/may-ao-android.sh tat`, rồi `tool/may-ao.sh tat`.

## Báo cáo `.phoi-hop/kiem-thu-thiet-bi.md`
- **Môi trường:** máy ảo hoặc máy thật, phiên bản iOS/Android, thời gian chạy.
- **Bảng 14 kịch bản × 2 nền tảng:** đạt / hỏng / không chạy được (vì sao).
- **Mục "Lỗi":** mỗi lỗi gồm:
  - mức (nặng: không dùng được chức năng; vừa: sai hoặc khó dùng; nhẹ: thẩm mỹ);
  - nền tảng;
  - màn hình, các bước tái hiện, kết quả thấy, kết quả mong đợi;
  - ảnh chụp (đường dẫn trong `.phoi-hop/kiem-thu-thiet-bi/`);
  - nếu đoán được thì ghi file:dòng nghi ngờ.
- **Mục "Đã kiểm mà không thấy lỗi":** liệt kê để Claude biết phạm vi đã phủ.
