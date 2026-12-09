# Yêu cầu Bin — Nhập 50 bệnh bổ sung (Mây) vào kho (gấp, cho buổi gặp 10/12)
Đọc CLAUDE.md. Chỉ làm đúng việc này. Cập nhật `.phoi-hop/ban-giao-bin-kho-benh-2.md` sau mỗi bước; xong dòng đầu ghi XONG.
- Nguồn: docs/nghien-cuu/benh-thuy-san-bo-sung.md (50 khối JSON đúng khuôn src/catalog.js). Thêm vào src/catalog.js, không sửa/xoá 54 bệnh cũ.
- Loài mới (tom-cang-xanh, ca-loc, ca-tre, ca-me, ca-dieu-hong, ca-keo, luon, ngheu-so): thêm vào SPECIES/GROUPS phía máy chủ và mọi chỗ app liệt kê loài/nhóm (models.dart, màn chọn loài khi chẩn đoán, bộ lọc thư viện, prompt AI trong src/ai.js nếu liệt kê loài), tên tiếng Việt có dấu.
- productIds: chỉ trỏ tới sản phẩm đã có; không bịa sản phẩm.
- Kiểm tra: id không trùng, mọi species/group tham chiếu đều tồn tại. Cập nhật test node/widget/integration nếu đang đếm số bệnh hoặc liệt kê loài (ghi lý do).
- Không đụng các file điều hướng (shell.dart, …) — Claude đang kiểm thử phần đó.
- Chỉ `dart format` file đã sửa (nếu lỗi VM thì bỏ qua, Claude chạy).
