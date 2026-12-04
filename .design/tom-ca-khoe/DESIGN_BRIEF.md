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

Một sổ ghi chép ao nuôi gọn và rõ, với xanh nước ao đậm, nền sáng màu cát và điểm nhấn đất nung dùng ít. Nhịp đọc dựa vào tiêu đề rõ, hàng phân cách và số đo dễ quét. Bề mặt nổi dành cho kết quả, cảnh báo hoặc hộp thoại. Dùng biểu trưng hiện có đúng tỷ lệ và ảnh nghề nuôi thực tế khi có nội dung phù hợp, ưu tiên chỗ cho thao tác ở màn hình nhỏ. Giọng điệu gần gũi, bình tĩnh và cụ thể như kỹ thuật viên quen.

Tra cứu Organic Biophilic và bảng Earth green + harvest gold bằng `ui-ux-pro-max` làm điểm xuất phát cho màu tự nhiên. Áp dụng cấu trúc sổ ghi chép, phân cấp bằng chữ và viền, cùng bố cục thao tác nhanh phù hợp với ứng dụng hiện tại.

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
- Phạm vi gồm toàn bộ giao diện Flutter ở mục 3 của yêu cầu. Đề xuất một giao diện sáng. API, chức năng nghiệp vụ, dữ liệu và trang quản trị web nằm ngoài phạm vi thiết kế lại.

Căn cứ người dùng và quy trình duyệt trong [yêu cầu giao diện](../../docs/YEU-CAU-CODEX-GIAO-DIEN.md).

## Ảnh hiện trạng dùng để duyệt

Bộ PNG trong `app/build/screenshots/truoc/` có 37 góc chụp cho mỗi cỡ 360×780, 390×844 và Windows 1280×800. Ảnh lấy từ widget Flutter thật với danh mục công khai từ Render và dữ liệu ao, tài khoản, kết quả minh hoạ. Windows dùng biến thể Flutter `TargetPlatform.windows`. Các bộ ảnh dùng cùng thứ tự và tên tệp để đối chiếu sau khi triển khai.

Ở ảnh Trang chủ điện thoại, các lối vào chẩn đoán và dinh dưỡng nằm trong thẻ lớn, rồi mới tới lưới tính năng. Ở Chẩn đoán Windows, biểu mẫu nằm trong một cột và nút gửi ở dưới vùng nhìn thấy ban đầu. Ở kết quả chẩn đoán, vòng phần trăm xuất hiện trước nhãn độ tin cậy bằng chữ, còn việc cần làm nằm sau thông báo lấy mẫu và kỹ thuật viên gọi lại. Đây là ba điểm cần ưu tiên khi duyệt hướng mới.
