# Yêu cầu Codex: Văn phòng AI bản 3 (giao việc và duyệt đề xuất ngay trên web)

Chỉ sửa `scripts/van-phong.html` và `scripts/van-phong.js`. Không đụng `app/`, `src/`, `public/`. Không thêm thư viện ngoài, không tải gì từ mạng.
Giữ nguyên giao diện 5 phòng của bản 2. Chỉ thêm phần mới và làm mượt thêm.

## 1. Hộp "Giao việc mới"
- Nút nổi "+ Giao việc" (góc dưới phải). Bấm vào thì mở khung nhập gồm:
  - tiêu đề (bắt buộc, tối đa 120 ký tự),
  - mô tả (tối đa 2000 ký tự),
  - mức ưu tiên (gấp / bình thường / để sau),
- Gửi bằng `POST /api/viec`. Server ghi thêm một mục vào `.phoi-hop/hop-thu.json`. Đó là một mảng `{id, at, tieuDe, moTa, uuTien, trangThai:"mới"}`.
- Ghi file theo kiểu nguyên tử: ghi ra file tạm rồi đổi tên.
- Bảng "Hộp thư việc" liệt kê các việc và trạng thái của chúng:
  - mới: Claude chưa nhận;
  - đã nhận;
  - đang làm;
  - xong.
- Claude cập nhật trạng thái bằng cách sửa chính file `.phoi-hop/hop-thu.json`.
- Khi có việc mới, Claude trong văn phòng đi tới tấm bảng Kanban và hiện bong bóng "Có việc mới nè!".

## 2. Duyệt đề xuất tối ưu
- `GET /api/de-xuat` đọc bảng trong `docs/nghien-cuu/DANH-SACH.md`. Trả về mỗi dòng gồm: số, tên, màn/luồng, lợi ích, công sức, trạng thái, tên file.
- Thêm bảng "Đề xuất của Antigravity 2" ở dưới mặt bằng văn phòng:
  - mỗi đề xuất là một thẻ;
  - đề xuất "chờ duyệt" có nút **Duyệt** và **Bỏ**;
  - bấm vào thẻ thì xem nội dung file chi tiết (`GET /api/de-xuat/<số>`, hiển thị markdown đơn giản dưới dạng chữ, không chèn HTML thô).
- `POST /api/de-xuat/<số>` với body `{trangThai:"đã duyệt"|"bỏ"}`:
  - chỉ được sửa đúng ô trạng thái của đúng dòng đó;
  - chỉ cho đổi từ "chờ duyệt" sang "đã duyệt" hoặc "bỏ", không cho đặt giá trị nào khác;
  - giữ nguyên phần còn lại của file.

## 3. An toàn (bắt buộc)
- Mọi `POST` đều phải qua các kiểm tra sau:
  - vẫn qua kiểm tra mạng riêng như hiện có;
  - `content-type: application/json`;
  - header `Origin` (nếu có) phải trùng `Host` của chính server; không trùng thì trả 403 (chống trang web lạ gửi lệnh qua trình duyệt);
  - body tối đa 16 KB.
- Chỉ đọc/ghi `.phoi-hop/hop-thu.json` và `docs/nghien-cuu/DANH-SACH.md`.
- Đường dẫn file chi tiết chỉ lấy từ cột link của bảng. Phải nằm trong `docs/nghien-cuu/`, chặn `..`.
- Hiển thị mọi nội dung bằng `textContent`, không dùng `innerHTML` với dữ liệu người nhập.

## 4. Làm sinh động thêm
- Thêm thông báo nhỏ (toast) khi gửi việc hoặc duyệt thành công.
- Người bận có thanh tiến độ "đã làm X phút" trên bàn.
- Trên điện thoại (390px), hộp giao việc mở dạng tấm trượt từ dưới lên, dễ bấm.

## Kiểm tra
- Chạy server ở cổng phụ: `VAN_PHONG_PORT=3399 node scripts/van-phong.js`. Không đụng cổng 3300, vì người dùng đang xem ở đó.
- Thử bằng curl:
  - gửi việc → 200;
  - Origin lạ → 403;
  - sai content-type → 415 hoặc 400;
  - duyệt đề xuất → dòng trong `DANH-SACH.md` đổi đúng ô trạng thái;
  - đặt trạng thái lạ → 400;
  - đường dẫn có `..` → bị chặn.
- Sau khi thử, trả lại `DANH-SACH.md` đúng như cũ (`git diff` của file này phải rỗng) và xoá việc thử khỏi `hop-thu.json`.
- Chụp ảnh ở 1440px và 390px, lưu vào `.phoi-hop/van-phong-3-*.png`.
- Không commit. Báo ngắn gọn đã làm gì và kết quả các lần thử curl.

## Sửa theo ý người dùng (08/12/2026)
- Người dùng chỉ giao việc cho **Claude**; Claude tự chia cho các AI. Bỏ ô "gợi ý người làm" trong hộp giao việc. Hộp thư hiển thị thêm cột "Ai làm" do Claude điền (trường `nguoiLam` trong `hop-thu.json`, chỉ đọc trên web).
- Bảng đề xuất đổi tên thành **"Ý tưởng chờ duyệt"**. Chỉ hiện các dòng `chờ duyệt`; dòng đã duyệt/bỏ thu gọn vào mục "Đã xử lý". Không có gì chờ thì hiện "Chưa có ý tưởng nào cần duyệt".
