# Yêu cầu Bin — Ảnh cũ trả kết quả cũ (chủ dự án yêu cầu 10/12)
Đọc CLAUDE.md. Chỉ làm đúng việc này. Cập nhật `.phoi-hop/ban-giao-bin-nho-ket-qua.md`; xong dòng đầu XONG.
Vấn đề thật: gửi cùng 1 ảnh tôm sú lên production 2 lần → lần 1 "đốm đen" 85%, lần 2 "đốm trắng" 80%. Mỗi lần gọi AI tốn 38–42 giây và một lượt free.
Làm (máy chủ, src/routes/cases.js + store):
- Tính dấu vân tay ca chẩn đoán: SHA-256 của nội dung từng ảnh (sắp xếp, ghép) + mã loài. Ca chỉ có mô tả (không ảnh): SHA-256 của mô tả đã chuẩn hoá (chữ thường, bỏ khoảng trắng thừa) + mã loài.
- Trước khi gọi AI: tìm kết quả AI đã lưu theo dấu vân tay. Có và còn hợp lệ → dùng lại kết quả AI cũ (không gọi AI), vẫn tạo ca mới cho người gửi như bình thường (người dùng thấy ca trong lịch sử của mình), log ghi "dùng lại kết quả đã có". Không có → gọi AI như hiện tại rồi lưu kết quả theo dấu vân tay.
- Không dùng lại khi: kết quả cũ là lỗi/unknown do ảnh kém; mã bệnh cũ không còn trong kho; prompt chẩn đoán đổi phiên bản (PROMPT_VERSION.diagnose); quá 90 ngày. Ca đã được chuyên gia sửa/xác nhận kết quả thì ưu tiên kết quả chuyên gia.
- Không lưu ảnh thêm lần nữa chỉ để làm khoá; chỉ lưu hash. Không đổi format phản hồi cho app (app cũ vẫn chạy). Có thể thêm trường `reused: true` nếu hữu ích.
- Lưu ý code đang có `clientRef` (gửi lại từ hàng chờ) — giữ nguyên, không xung đột.
- Có thể đang có thay đổi của việc "bệnh ngoài kho" (docs/YEU-CAU-CODEX-BENH-NGOAI-KHO.md) trong working tree — giữ nguyên, làm tương thích (dùng lại cả outside_catalog nếu có).
- Test node: cùng ảnh + loài lần 2 không gọi AI và trả cùng kết quả; khác ảnh → gọi AI; khác loài → gọi AI; mã bệnh cũ bị xoá khỏi kho → gọi lại AI; đổi PROMPT_VERSION → gọi lại.
Chỉ format file đã sửa.
