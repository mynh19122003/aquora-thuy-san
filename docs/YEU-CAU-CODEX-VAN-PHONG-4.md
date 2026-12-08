# Yêu cầu Codex: Văn phòng AI bản 4 (quota + đổi mô hình ở pantry, phòng đọc báo cáo)

Làm **sau** bản 3, trên đúng mã bản 3. Chỉ sửa `scripts/van-phong.html` và `scripts/van-phong.js`. Không đụng `app/`, `src/`, `public/`. Không thêm thư viện, không tải gì từ mạng. Mọi `POST` mới phải theo đúng quy tắc an toàn ở mục 3 của bản 3: chỉ nhận từ mạng riêng, chỉ nhận JSON, `Origin` phải trùng `Host`, thân tối đa 16 KB. Hiển thị mọi thứ bằng `textContent`.

## 1. Pantry: quota và mô hình của từng AI
Trên tường pantry đặt một "bảng menu" (kiểu menu quán cà phê), mỗi AI một dòng. Bấm vào thì mở bảng chi tiết.

### Quota (chỉ đọc, `GET /api/quota`)
- **Codex.**
  - Nguồn: dòng `rate_limits` cuối cùng trong file `~/.codex/sessions/**/rollout-*.jsonl` mới nhất. Chỉ đọc phần đuôi file, không đọc cả file lớn.
  - Hiện:
    - mức đã dùng của 2 cửa sổ: `primary` (5 giờ) và `secondary` (7 ngày);
    - thời gian còn lại đến lúc đặt lại;
    - thanh phần trăm, đổi màu xanh → vàng → đỏ ở mức 70% và 90%.
- **Antigravity 1 và 2.**
  - Tự tìm nguồn quota cục bộ: `~/.gemini/antigravity-cli/` (cli.log, jetski_state.pbtxt, log/), hoặc một lệnh chỉ đọc của `agy` nếu có.
  - Tìm được thì hiện như Codex.
  - Không tìm được thì hiện "Chưa đọc được quota" và ghi vào báo cáo đã tìm ở đâu.
  - **Không bịa số.**
- **Claude.**
  - Hiện "Xem bằng /usage trong Claude Code". Không có nguồn cục bộ thì không hiện số.
- Lưu kết quả 60 giây, không đọc file mỗi lần poll.

### Đổi mô hình
- Danh sách mô hình:
  - lấy bằng `codex debug models` (trường `slug`, `display_name`, `supported_reasoning_levels`) và `agy models`;
  - chạy bằng `execFile`, không qua shell, giới hạn 20 giây;
  - lưu lại 1 giờ; nút "Tải lại danh sách" để lấy mới.
- Mỗi AI có ô chọn **mô hình** và **mức suy nghĩ** (effort):
  - Codex dùng danh sách của Codex;
  - Antigravity 1 và 2 dùng danh sách của agy, chọn riêng cho từng con.
- Lưu bằng `POST /api/mo-hinh` vào `.phoi-hop/mo-hinh.json`:
  - dạng `{codex:{model,effort}, agy:{model,effort}, agy2:{model,effort}}`;
  - ghi theo kiểu nguyên tử;
  - chỉ nhận giá trị có trong danh sách đã lấy, sai thì trả 400.
- **Không** sửa `~/.codex/config.toml` hay `~/.gemini/...`. Claude đọc `.phoi-hop/mo-hinh.json` mỗi lần giao việc rồi truyền `-m`/`--model`, `--effort`.
- **Claude.** Chỉ hiện mô hình đang dùng (lấy từ `.phoi-hop/claude.json` trường `model` nếu có), kèm ghi chú "Đổi bằng /model trong Claude Code".
- Bàn của mỗi AI hiện thêm một nhãn nhỏ tên mô hình đang chọn.

## 2. Phòng đọc báo cáo (phòng mới, hoặc góc "Thư viện" cạnh phòng họp)
- `GET /api/bao-cao` liệt kê báo cáo, mới nhất trước:
  - `.phoi-hop/*.md`: báo cáo Codex `codex-*.md`, kiểm thử `kiem-thu-*.md`, tìm tài liệu `tim-*.md`;
  - `docs/nghien-cuu/*.md`;
  - `docs/YEU-CAU-*.md`.
- Mỗi mục có: tên dễ đọc, ai viết, việc gì, thời gian sửa, dung lượng.
- Lọc theo AI và theo loại. Có ô tìm theo chữ.
- `GET /api/bao-cao/<id>` trả nội dung file:
  - `id` là mã do server cấp từ danh sách, không nhận đường dẫn tự do;
  - chỉ đọc trong 3 vị trí trên, chặn `..` và đường dẫn tượng trưng (symlink);
  - tối đa 1 MB.
- Khung đọc hiển thị markdown đơn giản an toàn: tiêu đề, danh sách, bảng, đoạn mã, chữ đậm, link. Link chỉ mở được khi là `http(s)` hoặc file nội bộ trong danh sách. Không chèn HTML thô.
- Khung đọc trên điện thoại hiện toàn màn hình.
- Báo cáo mới (sửa trong 10 phút gần nhất) có chấm "mới". Trong phòng, AI vừa viết xong báo cáo đi tới kệ sách đặt một cuốn lên.

## Kiểm tra
- Chạy ở cổng phụ: `VAN_PHONG_PORT=3399`.
- Thử bằng curl:
  - quota trả JSON đúng;
  - mô hình hợp lệ → 200, mô hình lạ → 400;
  - Origin lạ → 403;
  - báo cáo có id lạ hoặc `..` → 404 hoặc 400.
- Sau khi thử, xoá `.phoi-hop/mo-hinh.json` thử, hoặc trả về giá trị mặc định đang dùng (Codex theo `~/.codex/config.toml`).
- Chụp ảnh 1440px và 390px: pantry đang mở bảng quota, và phòng đọc đang mở một báo cáo. Lưu vào `.phoi-hop/van-phong-4-*.png`.
- Không commit. Báo ngắn gọn: đã làm gì, quota Antigravity có đọc được không (nguồn nào), kết quả thử curl.
