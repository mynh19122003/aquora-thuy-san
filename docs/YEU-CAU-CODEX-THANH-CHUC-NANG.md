# Yêu cầu Bin — Thanh chức năng luôn hiện ở mọi màn (gấp, cho buổi gặp nông dân 10/12)

Đọc CLAUDE.md trước. Chỉ làm đúng việc này. Cập nhật `.phoi-hop/ban-giao-bin-thanh-chuc-nang.md` sau mỗi bước; xong dòng đầu ghi XONG.

Khách (chị Mai) muốn: vào bất kỳ chức năng nào cũng luôn thấy thanh công cụ (Trang chủ, Nước ao, Chẩn đoán, Thư viện, Tài khoản…) để tiện ra vào.
Hiện tại (app/lib/ui/shell.dart): NavigationRail (màn rộng/Windows) và HNavigationBar (điện thoại) chỉ có ở màn gốc của tab; các màn con mở bằng Navigator.push (≈33 chỗ: chi tiết bệnh, kết quả chẩn đoán, nhật ký ao, chat AI…) che mất thanh.

Yêu cầu:
- Màn con của mỗi tab hiển thị bên trong vùng nội dung, thanh chức năng (rail trên Windows/tablet, thanh dưới trên điện thoại) luôn hiện.
- Bấm một mục trên thanh: chuyển tab; bấm lại tab đang đứng thì về màn gốc của tab đó. Nút Back Android: lùi trong tab trước, ở màn gốc thì hành vi như cũ.
- Hộp thoại, bottom sheet, màn chụp ảnh/camera, màn OTP/đăng nhập, màn chào: giữ như cũ (toàn màn hình) nếu hợp lý.
- Nút chat nổi "Hỏi AI" vừa làm: vẫn hiện đúng, không che thanh.
- Giữ nguyên Key và hành vi các integration test (app/integration_test/app_flow_test.dart) và widget test; sửa test nếu bắt buộc, ghi rõ lý do.
- Chỉ `dart format` file đã sửa. Claude sẽ chạy flutter analyze/test và máy ảo.
