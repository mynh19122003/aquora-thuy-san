#!/usr/bin/env bash
# Chạy 14 kịch bản test tích hợp (integration_test/app_flow_test.dart) trên máy ảo Android, cho máy yếu.
#   1. Bật máy chủ thử riêng (cổng 3200, DB aquora-e2e, OTP cố định, AI demo) — trong Claude: preview "e2e"; tự chạy:
#        MONGODB_DB=aquora-e2e ADMIN_PASSWORD=e2e-thu-local PORT=3200 GEMINI_API_KEY= AI_PROVIDER= \
#          OTP_FIXED_CODE=246810 node server.js            (cần MongoDB: npm run db)
#   2. app/tool/test-android.sh
#      Đặt E2E_ADMIN_PHONE và E2E_ADMIN_PASSWORD của tài khoản quản trị máy chủ thử để chạy kịch bản 12.
# Thứ tự an toàn cho máy 8 GB: tắt máy ảo → build bản profile kèm test → tắt Gradle → bật máy ảo → gỡ app cũ
# (test giả định lần đầu mở app) → flutter drive với bản đã build. Profile mượt hơn debug nhiều trên máy ảo yếu.
set -uo pipefail
cd "$(dirname "$0")/.."
export ANDROID_HOME="${ANDROID_HOME:-$HOME/development/android-sdk}"
export JAVA_HOME="${JAVA_HOME:-$HOME/development/jdk-17/Contents/Home}"
ADB="$ANDROID_HOME/platform-tools/adb"
API="${API_BASE:-http://10.0.2.2:3200}"

curl -fsS -m 10 "${API/10.0.2.2/localhost}/api/health" >/dev/null || { echo "Máy chủ thử chưa chạy ở ${API/10.0.2.2/localhost} (xem bước 1)."; exit 1; }

tool/may-ao-android.sh tat >/dev/null 2>&1
flutter build apk --profile --target-platform android-x64 --target=integration_test/app_flow_test.dart \
  --dart-define=API_BASE="$API" --dart-define=E2E_ADMIN_PHONE="${E2E_ADMIN_PHONE:-}" \
  --dart-define=E2E_ADMIN_PASSWORD="${E2E_ADMIN_PASSWORD:-}" \
  --dart-define=OTP_CODE="${OTP_CODE:-246810}" --dart-define=SLOW="${SLOW:-3}" || exit 1
(cd android && ./gradlew --stop >/dev/null 2>&1)
tool/may-ao-android.sh bat || exit 1
perl -e 'alarm 60; exec @ARGV' "$ADB" uninstall vn.aquora.aquora_app >/dev/null 2>&1
flutter drive --profile -d emulator-5554 --no-enable-impeller \
  --driver=test_driver/integration_test.dart --target=integration_test/app_flow_test.dart \
  --use-application-binary build/app/outputs/flutter-apk/app-profile.apk
