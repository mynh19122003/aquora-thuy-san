# Kiến trúc thông tin Tôm Cá Khoẻ

## Bản đồ màn hình

- **Chào mừng** → Mở ứng dụng → Trang chủ.
- **Trang chủ** → Chẩn đoán bệnh, Chẩn đoán màu nước, Hướng dẫn cho ăn, Tính lượng ăn. Bên dưới là kết quả gần đây, Thư viện bệnh, Lịch sử và Liên hệ chuyên gia.
- **Chẩn đoán** → Chuyển giữa **Bệnh tôm cá** và **Nước ao** ngay đầu màn.
  - **Bệnh tôm cá** → Chọn loài, chụp/chọn 1–4 ảnh, tích triệu chứng và/hoặc gõ/nói thêm → Thông tin ao và liên hệ → Đồng ý gửi cho AI → Đang phân tích → Nhận định AI và việc nên làm. Từ kết quả đi tới liên hệ chuyên gia, xét nghiệm, chia sẻ hoặc báo cáo nội dung. Danh sách triệu chứng theo loài bổ sung vào trường `description` bằng câu tiếng Việt cùng phần mô tả người dùng, giữ hợp đồng API hiện tại.
  - **Nước ao** → Nhập chỉ số → Đánh giá theo số đo → Lưu vào ao. Hoặc **Ảnh nước ao** → Chụp/chọn ảnh, thêm thông tin → Đồng ý gửi cho AI → Xem tên màu, mức theo dõi, thang tham chiếu, các số có dữ liệu và khuyến nghị → Lưu vào ao hoặc liên hệ chuyên gia.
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
| Điều hướng chính | **Trang chủ · Chẩn đoán · Dinh dưỡng · Tài khoản**. Luôn hiện nhãn. Tab Chẩn đoán có hai phần **Bệnh tôm cá** và **Nước ao**. | Thanh bên gồm **Trang chủ · Chẩn đoán · Dinh dưỡng · Thư viện bệnh · Lịch sử · Ảnh của tôi · Nhắc việc**. **Tài khoản** đặt ở đáy. |
| Tài khoản và trợ giúp | Tài khoản có hồ sơ, Ảnh của tôi, Lịch sử, Nhắc việc, Chữ to, Liên hệ chuyên gia và chính sách. Liên hệ cũng vào từ Trang chủ và kết quả. | Biểu trưng và tên app ở đầu. Tài khoản và hotline ở đáy. Khi có số, hỗ trợ gọi hoặc sao chép theo nền tảng; khi thiếu số, mở yêu cầu gọi lại. |
| Trang chủ | Đầu nhận diện và ảnh ao, tiếp theo là bốn thẻ có ảnh theo lưới 2×2. Dưới lưới là kết quả gần đây, Thư viện bệnh, Lịch sử và Liên hệ chuyên gia. | Dùng chiều ngang cho nhóm thao tác có ảnh và vùng theo dõi gần đây. Giữ thứ tự đọc và phím tab giống bố cục trực quan. |
| Màn con | Tiêu đề gọn, đầu nội dung có ảnh thu khi cuộn, nút quay lại và nút chính dính đáy khi form dài. Quay về đúng mục và vị trí trước đó. | Giữ liên hệ với mục chọn trên thanh bên. Cuộn mục bên nếu thiếu chiều cao. Chẩn đoán ưu tiên hai cột ảnh và thông tin. |

Các thẻ Trang chủ mở thẳng phần tương ứng. **Chẩn đoán màu nước** mở tab Chẩn đoán, phần Nước ao, ở chế độ gửi ảnh. **Hướng dẫn cho ăn** mở Cẩm nang và **Tính lượng ăn** mở tab tính. Thư viện, Lịch sử và Chuyên gia dùng lối vào gọn bên dưới. Giữ loài, ảnh và dữ liệu đang nhập khi chuyển qua lại các phần. Nếu Cửa hàng được bật qua cấu hình hiện có, mở từ nhóm tiện ích.

## Thứ tự nội dung từng nhóm màn

| Màn | Nội dung theo thứ tự ưu tiên |
| --- | --- |
| Chào mừng | Tên app, việc app hỗ trợ, **Mở ứng dụng**. |
| Trang chủ | Logo, tên và mô tả ngắn, ảnh toàn cảnh ao, bốn thẻ: Chẩn đoán bệnh, Chẩn đoán màu nước, Hướng dẫn cho ăn và Tính lượng ăn. Tiếp theo là kết quả gần đây, tra cứu và liên hệ. |
| Chẩn đoán | Tiêu đề, hai phần Bệnh tôm cá và Nước ao, ảnh đầu màn, loài, Tải ảnh, mô tả có ô tích theo loài và ô gõ/nói thêm, ao và liên hệ. Windows đặt ảnh bên trái, thông tin bên phải. **Gửi để chẩn đoán** luôn thấy, phù hợp cả ca chỉ có mô tả. |
| Đang phân tích | Trạng thái đang xử lý, thời gian dự kiến, cách quay lại. Khi gửi lỗi báo nguyên nhân và bước tiếp theo theo luồng hiện có. |
| Kết quả chẩn đoán | Thẻ **Nhận định của AI** với tên bệnh xanh ngọc hoặc **Chưa xác định được bệnh**, vòng từ `confidence` kèm chữ **Cao/Trung bình/Thấp** theo ngưỡng hiện có, giải thích ngắn. Hiện **Việc nên làm** đánh số và **Liên hệ chuyên gia**. Dấu hiệu, thông tin xét nghiệm và chia sẻ ở phần sau. |
| Nước ao | Chọn loài, ô đo có đơn vị, nhận xét theo số đo và cách xử lý, lưu vào ao. Tab ảnh ưu tiên chọn ảnh và gửi. Kết quả ảnh có tên màu, viên nhãn mức, thang màu có chữ, thẻ số khi có dữ liệu và các hàng khuyến nghị. |
| Dinh dưỡng | Form tính có hàng icon, nhãn, ô có đơn vị; kết quả ưu tiên ba số lớn nếu có dữ liệu. Danh sách ao hiện tên, loài và tình trạng vụ. Chi tiết ao đưa các thao tác ghi nhật ký lên trước, số đo và biểu đồ dưới, chi phí và tổng kết theo nhóm riêng. Cẩm nang ưu tiên lọc loài và giai đoạn, các dòng hướng dẫn, giờ/số cữ/loại thức ăn và việc nên làm theo nội dung có sẵn. Hỏi AI ưu tiên ô hỏi và câu trả lời. |
| Thư viện bệnh | Tìm theo tên/dấu hiệu, lọc nhóm loài, danh sách. Chi tiết ưu tiên dấu hiệu nhận biết rồi mới đến nguyên nhân, hướng xử lý và phòng bệnh. |
| Lịch sử và Ảnh của tôi | Mỗi dòng nêu tiêu đề, ngày, loại và trạng thái nếu có. Ảnh của tôi làm nổi lời nhắn và kết quả xét nghiệm mới. Trạng thái trống chỉ cách tạo mục đầu tiên hoặc đăng nhập. |
| Tài khoản và OTP | Đưa số điện thoại, mật khẩu hoặc mã 6 số lên trước. Hiện hướng dẫn nhập và lỗi cạnh ô. Màn xoá nêu hậu quả, xác nhận riêng với nút **Xoá tài khoản**. |
| Nhắc việc và Liên hệ | Giờ và nút bật nhắc theo từng việc. Liên hệ ưu tiên gọi trực tiếp khi có số, sau đó là yêu cầu gọi lại. |
| Dải mất mạng và hộp thoại | Dải báo nói rõ trạng thái và có **Thử lại**. Hộp thoại nêu quyết định, dữ liệu liên quan và hành động cụ thể. |

## Luồng chính và nhánh xử lý

1. **Gửi ca.** Mở Chẩn đoán → Bệnh tôm cá, chọn loài, thêm ảnh hoặc mô tả bằng chọn/gõ/nói, điền thông tin liên hệ, xem xác nhận gửi AI. Khi đồng ý thì xem trạng thái phân tích rồi mở kết quả. Ca đã được app lưu chờ gửi khi mất mạng vẫn theo cơ chế hiện có. Kết quả chưa rõ chỉ cách chụp lại hoặc liên hệ kỹ thuật viên.
2. **Kiểm tra nước.** Mở Chẩn đoán → Nước ao, chọn loài rồi nhập giá trị. Đánh giá cập nhật tại chỗ. Người dùng có thể mở phần kết quả và lưu với ao phù hợp. Nhánh ảnh có bước đồng ý riêng trước khi gửi.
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
