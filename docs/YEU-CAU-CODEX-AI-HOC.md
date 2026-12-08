# Yêu cầu Codex — AI học từ cuộc trò chuyện + nút chat nổi (Claude giao Bin)

> **Làm SAU buổi demo 09/12/2026.** Chủ dự án đã chốt ngày 08/12: làm cả 3 phần + nút chat nổi.
> Đọc CLAUDE.md trước. Chỉ làm đúng việc dưới. Không xoá dữ liệu. Cập nhật `.phoi-hop/ban-giao-bin-ai-hoc.md` sau mỗi bước.

Hiện có: màn `AiChatScreen` (app/lib/ui/chat_screen.dart, mở từ nút "Hỏi AI" trang chủ), `POST /api/chat/ai` (src/routes/chat.js),
lịch sử chat lưu trên máy chủ, admin xem ở `GET /api/admin/ai-chats`. AI là Gemini — không huấn luyện lại model; "học" = lưu kinh nghiệm rồi đưa lại vào ngữ cảnh.

## 0. Nút chat nổi
- Nút tròn nổi (FloatingActionButton, biểu tượng chat + chữ "Hỏi AI") ở các tab chính, mở `AiChatScreen`. Không che nút hành động dưới cùng (BottomActionBar) — tự né.
- Trong màn kết quả chẩn đoán: nút "Hỏi tiếp AI về ca này" mở chat có sẵn ngữ cảnh ca (loài, bệnh nghi ngờ, độ tin cậy).

## 1. Nhớ từng người (trí nhớ cá nhân)
- Khi người dùng đã đăng nhập: ngữ cảnh chat gồm tóm tắt ao đang nuôi (loài, ngày thả, mật độ), 3–5 ca chẩn đoán gần nhất (ngày, bệnh, độ tin cậy, kết quả xét nghiệm nếu có) và 5 lượt chat gần nhất.
- Giới hạn độ dài ngữ cảnh; chỉ dữ liệu của chính người đó.
- Màn chat có dòng nhỏ "AI nhớ ao và các lần chẩn đoán của bạn" + nút tắt trong Tài khoản.

## 2. Chấm điểm câu trả lời
- Mỗi câu trả lời AI có 👍 / 👎 (👎 cho chọn lý do: sai, chưa rõ, không áp dụng được + ô ghi thêm).
- API lưu đánh giá kèm câu hỏi/câu trả lời. Trang quản trị: danh sách câu bị 👎 để chuyên gia sửa.

## 3. Kho kinh nghiệm chung (chuyên gia duyệt)
- Chuyên gia/admin sửa hoặc duyệt một câu trả lời → lưu thành mục "kinh nghiệm" (câu hỏi mẫu, câu trả lời chuẩn, loài, thẻ bệnh).
- Khi chat: tìm 3–5 mục kinh nghiệm liên quan (cùng loài, trùng từ khoá/bệnh) và đưa vào ngữ cảnh, ưu tiên hơn kiến thức chung.
- CHỈ mục đã được chuyên gia duyệt mới vào kho — không tự học từ người dùng.
- Trang quản trị: thêm/sửa/ẩn mục kinh nghiệm.

## 4. Đồng ý và quyền riêng tư
- Lần đầu mở chat: thông báo ngắn "Cuộc trò chuyện được lưu để cải thiện câu trả lời; chuyên gia có thể xem" + đồng ý. Cập nhật chính sách quyền riêng tư (public/chinh-sach-rieng-tu.html).
- Không gửi số điện thoại/tên người dùng vào prompt AI.

## Test
- Node: ngữ cảnh cá nhân chỉ chứa dữ liệu của đúng người; mục chưa duyệt không vào ngữ cảnh; 👍/👎 lưu đúng; quyền admin cho API quản trị.
- Flutter widget test: nút nổi mở chat; 👍/👎 gửi đúng; nút "Hỏi tiếp AI" truyền ngữ cảnh ca.
- Bin không chạy được Flutter trong sandbox → Claude chạy analyze/test/máy ảo.
