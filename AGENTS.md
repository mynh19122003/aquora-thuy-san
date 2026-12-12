# Tôm Cá Khoẻ (aquora) — hướng dẫn cho AI (Codex, Antigravity…)

**Đọc `docs/BAN-GIAO.md` trước khi làm bất cứ việc gì.** File đó chứa toàn bộ kiến thức dự án: kiến trúc, AI, triển khai, kiểm thử, việc đang dở, bẫy đã gặp.

Quy tắc tóm tắt (chi tiết ở mục 0 của file bàn giao):

- Trả lời tiếng Việt, ngắn gọn; chỉ làm việc được giao.
- Không in hoặc commit bí mật: `.env`, `deploy/.env`, `app/android/key.properties`, `*.jks`, `*.keystore`, `deploy/rclone/`.
- **Test đạt** (`npm test`; `cd app && flutter analyze && flutter test`) thì commit và push `main`. Lời commit tiếng Việt, cuối ghi tên AI.
- Phải hỏi chủ dự án trước khi:
  - triển khai thật (Render hoặc VPS);
  - xoá dữ liệu;
  - cài hoặc tải thêm phần mềm;
  - tạo tài khoản dịch vụ ngoài.
- Chỉ `dart format -l 120` file mình sửa, không định dạng cả `lib`.
- Mac Intel 8 GB: không chạy máy ảo iOS và Android cùng lúc; không dùng iPhone 17 Pro.
- Giữ tương thích APK cũ: API mới không được bắt buộc trường mà app cũ không gửi.
- Mỗi việc có file bàn giao `.phoi-hop/ban-giao-<id>.md`, cập nhật sau từng bước; xong thì dòng đầu ghi `XONG`.
