# Yêu cầu Codex — Kho bệnh mở rộng + cải thiện AI chẩn đoán (Claude giao Bin, 08/12/2026)
Đọc CLAUDE.md trước. Chỉ làm đúng việc dưới. Không xoá dữ liệu.

## 1. Đưa 42 bệnh mới vào kho
- Nguồn: `docs/nghien-cuu/benh-thuy-san.md` (Mây), phần 2 có 42 khối JSON đúng khuôn `src/catalog.js` → mảng `diseases`.
- Thêm loài `"cua-bien": "Cua biển"` vào SPECIES và nhóm lớn mới `{ id: "cua", name: "Cua", subgroups: [{ id: "cua", name: "Cua", species: ["cua-bien"] }] }` vào GROUPS.
- `productIds`: chỉ dùng id sản phẩm đã có trong `products`; không có thì để mảng rỗng. Không thêm sản phẩm mới.
- **Không đưa nguồn tài liệu vào app/web** (chủ dự án không muốn hiện nguồn). Nguồn chỉ nằm trong file nghiên cứu.
- Kiểm tra app Flutter có danh sách loài/nhóm cứng không (grep "oc-huong", "ech" trong app/lib) — nếu có thì thêm cua-bien cho khớp (chọn loài khi chẩn đoán, thư viện bệnh lọc theo nhóm). Ảnh/biểu tượng nhóm Cua dùng icon có sẵn.
- Đảm bảo bản sửa bệnh trong admin (src/library.js ghép đè) vẫn chạy với bệnh mới.

## 2. Cải thiện AI chẩn đoán (src/ai.js)
- Danh mục gửi cho AI: thêm nhóm tác nhân, mức độ nguy hiểm và 1–2 nguyên nhân chính của mỗi bệnh (ngắn gọn, giữ prompt gọn).
- Loài đã chọn: gửi bệnh của loài đó trước; thêm bệnh của loài cùng nhóm lớn (vd cá biển khác) làm "ứng viên phụ" để AI không ép vào bệnh sai khi bệnh thật thuộc nhóm gần.
- Nhắc AI: chỉ kết luận bệnh khi dấu hiệu khớp; ảnh mờ/thiếu dữ kiện thì trả "unknown" kèm mẹo chụp ảnh; ưu tiên hỏi thêm thông tin ao (nhiệt độ, pH, mật độ, số ngày nuôi) khi độ tin cậy thấp.
- Chế độ demo/không có key vẫn chạy như cũ.
- Thêm/sửa test node: catalog không trùng id, mọi species hợp lệ, mọi productIds tồn tại, prompt cho `cua-bien` chỉ gồm bệnh cua + ứng viên phụ cùng nhóm, schema enum chứa đủ id.

## Cách làm
- Bin chạy được `node --test` / `npm test` (không cần cổng). Flutter để Claude chạy.
- Chỉ `dart format` file Dart đã sửa.
- Cập nhật `.phoi-hop/ban-giao-bin-kho-benh.md` sau mỗi bước; xong dòng đầu ghi `XONG` + file đã sửa + số test.
