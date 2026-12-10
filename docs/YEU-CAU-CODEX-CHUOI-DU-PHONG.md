# Yêu cầu Bin — Chuỗi AI dự phòng (chủ dự án duyệt 10/12)
Đọc CLAUDE.md. Chỉ làm đúng việc này. Cập nhật `.phoi-hop/ban-giao-bin-chuoi-du-phong.md`; xong dòng đầu XONG.
Đọc docs/nghien-cuu/ai-free-du-phong.md (Mây tra model Gemini free + Cloudflare Workers AI) để chọn tên model.
Làm (src/ai.js, giữ tương thích các thay đổi đang có: bệnh ngoài kho, nhớ kết quả, xử lý 504):
1. Chuỗi Gemini cấu hình bằng env `GEMINI_MODELS` (danh sách phân tách dấu phẩy, thứ tự ưu tiên). Mặc định = chuỗi 3 model free Mây đề xuất. Giữ tương thích GEMINI_MODEL/GEMINI_FALLBACK_MODEL cũ (nếu có thì đưa lên đầu chuỗi).
2. Mỗi model: 429 → sang model kế ngay; 503/502/504/timeout/lỗi mạng → thử lại tối đa 1 lần rồi sang model kế; 400 do schema/đầu vào → ném ngay (không phí lượt). Nhớ tạm model vừa 429/quá tải trong vài phút (circuit breaker đơn giản trong bộ nhớ) để lượt sau bỏ qua, đỡ mất thời gian.
3. Cuối chuỗi: Cloudflare Workers AI vision (chỉ bật khi có env `CF_ACCOUNT_ID` và `CF_AI_TOKEN`; model qua env `CF_AI_MODEL`, mặc định theo đề xuất của Mây). Gọi REST API của Workers AI, yêu cầu trả JSON; nếu model không hỗ trợ JSON schema thì yêu cầu JSON trong prompt và kiểm tra/chuẩn hoá kết quả bằng cùng bộ chuẩn hoá hiện có (mã bệnh lạ → unknown…). Prompt cho Workers AI có thể rút gọn hơn nếu model giới hạn ngữ cảnh. Không bật → bỏ qua bước này.
4. Ngân sách tổng thời gian giữ ~85 giây như hiện tại; hết giờ thì trả lỗi thân thiện như cũ.
5. Ghi provider/model thực tế đã trả lời vào log ca (đã có META) để quản trị biết lượt nào chạy bằng dự phòng. Log console ngắn gọn khi chuyển model.
6. Áp dụng cho chẩn đoán, nước ao, dinh dưỡng, chat (chat/text có thể dùng model text của Workers AI nếu hợp lý).
7. Cập nhật docs/HUONG-DAN-GEMINI-CLOUDFLARE.md (hoặc tạo mục mới) hướng dẫn chủ dự án thêm env trên Render: GEMINI_MODELS, CF_ACCOUNT_ID, CF_AI_TOKEN (quyền Workers AI), CF_AI_MODEL. KHÔNG ghi giá trị bí mật.
8. Test node (mock): 429 model 1 → model 2; 503 hai lần → model kế; tất cả Gemini lỗi + có CF → Workers AI; không có CF → lỗi thân thiện; 400 → ném ngay; circuit breaker bỏ qua model vừa lỗi.
Chỉ format file đã sửa.
