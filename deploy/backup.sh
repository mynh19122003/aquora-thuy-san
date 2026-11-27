#!/usr/bin/env bash
# Sao lưu MongoDB và ảnh. Chạy mỗi đêm bằng cron (xem docs/DEPLOY-VPS.md):
#   15 2 * * * /opt/aquora/deploy/backup.sh >> /var/log/aquora-backup.log 2>&1
# Giữ KEEP_DAYS bản (mặc định 14) trong deploy/backups.
# Có BACKUP_REMOTE trong .env: chép thêm bản MÃ HOÁ ra kho lưu trữ ngoài VPS bằng rclone (chạy trong Docker, cấu hình
# ở deploy/rclone/rclone.conf), giữ OFFSITE_KEEP_DAYS ngày (mặc định 60). Mật khẩu mã hoá: BACKUP_PASSPHRASE.
# Lỗi ở bất kỳ bước nào: dừng, thoát mã khác 0, dòng cuối nhật ký ghi "LỖI".
set -euo pipefail
trap 'echo "$(date "+%F %T") LỖI sao lưu (dòng $LINENO)" >&2' ERR
cd "$(dirname "$0")"
set -a; . ./.env; set +a
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%Y-%m-%d_%H%M)"
mkdir -p backups

# Cơ sở dữ liệu: một file nén, ghi qua thư mục backups gắn vào container mongo.
docker compose exec -T mongo mongodump --quiet --username "$MONGO_ROOT_USER" --password "$MONGO_ROOT_PASSWORD" \
  --authenticationDatabase admin --db "${MONGODB_DB:-aquora}" --gzip --archive="/backups/mongo-$STAMP.gz"

# Ảnh: chỉ thêm mới, không sửa, nên nén cả thư mục mỗi đêm vẫn nhẹ ở giai đoạn đầu.
docker compose run --rm --no-deps --user root -v "$PWD/backups:/backups" --entrypoint tar app \
  -czf "/backups/uploads-$STAMP.tar.gz" -C /data uploads

# Kiểm tra file nén không hỏng trước khi xoá bản cũ hay chép đi.
gzip -t "backups/mongo-$STAMP.gz"
gzip -t "backups/uploads-$STAMP.tar.gz"

if [ -n "${BACKUP_REMOTE:-}" ]; then ./offsite.sh "mongo-$STAMP.gz" "uploads-$STAMP.tar.gz"; fi

find backups -name 'mongo-*.gz' -mtime +"$KEEP_DAYS" -delete
find backups -name 'uploads-*.tar.gz' -mtime +"$KEEP_DAYS" -delete
echo "$(date '+%F %T') sao lưu xong: mongo-$STAMP.gz, uploads-$STAMP.tar.gz"
