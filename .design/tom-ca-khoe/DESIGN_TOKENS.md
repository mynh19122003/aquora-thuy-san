# Bộ token thiết kế Tôm Cá Khoẻ

Giao diện sáng dùng xanh ngọc, nền trắng ánh xanh và chữ xanh than theo phản hồi duyệt. Trang chủ là nơi dùng sóng nước cho phần nhận diện và ảnh toàn cảnh. Các màn con ưu tiên tiêu đề gọn, ảnh ngắn và thao tác. Đợt 2 chuyển bảng dưới vào `app/lib/theme.dart`, mở rộng `AppColors`, `AppShape`, `Breakpoints` và `ThemeData`. Widget dùng vai trò từ theme cho chữ, màu và trạng thái, cùng hằng số dùng chung cho kích thước, khoảng cách và chuyển động.

## Màu và tương phản

| Token | Giá trị | Vai trò |
| --- | --- | --- |
| `bg` / `surface` | `#F3F8F9` / `#FFFFFF` | Nền màn và nền thẻ, form, nút phụ. |
| `brand` / `onBrand` | `#0E6E70` / `#FFFFFF` | Nút chính, chip chọn, nhãn tab chọn, tiêu đề kết quả. |
| `brandDeep` | `#0A4F57` | Nút khi nhấn, chữ trên bề mặt xanh nhạt. |
| `brandSoft` | `#DDF0EF` | Ô icon, chip chưa chọn, nền viên thuốc của tab chọn. |
| `text` / `muted` | `#12314A` / `#4A6072` | Chữ chính và chữ phụ. |
| `sky` / `wave` | `#E6F4F7` → `#FFFFFF` / `#CDE8EC` | Dải trời sau logo, nền minh hoạ khi thiếu ảnh và sóng tĩnh ở mép ảnh Trang chủ. |
| `line` / `controlBorder` | `#DAE7EB` / `#708894` | Phân cách bổ trợ / viền có nghĩa của ô nhập và điều khiển. |
| `focus` | `#086778` | Viền focus rõ trên nền sáng. Dùng khoảng hở sáng cạnh nút xanh đặc. |
| `ok` / `okSoft` | `#216343` / `#E5F4EA` | «Ổn», đã lưu. |
| `warn` / `warnSoft` | `#804516` / `#FFF1DD` | «Cần theo dõi», mất mạng, chờ gửi. |
| `bad` / `badSoft` | `#963737` / `#FDEAE8` | «Nguy cơ cao», lỗi, thao tác xoá. Nếu tô nền nút bằng `bad`, dùng chữ trắng. |
| `info` / `infoSoft` | `#0A4F57` / `#DDF0EF` | Hướng dẫn, thông tin đo và nhận định AI. |
| `disabledForeground` / `disabledSurface` | `#4A6072` / `#E6EDF0` | Điều khiển tạm khoá, có ngữ nghĩa disabled. |
| `scrim` / `photoScrim` | `#12314A` 56% / đen 70% | Lớp phủ hộp thoại và lớp bảo đảm nét chữ trắng trên ảnh khi cần. |

Đo bằng `contrast_ratio` trong `ui-ux-pro-max/scripts/validate_data.py`, theo độ chói sRGB:

| Cặp màu | Tỷ lệ |
| --- | ---: |
| `text` trên `surface` / `bg` / đầu đậm nhất của `sky` | 13,43 / 12,54 / 11,92 : 1 |
| `muted` trên `surface` / `bg` / `brandSoft` / đầu đậm nhất của `sky` | 6,55 / 6,11 / 5,55 / 5,81 : 1 |
| `onBrand` trên `brand` / `brandDeep` | 6,03 / 9,26 : 1 |
| `brand` trên `bg` / `brandSoft`; `brandDeep` trên `brandSoft` | 5,63 / 5,11 / 7,84 : 1 |
| `ok` / `warn` / `bad` trên nền trạng thái cùng cặp | 6,30 / 6,79 / 6,25 : 1 |
| `controlBorder` trên `bg` / `surface` | 3,48 / 3,72 : 1 |
| `focus` trên `bg` / `surface` | 6,09 / 6,52 : 1 |
| Trắng trên `photoScrim` phối với điểm ảnh trắng (`#4D4D4D`) | 8,45 : 1 |

Các màu chính được giữ theo gợi ý vì đạt ngưỡng. Dùng các tông đậm đã đo cho chữ của viên trạng thái thay cho tông nhạt trong ảnh mẫu. Mỗi trạng thái có chữ và chấm hoặc biểu tượng, mỗi mức tin cậy có chữ đi kèm vòng. Năm mẫu màu nước cần nhãn dưới ô, ký hiệu chọn và viền `focus` tách khỏi màu mẫu bằng viền trong sáng. Đo lại trên màu đã phối tại đợt nghiệm thu.

## Chữ

Dùng **Arimo** đã đóng gói theo OFL, với `appFontFamily` ở mọi `TextStyle`. Tra cứu gợi ý cặp Be Vietnam Pro và Noto Sans cho tiếng Việt. Đề xuất một họ chữ đã có để cả nội dung, nút và số đo có cùng nét, dùng độ đậm để tạo phân cấp. Kiểm tra đầy đủ dấu tiếng Việt với các độ đậm dùng thật, trên ba cỡ, cùng chế độ chữ lớn và cỡ chữ hệ thống.

| Vai trò | Cỡ (sp) | Độ đậm | Hệ số dòng |
| --- | ---: | ---: | ---: |
| Tiêu đề Trang chủ / kết quả chính | 28 điện thoại, 32 màn rộng | 700 | 1,25 |
| Tiêu đề màn | 24 | 700 | 1,25 |
| Tiêu đề nhóm | 20 | 700 | 1,30 |
| Số đo nổi bật | 28 | 700 | 1,25 |
| Nội dung, nhãn và giá trị ô nhập, hướng dẫn, lỗi | 16 | 400 hoặc 600 theo vai trò | 1,50 |
| Nút chính và nút phụ | 16 | 700 hoặc 600 | 1,35 |
| Nhãn thanh điều hướng điện thoại | 14 | 600 hoặc 700 khi chọn | 1,25 |
| Siêu dữ liệu ngắn như ngày ghi | 14 | 400 | 1,40 |

Nhãn đơn vị và số liệu dùng cùng kiểu chữ với giá trị. Hàng và nút có chiều cao tối thiểu, có thể nở khi chữ bọc dòng. Nội dung, kết luận, lỗi và tên hành động hỗ trợ phóng chữ; kiểm tra dấu trên và dưới chữ ở mọi độ đậm. Kiểm tra bàn phím, TalkBack/Narrator và thứ tự focus riêng với ảnh tĩnh.

## Khoảng cách và bố cục

| Token | Giá trị | Vai trò |
| --- | --- | --- |
| Khoảng cách dùng chung | 0, 4, 8, 12, 16, 24, 32, 48 dp | Nhịp 4/8 dp. Dùng 8 giữa các vùng bấm, 16 trong cụm, 24–32 giữa nhóm. |
| Lề ngang | 16 / 24 / 32 dp | Điện thoại / từ 600 dp / từ 1000 dp. Tính thêm safe area. |
| Vùng bấm / nút chính | 48×48 / cao tối thiểu 52 dp | Áp dụng cả nút biểu tượng, thẻ chọn và ô OTP tương tác. |
| Viền / viền focus | 1 / 2 dp | Giữ kích thước điều khiển khi đổi trạng thái. |
| Biểu tượng | 20 / 24 / 32 dp | Trạng thái hoặc thông tin / điều hướng và nút / biểu trưng hoặc trạng thái lớn. Vùng bấm độc lập với kích thước nét. |
| Bố cục gọn | Dưới 600 dp | Một cột, nút dính đáy và dành chỗ cho thanh hệ thống/bàn phím. |
| Bố cục vừa | 600–999 dp | Điều hướng gọn, nhóm trường và bảng có thể xếp cạnh nhau theo chiều rộng nội dung. |
| Bố cục rộng | Từ 1000 dp | Thanh bên 224 dp, khoảng giữa hai cột 24 dp. Chẩn đoán ưu tiên tỷ lệ ảnh/thông tin 2:3, xếp lại theo chiều rộng khả dụng và cỡ chữ. |
| Độ rộng nội dung | 1080 dp cho bố cục rộng, 680 dp cho đoạn đọc dài | Windows 1280×800 dùng chiều ngang cho nhóm thao tác và dữ liệu. Form hoặc bài đọc một cột giữ độ dài dòng vừa phải. |

Dùng Material Icons nhất quán, dạng nét làm mặc định và dạng tô cho biểu tượng điều hướng đang chọn. Biểu trưng lấy từ tài sản thương hiệu hiện có, giữ tỷ lệ. Ô icon đầu nhóm có nền `brandSoft`. Chip loài có biểu tượng vật nuôi, nhãn chữ và trạng thái chọn. Ảnh dải đầu màn con giữ tỷ lệ, cao tối đa 160 dp ở 360×780 rồi thu theo cuộn. Ảnh giữ chỗ trong lúc tải. Chừa phần đệm cho phần cuộn cạnh nút dính và giữ điều khiển đang focus trong vùng nhìn thấy.

## Bề mặt và chuyển động

| Token | Giá trị | Vai trò |
| --- | --- | --- |
| `radiusSmall` / `field` / `card` / `featurePhoto` | 8 / 12 / 20 / 22 dp | Ô icon / ô nhập và nút / thẻ và hộp thoại / ảnh dải đầu màn. Chip và nhãn trạng thái dạng viên. |
| Bề mặt phẳng | 0 dp | Danh sách, biểu mẫu và nhóm thông tin thường. Dùng khoảng cách hoặc viền để phân nhóm. |
| Bề mặt nhấn | 1 dp | Thẻ ảnh và thẻ kết quả. Có thể dùng bóng xanh than 7% lệch xuống 2 dp, mờ 10 dp. |
| Bề mặt phủ | 6 dp | Hộp thoại và lớp nổi. Nút dính đáy dùng nền đặc và đường phân cách với nội dung. |
| `motionPress` / `motionChange` / `motionOverlay` | 90 / 180 / 240 ms | Phản hồi nhấn / đổi trạng thái / mở lớp phủ. Ưu tiên opacity, màu và hiệu ứng nhấn Material. |
| Giảm chuyển động | Cập nhật ngay, chỉ báo tĩnh có nhãn | Áp dụng theo `MediaQuery.disableAnimations`. Nội dung xoay tự động có điều khiển dừng, dừng khi focus hoặc khi bật giảm chuyển động. |

## Kiểm tra khi triển khai và bàn giao

- Đợt 1 xác nhận các cặp màu và lưu ảnh hiện trạng. Các đợt triển khai tra `--stack flutter` và truy vấn `--domain ux` theo lỗi cụ thể.
- Đợt cuối đối chiếu từng mục trong `references/pro-rules.md` bằng ảnh, thao tác ứng dụng và các kiểm tra phù hợp. Ghi kết quả cho 360×780, 390×844, Windows 1280×800, thêm điện thoại 375 dp, xoay ngang, tablet, cỡ chữ lớn nhất và giảm chuyển động.
- Kiểm tra hệ sáng cả khi hệ điều hành dùng cài đặt tối. Các mục dành riêng cho bảng màu tối ghi là ngoài phạm vi giao diện sáng đã chọn.
- Đo hitbox, viền, vùng an toàn, scrim và độ tương phản đã phối. Dùng bàn phím và trình đọc màn hình để kiểm tra focus, nhãn biểu tượng, cảnh báo, lỗi cạnh ô và tóm tắt lỗi khi có nhiều trường. Thử sao chép/dán OTP, autofill, nút thay cho kéo/thả, thao tác nhấn, trạng thái vô hiệu, danh sách dài, màn tải và mất mạng.

## Ảnh dựng thử

Bản dựng dùng ảnh thật đã nén WebP, rộng 840 px, dưới 100 KB mỗi ảnh. Nguồn của bản dựng cũng ghi trong `app/assets/photos/NGUON-ANH.md` của bản thử tạm. Khi đưa ảnh vào ứng dụng, lưu nhật ký nguồn này cùng tài sản.

| Tệp | Ảnh và nguồn |
| --- | --- |
| `ao.webp` | Toàn cảnh ao nuôi của Hiep Nguyen Duc. [Ảnh Unsplash](https://unsplash.com/photos/aerial-view-of-aquaculture-ponds-and-industrial-landscape-cxc1ZgsvJIE), [giấy phép](https://unsplash.com/license). |
| `ca.webp` | Cá rô phi trong ao, H Clickshk. [Ảnh Pexels](https://www.pexels.com/photo/tilapia-fish-swimming-in-pond-new-territories-37314878/), [giấy phép](https://www.pexels.com/license/). |
| `nuoc.webp` | Gợn mặt nước, cottonbro studio. [Ảnh Pexels](https://www.pexels.com/photo/ripples-on-the-surface-of-the-water-9667513/), [giấy phép](https://www.pexels.com/license/). |
| `an.webp` | Cá ăn trong ao, Joshua J. Cotten. Dùng minh hoạ hành động cho ăn. [Ảnh Unsplash](https://unsplash.com/photos/a-group-of-fish-that-are-swimming-in-some-water--6Ogj29idsw), [giấy phép](https://unsplash.com/license). |

Thẻ Tính lượng ăn dùng minh hoạ máy tính trên nền `sky` trong lúc chọn ảnh cám phù hợp.

Tra cứu `ui-ux-pro-max` về Trust teal, tương phản chữ thường, màu đi kèm nhãn và bố cục Flutter thích ứng. Màu chính lấy từ phản hồi duyệt và được đo lại bằng công cụ của skill.
