# Yêu cầu Codex — Văn phòng AI v6 (Claude giao Bin, 08/12/2026)

Chỉ làm đúng các việc dưới. File: scripts/van-phong.js, scripts/van-phong.html (không cần thư viện mới).

## 1. Trạng thái thật, không còn "rảnh" sai (quan trọng nhất)
Hiện bàn Claude chỉ đọc `.phoi-hop/claude.json` (không ai ghi) nên luôn báo rảnh dù Claude đang làm.
Tự nhận biết từ máy:
- **Claude đang làm** nếu một trong các điều sau đúng:
  - file phiên Claude mới nhất `~/.claude/projects/-Users-mac-development-aquora/*.jsonl` sửa trong 3 phút gần đây;
  - có tiến trình `flutter drive` / `flutter test` / `flutter build` / `flutter analyze` / `npm test` / `node --test` đang chạy trong repo
    (lúc đó hiện việc cụ thể: "đang chạy test máy ảo Android", "đang build APK", "đang chạy test"...).
  - Giữ `claude.json` như nguồn phụ (nếu có `say` mới hơn thì ưu tiên câu đó).
- **Bin**: giữ cách hiện tại (codex exec / app Codex), thêm tên việc đang làm lấy từ file `.phoi-hop/yeu-cau-*.md` hoặc `docs/YEU-CAU-CODEX-*.md` mới nhất.
- **Mây**: tiến trình `agy` có `[TIM-TAI-LIEU]`.
- Tóm tắt trạng thái bằng hàm thuần, có test node (`test/van-phong.test.js` hoặc thêm vào file test hiện có) cho các trường hợp: phiên mới sửa → bận; có `flutter drive` → bận + nhãn đúng; không gì cả → rảnh.

## 2. Vai trò mới (theo CLAUDE.md)
- Claude: điều phối, báo cáo, **kiểm thử máy ảo**. Bin: code. Mây: tìm tài liệu.
- **Su thôi vai**: bỏ bàn Su khỏi mặt bằng (hoặc ghế trống mờ ghi "Su — đã nghỉ"), bỏ Su khỏi danh sách giao việc, quota, đổi model.
- Bàn Claude thêm khu "Phòng thử máy ảo": khi đang test máy ảo hiện biểu tượng điện thoại + nhãn (Android / iOS).

## 3. Nâng cấp giao diện
- Ai đang làm thì có hiệu ứng rõ (nhân vật gõ phím, đèn bàn sáng, bong bóng lời nói hiện việc đang làm + thời gian đã chạy). Ai rảnh thì mờ hơn.
- Sửa các lỗi còn sót: nhãn tên đè tên thật ở bàn Bin/Mây; mặt bằng trên điện thoại quá nhỏ (cho cuộn ngang hoặc xếp dọc).
- Dòng "Hoạt động gần đây": 10 sự kiện mới nhất (bắt đầu/xong việc, commit mới từ `git log -10`), tự cập nhật.
- Giữ nguyên các bảo vệ POST hiện có (Origin = Host, chỉ JSON, giới hạn 16 KB) và chế độ LAN.

## Cách làm
- Sau mỗi bước cập nhật `.phoi-hop/ban-giao-bin-van-phong-6.md`; xong thì dòng đầu ghi `XONG` + danh sách file đã sửa.
- Bin không mở được cổng trong sandbox: chỉ chạy `node --check` và `node --test` cho phần hàm thuần; Claude sẽ chạy thử trang thật.
- Không xoá file/dữ liệu.
