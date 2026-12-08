---
name: phoi-hop-ai
description: Điều phối Codex CLI và Antigravity (agy) làm việc cùng Claude Code trong dự án Tôm Cá Khoẻ — giao việc lớn cho Codex, nhờ agy review chéo, Claude kiểm tra rồi commit. Dùng khi người dùng bảo "giao cho Codex", "để Codex làm", "nhờ agy/antigravity review", "cho 3 AI làm việc với nhau".
---

# Phối hợp Claude Code + Codex + Antigravity

Vai trò:
- **Claude Code** (phiên hiện tại): viết yêu cầu, giao việc, kiểm tra (test, ảnh chụp), quyết định commit/push.
- **Codex** (`codex exec`): làm phần sửa mã lớn theo file yêu cầu trong `docs/YEU-CAU-CODEX-*.md`.
- **Antigravity** (`agy --print`, model Gemini): review chéo diff, hoặc làm một việc độc lập thứ hai trong worktree riêng.

Cả hai đã đăng nhập sẵn trên máy (Codex bằng ChatGPT, agy bằng tài khoản Google). Máy không có `timeout`,
dùng `perl -e 'alarm N; exec @ARGV'` để giới hạn thời gian.

## Giao việc cho Codex

**Trước khi giao:** kiểm tra người dùng có đang mở Codex tương tác không
(`pgrep -fl codex | grep -v "app-server\|code-mode-host\|exec"`). Nếu có, và `git status` đang có thay đổi chưa commit, thì
**không** chạy thêm `codex exec` trên cùng repo (hai bên sẽ ghi đè file). Hỏi người dùng hoặc dùng worktree riêng.

Chạy nền (Bash `run_in_background: true`), không đợi tay:

```bash
cd /Users/mac/development/aquora && codex exec -s workspace-write \
  -c sandbox_workspace_write.network_access=true \
  -o <scratchpad>/codex-<viec>.md \
  "Đọc và làm đúng docs/YEU-CAU-CODEX-<VIEC>.md. Không commit, không push. Xong thì tóm tắt đã sửa gì, đã chạy kiểm tra gì, còn gì chưa làm." \
  </dev/null > <scratchpad>/codex-<viec>.log 2>&1
```

- `network_access=true` chỉ bật khi việc cần tải tài liệu/ảnh từ mạng; còn lại bỏ đi.
- Góp ý tiếp cho đúng phiên đó: `codex exec resume --last "…"` (cùng thư mục).
- Codex **không commit**; Claude đọc `git diff`, chạy test, rồi mới commit + push (theo quy tắc tự push khi test đạt).

## Review chéo bằng Antigravity

```bash
cd /Users/mac/development/aquora && git diff > <scratchpad>/diff.patch && perl -e 'alarm 600; exec @ARGV' \
  agy --print "Review bản vá trong <scratchpad>/diff.patch cho dự án Flutter + Node này. Chỉ liệt kê lỗi thật (sai logic, vỡ giao diện khi chữ to, ảnh thiếu semanticLabel, thiếu nguồn ảnh, lộ bí mật), mỗi lỗi: file:dòng, vấn đề, cách sửa. Không sửa file." </dev/null
```

Claude tự kiểm chứng từng góp ý của agy trước khi chuyển cho Codex sửa — không chuyển nguyên văn.

## Làm song song

Hai công cụ cùng sửa mã thì mỗi bên một worktree (`git worktree add ../aquora-agy -b agy/<viec>`), không bao giờ
để hai bên sửa cùng file. Claude gộp và chạy test chung.

## Quy tắc chung (áp cho cả Codex và agy)

- Không đọc/in/commit `.env`, `deploy/.env`, `app/android/key.properties`, `*.jks`, `*.keystore`, `deploy/rclone/`.
- Không chạy `dart format` cho cả `lib`; không sửa `docs/CAI-DAT-MAC.md`.
- Không triển khai thật (Render, VPS), không xoá dữ liệu.
- Không chạy giả lập iOS và Android cùng lúc (Mac Intel 8 GB).
- Báo lại cho người dùng bằng tiếng Việt: ai làm gì, kết quả kiểm tra, đã commit gì.
