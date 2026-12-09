# Yêu cầu Bin — Nhập bệnh đợt 3 vào kho
Đọc CLAUDE.md. Chỉ làm đúng việc này. Cập nhật `.phoi-hop/ban-giao-bin-kho-benh-3.md` sau mỗi bước; xong dòng đầu ghi XONG.
- Nguồn: docs/nghien-cuu/benh-thuy-san-dot-3-may.md (50 bệnh, Mây) và docs/nghien-cuu/benh-thuy-san-dot-3-claude.md (25 bệnh, Claude). Khối JSON đúng khuôn src/catalog.js; trường `sources` (nếu có) giữ lại nếu catalog hỗ trợ, không thì bỏ.
- LỌC TRÙNG: giữa 2 file và với kho hiện có (104 bệnh) — trùng theo id HOẶC cùng bệnh trên cùng loài (vd tôm hùm: đỏ thân, bệnh sữa, đen mang có ở cả 2 file → giữ bản Mây, bổ sung dấu hiệu/nguồn từ bản Claude nếu hữu ích). Ghi danh sách bệnh đã gộp vào file bàn giao.
- Loài mới (từ 2 file, vd tom-hum, ca-chim-vay-vang, hau, tu-hai, ba-ba và loài Mây đề xuất): thêm SPECIES/GROUPS máy chủ và mọi chỗ app liệt kê loài/nhóm, màn chọn loài chẩn đoán, bộ lọc thư viện, prompt AI. Tên tiếng Việt có dấu. Nhóm hợp lý (vd Nhuyễn thể hai mảnh vỏ: nghêu/sò/hàu/tu hài; Bò sát: ba ba).
- productIds chỉ trỏ tới sản phẩm đã có.
- Kiểm tra: id không trùng, mọi tham chiếu hợp lệ; cập nhật test nếu đếm số bệnh/loài.
- Không sửa shell.dart và phần điều hướng. Chỉ format file đã sửa.
