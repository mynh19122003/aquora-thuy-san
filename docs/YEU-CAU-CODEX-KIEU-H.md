# Yêu cầu cho Codex: dựng giao diện kiểu H vào app Flutter

Ngày 04/12/2026. Làm trên máy Mac, nhánh `main`. Đọc trước `docs/BAN-GIAO.md` (quy tắc mục 0).

Chủ dự án **đã chọn kiểu H**: kiểu bám theo 5 ảnh mẫu của khách (`.design/tom-ca-khoe/tham-khao/`). Nền sáng xanh
ngọc, ảnh thật có đường sóng ở đầu màn, thẻ trắng bo tròn có bóng mềm, ô biểu tượng nền xanh nhạt, thanh dưới có mục
đang chọn tô nền. Thay thế các hướng trước (`PHAN-HOI-DUYET-2.md`, `YEU-CAU-CODEX-10-PHUONG-AN.md`): **không làm tiếp**
các tài liệu đó.

Việc lần này: **sửa giao diện thật của app** (`app/lib/ui/`, `app/lib/theme.dart`) cho giống bản thiết kế H. Chỉ sửa
phần nhìn, **giữ nguyên** dữ liệu, trạng thái, API và luồng nghiệp vụ.

## 1. Bản thiết kế

- **27 màn HTML tĩnh** ở `.design/tom-ca-khoe/kieu-h/man-hinh/`. Mở `index.html` bằng trình duyệt để xem tất cả cùng
  lúc (mỗi màn 390×844). Ảnh trỏ tới `app/tool/phuong_an/photos/*.webp` và `app/assets/brand/logo.png`.
- Mỗi file HTML là **bản đặc tả**: màu, cỡ chữ, khoảng cách, bo góc đều ghi thẳng trong `style`. Đọc mã HTML để lấy
  số đo chính xác, đừng ước lượng từ ảnh.
- Các con số trong bản thiết kế (10,2 kg, pH 7,8, 40.000 con…) là **dữ liệu mẫu**. Trong app phải lấy từ dữ liệu thật
  (`AppState`, API). Không có dữ liệu thì hiện trạng thái trống, **không bịa số**.
- Bản thiết kế **chưa được kiểm tra tràn chữ** bằng máy. Khi dựng, màn nào bị chật thì ưu tiên: cho cuộn, rồi mới giảm
  khoảng cách. **Không** giảm chữ thân dưới 16 sp.

## 2. Skill dùng (đã cài ở `~/.agents/skills`)

| Skill | Dùng để |
|---|---|
| `design-tokens` | Chuyển bảng token ở mục 3 thành `theme.dart` (một nguồn duy nhất, không rải mã màu trong các màn) |
| `ui-ux-pro-max` | `--stack flutter` khi viết code; làm đủ checklist `references/pro-rules.md` trước khi bàn giao |
| `design-review` | So **ảnh chụp thật** của app với file HTML tương ứng, liệt kê chỗ lệch, sửa, chụp lại |
| `flutter-build-responsive-layout`, `flutter-fix-layout-issues` | Bố cục co giãn và sửa tràn (chỉ cho cách viết code, không đổi thiết kế) |

## 3. Token (thay bảng màu cũ trong `app/lib/theme.dart`)

| Token | Giá trị | Dùng cho |
|---|---|---|
| `brand` | `#0B6E6B` | Nút chính, chip đang chọn, biểu tượng, chữ nhấn |
| `brandBright` | `#12A99C` | Chữ "Khoẻ" trong logo chữ, vòng tiến độ, công tắc bật |
| `brandSoft` | `#D8F0EC` | Nền ô biểu tượng, nút phụ, nền mục đang chọn ở thanh dưới |
| `brandWash` | `#EAF7F5` | Nền ô kết quả, đầu thẻ chuyển màu |
| `navy` | `#0F3B57` | Tiêu đề lớn, tên app |
| `text` | `#0F2E3D` | Chữ thân |
| `muted` | `#3D5560` | Chữ phụ (đạt 4.5:1 trên nền trắng) |
| `line` | `#E3ECEE` | Đường kẻ trong thẻ |
| `border` | `#C3D3D8` | Viền ô nhập |
| `bgTop` → `bg` | `#E4F3F6` → `#F2F8F9` | Nền màn: chuyển dọc, đổi màu trong 22% đầu |
| `ok` / `okSoft` | `#157F3D` / `#E3F5E8` | Nhãn "Tốt" |
| `warn` / `warnSoft` | `#9A5B00` / `#FFF1D6` | Nhãn "Hơi thấp", "Chú ý" |
| `bad` / `badSoft` | `#B42318` / `#FDE8E8` | Nhãn "Nặng", "Cao" |
| `danger` / `dangerSoft` | `#C0262D` / `#FDECEC` | Xoá tài khoản |

- **Bo góc:** thẻ 20, ảnh lớn 22, nút 14, ô nhập 14, ô biểu tượng 12–13, chip tròn hẳn.
- **Bóng thẻ:** `BoxShadow(color: Color(0x140E505A), blurRadius: 18, offset: Offset(0, 6))`.
- **Nút chính:** cao 54, nền chuyển ngang `#0B6E6B → #1BA89B`, chữ 17 đậm 800, bóng `0x470B6E6B` blur 14 y 6.
- **Chữ:** tiêu đề màn 25–30 đậm 800, giãn chữ −0.03em. Tiêu đề thẻ 17 đậm 800. Thân 16. Chữ phụ 14–15. Nhãn nhỏ 13
  (chỉ cho nhãn, không cho câu).
- **Font:** bản thiết kế dùng **Inter** (SIL OFL, đủ dấu tiếng Việt). Tải `Inter` bản biến thiên, đóng gói trong
  `app/assets/fonts/` như Arimo hiện nay, ghi giấy phép vào `OFL.txt`, rồi đổi `appFontFamily`. Thử chuỗi
  "Tôm Cá Khoẻ, ỗ ữ ặ ợ" trên cả Android và Windows.
- **Khoảng cách:** lề màn 16, khoảng giữa các khối 12, đệm trong thẻ 12–14.

## 4. Thành phần dùng chung (đặt trong `app/lib/ui/widgets.dart`)

Dựng các thành phần này trước, rồi mới sửa từng màn. Mỗi thành phần ứng với một mẫu lặp lại trong file HTML:

| Thành phần | Xem mẫu ở |
|---|---|
| `BrandBar` (logo + vạch + "Tôm Cá **Khoẻ**"), bản nhỏ và bản lớn | đầu mọi màn; bản lớn ở `H1`, `H06` |
| `ScreenHeader` (nút quay lại nền xanh nhạt + vạch + tiêu đề + dòng phụ + nút phải tuỳ chọn) | `H2`, `H08`, `H20` |
| `WaveHero` (ảnh thật, phủ màu nhạt dần từ trên xuống, đường sóng ở đáy) | `H1`, `H4`, `H5`, `H06`, `H21` |
| `PhotoFeatureCard` (ảnh trên, ô biểu tượng đè mép ảnh, tiêu đề + mô tả) | 4 thẻ ở `H1` |
| `AppCard` (thẻ trắng bo 20 có bóng; biến thể nền chuyển `#FFFFFF → #EAF7F5`) | hầu hết các màn |
| `IconTile` (ô vuông bo, nền `brandSoft`, biểu tượng `brand`) | khắp nơi |
| `ChoiceChip` kiểu H (cao 44, tròn hẳn, chọn: nền `brand` chữ trắng; chưa chọn: nền trắng có bóng nhẹ) | `H2`, `H4`, `H20` |
| `PrimaryButton`, `SoftButton`, `DangerButton` | `H06`, `H13`, `H24` |
| `StatusPill` (ok / warn / bad / mute) | `H3`, `H20`, `H22` |
| `ListRowH` (ảnh hoặc ô biểu tượng, tiêu đề, dòng phụ, nhãn, mũi tên) | `H20`, `H22`, `H24` |
| `CheckLine` (chấm tròn xanh có dấu tích + chữ) | `H4`, `H12`, `H14` |
| `ConfidenceRing` (vòng tiến độ có chữ ở giữa) | `H2`, `H13` |
| `WaterColorScale` (5 ô màu, mũi tên chỉ ô đang chọn) | `H3` |
| Thanh dưới kiểu H (mục đang chọn: nền `brandSoft` bo 16, chữ + biểu tượng `brand`) | `H-Nav` trong mọi màn có thanh dưới |

## 5. Ghép màn thiết kế với file Flutter

| Thiết kế | File Flutter |
|---|---|
| `H06-ChaoMung` | `welcome_screen.dart` (`WelcomeScreen`) |
| `H07-DangNhap`, `H08-DangKy` | `account_screens.dart` (`AuthScreen`) |
| `H09-OTP`, `H10-QuenMatKhau` | `otp_screen.dart` |
| `H1-TrangChu` | `home_screen.dart` |
| `H2-ChanDoanBenh`, `H11-DongY` | `diagnose_screen.dart` (hộp xin đồng ý gửi ảnh đang có thì đổi kiểu theo `H11`) |
| `H12-DangPhanTich` | `analyzing_screen.dart` |
| `H13-KetQuaBenh`, `H14-ChuaRo` | `diagnosis_result_screen.dart` |
| `H15-MatMang` | trạng thái gửi lỗi / `_PendingBanner`, `_OfflineBar` trong `shell.dart` |
| `H16-NhapNuoc`, `H3-MauNuoc` | `water_screen.dart` (`WaterScreen`, `WaterResultScreen`) |
| `H4-HuongDanChoAn`, `H5-TinhLuongAn`, `H17-AoCuaToi`, `H18-ChiTietAo`, `H19-HoiAI` | `nutrition_screen.dart` (`_GuidesTab`, `_FeedCalcTab`, `_PondsTab`, `PondScreen`, `_AskTab`) |
| `H20-ThuVien`, `H21-ChiTietBenh` | `library_screen.dart`, `disease_screen.dart` |
| `H22-LichSu` | `history_screen.dart` |
| `H23-AnhCuaToi` | màn ảnh đã gửi (nếu chưa có màn riêng thì **không tạo mới**, chỉ áp kiểu cho phần đang có) |
| `H24-TaiKhoan`, `H27-XoaTaiKhoan` | `profile_screen.dart`, `DeleteAccountDialog` |
| `H25-NhacViec` | `reminders_screen.dart` |
| `H26-ChuyenGia` | `expert.dart` |

**Màn có trong app nhưng không có trong thiết kế** (cửa hàng, giỏ hàng, sản phẩm, đặt hàng xong, đổi mật khẩu, hồ sơ
ca bệnh, biểu đồ ao, form thêm ao…): **giữ nguyên chức năng**, chỉ áp token và thành phần ở mục 3–4 cho đồng bộ.

## 6. Điều hướng: giữ như app hiện tại

Bản thiết kế vẽ 4 mục ở thanh dưới (Trang chủ · Chẩn đoán · Cho ăn · Tài khoản). App thật đang có **5 mục**
(`shell.dart`: Trang chủ · Nước ao · Chẩn đoán · Thư viện · Cửa hàng). **Chưa đổi số mục hay thứ tự** khi chủ dự án
chưa quyết. Chỉ đổi **kiểu vẽ** thanh dưới theo `H-Nav`. Trên màn rộng (Windows, máy tính bảng) giữ thanh bên trái,
áp cùng kiểu mục đang chọn.

## 7. Ràng buộc (không được phá)

- Chữ thân ≥ 16 sp, tương phản ≥ 4.5:1, vùng bấm ≥ 48 dp, nút chính ≥ 52 dp, tiếng Việt có dấu đúng.
- Chạy đúng khi người dùng bật chữ to (`textScaler` 1.3): không tràn, không cắt chữ; cho cuộn khi cần.
- Mọi ảnh có `semanticLabel` đúng nội dung. Lưu ý: `ca.webp` là **cá rô phi**, không phải tôm. Nếu cần ảnh tôm thật
  thì tìm ảnh có giấy phép và ghi nguồn vào `app/tool/phuong_an/photos/NGUON-ANH.md`. Ảnh đưa vào app thì chuyển sang
  `app/assets/` và khai báo trong `pubspec.yaml`.
- Không sửa `app/lib/data/`, `app/lib/state/`, server. Không đổi tên route hay khoá lưu trữ.
- **Không chạy `dart format` cho cả `lib`**, chỉ định dạng file mình sửa.
- Không commit `.env`, `key.properties`, `*.jks`, `*.keystore`.

## 8. Thứ tự làm và kiểm tra

1. Chụp màn hình **trước khi sửa**: `cd app && API_BASE=https://tomcakhoe.onrender.com tool/chup-man-hinh.sh`,
   chép ảnh sang `app/build/screenshots/truoc/`.
2. `theme.dart` (token + font) và thành phần chung ở mục 4. Commit.
3. Sửa màn theo nhóm, mỗi nhóm một commit: Bắt đầu → Trang chủ + thanh dưới → Chẩn đoán → Nước ao → Cho ăn →
   Tra cứu → Tài khoản → các màn ngoài thiết kế.
4. Sau mỗi nhóm: `flutter analyze` sạch, `flutter test` đạt (sửa test cũ nếu chỉ vì đổi chữ/kiểu, **không xoá test**),
   chụp lại 3 cỡ **360×780, 390×844, 1280×800**, đặt cạnh file HTML để soi bằng `design-review`.
5. Cuối cùng chụp toàn bộ, lưu ảnh **sau khi sửa** vào `.design/tom-ca-khoe/kieu-h/anh-app/` (tên file trùng tên màn
   thiết kế, ví dụ `H1-TrangChu-390.png`). Viết `.design/tom-ca-khoe/kieu-h/BAO-CAO.md`: màn nào đã khớp, màn nào còn
   lệch và vì sao, chỗ nào phải cho cuộn.

**Xong khi:** mọi màn ở mục 5 đã đổi kiểu, analyze và test đạt, có ảnh chụp 3 cỡ và báo cáo. Commit và push `main`.
