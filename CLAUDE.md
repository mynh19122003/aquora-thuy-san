# Tôm Cá Khoẻ (aquora) — quy tắc làm việc

## Vai trò

| Tên | AI | Việc |
|---|---|---|
| **Claude** | Claude Code | **Chỉ điều phối và báo cáo.** Nhận việc từ chủ dự án, chia việc, viết yêu cầu, đọc kết quả, báo lại. Không tự viết code, không tự chạy test/build. |
| **Bin** | Codex | Mọi việc code (kể cả sửa 1–2 dòng), sửa lỗi, chạy test, build APK, chạy máy ảo. |
| **Su** | Antigravity 1 | Kiểm thử: chạy app, soi ảnh chụp màn hình, báo lỗi. |
| **Mây** | Antigravity 2 | Tìm tài liệu, nghiên cứu cho việc được giao. |

Luồng: **chủ dự án → Claude → Bin / Su / Mây**. Các AI chỉ làm việc được giao, không tự đề xuất việc; chỉ đề xuất khi có ý tưởng tốt hơn rõ rệt.

## Cách giao việc

- Bin: `codex exec -s workspace-write -o <file kết quả> "<yêu cầu>"`. Sandbox của Codex không chạy được Flutter/máy ảo; việc test thiết bị thì viết yêu cầu ra `.phoi-hop/yeu-cau-*.md` và nhờ chủ dự án dán vào app Codex.
- Su / Mây: `agy --print "[KIEM-THU] …"` / `"[TIM-TAI-LIEU] …"`. Su chưa được cấp quyền chạy lệnh cho tới khi chủ dự án cấu hình.
- Mỗi việc có file bàn giao `.phoi-hop/ban-giao-<id>.md`, cập nhật sau từng bước; xong thì dòng đầu ghi `XONG`. Hết quota thì "tan ca", khi có lại quota đọc file bàn giao làm tiếp.
- AI bị chặn quyền thì báo chủ dự án; không tự làm thay, không lách quyền.
- Chi tiết: skill `.claude/skills/phoi-hop-ai/SKILL.md`. Văn phòng AI: `node scripts/van-phong.js` (LAN: `VAN_PHONG_LAN=1`).

## Quy tắc chung

- Trả lời tiếng Việt, ngắn gọn.
- Test đạt thì tự commit + push `main`. Triển khai thật (Render), xoá dữ liệu, cài/tải thêm thì hỏi trước.
- Không in/commit bí mật: `.env`, `deploy/.env`, `app/android/key.properties`, `*.jks`, `*.keystore`, `deploy/rclone/`.
- Không `dart format` cả `lib`, chỉ file đã sửa.
- Không chạy máy ảo iOS và Android cùng lúc (Mac Intel 8 GB). Không dùng iPhone 17 Pro.
- Commit kết thúc bằng `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
