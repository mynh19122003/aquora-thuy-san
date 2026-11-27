# Đưa Aquora lên VPS

Bộ chạy nằm trong `deploy/`: máy chủ Node.js (nhiều tiến trình), MongoDB 7, Caddy (HTTPS tự động). Chỉ Caddy mở cổng ra ngoài; MongoDB và máy chủ Node nằm trong mạng nội bộ của Docker.

## 1. Chuẩn bị

- **VPS ở Việt Nam**, Ubuntu 24.04, tối thiểu 2 CPU, 4 GB RAM, 40 GB ổ (Viettel IDC, BizFly, FPT…).
- **Tên miền**: tạo bản ghi `A` trỏ tên miền API (ví dụ `api.aquora.vn`) về IP của VPS. Chờ vài phút cho DNS cập nhật.
- Khoá **Gemini** (`GEMINI_API_KEY`).

## 2. Cài Docker và tường lửa (đăng nhập VPS bằng SSH)

```bash
curl -fsSL https://get.docker.com | sh
```
```bash
sudo ufw allow OpenSSH && sudo ufw allow 80 && sudo ufw allow 443 && sudo ufw --force enable
```

Lưu ý: Docker tự mở cổng của container qua iptables, không theo ufw. Bộ chạy này chỉ mở cổng của Caddy (80, 443), MongoDB không mở ra ngoài.

## 3. Lấy mã và điền cấu hình

```bash
sudo git clone https://github.com/mynh19122003/aquora-thuy-san.git /opt/aquora
```
```bash
cd /opt/aquora/deploy && sudo cp .env.example .env && sudo chmod 600 .env && sudo nano .env
```

Điền `DOMAIN`, `ACME_EMAIL`, `GEMINI_API_KEY`, `ADMIN_PASSWORD` và hai mật khẩu MongoDB. Tạo mật khẩu ngẫu nhiên bằng:

```bash
openssl rand -base64 24 | tr -d '/+='
```

`MONGO_*_PASSWORD` phải điền **trước lần chạy đầu tiên**: MongoDB chỉ tạo tài khoản một lần khi khởi tạo.

Kiểm tra cấu hình trước khi chạy (báo thiếu mật khẩu, OTP còn chế độ thử, giá trị mẫu…):

```
docker run --rm -v "$PWD":/w -w /w node:22-bookworm-slim node scripts/kiem-tra-cau-hinh.js deploy/.env
```

## 4. Chạy

```bash
cd /opt/aquora/deploy && sudo docker compose up -d --build
```
```bash
sudo docker compose ps
```

Mở `https://<tên miền>/api/health` phải thấy `{"ok":true,"storage":"mongodb",...}`. Caddy tự xin chứng chỉ HTTPS trong lần truy cập đầu.

Vào `https://<tên miền>/admin.html`, làm bước **Thiết lập quản trị chính** (cần `ADMIN_PASSWORD` một lần).

## 5. (Tuỳ chọn) Lấy dữ liệu cũ từ Redis của bản Vercel

Lấy chuỗi `REDIS_URL` trong trang quản lý Vercel (Storage), rồi chạy thử trước (không ghi gì):

```bash
cd /opt/aquora/deploy && sudo docker compose run --rm -e SOURCE_REDIS_URL='<REDIS_URL>' -e DRY_RUN=1 app node scripts/migrate-to-mongo.js
```

Ổn thì chạy lại không có `-e DRY_RUN=1`. Chạy lại nhiều lần không tạo trùng.

## 6. Sao lưu mỗi đêm

```bash
sudo crontab -e
```

Thêm dòng:

```
15 2 * * * /opt/aquora/deploy/backup.sh >> /var/log/aquora-backup.log 2>&1
```

Bản sao nằm ở `deploy/backups` (giữ 14 ngày).

### Chép bản mã hoá ra ngoài VPS (bắt buộc trước khi có người dùng thật)

Hỏng ổ đĩa hoặc mất VPS là mất cả bản sao trên VPS. `backup.sh` tự chép thêm bản **đã mã hoá** ra kho ngoài
(S3 của nhà cung cấp, Backblaze B2, Cloudflare R2, Google Drive…) khi `.env` có `BACKUP_REMOTE`:

1. Tạo kho (bucket) ở nhà cung cấp, lấy khoá truy cập.
2. Khai báo kho, đặt tên là `offsite`:
   ```bash
   cd /opt/aquora/deploy && sudo docker run --rm -it -v "$PWD/rclone:/config/rclone" rclone/rclone:1.68.2 config
   ```
3. Điền vào `deploy/.env`: `BACKUP_REMOTE=offsite:<tên bucket>` và `BACKUP_PASSPHRASE=<chuỗi ngẫu nhiên ≥ 20 ký tự>`
   (tạo bằng `openssl rand -base64 30`). **Lưu mật khẩu này vào trình quản lý mật khẩu và cất một bản giấy**:
   mất nó là không giải mã được bản sao, kể cả bạn.
4. Chạy thử một lần: `sudo /opt/aquora/deploy/backup.sh`. Dòng cuối phải có "đã chép bản mã hoá"; sau đó
   `sudo /opt/aquora/deploy/offsite.sh --list` thấy 2 file mới.

Mỗi lần chạy, script kiểm tra file nén không hỏng, chép lên, giải mã lại để so với bản gốc, rồi xoá bản trên kho ngoài
cũ hơn `OFFSITE_KEEP_DAYS` (60 ngày). Lỗi thì dừng và ghi "LỖI" trong `/var/log/aquora-backup.log`.
Xem nhanh lần sao lưu gần nhất: `tail -3 /var/log/aquora-backup.log`.

Khôi phục khi VPS mất hẳn: dựng VPS mới theo các bước trên, chép lại `deploy/.env` và `deploy/rclone/rclone.conf`
(cất riêng một bản hai file này cùng mật khẩu), rồi tải bản cần dùng về:

```bash
cd /opt/aquora/deploy && sudo ./offsite.sh --list
sudo ./offsite.sh --get mongo-<ngày>.gz && sudo ./offsite.sh --get uploads-<ngày>.tar.gz
sudo mv restore/* backups/
```

Ảnh: `sudo docker compose run --rm --no-deps --user root -v "$PWD/backups:/backups" --entrypoint tar app -xzf /backups/uploads-<ngày>.tar.gz -C /data`

Khôi phục cơ sở dữ liệu từ một bản sao:

```bash
cd /opt/aquora/deploy && sudo sh -c '. ./.env && docker compose exec -T mongo mongorestore --username "$MONGO_ROOT_USER" --password "$MONGO_ROOT_PASSWORD" --authenticationDatabase admin --gzip --archive=/backups/<tên-file>.gz --drop'
```

## 7. Cập nhật phiên bản mới

```bash
cd /opt/aquora && sudo git pull && cd deploy && sudo docker compose up -d --build
```

Xem nhật ký:

```bash
cd /opt/aquora/deploy && sudo docker compose logs -f --tail 100 app
```

## 8. App

Không cần sửa mã. Địa chỉ máy chủ truyền vào lúc đóng gói:

```
cd app
tool/tao-khoa-ky.sh                                  # một lần duy nhất, tự đặt mật khẩu
tool/build-android-release.sh https://<tên miền>     # ra file .aab nộp Google Play
```

Hồ sơ nộp Google Play: xem `docs/CHPLAY.md`.

## Ghi chú vận hành

- **Gemini miễn phí** có hạn mức theo phút và theo ngày. `AI_RPM` tính theo từng tiến trình: đặt bằng hạn mức mỗi phút chia `WEB_INSTANCES`. Theo dõi ở trang quản trị, tab "Kho dữ liệu AI".
- **RAM**: MongoDB dùng tối đa `MONGO_CACHE_GB` (0,5 GB) cho bộ đệm; mỗi tiến trình Node khoảng 100–200 MB.
- **Ổ đĩa**: ảnh khoảng 300–500 KB/ảnh. Theo dõi bằng `df -h`; khi gần đầy, chuyển ảnh sang kho lưu trữ S3 (lớp lưu trữ đã tách riêng trong `src/store.js`).
