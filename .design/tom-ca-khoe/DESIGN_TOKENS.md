# Bộ token thiết kế Tôm Cá Khoẻ

Hệ giao diện sáng lấy màu nước ao và giấy sổ làm nền. Đợt 2 chuyển bảng dưới vào `app/lib/theme.dart`, mở rộng `AppColors`, `AppShape`, `Breakpoints` và `ThemeData`. Widget dùng vai trò từ theme cho chữ, màu và trạng thái, cùng hằng số dùng chung cho kích thước, khoảng cách và chuyển động.

## Màu và tương phản

| Token | Giá trị | Vai trò |
| --- | --- | --- |
| `bg` | `#F8F5EC` | Nền sáng màu giấy. |
| `surface` | `#FFFCF5` | Form, bảng, hộp thoại và nền nút phụ. |
| `brand` / `onBrand` | `#15483D` / `#FFFFFF` | Nút chính, liên kết và bề mặt thương hiệu. |
| `brandHover` / `brandPressed` | `#103D33` / `#0C322A` | Trạng thái rê chuột và nhấn của nút chính. |
| `brandSoft` | `#E7F0E9` | Mục được chọn, thông tin liên quan tới ao. Dùng `brand` hoặc `text` bên trên. |
| `text` / `muted` | `#182823` / `#42554E` | Chữ chính và chữ phụ, gồm hướng dẫn và placeholder. |
| `accent` | `#824627` | Điểm nhấn đất nung cho chi tiết nhận diện và phân nhóm. |
| `line` | `#D8DFD5` | Đường phân cách bổ trợ giữa các hàng đã có nhãn và khoảng cách. |
| `controlBorder` | `#687D73` | Viền nhận biết ô nhập, nút phụ và điều khiển. |
| `focus` | `#005C72` | Viền focus trên nền sáng. Với nút đậm, dùng khoảng hở sáng giữa nút và vòng focus. |
| `ok` / `okSoft` | `#22583E` / `#E5F1E7` | Ổn, đã lưu, đã hoàn tất. |
| `warn` / `warnSoft` | `#704608` / `#FAEED5` | Cần theo dõi, mất mạng, chờ gửi. |
| `bad` / `badSoft` | `#8B302C` / `#F9E8E3` | Lỗi, nguy cơ và nút xác nhận xoá. Dùng trắng nếu tô nền nút bằng `bad`. |
| `info` / `infoSoft` | `#005C72` / `#E4F1F4` | Hướng dẫn trung tính, thông tin đo và phân tích. |
| `disabledForeground` / `disabledSurface` | `#42554E` / `#E2E8E0` | Điều khiển tạm khoá, ngữ nghĩa disabled. Khi đang gửi, kèm nhãn và chỉ báo hoạt động. |
| `scrim` | `#182823`, 56% | Nền phủ hộp thoại. Đo trên bề mặt đã phối khi triển khai. |

Tỷ lệ đã tính theo độ chói sRGB **14,10:1** cho chữ chính trên nền giấy, **7,29:1** cho chữ phụ trên nền giấy, **6,83:1** cho chữ phụ trên nền chọn, **10,36:1** cho chữ trắng trên nút chính. Bốn cặp trạng thái đạt từ **6,56:1** đến **7,13:1**. Viền ô nhập đạt **4,04:1** trên nền giấy và **4,30:1** trên bề mặt form. Vòng focus đạt **6,94:1** và **7,39:1** trên hai nền sáng tương ứng. Khi triển khai, đo lại các lớp phối màu của Material, viền và trạng thái tương tác. Mỗi màu trạng thái đi kèm nhãn hoặc biểu tượng có nghĩa.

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

Dùng Material Icons nhất quán, dạng nét làm mặc định và dạng tô cho biểu tượng điều hướng đang chọn. Biểu trưng lấy từ tài sản thương hiệu hiện có, giữ tỷ lệ. Khu vực thay ảnh giữ chỗ theo tỷ lệ trong lúc tải. Chừa phần đệm cho phần cuộn cạnh nút dính và giữ điều khiển đang focus trong vùng nhìn thấy.

## Bề mặt và chuyển động

| Token | Giá trị | Vai trò |
| --- | --- | --- |
| `radiusSmall` / `field` / `card` / `radiusOverlay` | 8 / 12 / 16 / 20 dp | Nhãn trạng thái / ô nhập và nút / nội dung có nhóm / hộp thoại. |
| Bề mặt phẳng | 0 dp | Danh sách, biểu mẫu và nhóm thông tin thường. Dùng khoảng cách hoặc viền để phân nhóm. |
| Bề mặt nhấn | 1 dp | Khối kết quả chính trên Trang chủ hoặc màn kết quả khi cần tách nền. |
| Bề mặt phủ | 6 dp | Hộp thoại và lớp nổi. Nút dính đáy dùng nền đặc và đường phân cách với nội dung. |
| `motionPress` / `motionChange` / `motionOverlay` | 90 / 180 / 240 ms | Phản hồi nhấn / đổi trạng thái / mở lớp phủ. Ưu tiên opacity, màu và hiệu ứng nhấn Material. |
| Giảm chuyển động | Cập nhật ngay, chỉ báo tĩnh có nhãn | Áp dụng theo `MediaQuery.disableAnimations`. Nội dung xoay tự động có điều khiển dừng, dừng khi focus hoặc khi bật giảm chuyển động. |

## Kiểm tra khi triển khai và bàn giao

- Đợt 1 xác nhận các cặp màu và lưu ảnh hiện trạng. Các đợt triển khai tra `--stack flutter` và truy vấn `--domain ux` theo lỗi cụ thể.
- Đợt cuối đối chiếu từng mục trong `references/pro-rules.md` bằng ảnh, thao tác ứng dụng và các kiểm tra phù hợp. Ghi kết quả cho 360×780, 390×844, Windows 1280×800, thêm điện thoại 375 dp, xoay ngang, tablet, cỡ chữ lớn nhất và giảm chuyển động.
- Kiểm tra hệ sáng cả khi hệ điều hành dùng cài đặt tối. Các mục dành riêng cho bảng màu tối ghi là ngoài phạm vi giao diện sáng đã chọn.
- Đo hitbox, viền, vùng an toàn, scrim và độ tương phản đã phối. Dùng bàn phím và trình đọc màn hình để kiểm tra focus, nhãn biểu tượng, cảnh báo, lỗi cạnh ô và tóm tắt lỗi khi có nhiều trường. Thử sao chép/dán OTP, autofill, nút thay cho kéo/thả, thao tác nhấn, trạng thái vô hiệu, danh sách dài, màn tải và mất mạng.

Tra cứu `ui-ux-pro-max` tại bản nguồn `eceaaca`: thiết kế chung Organic Biophilic, bảng màu Agriculture/Farm Tech, cặp chữ Vietnamese Friendly và hướng dẫn Flutter về ràng buộc bố cục, Semantics và TextScaler.
