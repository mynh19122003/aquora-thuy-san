---
name: phoi-hop-ai
description: Phân công các AI trong dự án Tôm Cá Khoẻ — Codex viết mã, Antigravity 2 tìm tài liệu cho việc được giao, Claude Code giao việc và điều phối, Antigravity (agy) kiểm thử và báo lỗi về Claude; Claude phân tích, báo người dùng rồi giao tiếp. Dùng khi người dùng bảo "giao cho Codex", "để Codex làm", "nhờ agy/antigravity kiểm thử", "cho 3 AI làm việc với nhau", hoặc có việc mới cần làm theo quy trình này.
---

# Phân công Claude Code + Codex + Antigravity

Người dùng chốt phân công ngày 08/12/2026 (thêm Antigravity 2 tìm tài liệu cùng ngày; việc test iOS/Android giao Antigravity 1, không có Antigravity 3):

| AI | Vai | Làm | Không làm |
| --- | --- | --- | --- |
| **Codex** (`codex exec`, hoặc Codex người dùng đang mở) | Thợ code | Viết/sửa mã theo file yêu cầu, dùng tài liệu Antigravity 2 đã tìm (tự tra cứu thêm khi cần gấp) | Không commit, không push, không tự đổi phạm vi |
| **Claude Code** (phiên này) | Giao việc + điều phối | Viết yêu cầu (`docs/YEU-CAU-CODEX-*.md`), giao cho Codex, giao kiểm thử cho agy, phân tích lỗi, báo người dùng, commit/push khi đạt | Không tự viết phần việc lớn đã giao cho Codex |
| **Antigravity 1** (`agy --print [KIEM-THU] …`) | Kiểm thử | Chạy analyze/test, chụp màn hình, thử theo tiêu chí trong file yêu cầu, rà diff; **test toàn app trên máy ảo iOS rồi Android** (hoặc điện thoại thật) theo `docs/YEU-CAU-KIEM-THU-THIET-BI.md`; **báo lỗi về Claude** | Không sửa mã; không bật iOS và Android cùng lúc; không chạy với máy chủ thật |
| **Antigravity 2** (`agy --print [TIM-TAI-LIEU] …`) | Tìm tài liệu | Làm việc Claude giao: tra tài liệu kỹ thuật, cách làm tối ưu (luồng, giao diện, tốc độ, dùng ngoài ao), ảnh có giấy phép; ghi tài liệu vào `docs/nghien-cuu/` để Codex dùng. Không tự đề xuất việc mới, chỉ ghi đề xuất khi thấy cách tốt hơn rõ rệt cho việc đang làm | Không sửa mã, chỉ ghi vào `docs/nghien-cuu/` và `.phoi-hop/` |

Cả hai đã đăng nhập sẵn (Codex bằng ChatGPT, agy bằng tài khoản Google). Máy không có `timeout`, dùng
`perl -e 'alarm N; exec @ARGV'` để giới hạn thời gian. Báo cáo trung gian để ở `.phoi-hop/` (đã gitignore).

## Tên gọi (người dùng đặt 08/12/2026, kiểu tên người gen Z)

| Tên gọi | Là | Gợi ý |
|---|---|---|
| **Bin** | Codex | "binary", dân code |
| ~~Su~~ | Antigravity 1 | thôi vai từ 08/12/2026 — Claude tự kiểm thử trên máy ảo |
| **Mây** | Antigravity 2 | lên mạng "đám mây" tra tài liệu |
| **Claude** | Claude Code | điều phối |

Người dùng có thể gọi bằng tên này ("giao cho Bin", "Su test xong chưa?", "nhờ Mây tìm"). Trang văn phòng hiện tên gọi, tên thật nhỏ bên dưới.

## Quy trình một việc

1. **Claude giao việc:**
   - Viết `docs/YEU-CAU-CODEX-<VIEC>.md`, gồm: hiện trạng đã kiểm tra trong mã, việc cần làm, ràng buộc, tiêu chí kiểm tra.
   - Giao cho Codex (mục bên dưới).
2. **Codex code + tìm tài liệu:**
   - Làm xong thì tóm tắt: đã sửa gì, nguồn tài liệu/ảnh, đã tự chạy kiểm tra gì.
3. **Antigravity kiểm thử:**
   - Claude giao agy kiểm thử theo tiêu chí của file yêu cầu.
   - agy ghi báo cáo lỗi vào `.phoi-hop/kiem-thu-<viec>.md`.
4. **Claude phân tích:**
   - Đọc báo cáo của agy và tự kiểm chứng từng lỗi: mở mã, chạy lại test hoặc ảnh chụp.
   - Loại lỗi báo nhầm. Xếp phần còn lại theo mức nặng.
   - Không chuyển nguyên văn lời agy.
5. **Claude báo người dùng:**
   - Ngắn gọn bằng tiếng Việt: lỗi thật nào, ở đâu, nặng hay nhẹ, sẽ giao ai sửa.
   - Gửi ảnh chụp liên quan bằng SendUserFile.
6. **Claude điều phối tiếp:**
   - **Còn lỗi:** viết yêu cầu sửa (`codex exec resume --last` hoặc file yêu cầu mới), giao Codex. Codex xong thì quay lại bước 3.
   - **Đạt:** Claude chạy kiểm tra cuối, commit + push, báo người dùng kèm ảnh.
   - **Dừng lại hỏi người dùng:**
     - việc cần triển khai thật, xoá dữ liệu, tải/cài thêm phần mềm;
     - lỗi buộc phải đổi phạm vi hoặc thiết kế;
     - sau 3 vòng sửa mà vẫn chưa đạt.

## Bàn giao khi hết quota (người dùng chốt 08/12/2026)

AI không tự biết lúc nào hết quota, nên **mọi lời giao việc** (Bin, Mây) phải kèm câu:

> Sau mỗi bước xong, cập nhật `.phoi-hop/ban-giao-<id>.md` (id: codex / agy / agy2): việc gì, đã xong bước nào, file đã sửa,
> bước tiếp theo cụ thể, lệnh kiểm tra cần chạy lại, điều còn nghi ngờ. Ghi đè file, giữ ngắn gọn (≤ 60 dòng).

- **Trước khi giao:** đọc quota (trang văn phòng `/api/quota`, hoặc `rate_limits` trong phiên Codex mới nhất).
  - Từ 90% trở lên: giao việc nhỏ, hoặc chờ đến lúc hồi phục.
- **Khi log báo hết lượt dùng** (rate limit, quota, 429, "usage limit"):
  - Claude ghi `.phoi-hop/het-quota-<id>.json` `{"at":ms,"hoiPhuc":ms|null,"lyDo":"…"}`. Trên văn phòng AI đó "tan ca" (về nhà, để lại bàn giao).
  - Claude báo người dùng giờ hồi phục.
  - Việc gấp thì chuyển sang AI còn quota, kèm file bàn giao.
- **Khi hồi phục:**
  - Xoá `het-quota-<id>.json`.
  - Giao lại bằng câu: "Đọc .phoi-hop/ban-giao-<id>.md rồi làm tiếp từ bước tiếp theo." Với Codex thì dùng `codex exec resume --last` nếu cùng phiên.
- Việc xong hẳn thì ghi dòng đầu file bàn giao là `XONG`.

## Giao việc cho Codex

**Trước khi giao:**
- Kiểm tra người dùng có đang mở Codex tương tác không: `pgrep -fl codex | grep -v "app-server\|code-mode-host\|exec"`.
- Nếu có, và `git status` đang có thay đổi chưa commit, thì **không** chạy thêm `codex exec` trên cùng repo (hai bên sẽ
  ghi đè file). Báo người dùng dán yêu cầu vào Codex họ đang mở, hoặc dùng worktree riêng.

Chạy nền (Bash `run_in_background: true`):

```bash
cd /Users/mac/development/aquora && codex exec -s workspace-write \
  -c sandbox_workspace_write.network_access=true \
  -o .phoi-hop/codex-<viec>.md \
  "Đọc và làm đúng docs/YEU-CAU-CODEX-<VIEC>.md. Không commit, không push. Không đọc/in file bí mật. Xong thì tóm tắt bằng tiếng Việt: đã sửa gì, nguồn tài liệu/ảnh, đã chạy kiểm tra gì, còn gì chưa làm." \
  </dev/null > .phoi-hop/codex-<viec>.log 2>&1
```

- `network_access=true` chỉ bật khi cần tìm tài liệu/ảnh trên mạng.
- Gửi yêu cầu sửa vào đúng phiên trước: `codex exec resume --last "…"` (cùng thư mục).

## Giao kiểm thử cho Antigravity

```bash
cd /Users/mac/development/aquora && git diff > .phoi-hop/diff-<viec>.patch && perl -e 'alarm 1800; exec @ARGV' \
  agy --print "[KIEM-THU] Bạn là người kiểm thử, KHÔNG sửa mã. Đọc docs/YEU-CAU-CODEX-<VIEC>.md (phần tiêu chí kiểm tra) và bản vá .phoi-hop/diff-<viec>.patch. Chạy: cd app && flutter analyze && flutter test; kiểm tra thêm theo tiêu chí (chữ to textScaler 1.3, màn 360 dp, semanticLabel, nguồn ảnh, dung lượng ảnh, không lộ bí mật). Ghi báo cáo vào .phoi-hop/kiem-thu-<viec>.md: mỗi lỗi gồm mức (nặng/vừa/nhẹ), file:dòng, cách tái hiện, kết quả mong đợi. Không có lỗi thì ghi rõ đã kiểm những gì." \
  </dev/null > .phoi-hop/agy-<viec>.log 2>&1
```

- Chạy nền. `flutter test` trên Mac Intel mất vài phút.
- Quyền chạy lệnh của agy chạy nền nằm ở `~/.gemini/antigravity-cli/settings.json` → `permissions.allow` (flutter, dart,
  script máy ảo, xcrun simctl, adb, lệnh đọc). Người dùng chốt 08/12/2026: cho phép lệnh test, **không** cho lệnh xoá;
  cần xoá thì agy ghi vào báo cáo, Claude hỏi người dùng. Lệnh chưa có trong danh sách bị tự chối: thêm lệnh không xoá
  thì được, lệnh xoá thì hỏi người dùng.
- Nếu agy hỏi xin quyền chạy lệnh mà không có người bấm, Claude tự chạy analyze/test và chỉ giao agy phần rà diff và
  ảnh chụp.

## Giao tìm tài liệu cho Antigravity 2

Chạy song song với Codex được (chỉ đọc + ghi vào `.phoi-hop/`). Lời nhắn **phải bắt đầu bằng `[TIM-TAI-LIEU]`** để
trang văn phòng nhận ra:

```bash
cd /Users/mac/development/aquora && mkdir -p .phoi-hop/tim-<viec> && perl -e 'alarm 1800; exec @ARGV' \
  agy --print "[TIM-TAI-LIEU] Bạn là người tìm tài liệu, KHÔNG sửa mã, không ghi gì vào app/ hay src/. <câu hỏi cụ thể>. Ghi kết quả tiếng Việt vào .phoi-hop/tim-<viec>.md: mỗi nguồn gồm link, tác giả, giấy phép (link giấy phép), vì sao phù hợp, rủi ro. Ảnh mẫu (nếu cần xem) tải vào .phoi-hop/tim-<viec>/." \
  </dev/null > .phoi-hop/agy-tim-<viec>.log 2>&1
```

Claude đọc báo cáo, kiểm lại giấy phép của nguồn được chọn, rồi đưa đường dẫn báo cáo vào file yêu cầu cho Codex.

**Ghi dần, không đợi cuối:** `agy --print` chỉ in kết quả khi xong, nên lời nhắn phải bảo agy tự ghi file sau mỗi
phát hiện, và giới hạn phạm vi đủ hẹp để xong trong 20 phút.

### Ai quyết việc gì (người dùng chốt 08/12/2026)

- **Người dùng giao việc cho Claude** (trong chat hoặc nút "Giao việc" trên trang văn phòng). Claude chia việc và giao
  cho các AI. Các AI **không tự đề xuất việc mới**.
- AI nào thấy **cách làm tốt hơn rõ rệt** cho việc đang làm thì ghi ngắn vào báo cáo (hoặc `docs/nghien-cuu/`, trạng thái
  `chờ duyệt`). Claude lọc, chỉ đưa lên người dùng ý thật sự đáng; người dùng duyệt thì mới làm.
- `docs/nghien-cuu/`: tài liệu Antigravity 2 tìm cho việc được giao, và các đề xuất `chờ duyệt` ở trên.

Lời nhắn kiểm thử cho Antigravity 1 bắt đầu bằng `[KIEM-THU]`.

**Giới hạn số AI chạy cùng lúc (Mac Intel 8 GB):** tối đa 4 AI. Khi Antigravity 1 test trên máy ảo thì chạy **một mình** (các AI khác nghỉ hoặc chỉ tìm tài liệu). Chỉ **1** AI được chạy `flutter test` / build tại một
thời điểm. Antigravity 2 chạy song song thoải mái; Antigravity 1 chỉ chạy sau khi Codex xong.

## Văn phòng AI (xem ai đang làm gì)

`node scripts/van-phong.js` (hoặc preview "van-phong" trong `.claude/launch.json`), rồi mở http://127.0.0.1:3300.
Trang đọc tiến trình `codex exec` / Codex đang mở / `agy --print`, và câu cuối trong nhật ký `.phoi-hop/`.

**Mỗi lần giao việc**, Claude ghi việc chính của AI đó bằng câu đời thường (không lệnh, không đường dẫn) vào
`.phoi-hop/viec-<codex|agy|agy2>.json`: `{"viec": "Tìm ảnh tôm bệnh màu có giấy phép", "at": <Date.now()>}`. Trang tự
thêm bước đang làm đoán từ nhật ký (đang tìm trên mạng / sửa mã / chạy kiểm thử / chụp màn hình / chạy máy ảo).

Xem qua mạng nhà (điện thoại cùng Wi-Fi): **người dùng tự chạy** `VAN_PHONG_LAN=1 node scripts/van-phong.js`. Mở thẳng
`http://<IP máy Mac>:3300`, không cần mã khoá (người dùng chọn vậy vì chỉ máy họ xem), vẫn chỉ nhận máy trong mạng riêng.
Giao diện đọc lại mỗi lần tải trang, sửa xong chỉ cần tải lại. Claude không tự bật chế độ này.

Claude **ghi trạng thái của mình** vào `.phoi-hop/claude.json` mỗi khi đổi việc:
`{"busy": true, "at": <Date.now()>, "say": "<đang làm gì, 1–2 câu>"}`. Khi xong việc và chờ người dùng, ghi `"busy": false`.
Đặt tên nhật ký đúng mẫu `codex-<viec>.log`, `agy-<viec>.log`, `kiem-thu-<viec>.md` để trang đọc được.

## Làm song song

Hai AI cùng sửa mã thì mỗi bên một worktree (`git worktree add ../aquora-<viec> -b <viec>`). Không bao giờ để hai bên
sửa cùng file. agy chỉ kiểm thử nên dùng chung thư mục được, nhưng chỉ chạy **sau** khi Codex đã xong.

## Quy tắc chung (áp cho cả 3 AI)

- **File bí mật:** không đọc/in/commit `.env`, `deploy/.env`, `app/android/key.properties`, `*.jks`, `*.keystore`,
  `deploy/rclone/`.
- **Định dạng và tài liệu:** không chạy `dart format` cho cả `lib`; không sửa `docs/CAI-DAT-MAC.md`.
- **Việc cần hỏi người dùng trước:** không triển khai thật (Render, VPS), không xoá dữ liệu.
- **Máy yếu:** không chạy giả lập iOS và Android cùng lúc (Mac Intel 8 GB).
- **Báo cáo:** mọi báo cáo cho người dùng do Claude viết, bằng tiếng Việt, gồm: ai làm gì, lỗi gì, kết quả kiểm tra,
  đã commit gì.
