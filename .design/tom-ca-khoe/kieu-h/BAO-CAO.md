# Bàn giao giao diện kiểu H

Ảnh Flutter ở ba kích thước gồm 360×780, 390×844 và 1280×800. Hai cỡ nhỏ dùng chế độ Android trong bộ test widget. Cỡ rộng dùng chế độ Windows. Bộ HTML gốc là khung điện thoại 390×844. Trên Windows, khung nội dung và thanh bên được bố trí theo chiều rộng cửa sổ.

- [Bộ 27 màn thiết kế](man-hinh/index.html)
- [Thư mục ảnh app](anh-app/)
- 111 ảnh hiện trạng trước thay đổi nằm ở `app/build/screenshots/truoc/` trên máy làm việc.

## Đối chiếu từng màn

| Bản HTML | Ảnh app | Mức khớp và lý do lệch |
| --- | --- | --- |
| [H06-ChaoMung](man-hinh/H06-ChaoMung.html) | [360](anh-app/H06-ChaoMung-360.png) · [390](anh-app/H06-ChaoMung-390.png) · [1280](anh-app/H06-ChaoMung-1280.png) | Bám ảnh ao có sóng, nhận diện lớn, danh sách lợi ích và nút đáy. Hành động **Bắt đầu** theo luồng chào mừng hiện tại. |
| [H07-DangNhap](man-hinh/H07-DangNhap.html) | [360](anh-app/H07-DangNhap-360.png) · [390](anh-app/H07-DangNhap-390.png) · [1280](anh-app/H07-DangNhap-1280.png) | Bám đầu ảnh gọn, thẻ số điện thoại và mật khẩu, lối quên mật khẩu và tạo tài khoản. Mã +84 theo ô điện thoại của app. |
| [H08-DangKy](man-hinh/H08-DangKy.html) | [360](anh-app/H08-DangKy-360.png) · [390](anh-app/H08-DangKy-390.png) · [1280](anh-app/H08-DangKy-1280.png) | Bám thẻ đăng ký, khoảng cách và nút chính. Hiện đúng các trường mà app thu thập và đọc lại điều khoản ở phần dưới. |
| [H09-OTP](man-hinh/H09-OTP.html) | [360](anh-app/H09-OTP-360.png) · [390](anh-app/H09-OTP-390.png) · [1280](anh-app/H09-OTP-1280.png) | Bám ô vuông bo, biểu tượng tin nhắn và nút xác nhận. Hiện sáu ô theo mã thật. Báo lỗi mã dùng chữ 15 sp, thời gian gửi lại đến từ luồng OTP. |
| [H10-QuenMatKhau](man-hinh/H10-QuenMatKhau.html) | [360](anh-app/H10-QuenMatKhau-360.png) · [390](anh-app/H10-QuenMatKhau-390.png) · [1280](anh-app/H10-QuenMatKhau-1280.png) | Bám nhận diện và thẻ nhập. Luồng hiện tại cần mật khẩu mới trước khi gửi mã nên các trường này nằm cùng bước. |
| [H1-TrangChu](man-hinh/H1-TrangChu.html) | [360](anh-app/H1-TrangChu-360.png) · [390](anh-app/H1-TrangChu-390.png) · [1280](anh-app/H1-TrangChu-1280.png) | Bám ảnh ao có sóng và bốn thẻ ảnh có ô biểu tượng đè mép. Lưới hai cột trên điện thoại, bốn cột trên Windows. Từ 1200 dp, logo và tên nằm ở thanh bên khi thanh này hiển thị. 360 dp cuộn để thấy hết dòng mô tả và các lối tắt bên dưới. |
| [H2-ChanDoanBenh](man-hinh/H2-ChanDoanBenh.html) | [360](anh-app/H2-ChanDoanBenh-360.png) · [390](anh-app/H2-ChanDoanBenh-390.png) · [1280](anh-app/H2-ChanDoanBenh-1280.png) | Bám đầu gọn, ảnh, chip loài/dấu hiệu và nút cố định. Các loài ngoài mẫu, ao, liên hệ và quyền dùng ảnh vẫn ở trong form cuộn. Kết quả mở sau khi phân tích. |
| [H11-DongY](man-hinh/H11-DongY.html) | [360](anh-app/H11-DongY-360.png) · [390](anh-app/H11-DongY-390.png) · [1280](anh-app/H11-DongY-1280.png) | Bám biểu tượng khoá, lớp phủ và nút xác nhận. Hộp thoại thật nêu rõ dữ liệu gửi và bên xử lý AI. |
| [H12-DangPhanTich](man-hinh/H12-DangPhanTich.html) | [360](anh-app/H12-DangPhanTich-360.png) · [390](anh-app/H12-DangPhanTich-390.png) · [1280](anh-app/H12-DangPhanTich-1280.png) | Bám vòng xử lý và các cụm thông tin. Chỉ hiện ảnh đã gửi khi có. Chuyển động có thể tắt theo cài đặt hệ thống. |
| [H13-KetQuaBenh](man-hinh/H13-KetQuaBenh.html) | [360](anh-app/H13-KetQuaBenh-360.png) · [390](anh-app/H13-KetQuaBenh-390.png) · [1280](anh-app/H13-KetQuaBenh-1280.png) | Bám thẻ nhận định, tên bệnh, vòng tin cậy và việc cần làm. Số việc và ảnh tùy dữ liệu của ca. Liên hệ mở luồng sẵn có. |
| [H14-ChuaRo](man-hinh/H14-ChuaRo.html) | [360](anh-app/H14-ChuaRo-360.png) · [390](anh-app/H14-ChuaRo-390.png) · [1280](anh-app/H14-ChuaRo-1280.png) | Bám tiêu đề chưa đủ dữ kiện và thẻ thử lại. Phần hướng dẫn dùng nội dung ca đã nhận, không dựng độ tin cậy giả. |
| [H15-MatMang](man-hinh/H15-MatMang.html) | [360](anh-app/H15-MatMang-360.png) · [390](anh-app/H15-MatMang-390.png) · [1280](anh-app/H15-MatMang-1280.png) | Chụp trường hợp app còn danh mục đã lưu. Dải báo và Thử lại dùng cơ chế hiện có. Khi có ca chờ gửi, thẻ ca hiện trong Chẩn đoán. |
| [H16-NhapNuoc](man-hinh/H16-NhapNuoc.html) | [360](anh-app/H16-NhapNuoc-360.png) · [390](anh-app/H16-NhapNuoc-390.png) · [1280](anh-app/H16-NhapNuoc-1280.png) | Bám tiêu đề và hai lối nhập số đo/gửi ảnh. Hiện đủ ngưỡng tối ưu trong tối đa hai dòng. Đã rà cả 7 chỉ số của 4 loài ở 360 dp với chữ thường và ×1,3. |
| [H3-MauNuoc](man-hinh/H3-MauNuoc.html) | [360](anh-app/H3-MauNuoc-360.png) · [390](anh-app/H3-MauNuoc-390.png) · [1280](anh-app/H3-MauNuoc-1280.png) | Bám thẻ kết quả, viên trạng thái và thang năm màu. Chỉ đánh dấu màu nhận ra. Thẻ số và ảnh xuất hiện theo dữ liệu ca. |
| [H4-HuongDanChoAn](man-hinh/H4-HuongDanChoAn.html) | [360](anh-app/H4-HuongDanChoAn-360.png) · [390](anh-app/H4-HuongDanChoAn-390.png) · [1280](anh-app/H4-HuongDanChoAn-1280.png) | Có chip giai đoạn, hàng loài cuộn ngang, thẻ khẩu phần, ba ô tóm tắt và mục Hôm nay nên làm. Ba giai đoạn dùng mức cân nặng đầu, giữa và cuối trong bảng. Danh mục chưa có giờ cho ăn nên ô đầu hiện khoảng nhiệt độ ăn mạnh thay cho Giờ tốt. Loài mặc định là loài của ao đang nuôi, không có thì tôm thẻ; bỏ chip Tất cả để thẻ khẩu phần luôn khớp loài đang chọn. Giữ toàn bộ bảng và Bài đọc thêm. |
| [H5-TinhLuongAn](man-hinh/H5-TinhLuongAn.html) | [360](anh-app/H5-TinhLuongAn-360.png) · [390](anh-app/H5-TinhLuongAn-390.png) · [1280](anh-app/H5-TinhLuongAn-1280.png) | Loài nuôi chọn trên một dòng. Ô số con, cỡ trung bình và tỉ lệ sống có biểu tượng và đơn vị. Ở 390 dp, ô số con hiện ngay. Chọn ao vẫn điền sẵn dữ liệu và kết quả tự tính. |
| [H17-AoCuaToi](man-hinh/H17-AoCuaToi.html) | [360](anh-app/H17-AoCuaToi-360.png) · [390](anh-app/H17-AoCuaToi-390.png) · [1280](anh-app/H17-AoCuaToi-1280.png) | Bám thẻ có ảnh minh hoạ và số ao đang nuôi. Tên ao, loài, ngày nuôi, số đã cho ăn và vụ thu hoạch lấy từ nhật ký. |
| [H18-ChiTietAo](man-hinh/H18-ChiTietAo.html) | [360](anh-app/H18-ChiTietAo-360.png) · [390](anh-app/H18-ChiTietAo-390.png) · [1280](anh-app/H18-ChiTietAo-1280.png) | Bám tiêu đề theo ao và số liệu được nhóm thành thẻ. Chỉ số nằm trong thẻ dữ liệu ao. Biểu đồ, nhật ký, chi phí và thao tác dùng các phần riêng có thể cuộn dọc. |
| [H19-HoiAI](man-hinh/H19-HoiAI.html) | [360](anh-app/H19-HoiAI-360.png) · [390](anh-app/H19-HoiAI-390.png) · [1280](anh-app/H19-HoiAI-1280.png) | Bám đầu màn và cụm hỏi. Giữ danh sách loài và gợi ý có sẵn. Cuộn trên màn nhỏ để tới nút gửi. Câu trả lời hiện sau khi dịch vụ trả dữ liệu. Quyền gửi AI vẫn theo luồng hiện có. |
| [H20-ThuVien](man-hinh/H20-ThuVien.html) | [360](anh-app/H20-ThuVien-360.png) · [390](anh-app/H20-ThuVien-390.png) · [1280](anh-app/H20-ThuVien-1280.png) | Bám tìm kiếm, chip nhóm loài và hàng bệnh có nhãn. Khi thiếu ảnh bệnh, thẻ dùng ô biểu tượng. Tên nhóm và loài lấy từ danh mục nên hàng có thể cao hơn mẫu. |
| [H21-ChiTietBenh](man-hinh/H21-ChiTietBenh.html) | [360](anh-app/H21-ChiTietBenh-360.png) · [390](anh-app/H21-ChiTietBenh-390.png) · [1280](anh-app/H21-ChiTietBenh-1280.png) | Bám mức nghiêm trọng, nhóm dấu hiệu/xử lý/phòng bệnh và nút liên hệ. Ảnh chụp dùng ca chưa có ảnh minh hoạ. App hiện bộ ảnh khi danh mục có ảnh; tên bệnh và các khối xử lý theo dữ liệu thật. |
| [H22-LichSu](man-hinh/H22-LichSu.html) | [360](anh-app/H22-LichSu-360.png) · [390](anh-app/H22-LichSu-390.png) · [1280](anh-app/H22-LichSu-1280.png) | Bám bộ lọc, nhóm theo ngày, hàng có biểu tượng. Lọc trên kết quả đã lưu; danh sách trống có thông báo. |
| [H23-AnhCuaToi](man-hinh/H23-AnhCuaToi.html) | [360](anh-app/H23-AnhCuaToi-360.png) · [390](anh-app/H23-AnhCuaToi-390.png) · [1280](anh-app/H23-AnhCuaToi-1280.png) | Bám nhận diện và tiêu đề. Giữ thẻ ca, lời nhắn và xét nghiệm thay vì lưới ảnh tĩnh của HTML. |
| [H24-TaiKhoan](man-hinh/H24-TaiKhoan.html) | [360](anh-app/H24-TaiKhoan-360.png) · [390](anh-app/H24-TaiKhoan-390.png) · [1280](anh-app/H24-TaiKhoan-1280.png) | Bám thẻ hồ sơ và các nhóm chức năng. Giữ danh sách tuỳ chọn tài khoản hiện tại và điều khiển cỡ chữ. |
| [H25-NhacViec](man-hinh/H25-NhacViec.html) | [360](anh-app/H25-NhacViec-360.png) · [390](anh-app/H25-NhacViec-390.png) · [1280](anh-app/H25-NhacViec-1280.png) | Bám các phần hằng ngày và hằng tuần. Hiện công tắc và giờ đã lưu, với trạng thái thông báo của thiết bị. Trên màn thấp cần cuộn xuống tới phần cân mẫu. |
| [H26-ChuyenGia](man-hinh/H26-ChuyenGia.html) | [360](anh-app/H26-ChuyenGia-360.png) · [390](anh-app/H26-ChuyenGia-390.png) · [1280](anh-app/H26-ChuyenGia-1280.png) | Bám nhận diện, đường dây kỹ thuật và thẻ liên hệ. Cách gọi hoặc Zalo chỉ hiện khi đã cấu hình. Bộ ảnh chụp biểu mẫu yêu cầu gọi lại; thông tin lấy mẫu đi kèm ca khi có dữ liệu phòng xét nghiệm. |
| [H27-XoaTaiKhoan](man-hinh/H27-XoaTaiKhoan.html) | [360](anh-app/H27-XoaTaiKhoan-360.png) · [390](anh-app/H27-XoaTaiKhoan-390.png) · [1280](anh-app/H27-XoaTaiKhoan-1280.png) | Bám biểu tượng và nút đỏ. Giữ ô mật khẩu để xác nhận thao tác xoá theo luồng hiện có. |

## Các màn ngoài bản HTML

Cửa hàng, sản phẩm, giỏ hàng, xác nhận đặt hàng, đổi mật khẩu, biểu mẫu ao và chi tiết cẩm nang dùng token Inter, thẻ hoặc nút chung. Các thao tác mua hàng, xác thực và nhật ký tiếp tục theo dữ liệu và luồng đang chạy.

## Kiểm tra theo design-review và ui-ux-pro-max

| Hạng mục | Kết quả |
| --- | --- |
| Nhận diện và phản hồi thao tác | So bố cục Kiểu H với HTML ở từng nhóm. Dùng logo đã có, biểu tượng Material, token chung, dấu chọn kèm màu và phản hồi nhấn Material. |
| Bố cục và vùng bấm | Kiểm thử danh sách cuộn, nút đáy, thanh bên và vùng an toàn. Thành phần bấm dùng kích thước tối thiểu 48 dp, nút chính 54 dp. Giữ nội dung chính trong khung có giới hạn chiều rộng. |
| Tương phản | Đo các cặp chữ theo độ chói sRGB. Thân trên nền đầu màn 12,48:1, chữ phụ 6,92:1, các nhãn trạng thái 4,86:1 trở lên. App dùng giao diện sáng. |
| Chữ lớn và chuyển động | Kiểm thử widget ở ×1,3, có máy nhỏ, điện thoại ngang, máy tính bảng và Windows mô phỏng. Cả 27 màn mở được ở 375×780 và 780×375 với chữ ×1,3 và giảm chuyển động. Màn phân tích và thư viện ảnh dùng cài đặt này. |
| Ngữ nghĩa và bàn phím | Rà văn bản thay thế ảnh, tên nút biểu tượng và tiêu đề. Gallery có nút chuyển ảnh và dừng tự chuyển. Giữ khả năng dán mã, gợi ý tự điền mật khẩu và lỗi ở ô xác thực. Kiểm thử có tình huống Ctrl+V trên Windows mô phỏng. |
| Phạm vi kiểm chứng trên thiết bị | Việc đọc tuần tự bằng TalkBack/Narrator, cỡ chữ cực đại ngoài yêu cầu ×1,3 và lấy nét khi bàn phím vật lý bật cần phiên kiểm thử thiết bị. |

## Kiểm thử và phạm vi

- Chữ thường trên nền sáng, màu nhấn và cặp chữ trên nút được đo theo độ chói sRGB. Màu HTML `#1BA89B` ở điểm cuối dải nút cho chữ trắng 2,95:1. Bản app dùng `#0F7E76` ở điểm cuối để đạt 4,92:1. Chữ “Khoẻ” dùng xanh ngọc đậm. Xanh ngọc sáng dành cho chi tiết có hỗ trợ bằng chữ. Nhãn Tốt dùng xanh đậm hơn để vượt 4,5:1 trên nền xanh nhạt.
- Bộ kiểm thử Flutter bao gồm bố cục nhỏ, ngang, máy tính bảng, máy tính và mô phỏng Windows ở chữ thường và 1,3. Ảnh demo dùng danh mục công khai và dữ liệu thử trong bộ chụp. Font Inter đọc từ gói app và đã kiểm tra các ký tự “Tôm Cá Khoẻ, ỗ ữ ặ ợ”. [Nguồn Inter và giấy phép](https://github.com/google/fonts/tree/main/ofl/inter).
- Dữ liệu trong ảnh lấy từ bộ test. Giao diện gắn với dữ liệu app và API hiện có. Trình đọc màn hình, thao tác camera và SMS trên điện thoại vật lý chưa được kiểm thử trong lần này.
- Điều hướng giữ thứ tự Trang chủ, Nước ao, Chẩn đoán, Thư viện, Cửa hàng. Khi Cửa hàng tắt bằng cấu hình máy chủ, app hiện bốn mục. Cỡ rộng dùng thanh bên trái. Năm nhãn thanh dưới nằm một dòng ở 360 và 390 dp với chữ thường và có thể xuống hai dòng ở ×1,3.
- Các tab Dinh dưỡng chia đều khi đủ chỗ và cuộn ngang khi chữ lớn hơn. Tab đang chọn hiển thị đủ nhãn.
- `flutter analyze` sạch. `flutter test` đạt 268/268. Bộ chụp đạt 5/5 bài, gồm 81 PNG và hai bài rà chữ lớn. [Nguồn và giấy phép ảnh](../../../app/tool/phuong_an/photos/NGUON-ANH.md).
