# Yêu cầu Bin (Codex): Văn phòng AI bản 5 (tên gọi, gọn gàng, tăng ca khi hết quota)

Làm sau bản 4, trên đúng mã bản 4. Chỉ sửa `scripts/van-phong.html` và `scripts/van-phong.js`. Giữ mọi quy tắc an toàn của bản 3 và bản 4.

## 1. Tên gọi
| Tên gọi (in to) | Tên thật (in nhỏ bên dưới) | Vai |
|---|---|---|
| Claude | Claude Code | Điều phối |
| Bin | Codex | Code |
| Su | Antigravity 1 | Kiểm thử |
| Mây | Antigravity 2 | Tìm tài liệu |

Dùng tên gọi ở mọi chỗ: bảng tên trên bàn, thẻ trạng thái, bong bóng nói, hộp thư ("Ai làm"), bảng quota/mô hình ở pantry và bộ lọc trong phòng đọc báo cáo. Gom tên vào một chỗ trong mã (một bảng `NGUOI` duy nhất) để sau này đổi dễ.

## 2. Bớt bừa, gọn lại
Người dùng thấy trang "hơi bừa". Rà lại toàn trang:
- **Phân cấp rõ.**
  - Trên cùng là mặt bằng văn phòng, hiện những gì đang diễn ra.
  - Dưới là một thanh tab: Hộp thư · Ý tưởng chờ duyệt · Báo cáo · Quota & mô hình.
  - Mỗi lúc chỉ hiện một tab.
  - Không chồng nhiều bảng lên nhau.
- **Mặt bằng.**
  - Bớt đồ trang trí trùng lặp (nhiều chậu cây, nhãn). Mỗi phòng tối đa 3 món decor.
  - Mỗi lúc tối đa 2 bong bóng nói. Ưu tiên người đang bận và việc mới.
  - Bong bóng tự ẩn sau 6 giây.
- **Một hệ khoảng cách và cỡ chữ thống nhất**, khai báo bằng biến CSS:
  - khoảng cách bội số 4px;
  - 3 cỡ chữ;
  - 2 độ đậm.
- **Thẻ trạng thái 4 AI.** Gộp thành một hàng gọn gồm avatar nhỏ, tên gọi, chấm trạng thái, việc đang làm (1 dòng, cắt bằng …) và thanh quota mini.
- **Điện thoại (390px).** Mặt bằng thu vừa khung, không cuộn ngang. Tab chuyển thành thanh dưới.
- **Chụp trước và sau** để so sánh.

## 3. Hết quota → "Văn phòng tăng ca"
- **Phát hiện.** Một AI bị coi là hết quota khi một trong hai điều sau đúng:
  - quota đọc được ở bản 4 đạt ≥ 100% ở bất kỳ cửa sổ nào;
  - file `.phoi-hop/het-quota-<id>.json` tồn tại, dạng `{"at":ms,"hoiPhuc":ms|null,"lyDo":"…"}`. Claude ghi file này khi thấy log báo giới hạn lượt dùng.
- Sắp hết (≥ 90%) thì hiện cảnh báo vàng "Sắp hết quota, đang viết bàn giao".
- **Khi có AI hết quota, văn phòng chuyển sang chế độ tăng ca:**
  - Ánh sáng tối như ca đêm, có dải băng "TĂNG CA" ở đầu trang.
  - AI hết quota ngồi gục ở bàn, có đồng hồ đếm ngược tới lúc hồi phục (nếu biết `hoiPhuc`/`resets_at`). Bên cạnh là một xấp giấy "Bàn giao". Bấm vào xấp giấy thì mở `.phoi-hop/ban-giao-<id>.md` trong phòng đọc báo cáo.
  - Các AI còn quota vẫn làm bình thường, có thêm cốc cà phê và đèn bàn.
  - Hết tăng ca thì AI vươn vai, cầm bản bàn giao lên đọc và hiện bong bóng "Đọc bàn giao, làm tiếp nè".
- **Phòng đọc báo cáo.** Thêm loại báo cáo "Bàn giao" (`.phoi-hop/ban-giao-*.md`), ghim lên đầu khi đang tăng ca.

## Kiểm tra
- Sandbox không mở được cổng mạng, nên kiểm bằng bộ xử lý HTTP của Node như các lần trước. Claude sẽ tự chạy curl thật sau.
- Giả lập hết quota bằng cách tạo `.phoi-hop/het-quota-codex.json`. Chụp ảnh chế độ tăng ca rồi xoá file giả lập.
- Chụp ảnh 1440px và 390px: trước, sau, và tăng ca. Lưu vào `.phoi-hop/van-phong-5-*.png`.
- Không commit. Báo ngắn gọn.
