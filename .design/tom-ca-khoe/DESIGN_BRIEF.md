# Bản mô tả thiết kế Tôm Cá Khoẻ

## Người dùng và vấn đề

Người nuôi tôm, cá, ốc, ếch ở Việt Nam, chủ yếu 30–60 tuổi, quen dùng Zalo và Facebook. Họ mở app ngoài bờ ao với điện thoại Android tầm trung 360–400 dp, dưới nắng, tay ướt hoặc bẩn, mạng 4G lúc có lúc mất. Kỹ thuật viên và đại lý thuỷ sản dùng chuột trên Windows, thường ở cửa sổ từ 1280×800.

Khi vật nuôi có dấu hiệu lạ, người nuôi cần biết gửi gì và làm gì ngay. Khi đo nước hoặc cho ăn, họ cần tìm lại con số nhanh và ghi đúng ao. Các lối vào lặp trên Trang chủ, nút gửi nằm cuối form dài và vùng nội dung hẹp trên Windows khiến các việc này mất thêm thao tác.

## Trải nghiệm cần đạt

1. **Chẩn đoán bệnh.** Mở Chẩn đoán từ Trang chủ, chụp hoặc chọn ảnh, điền thông tin vừa đủ, đồng ý gửi dữ liệu và nhận gợi ý AI. Nắm trong 5 giây tên bệnh nghi ngờ, độ tin cậy, việc cần làm ngay và chỗ liên hệ kỹ thuật viên gọi lại.
2. **Kiểm tra nước.** Nhập số đo, biết chỉ số nào ổn, chỉ số nào cần xử lý và việc nên làm. Khi có ảnh nước, vào đúng luồng gửi ảnh và biết phạm vi của kết quả.
3. **Cho ăn và ghi sổ.** Tính phần ăn hôm nay, mở đúng ao, ghi lượng đã cho ăn và xem lại.
4. **Tra cứu và theo dõi.** Tìm bệnh theo loài, mở lại kết quả trong Lịch sử, xem ảnh đã gửi và phản hồi trong Ảnh của tôi, liên hệ chuyên gia.

## Nguyên tắc thiết kế

1. **Việc cần làm nằm trong tầm tay.** Một hành động chính trên từng màn. Form dài có nút chính dính đáy, chừa chỗ cho bàn phím và vùng hệ thống.
2. **Kết quả giúp ra quyết định.** Hiện kết luận, mức tin cậy bằng lời và bước kế tiếp trước phần giải thích. Nếu chưa xác định được bệnh, chỉ cách bổ sung ảnh hoặc hỏi kỹ thuật viên. Nếu mất mạng, nói rõ dữ liệu nào đã được lưu và việc nào cần thử lại.
3. **Đọc và thao tác được ngay ngoài ao.** Chữ thân từ 16 sp, tương phản cao, nút dễ bấm. Windows dùng chiều ngang cho các nhóm thông tin liên quan và hỗ trợ bàn phím đầy đủ.

## Hướng thẩm mỹ đề xuất

Tươi, sáng và mát như mặt nước ao. Xanh ngọc cho hành động chính, trắng ánh xanh cho nền, xanh than cho chữ. Ảnh thật về ao, tôm, cá và cho ăn tạo bối cảnh nghề nuôi. Dùng logo Tôm Cá Khoẻ có sẵn với tên app và một dòng mô tả trên nền trời sáng. Mép ảnh toàn cảnh ở Trang chủ kết bằng một đường sóng nhẹ. Các màn con đưa tiêu đề và thao tác lên đầu với ảnh ngắn cuộn cùng nội dung.

Thẻ trắng bo 20 dp, bóng nhẹ, khoảng cách rộng. Dùng ô icon nét xanh ngọc trên nền xanh nhạt cho tiêu đề nhóm và hàng form. Chip nhóm loài có biểu tượng vật nuôi, nền xanh ngọc và chữ trắng khi chọn. Thanh điều hướng dưới có bốn mục với icon và nhãn. Mục chọn có viên nền xanh ngọc nhạt. Chi tiết và tông màu theo [năm ảnh mẫu](tham-khao/) và [phản hồi duyệt đợt 1](PHAN-HOI-DUYET-1.md).

## Cách đưa năm ảnh mẫu vào ứng dụng

| Màn | Thiết kế áp dụng |
| --- | --- |
| Trang chủ | Ảnh toàn cảnh ao nuôi và lưới 2×2. Bốn thẻ có ảnh, ô icon, tên, mô tả ngắn và mũi tên: **Chẩn đoán bệnh**, **Chẩn đoán màu nước**, **Hướng dẫn cho ăn**, **Tính lượng ăn**. Kết quả gần đây, Thư viện bệnh, Lịch sử và Liên hệ chuyên gia nằm trong các hàng riêng bên dưới. |
| Chẩn đoán bệnh | Ảnh mở đầu, chip loài, thẻ Tải ảnh với nút **Chụp ảnh** và **Chọn từ thư viện**, rồi thẻ mô tả triệu chứng với ô tích theo loài và ô gõ thêm. Nút gửi luôn thấy. Kết quả có thẻ **Nhận định của AI**, tên bệnh xanh ngọc, vòng tin cậy kèm mức bằng chữ, giải thích ngắn và các việc nên làm đánh số. |
| Kết quả ảnh nước | Ảnh mặt nước, tên màu và nhãn mức có chấm. Thang màu gồm Trong, Xanh nhạt, Xanh, Xanh đậm, Xanh nâu. Màu trùng kết quả có viền rõ và nhãn chọn. Mỗi chỉ số có số lớn, đơn vị và tình trạng nếu có dữ liệu; khuyến nghị trình bày theo từng hàng. |
| Hướng dẫn cho ăn | Chip giai đoạn và loài. Thẻ hướng dẫn dùng hàng có icon, kèm ba khối **Giờ cho ăn**, **Số cữ**, **Loại thức ăn** nếu nội dung có dữ liệu. Khối **Hôm nay nên làm** có đầu xanh ngọc và danh sách dấu tích. |
| Tính lượng ăn | Ảnh ngắn, form theo hàng có icon và nhãn bên trái, ô nhập kèm đơn vị bên phải, chuyển xếp dọc khi thiếu chỗ. Nút **Tính lượng ăn** rộng. Dưới kết quả có ba số lớn theo dữ liệu thực tế: kg/ngày, % khối lượng đàn, số cữ/ngày, rồi đến lưu ý. |

## Bảy điều chỉnh theo bối cảnh sử dụng

1. Dùng tiếng Việt và logo chính thức tại `app/assets/brand/logo.png`, với tên **Tôm Cá Khoẻ**.
2. Chữ thân từ 16 sp, chữ phụ từ 14 sp. Đo tương phản chữ thường và chữ phụ đạt 4,5:1, kể cả trên nền xanh nhạt.
3. Chỉ Trang chủ dùng đầu màn đầy đủ. Màn con dùng tiêu đề gọn và nút quay lại; ảnh tối đa 160 dp ở màn 360×780, thu lại khi cuộn. Giữ nút gửi cố định, chừa vùng cho thanh hệ thống và bàn phím.
4. Vòng dùng `confidence` hiện có. Chỉ hiển thị các giá trị `readings` máy chủ trả hoặc số người dùng đã nhập. Bỏ ô không có dữ liệu; nếu màu nước chưa khớp thang tham chiếu, hiển thị tên trả về cùng hướng dẫn hiện có.
5. Chữ đi cùng ảnh đặt ở vùng nền đặc hoặc trên lớp phủ đã đo tương phản. Luôn có thông tin và thao tác thiết yếu bằng chữ ngoài ảnh.
6. Ảnh ứng dụng lấy từ ảnh chủ dự án hoặc ảnh thật có giấy phép thương mại phù hợp trên Pexels/Unsplash. Ưu tiên ao lót bạt, quạt nước và loài nuôi quen thuộc ở Việt Nam. Ghi nguồn và giấy phép trong `app/assets/photos/NGUON-ANH.md`. Dùng WebP rộng tối đa 1.200 px, tối đa 150 KB mỗi ảnh và 2 MB cả bộ. Khi thiếu ảnh phù hợp, dùng nền trời chuyển nhẹ và minh hoạ đơn giản.
7. Dùng một kiểu sóng và chuyển màu nhẹ, bóng nhỏ cho thẻ. Giữ hình tĩnh khi bật giảm chuyển động.

## Các thành phần sẽ phát triển từ app hiện tại

| Thành phần hiện có | Định hướng |
| --- | --- |
| Material 3, Arimo đóng gói, `AppColors`, `AppShape`, `Breakpoints` | Gom quyết định chung về chữ, màu, khoảng cách và bố cục trong `app/lib/theme.dart`. |
| `AppShell`, `PageList`, `SectionCard`, `BottomActionBar` | Thêm bố cục theo chiều rộng, phân cấp bề mặt và đặt nút gửi trong tầm nhìn. |
| `PhoneField`, `OtpBoxes`, bộ chọn loài, ảnh và ao | Giữ cách nhập hiện có, với nhãn, lỗi, vùng bấm và trạng thái rõ ràng. |
| `Notice`, `ErrorRetry`, trạng thái độ tin cậy, hộp thoại liên hệ | Dùng các mẫu phản hồi chung, ưu tiên việc cần làm hoặc cách tiếp tục. |
| Biểu đồ ao, thư viện và cẩm nang | Dùng số, nhãn và đường phân cách rõ để đọc dữ liệu ở cả hai nhóm thiết bị. |

## Yêu cầu nghiệm thu

- Màn 360×780 và 390×844 dùng bố cục một cột. Khi đủ rộng từ 1000 dp, Windows có thanh bên với Tài khoản và liên hệ ở đáy. Chẩn đoán chia vùng ảnh và thông tin.
- Vùng bấm tối thiểu 48×48 dp, nút chính cao tối thiểu 52 dp, khoảng cách giữa các vùng bấm từ 8 dp.
- Tương phản chữ thường tối thiểu 4,5:1 và chữ lớn 3:1. Chữ tiếng Việt đủ dấu ở mọi độ đậm, font đóng gói. Chế độ «Chữ to, dễ đọc» vẫn dùng được, nội dung bọc dòng và cuộn được.
- Thứ tự lấy nét theo thứ tự đọc, focus luôn nhìn thấy. Nhãn biểu tượng, trạng thái, lỗi và thay đổi quan trọng đọc được bằng trình đọc màn hình.
- Mỗi màn có phản hồi phù hợp cho đang tải, lỗi mạng với «Thử lại», dữ liệu trống và hoàn tất. Dùng câu ngắn, nhãn nút nói rõ việc xảy ra.
- Bốn tab điện thoại là Trang chủ, Chẩn đoán, Dinh dưỡng và Tài khoản. Phạm vi gồm toàn bộ giao diện Flutter ở mục 3 của yêu cầu. Đề xuất một giao diện sáng. API, chức năng nghiệp vụ, dữ liệu và trang quản trị web nằm ngoài phạm vi thiết kế lại.

Căn cứ người dùng và quy trình duyệt trong [yêu cầu giao diện](../../docs/YEU-CAU-CODEX-GIAO-DIEN.md).

## Ảnh hiện trạng dùng để duyệt

Bộ PNG trong `app/build/screenshots/truoc/` có 37 góc chụp cho mỗi cỡ 360×780, 390×844 và Windows 1280×800. Ảnh lấy từ widget Flutter thật với danh mục công khai từ Render và dữ liệu ao, tài khoản, kết quả minh hoạ. Windows dùng biến thể Flutter `TargetPlatform.windows`. Các bộ ảnh dùng cùng thứ tự và tên tệp để đối chiếu sau khi triển khai.

Ở ảnh Trang chủ điện thoại, các lối vào chẩn đoán và dinh dưỡng nằm trong thẻ lớn, rồi mới tới lưới tính năng. Ở Chẩn đoán Windows, biểu mẫu nằm trong một cột và nút gửi ở dưới vùng nhìn thấy ban đầu. Ở kết quả chẩn đoán, vòng phần trăm xuất hiện trước nhãn độ tin cậy bằng chữ, còn việc cần làm nằm sau thông báo lấy mẫu và kỹ thuật viên gọi lại. Đây là ba điểm cần ưu tiên khi duyệt hướng mới.

## Bản dựng duyệt lại ở 390×844

- [Trang chủ](screenshots/01-trang-chu-390x844.png) thể hiện phần nhận diện, ảnh toàn cảnh ao, sóng nhẹ, bốn lối vào và thanh điều hướng mới.
- [Chẩn đoán bệnh](screenshots/02-chan-doan-benh-390x844.png) thể hiện chuyển phần Bệnh tôm cá/Nước ao, chọn nhóm loài, hai cách thêm ảnh, ô tích triệu chứng và nút gửi ở đáy.

Hai ảnh lấy từ một bản dựng Flutter riêng qua `app/tool/chup-man-hinh.sh`. Bản dựng phục vụ duyệt hình thức và bố cục. Thao tác chọn ảnh, gửi ca và các phần ngoài hai màn được triển khai và kiểm tra sau khi duyệt.
