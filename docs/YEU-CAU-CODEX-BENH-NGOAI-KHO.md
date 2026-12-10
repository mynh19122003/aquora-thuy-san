# Yêu cầu Bin — Chẩn đoán: dò kho trước, chưa có thì AI tự nhận định (chủ dự án yêu cầu 10/12)
Đọc CLAUDE.md. Chỉ làm đúng việc này. Cập nhật `.phoi-hop/ban-giao-bin-benh-ngoai-kho.md`; xong dòng đầu XONG.

Hiện tại: AI so ảnh/mô tả với danh mục ứng viên → trả disease_id; app lấy phác đồ từ kho. Không khớp bệnh nào → "unknown" + mẹo chụp lại.
Chủ dự án muốn: khớp kho → trả dữ liệu kho như hiện tại (giữ nguyên). KHÔNG khớp kho nhưng ảnh/mô tả có dấu hiệu bệnh rõ → AI tự nhận định rồi trả kết quả.

Làm:
1. Schema chẩn đoán (src/ai.js) thêm trường tuỳ chọn `outside_catalog` (chỉ điền khi disease_id = "unknown" và có dấu hiệu bệnh rõ): { name (tên bệnh nghi ngờ, tiếng Việt), agent (tác nhân nghi ngờ), signs[] (dấu hiệu thấy được), actions[] (2–4 việc nên làm ngay, hướng chung: quản lý nước, cách ly, giảm ăn, gọi chuyên gia — KHÔNG tên thuốc, KHÔNG liều, KHÔNG chất cấm), confidence }. Không dùng enum dài. Cập nhật prompt cho rõ quy tắc. Không làm prompt dài thêm đáng kể (giữ ≤ ~30k ký tự).
2. routes/cases.js + kết quả trả app: nếu có outside_catalog → trả kèm, đánh dấu rõ "Chưa có trong thư viện — nhận định tham khảo của AI, cần chuyên gia xác nhận". Gắn nút Liên hệ chuyên gia/gửi mẫu như ca unknown hiện nay.
3. App (diagnosis_result_screen.dart): hiển thị khối nhận định ngoài kho (tên, dấu hiệu, việc nên làm, nhãn cảnh báo) khi có; ca khớp kho và ca unknown không có outside_catalog giữ nguyên giao diện.
4. Kho tự học: lưu các ca outside_catalog để quản trị viên xem (trang admin: danh sách "Bệnh AI gợi ý ngoài thư viện", gom theo tên, số ca, mở ca gốc). Chuyên gia dùng để bổ sung bệnh vào kho qua chức năng thêm bệnh sẵn có. Không tự thêm vào kho.
5. App cũ không biết trường mới → không lỗi (trường thêm, không đổi trường cũ).
6. Test node + widget cho: khớp kho (không đổi), unknown có outside_catalog (hiện khối + nhãn), unknown không có (như cũ), admin liệt kê ca ngoài kho. Không sửa integration test trừ khi bắt buộc.
Chỉ format file đã sửa.
