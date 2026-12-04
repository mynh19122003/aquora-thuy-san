# Kiến trúc thông tin Tôm Cá Khoẻ

## Bản đồ màn hình

- **Chào mừng** → Mở ứng dụng → Trang chủ.
- **Trang chủ** → Chẩn đoán, Tra bệnh, Tài khoản, Nhắc việc, Liên hệ chuyên gia. Khi có kết quả hoặc tin mới, mở thẳng nội dung tương ứng.
- **Chẩn đoán** → Chụp/chọn 1–4 ảnh hoặc mô tả dấu hiệu → Thông tin ao và liên hệ → Đồng ý gửi cho AI → Đang phân tích → Kết quả. Từ kết quả đi tới liên hệ chuyên gia, hướng dẫn lấy mẫu, chia sẻ hoặc báo cáo nội dung. Từ đầu màn mở Lịch sử.
- **Nước ao** → Nhập chỉ số → Đánh giá theo số đo → Lưu vào ao. Hoặc Ảnh nước ao → Chụp/chọn ảnh, thêm thông tin → Đồng ý gửi cho AI → Kết quả → Lưu vào ao hoặc liên hệ chuyên gia.
- **Dinh dưỡng** → Tính lượng ăn · Ao của tôi · Cẩm nang · Hỏi AI.
  - **Ao của tôi** → Thêm/chỉnh sửa ao → Chi tiết ao → Ghi lượng ăn, cân mẫu, số đo nước, chi phí, thu hoạch, biểu đồ và tổng kết vụ.
  - **Cẩm nang** → Lọc theo loài, xem bảng khẩu phần và mở bài.
  - **Hỏi AI** → Đặt câu hỏi → Xem gợi ý, hỏi chuyên gia khi cần.
- **Thư viện bệnh** → Tìm kiếm/lọc nhóm loài → Chi tiết bệnh.
- **Lịch sử** → Mở kết quả chẩn đoán hoặc đánh giá nước đã lưu trên máy.
- **Tài khoản** → Đăng nhập · Đăng ký → Mã xác nhận 6 số · Quên mật khẩu → Mã xác nhận 6 số · Đổi mật khẩu · Xoá tài khoản. Có lối vào Ảnh của tôi, Nhắc việc, thông tin liên hệ, cỡ chữ và chính sách.
- **Ảnh của tôi** → Danh sách ca gửi khi đã đăng nhập → Kết quả AI, lời nhắn kỹ thuật viên và kết quả xét nghiệm.
- **Nhắc việc** → Bật, tắt và chỉnh giờ cho ăn, đo nước, cân mẫu.
- **Liên hệ chuyên gia** → Gọi khi có số, mở Zalo khi có thông tin, hoặc gửi yêu cầu gọi lại.
- **Trạng thái dùng chung** → Dải mất mạng, lỗi và thử lại, thông báo hoàn tất, hộp xác nhận quyền, báo cáo AI, thao tác xoá và lưu dữ liệu ao.

## Điều hướng theo thiết bị

| Vị trí | Điện thoại và cửa sổ hẹp | Cửa sổ rộng từ 1000 dp |
| --- | --- | --- |
| Điều hướng chính | Bốn tab **Trang chủ · Chẩn đoán · Nước ao · Dinh dưỡng**. Nhãn luôn thấy. | Thanh bên gồm **Trang chủ · Chẩn đoán · Nước ao · Dinh dưỡng · Thư viện bệnh · Lịch sử · Ảnh của tôi · Nhắc việc**. |
| Tài khoản và trợ giúp | Nút **Tài khoản** trên đầu Trang chủ. **Liên hệ chuyên gia** trong mục trợ giúp của Trang chủ và tại kết quả liên quan. | Biểu trưng và tên app ở đầu. **Tài khoản** và **Liên hệ chuyên gia** ở đáy. Khi cấu hình có hotline, hiển thị số và hỗ trợ gọi hoặc sao chép theo nền tảng. |
| Trang chủ | Một nút **Chụp ảnh chẩn đoán**. Sau đó là việc theo tình trạng người dùng, chẳng hạn kết quả mới, lịch nhắc, ca chờ hoặc nút **Tra bệnh** và các tiện ích. | Vùng thao tác Chẩn đoán chính và vùng theo dõi việc gần đây đặt cạnh nhau. Thanh bên đảm nhiệm các lối điều hướng cố định. |
| Màn con | Nút quay lại và tiêu đề rõ. Quay về màn cha tại vị trí trước đó. | Giữ liên hệ với mục đang chọn trên thanh bên. Hỗ trợ cuộn thanh bên khi chiều cao cửa sổ hạn chế. |

Chẩn đoán trên Trang chủ là điểm bắt đầu một việc cụ thể. Các mục Nước ao và Dinh dưỡng vào từ tab trên điện thoại. Khi có một ao hoặc kết quả cụ thể cần mở, dùng lối vào theo ngữ cảnh. Người dùng không cần qua quá hai lần chạm từ Trang chủ để thấy form của ba việc chính. Nếu tính năng Cửa hàng được bật bằng cấu hình hiện có, lối vào nằm ở nhóm tiện ích.

## Thứ tự nội dung từng nhóm màn

| Màn | Nội dung theo thứ tự ưu tiên |
| --- | --- |
| Chào mừng | Tên app, việc app hỗ trợ, **Mở ứng dụng**. |
| Trang chủ | Chẩn đoán, thông tin cần xem hoặc việc sắp tới, tra bệnh và trợ giúp. Nhóm theo dõi dùng dữ liệu đã có như lịch sử, tin mới, ca chờ và nhắc việc. |
| Chẩn đoán | Ảnh và cách chụp rõ, mô tả bằng chữ/giọng nói, ao và loài nuôi, liên hệ, tuỳ chọn chia sẻ ảnh. Windows đặt ảnh bên trái, thông tin bên phải. Cả hai bố cục giữ **Gửi ảnh và mô tả để chẩn đoán** trong tầm nhìn. |
| Đang phân tích | Trạng thái đang xử lý, thời gian dự kiến, cách quay lại. Khi gửi lỗi báo nguyên nhân và bước tiếp theo theo luồng hiện có. |
| Kết quả chẩn đoán | Tên bệnh nghi ngờ hoặc **Chưa xác định được bệnh**, độ tin cậy **Cao/Trung bình/Thấp** theo ngưỡng hiện có, việc cần làm ngay, **Liên hệ chuyên gia**. Dấu hiệu, thông tin xét nghiệm và chia sẻ ở phần sau. |
| Nước ao | Chọn loài, ô đo có đơn vị, nhận xét theo số đo và cách xử lý, lưu vào ao. Tab ảnh ưu tiên chọn ảnh và gửi. Kết quả ảnh ưu tiên mức cần xử lý và việc nên làm. |
| Dinh dưỡng | Form tính và khẩu phần trước. Danh sách ao hiện tên, loài và tình trạng vụ. Chi tiết ao đưa các thao tác ghi nhật ký lên trước, số đo và biểu đồ dưới, chi phí và tổng kết theo nhóm riêng. Cẩm nang ưu tiên lọc và danh sách. Hỏi AI ưu tiên ô hỏi và câu trả lời. |
| Thư viện bệnh | Tìm theo tên/dấu hiệu, lọc nhóm loài, danh sách. Chi tiết ưu tiên dấu hiệu nhận biết rồi mới đến nguyên nhân, hướng xử lý và phòng bệnh. |
| Lịch sử và Ảnh của tôi | Mỗi dòng nêu tiêu đề, ngày, loại và trạng thái nếu có. Ảnh của tôi làm nổi lời nhắn và kết quả xét nghiệm mới. Trạng thái trống chỉ cách tạo mục đầu tiên hoặc đăng nhập. |
| Tài khoản và OTP | Đưa số điện thoại, mật khẩu hoặc mã 6 số lên trước. Hiện hướng dẫn nhập và lỗi cạnh ô. Màn xoá nêu hậu quả, xác nhận riêng với nút **Xoá tài khoản**. |
| Nhắc việc và Liên hệ | Giờ và nút bật nhắc theo từng việc. Liên hệ ưu tiên gọi trực tiếp khi có số, sau đó là yêu cầu gọi lại. |
| Dải mất mạng và hộp thoại | Dải báo nói rõ trạng thái và có **Thử lại**. Hộp thoại nêu quyết định, dữ liệu liên quan và hành động cụ thể. |

## Luồng chính và nhánh xử lý

1. **Gửi ca.** Mở Chẩn đoán, thêm ảnh hoặc mô tả, điền thông tin liên hệ, xem xác nhận gửi AI. Khi đồng ý thì xem trạng thái phân tích rồi mở kết quả. Ca đã được app lưu chờ gửi khi mất mạng vẫn theo cơ chế hiện có. Kết quả chưa rõ chỉ cách chụp lại hoặc liên hệ kỹ thuật viên.
2. **Kiểm tra nước.** Mở Nước ao, chọn loài rồi nhập giá trị. Đánh giá cập nhật tại chỗ. Người dùng có thể mở phần kết quả và lưu với ao phù hợp. Nhánh ảnh có bước đồng ý riêng trước khi gửi.
3. **Tính và ghi lượng ăn.** Mở Dinh dưỡng, nhập thông tin để xem khẩu phần. Từ **Ao của tôi** chọn ao rồi ghi lượng đã cho ăn. Cỡ màn thay đổi vẫn giữ dữ liệu đang nhập và tab đang chọn.
4. **Xem phản hồi.** Mở tin mới từ Trang chủ hoặc **Ảnh của tôi** từ tài khoản/thanh bên. Đăng nhập nếu cần, rồi xem phản hồi hoặc kết quả xét nghiệm của đúng ca.
5. **Quên mật khẩu.** Nhập số điện thoại → yêu cầu mã → nhập/dán/tự điền mã → đặt lại mật khẩu theo quy trình hiện có. Hiển thị thời gian gửi lại và lỗi bên cạnh bước cần sửa.

## Từ ngữ và cấu trúc dùng chung

| Từ dùng trên màn | Nghĩa |
| --- | --- |
| **Kiểm tra nước ao** | Việc vào màn Nước ao để nhập chỉ số hoặc gửi ảnh. |
| **Độ tin cậy** | Mức của gợi ý AI, ghi bằng chữ trước phần trăm. |
| **Lịch sử** | Kết quả người dùng từng mở và lưu ở app. |
| **Ảnh của tôi** | Ca đã gửi khi đăng nhập, gồm tình trạng và phản hồi. |
| **Mã xác nhận** | Mã 6 số dùng khi đăng ký hoặc lấy lại mật khẩu. |
| **Chờ có mạng để gửi** | Việc đã lưu tại máy và đang chờ gửi theo cơ chế hiện có. |

Dùng `AppShell` và áp dụng điều hướng đã có qua `NavModel`/Flutter Navigator. Giữ nhận dạng ao, mã ca và bệnh theo ID hiện tại. Các tên trong bản đồ là tên màn Flutter, không phải URL mới. Tái sử dụng vùng nội dung thích ứng, nút đáy, ô số điện thoại, dải trạng thái và khối kết quả. Danh sách dài tiếp tục dùng tìm/lọc, nhóm đang nuôi và đã thu hoạch hoặc trạng thái ca hiện có. Các mục mới được xếp trong danh sách tương ứng, không làm tăng số tab chính.
