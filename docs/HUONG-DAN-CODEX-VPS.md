# Hướng dẫn Codex: đưa "Tôm Cá Khoẻ" lên VPS của khách (CHƯA có tên miền)

> **Dành cho Codex (hoặc trợ lý AI khác) làm cùng chủ dự án.** Viết ngày 30/11/2026.
> Đọc theo thứ tự: `docs/BAN-GIAO.md` (quy tắc làm việc, kiến trúc) → file này → `docs/DEPLOY-VPS.md` (chi tiết gốc).
> Làm **từng bước theo thứ tự**, xong mỗi bước thì kiểm tra rồi mới sang bước sau. Trả lời chủ dự án bằng **tiếng Việt**,
> ngắn gọn, mỗi lệnh một khối code.

## 0. Tình hình và quyết định

- Khách **đã mua VPS**, **chưa có tên miền**. Mục tiêu: chạy máy chủ thật trên VPS để **test nội bộ** (nhóm + vài người
  nuôi quen) bằng app Android, sau đó gắn tên miền thật và phát hành Google Play.
- Hướng Vercel (`docs/HUONG-DAN-TEST-NOI-BO-VERCEL.md`) **không dùng nữa** — đã có VPS. Phần mã đã thêm cho Vercel
  (lưu ảnh trong MongoDB khi `IMAGE_STORE=mongo`) vô hại trên VPS: **không đặt** `IMAGE_STORE` trên VPS, ảnh lưu ra ổ đĩa
  như thiết kế.
- **Vì sao cần tên (hostname) dù chưa có tên miền:** app Android chỉ gọi máy chủ qua **HTTPS** (Android chặn HTTP thường),
  mà chứng chỉ HTTPS miễn phí (Let's Encrypt, do Caddy tự xin) cần tên miền. Chọn **một** cách dưới đây:

| Cách | Làm gì | Ưu / nhược | Khuyên dùng |
|---|---|---|---|
| **A. DuckDNS** (tên miền phụ miễn phí) | Chủ dự án đăng nhập https://www.duckdns.org (bằng Google/GitHub), tạo tên vd `tomcakhoe` → `tomcakhoe.duckdns.org`, nhập IP VPS | Miễn phí, ổn định, Caddy hiện tại chạy ngay, không sửa mã. Tên hơi "lạ" | **Có** |
| B. Chứng chỉ cho địa chỉ IP | Nâng Caddy ≥ bản hỗ trợ "ACME profile" + `profile shortlived` | Không cần đăng ký gì. Mới (Let's Encrypt cấp cho IP từ 15/01/2026), chứng chỉ 6 ngày tự gia hạn; có báo lỗi trên GitHub Caddy — **phải thử**, hỏng thì quay về A | Dự phòng |
| C. `sslip.io` | Dùng tên `<IP-gạch-ngang>.sslip.io` (vd `103-1-2-3.sslip.io`), không cần đăng ký | Nhanh nhất; giới hạn cấp chứng chỉ của Let's Encrypt có thể bị chia chung với người khác → có lúc không xin được | Dự phòng |
| ~~D. HTTP thường qua IP~~ | | Phải sửa app cho phép HTTP không mã hoá: **không làm** (lộ mật khẩu, mã phiên) | Không |

**Quan trọng:** địa chỉ máy chủ được **đóng vào app** lúc build (`API_BASE`). Đổi tên sau này (vd sang tên miền thật) thì
phải build lại app và người test cài lại. Với cách A có thể **giữ luôn** tên DuckDNS cho API kể cả khi đã mua tên miền.

---

## 1. Việc Codex phải làm trên máy chủ dự án (Mac) TRƯỚC khi lên VPS

Hiện trạng git (30/11/2026): đang ở nhánh `test-noi-bo-vercel`, có **nhiều file đang sửa dở chưa commit** (tính năng
"AI report": `src/routes/ai-reports.js`, `app/lib/ui/ai_report.dart`, `app/lib/ui/permissions.dart`…, liên hệ
`CONTACT_EMAIL`…). PR https://github.com/mynh19122003/aquora-thuy-san/pull/1 (nhánh `test-android-va-ban-giao`) **chưa
gộp** vào `main`.

1. Hoàn thành hoặc cất phần đang sửa dở. **Không xoá** thay đổi của người khác. Hỏi chủ dự án nếu không rõ phần nào xong.
2. Chạy toàn bộ test, phải đạt hết:
   ```bash
   npm test
   ```
   ```bash
   cd app && flutter analyze && flutter test
   ```
3. Commit (lời commit tiếng Việt), push, gộp vào `main` (gộp PR #1 và nhánh `test-noi-bo-vercel` qua PR trên GitHub,
   hoặc `git merge` khi chủ dự án đồng ý). **VPS chỉ lấy mã từ `main`.**
4. Kiểm tra `deploy/.env.example` có đủ mọi biến mà mã mới dùng (`grep -rhoE "process\.env\.[A-Z_]+" src server.js | sort -u`).
   Thiếu thì thêm vào `.env.example` kèm chú thích.

---

## 2. Thông tin cần hỏi chủ dự án (không tự đoán, không in ra mật khẩu)

- IP của VPS, tên người dùng SSH (thường `root`), nhà cung cấp, hệ điều hành (cần **Ubuntu 22.04/24.04**).
- Cách đăng nhập: mật khẩu do nhà cung cấp gửi → **chủ dự án tự gõ**, AI không gõ hộ mật khẩu.
- Cách lấy tên ở bảng mục 0 (khuyên A: chủ dự án tạo tên DuckDNS và cho biết tên).
- Email nhận thông báo chứng chỉ (`ACME_EMAIL`).
- Khoá Gemini (`GEMINI_API_KEY`) — chủ dự án tự dán vào file `.env` trên VPS.
- Số hotline/Zalo (`CONTACT_HOTLINE`, `CONTACT_ZALO`, `CONTACT_EMAIL`), địa chỉ nhận mẫu (`LAB_ADDRESS`).

---

## 3. Làm cứng VPS (bảo mật cơ bản) — chạy trên VPS qua SSH

Đăng nhập lần đầu (chủ dự án gõ mật khẩu):

```bash
ssh root@<IP>
```

Kiểm tra máy (ghi lại kết quả cho chủ dự án):

```bash
lsb_release -ds; nproc; free -h; df -h /
```

Cần tối thiểu 2 CPU, 4 GB RAM, 40 GB ổ. Thiếu thì báo chủ dự án trước khi làm tiếp.

Cập nhật và bật tự cập nhật bản vá bảo mật:

```bash
apt update && apt -y upgrade && apt -y install unattended-upgrades fail2ban && dpkg-reconfigure -f noninteractive unattended-upgrades
```

Tạo người dùng riêng `aquora` có quyền sudo (không làm việc bằng root):

```bash
adduser aquora && usermod -aG sudo aquora
```

**Đăng nhập bằng khoá SSH thay mật khẩu** (trên máy Mac của chủ dự án; đã có khoá `~/.ssh/id_ed25519.pub` thì bỏ lệnh đầu):

```bash
ssh-keygen -t ed25519 -C "aquora-vps"
```
```bash
ssh-copy-id aquora@<IP>
```

Thử `ssh aquora@<IP>` vào được **không hỏi mật khẩu** rồi mới tắt đăng nhập bằng mật khẩu và đăng nhập root (trên VPS):

```bash
sudo sed -i 's/^#\?PasswordAuthentication .*/PasswordAuthentication no/; s/^#\?PermitRootLogin .*/PermitRootLogin no/' /etc/ssh/sshd_config && sudo systemctl restart ssh
```

> Cảnh báo cho chủ dự án: **giữ cửa sổ SSH đang mở** khi chạy lệnh trên, mở cửa sổ mới thử `ssh aquora@<IP>`. Vào được
> mới đóng cửa sổ cũ. Một số VPS có file trong `/etc/ssh/sshd_config.d/` ghi đè — kiểm tra bằng
> `sudo sshd -T | grep -E "passwordauthentication|permitrootlogin"`.

Tường lửa và bộ nhớ đệm swap 2 GB (tránh hết RAM khi build Docker):

```bash
sudo ufw allow OpenSSH && sudo ufw allow 80 && sudo ufw allow 443 && sudo ufw --force enable
```
```bash
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile && echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

Nếu nhà cung cấp VPS có **tường lửa riêng trên trang quản lý** (security group), mở cổng 22, 80, 443 ở đó nữa.

---

## 4. Trỏ tên về VPS

- **Cách A (DuckDNS):** chủ dự án nhập IP VPS vào ô "current ip" của tên trên duckdns.org → Update. IP VPS cố định nên
  **không cần** cài script tự cập nhật IP.
- **Cách C (sslip.io):** không cần làm gì, tên `103-1-2-3.sslip.io` tự trỏ về `103.1.2.3`.

Kiểm tra (trên Mac hoặc VPS), kết quả phải là IP của VPS:

```bash
dig +short <TÊN>
```

---

## 5. Cài Docker, lấy mã, điền cấu hình

```bash
curl -fsSL https://get.docker.com | sudo sh && sudo usermod -aG docker aquora
```

Đăng xuất SSH rồi vào lại để quyền Docker có hiệu lực. Lấy mã (nhánh `main`, sau bước 1):

```bash
sudo git clone https://github.com/mynh19122003/aquora-thuy-san.git /opt/aquora && sudo chown -R aquora:aquora /opt/aquora
```

> Repo riêng tư thì cần quyền đọc: tạo **Deploy key** chỉ đọc trên GitHub (Settings → Deploy keys) từ khoá SSH tạo trên
> VPS, rồi clone bằng `git@github.com:mynh19122003/aquora-thuy-san.git`.

Tạo file cấu hình (không bao giờ commit file này):

```bash
cd /opt/aquora/deploy && cp .env.example .env && chmod 600 .env
```

Tạo mật khẩu ngẫu nhiên (chạy 4 lần, mỗi lần cho một mật khẩu):

```bash
openssl rand -base64 24 | tr -d '/+='
```

Điền `deploy/.env` (`nano .env`). Chủ dự án tự dán khoá Gemini:

| Biến | Giá trị |
|---|---|
| `DOMAIN` | Tên ở mục 4, **không** có `https://` (vd `tomcakhoe.duckdns.org`) |
| `ACME_EMAIL` | Email chủ dự án |
| `MONGO_ROOT_PASSWORD`, `MONGO_APP_PASSWORD`, `ADMIN_PASSWORD` | 3 mật khẩu ngẫu nhiên khác nhau. **Mật khẩu MongoDB phải điền trước lần chạy đầu**, MongoDB chỉ tạo tài khoản một lần |
| `GEMINI_API_KEY` | Khoá Gemini |
| `CONTACT_HOTLINE`, `CONTACT_ZALO`, `CONTACT_EMAIL`, `LAB_ADDRESS` | Thông tin liên hệ thật |
| `FEATURE_SHOP` | `false` |
| `OTP_PROVIDER` | `log` (chưa có dịch vụ gửi tin — xem mục 8) |
| `IMAGE_STORE` | **để trống / không có** |

Lưu lại `ADMIN_PASSWORD` và hai mật khẩu MongoDB vào trình quản lý mật khẩu của chủ dự án.

Kiểm tra cấu hình:

```bash
cd /opt/aquora && docker run --rm -v "$PWD":/w -w /w node:22-bookworm-slim node scripts/kiem-tra-cau-hinh.js deploy/.env
```

Trong giai đoạn test nội bộ, **chấp nhận** các báo: `OTP_PROVIDER=log` và thiếu `BACKUP_REMOTE`. Mọi LỖI khác phải sửa.

---

## 6. (Chỉ cách B) HTTPS cho địa chỉ IP

Bỏ qua nếu dùng A hoặc C. Thử trên một bản sao Caddyfile, **không commit** khi chưa chạy được:
1. Trong `deploy/docker-compose.yml` đổi `image: caddy:2.8.4` sang bản Caddy mới nhất có hỗ trợ ACME profile (xem ghi chú
   phát hành của Caddy; ghim số phiên bản cụ thể, không dùng `latest`).
2. Trong `deploy/Caddyfile`, thêm vào khối site:
   ```text
   tls {
   	issuer acme {
   		profile shortlived
   	}
   }
   ```
   và đặt `DOMAIN=<IP>` trong `.env`.
3. Chạy (mục 7) và xem log Caddy. Báo lỗi kiểu "IP address identifiers not permitted" hoặc không xin được chứng chỉ thì
   **bỏ cách B**, khôi phục file, dùng cách A.

---

## 7. Chạy

```bash
cd /opt/aquora/deploy && docker compose up -d --build
```
```bash
docker compose ps
```

Cả 3 dịch vụ (`app`, `mongo`, `caddy`) phải `running`/`healthy`. Xem log khi có lỗi:

```bash
docker compose logs --tail 100 caddy
```
```bash
docker compose logs --tail 100 app
```

Kiểm tra từ máy Mac:

```bash
curl -s https://<TÊN>/api/health
```

Phải trả `"ok":true,"storage":"mongodb"`, `"ai":true`, `"otp":"log"`. Lần đầu Caddy cần vài chục giây để xin chứng chỉ.
Lỗi chứng chỉ: kiểm tra cổng 80/443 đã mở (ufw **và** tường lửa của nhà cung cấp), `dig` đúng IP, rồi xem log caddy.

Thiết lập quản trị: mở `https://<TÊN>/admin.html` → **Thiết lập quản trị chính** (mật khẩu chung `ADMIN_PASSWORD` + số
điện thoại + mật khẩu riêng của chủ dự án). Sau đó cấp quyền cho kỹ thuật viên ở tab **Quản trị viên** (họ đăng ký tài
khoản trong app trước).

---

## 8. Đăng ký tài khoản khi chưa có dịch vụ gửi OTP

`OTP_PROVIDER=log`: máy chủ không gửi tin, in mã ra nhật ký. Khi người test bấm Đăng ký, chủ dự án (hoặc Codex) xem mã:

```bash
cd /opt/aquora/deploy && docker compose logs --since 10m app | grep "OTP thử"
```

Dòng dạng `[OTP thử] +84912345678 · đăng ký tài khoản · mã 123456` → gửi mã cho người test (hạn 5 phút). Máy chủ chạy
`NODE_ENV=production` nên **`OTP_FIXED_CODE` bị bỏ qua** (đúng thiết kế, không đặt).

Khi có nhà cung cấp (Zalo ZNS / SMS): viết phần gửi trong `deliver()` của `src/otp.js` (gửi tới `toE164(phone)`, nội dung
`smsText(code)`), thêm test, đặt `OTP_PROVIDER=zalo|sms` và khoá dịch vụ trong `.env`, chạy lại (mục 10).

---

## 9. Sao lưu (bắt buộc, kể cả khi test)

Sao lưu mỗi đêm lúc 2:15 (MongoDB + ảnh, giữ 14 ngày trong `deploy/backups`):

```bash
sudo crontab -e
```

Thêm dòng:

```text
15 2 * * * /opt/aquora/deploy/backup.sh >> /var/log/aquora-backup.log 2>&1
```

Chạy thử một lần ngay, xem dòng cuối có "sao lưu xong":

```bash
sudo /opt/aquora/deploy/backup.sh && tail -3 /var/log/aquora-backup.log
```

Chép bản **mã hoá** ra ngoài VPS (khuyên làm trước khi có người dùng thật): `docs/DEPLOY-VPS.md` mục 6 (`BACKUP_REMOTE`,
`BACKUP_PASSPHRASE`, `deploy/offsite.sh`). **Mất `BACKUP_PASSPHRASE` là không giải mã được bản sao.**

Lưu ý dung lượng: `backup.sh` nén **toàn bộ** ảnh mỗi đêm × 14 bản. Khi ảnh nhiều (vài GB) sẽ tốn ổ — việc cải tiến
"chỉ chép ảnh mới" nằm trong `docs/BAN-GIAO.md` mục 6.

---

## 10. Cập nhật phiên bản mới

```bash
cd /opt/aquora && git pull && cd deploy && docker compose up -d --build
```

Chỉ cập nhật từ `main` sau khi test trên Mac đạt hết (mục 1.2). Xem log app 1–2 phút sau khi cập nhật.

---

## 11. Build app Android cho người test

Trên Mac của chủ dự án (đọc giới hạn máy ở `docs/BAN-GIAO.md` mục 3 — tắt máy ảo trước khi build):

```bash
cd app && flutter build apk --release --dart-define=API_BASE=https://<TÊN>
```

- Chưa có khoá ký thật thì tự ký bằng khoá debug — được cho test nội bộ. File:
  `app/build/app/outputs/flutter-apk/app-release.apk`, gửi qua Zalo/Drive; người test cho phép cài từ nguồn ngoài.
- Bản phát hành Google Play (khi đã có tài khoản Play Console và khoá ký): `app/tool/build-android-release.sh https://<TÊN>`
  (script bắt buộc HTTPS, máy chủ trả lời và có `app/android/key.properties`) — xem `docs/CHPLAY.md`.
- Mỗi lần phát bản mới: tăng `version:` trong `app/pubspec.yaml`.
- Google Play bắt buộc 2 trang này mở được: `https://<TÊN>/chinh-sach-rieng-tu.html`, `https://<TÊN>/xoa-tai-khoan.html`.

---

## 12. Kiểm tra sau khi xong (gửi kết quả cho chủ dự án)

- [ ] `https://<TÊN>/api/health` đúng như mục 7.
- [ ] `https://<TÊN>/admin.html` đăng nhập được bằng tài khoản quản trị chính.
- [ ] Trên điện thoại Android thật: đăng ký (mã lấy theo mục 8), chẩn đoán có ảnh, nước ao, dinh dưỡng, nhắc việc,
      "Ảnh của tôi" thấy lời nhắn chuyên gia trả lời trên trang quản trị.
- [ ] `docker compose restart` xong dữ liệu và ảnh vẫn còn.
- [ ] Sao lưu chạy thử được (mục 9).
- [ ] Không mở cổng nào khác 22/80/443: `sudo ss -tlnp` (MongoDB không được nghe ở `0.0.0.0:27017`).
- [ ] SSH chỉ đăng nhập bằng khoá, root không đăng nhập được.

Cập nhật `docs/BAN-GIAO.md` mục 4 và 6 (đã triển khai, tên đang dùng, việc còn lại) và commit.

## 13. Khi có tên miền thật

App đã cài gọi **đúng tên lúc build**, nên phải chạy **song song hai tên** một thời gian, không tắt tên DuckDNS ngay.
Dữ liệu, tài khoản, ảnh nằm trên VPS nên giữ nguyên.

1. Tạo bản ghi `A` trỏ tên miền (vd `api.tomcakhoe.vn`) về IP VPS, chờ `dig +short api.tomcakhoe.vn` ra đúng IP.
2. Trong `deploy/.env` ghi **cả hai tên**, cách nhau dấu phẩy (Caddyfile thay `{$DOMAIN}` nguyên văn trước khi đọc, nên
   thành một khối site cho hai tên, không cần sửa Caddyfile):
   ```text
   DOMAIN=api.tomcakhoe.vn, tomcakhoe.duckdns.org
   ```
   rồi `cd /opt/aquora/deploy && docker compose up -d`. Kiểm tra cả hai: `curl -s https://api.tomcakhoe.vn/api/health`
   và tên DuckDNS.
3. Build app bản mới với `API_BASE=https://api.tomcakhoe.vn`, tăng `version:` trong `app/pubspec.yaml`, phát bản mới
   (APK cho người test / Google Play).
4. Google Play Console: đổi đường dẫn chính sách quyền riêng tư và trang xoá tài khoản sang tên miền mới.
5. Sau 2–3 tháng (hầu hết người dùng đã cập nhật), bỏ tên DuckDNS khỏi `DOMAIN`, `docker compose up -d`.

Cách khác: giữ tên DuckDNS làm địa chỉ API mãi (khỏi phát bản app mới), tên miền thật chỉ cho trang web/chính sách.
Kém chuyên nghiệp hơn khi khách thấy địa chỉ; khuyên chuyển hẳn như trên.

## 14. Tham khảo

- Bản đầy đủ triển khai VPS: `docs/DEPLOY-VPS.md`; Google Play: `docs/CHPLAY.md`; API: `docs/API.md`.
- DuckDNS: https://www.duckdns.org
- Let's Encrypt cấp chứng chỉ cho IP (từ 15/01/2026): https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability.html
- Cấu hình `profile shortlived` trong Caddy: https://caddy.community/t/shortlived-certificates-from-lets-encrypt/33399
- Báo lỗi chứng chỉ IP trên Caddy (xem đã sửa chưa trước khi thử cách B): https://github.com/caddyserver/caddy/issues/7399
- Giới hạn cấp chứng chỉ của Let's Encrypt (liên quan cách C): https://letsencrypt.org/docs/rate-limits/
