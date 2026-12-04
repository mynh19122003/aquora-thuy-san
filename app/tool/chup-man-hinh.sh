#!/usr/bin/env bash
# Chụp màn hình các màn chính mà KHÔNG mở máy ảo (dùng ~1 GB RAM thay vì 3–4 GB, chạy khoảng 1–2 phút).
#   tool/chup-man-hinh.sh            ảnh ra app/build/screenshots/*.png
# Có máy chủ chạy ở http://localhost:3000 thì lấy danh mục bệnh, loài nuôi thật để ảnh giống thật.
# Dùng để rà bố cục, chữ, màu. Bàn phím, camera, thông báo, tự điền mã OTP vẫn cần máy ảo hoặc điện thoại thật.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=build/screenshots
mkdir -p "$OUT"
if curl -fsS -m 20 "${API_BASE:-http://localhost:3000}/api/catalog" -o "$OUT/catalog.json"; then
  echo "Đã lấy danh mục từ máy chủ."
else
  rm -f "$OUT/catalog.json"
  echo "Không có máy chủ: chụp với danh mục trống."
fi
if [[ "${KIEU_H:-0}" == 1 ]]; then
  mkdir -p "$OUT/kieu-h"
  flutter test tool/screenshots/kieu_h_test.dart --update-goldens
  ls -1 "$OUT"/kieu-h/*.png
  exit
fi
flutter test tool/screenshots/chup_test.dart --update-goldens
ls -1 "$OUT"/*.png
