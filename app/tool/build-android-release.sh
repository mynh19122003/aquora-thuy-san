#!/bin/sh
# Đóng gói bản phát hành cho Google Play (.aab).
#   tool/build-android-release.sh https://ten-mien.vn
set -e
cd "$(dirname "$0")/.."
API="$1"
case "$API" in https://*) ;; *) echo "Cần địa chỉ máy chủ HTTPS, ví dụ: tool/build-android-release.sh https://aquora.vn"; exit 1;; esac
curl -fsS -m 10 "$API/api/health" >/dev/null || { echo "Không gọi được $API/api/health. Máy chủ đã chạy chưa?"; exit 1; }
[ -f android/key.properties ] || { echo "Chưa có khoá ký. Chạy tool/tao-khoa-ky.sh trước."; exit 1; }
flutter build appbundle --release --dart-define=API_BASE="$API" --obfuscate --split-debug-info=build/symbols
echo "File nộp lên Google Play: build/app/outputs/bundle/release/app-release.aab"
echo "Giữ thư mục build/symbols để đọc được báo lỗi từ máy người dùng."
