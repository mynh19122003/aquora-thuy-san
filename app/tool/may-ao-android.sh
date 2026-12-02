#!/usr/bin/env bash
# Máy ảo Android cho Mac Intel 8 GB RAM (MacBook Air i5 10 W).
#   tool/may-ao-android.sh tao     tạo máy ảo nhẹ "TomCa_API28" (Android 9 không dịch vụ Google, 360×780 dp, 2 GB RAM, 3 nhân)
#   tool/may-ao-android.sh chay    build APK debug (lúc máy ảo còn tắt) → tắt Gradle → bật máy ảo → cài và chạy app
#                                  (có hot reload nhưng giật: máy ảo yếu, bản debug dịch mã lúc chạy)
#   tool/may-ao-android.sh muot    như trên nhưng bản profile: biên dịch sẵn, mượt, cài nhanh; không có hot reload
#   tool/may-ao-android.sh bat     chỉ bật máy ảo
#   tool/may-ao-android.sh tat     tắt máy ảo, Gradle, Kotlin chạy nền → trả RAM
#
# Rút ra khi thử trên máy này (28/11/2026):
# - Bản Android có dịch vụ Google (google_apis, API 30/35) khởi động quá chậm, Android tự khởi động lại mãi
#   ("WATCHDOG KILLING SYSTEM PROCESS"). Bản "default" không có Google nhẹ hơn nhiều.
# - Build Gradle (2,5 GB) cùng lúc với máy ảo làm máy ảo treo → luôn build trước, tắt Gradle rồi mới bật máy ảo.
# - Máy ảo bị buộc tắt sẽ chờ hộp thoại báo lỗi ở lần bật sau → luôn bật với -crash-report-mode disabled, xoá file khoá.
# - Đồ hoạ vẽ bằng CPU (swiftshader) ổn định hơn chip Intel; bộ vẽ Impeller của Flutter cho màn trắng → --no-enable-impeller.
# - App trong máy ảo gọi máy chủ trên Mac qua 10.0.2.2.
set -uo pipefail
cd "$(dirname "$0")/.."
export ANDROID_HOME="${ANDROID_HOME:-$HOME/development/android-sdk}"
export JAVA_HOME="${JAVA_HOME:-$HOME/development/jdk-17/Contents/Home}"
AVD="${AVD:-TomCa_API28}"
IMAGE="system-images;android-28;default;x86_64"
EMU="$ANDROID_HOME/emulator/emulator"
ADB="$ANDROID_HOME/platform-tools/adb"
APK=build/app/outputs/flutter-apk/app-debug.apk
API_BASE="${API_BASE:-http://10.0.2.2:3000}"
t() { perl -e 'alarm shift; exec @ARGV' "$@"; } # chạy lệnh có giới hạn thời gian (macOS không có timeout)

booted() { [ "$(t 8 "$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ]; }

tao() {
  [ -d "$ANDROID_HOME/system-images/android-28/default/x86_64" ] || {
    echo "Chưa có bản Android 9. Tải (~800 MB): $ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager \"$IMAGE\""
    exit 1
  }
  echo no | "$ANDROID_HOME/cmdline-tools/latest/bin/avdmanager" create avd -n "$AVD" -k "$IMAGE" -d "pixel" --force >/dev/null
  # Màn 540×1170 @240dpi = 360×780 dp như điện thoại Android phổ thông hiện nay; mật độ thấp để đồ hoạ CPU nhẹ.
  local cfg="$HOME/.android/avd/$AVD.avd/config.ini" over
  over="$(mktemp)"
  cat >"$over" <<'EOF'
hw.lcd.width=540
hw.lcd.height=1170
hw.lcd.density=240
hw.ramSize=2048
vm.heapSize=128
hw.cpu.ncore=3
hw.gpu.enabled=yes
hw.gpu.mode=swiftshader_indirect
hw.keyboard=yes
hw.audioInput=no
hw.audioOutput=no
hw.camera.back=none
hw.camera.front=none
fastboot.forceColdBoot=yes
disk.dataPartition.size=3G
EOF
  # Bỏ các khoá trùng trong cấu hình mẫu rồi ghi giá trị của mình (mỗi khoá một lần).
  grep -v -F -f <(cut -d= -f1 "$over" | sed 's/$/=/') "$cfg" >"$cfg.tmp"
  cat "$over" >>"$cfg.tmp" && mv "$cfg.tmp" "$cfg" && rm -f "$over"
  echo "Đã tạo máy ảo $AVD."
}

bat() {
  booted && { echo "Máy ảo đã chạy."; return; }
  rm -f "$HOME/.android/avd/$AVD.avd/"*.lock
  nohup "$EMU" -avd "$AVD" -gpu swiftshader_indirect -crash-report-mode disabled -no-metrics -no-snapshot \
    -no-boot-anim -no-audio -camera-back none -camera-front none >/tmp/may-ao-android.log 2>&1 &
  local t0=$(date +%s)
  until booted; do
    sleep 4
    if ! pgrep -f qemu-system >/dev/null; then echo "Máy ảo đã thoát, xem /tmp/may-ao-android.log"; exit 1; fi
    if [ $(($(date +%s) - t0)) -gt 420 ]; then echo "Quá 7 phút chưa khởi động xong."; exit 1; fi
  done
  echo "Máy ảo đã khởi động sau $(($(date +%s) - t0)) giây."
}

tat() {
  pkill -f "flutter_tools.snapshot run" 2>/dev/null
  t 20 "$ADB" emu kill >/dev/null 2>&1
  sleep 3
  pkill -f qemu-system-x86_64 2>/dev/null
  (cd android && ./gradlew --stop >/dev/null 2>&1)
  pkill -f KotlinCompileDaemon 2>/dev/null
  echo "Đã tắt máy ảo Android và các tiến trình build chạy nền."
}

case "${1:-}" in
  tao) tao ;;
  bat) bat ;;
  tat) tat ;;
  chay)
    if ! booted; then
      # Build khi máy ảo còn tắt, rồi trả RAM của Gradle trước khi bật máy ảo.
      flutter build apk --debug --dart-define=API_BASE="$API_BASE" || exit 1
      (cd android && ./gradlew --stop >/dev/null 2>&1)
      pkill -f KotlinCompileDaemon 2>/dev/null
      bat
    fi
    exec flutter run -d emulator-5554 --no-enable-impeller --use-application-binary "$APK"
    ;;
  muot)
    if ! booted; then
      flutter build apk --profile --target-platform android-x64 --dart-define=API_BASE="$API_BASE" || exit 1
      (cd android && ./gradlew --stop >/dev/null 2>&1)
      pkill -f KotlinCompileDaemon 2>/dev/null
      bat
    fi
    exec flutter run --profile -d emulator-5554 --no-enable-impeller \
      --use-application-binary build/app/outputs/flutter-apk/app-profile.apk
    ;;
  *) sed -n 2,7p "$0" | sed 's/^# \{0,1\}//'; exit 1 ;;
esac
