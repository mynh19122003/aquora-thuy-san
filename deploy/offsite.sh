#!/usr/bin/env bash
# Chép bản sao lưu ĐÃ MÃ HOÁ ra kho lưu trữ ngoài VPS (backup.sh gọi sau mỗi lần sao lưu).
#   ./offsite.sh mongo-<ngày>.gz uploads-<ngày>.tar.gz     chép (tên file trong deploy/backups)
#   ./offsite.sh --list                                      xem các bản trên kho ngoài
#   ./offsite.sh --get mongo-<ngày>.gz                       tải về + giải mã vào deploy/restore/ (để khôi phục)
# Cần trong .env: BACKUP_REMOTE (vd offsite:aquora-backup, kho khai trong deploy/rclone/rclone.conf),
# BACKUP_PASSPHRASE (≥ 20 ký tự). Giữ OFFSITE_KEEP_DAYS ngày (mặc định 60) trên kho ngoài.
# rclone chạy trong Docker (bản cố định), mã hoá bằng crypt của rclone; tên file giữ nguyên, thêm đuôi .bin.
set -euo pipefail
cd "$(dirname "$0")"
[ -f .env ] && { set -a; . ./.env; set +a; }
: "${BACKUP_REMOTE:?Chưa đặt BACKUP_REMOTE}"
PASS="${BACKUP_PASSPHRASE:-}"
if [ "${#PASS}" -lt 20 ]; then echo "BACKUP_PASSPHRASE cần ít nhất 20 ký tự" >&2; exit 1; fi
[ "$#" -gt 0 ] || { echo "Cần tên file cần chép" >&2; exit 1; }
RCLONE_IMAGE="rclone/rclone:1.68.2"
mkdir -p rclone

# Mật khẩu đi qua stdin và biến môi trường, không nằm trên dòng lệnh (không lộ qua ps).
RCLONE_CRYPT_PASSWORD="$(printf '%s' "$PASS" | docker run --rm -i "$RCLONE_IMAGE" obscure -)"
export RCLONE_CRYPT_REMOTE="$BACKUP_REMOTE" RCLONE_CRYPT_PASSWORD RCLONE_CRYPT_FILENAME_ENCRYPTION=off
rc() {
  docker run --rm -v "$PWD/rclone:/config/rclone" -v "$PWD/backups:/backups:ro" \
    -e RCLONE_CRYPT_REMOTE -e RCLONE_CRYPT_PASSWORD -e RCLONE_CRYPT_FILENAME_ENCRYPTION "$RCLONE_IMAGE" "$@"
}
if [ "$1" = "--list" ]; then rc lsl :crypt:; exit 0; fi
if [ "$1" = "--get" ]; then
  [ -n "${2:-}" ] || { echo "Cần tên file: ./offsite.sh --get mongo-<ngày>.gz" >&2; exit 1; }
  mkdir -p restore
  docker run --rm -v "$PWD/rclone:/config/rclone" -v "$PWD/restore:/restore" \
    -e RCLONE_CRYPT_REMOTE -e RCLONE_CRYPT_PASSWORD -e RCLONE_CRYPT_FILENAME_ENCRYPTION "$RCLONE_IMAGE" \
    copy ":crypt:$2" /restore
  [ -s "restore/$2" ] || { echo "Không tải được $2 (sai tên file hoặc sai BACKUP_PASSPHRASE)" >&2; exit 1; }
  gzip -t "restore/$2"
  echo "Đã tải và giải mã: deploy/restore/$2"
  exit 0
fi
files=()
for f in "$@"; do files+=(--include "$f"); done

rc copy /backups :crypt: "${files[@]}"
# Giải mã lại bản vừa chép, so với bản gốc: chắc bản ngoài VPS đọc được.
rc cryptcheck /backups :crypt: "${files[@]}" --one-way
rc delete :crypt: --min-age "${OFFSITE_KEEP_DAYS:-60}d"
echo "$(date '+%F %T') đã chép bản mã hoá ra $BACKUP_REMOTE: $*"
