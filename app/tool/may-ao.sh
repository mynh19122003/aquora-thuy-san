#!/usr/bin/env bash
# Bật / tắt máy ảo iPhone và dọn các tiến trình build chạy nền, cho máy ít RAM (Mac Intel 8 GB).
#   tool/may-ao.sh bat [tên máy ảo]   bật máy ảo (mặc định "iPhone 16e"), đồ hoạ mức thấp
#   tool/may-ao.sh chay [tên máy ảo]  bật máy ảo rồi chạy app (flutter run, máy chủ http://localhost:3000)
#   tool/may-ao.sh tat                tắt app, mọi máy ảo, ứng dụng Simulator, Gradle/Kotlin chạy nền → trả RAM
#   tool/may-ao.sh don                xoá máy ảo hỏng, bộ nhớ đệm build cũ của Xcode (giải phóng ổ đĩa)
#   tool/may-ao.sh ram                xem ứng dụng nào đang chiếm nhiều RAM
set -uo pipefail
cd "$(dirname "$0")/.."
DEVICE="${2:-iPhone 16e}"

udid_of() { xcrun simctl list devices available | grep -F "$1 (" | head -1 | grep -oE '[0-9A-F-]{36}'; }

case "${1:-}" in
  bat | chay)
    # Đồ hoạ mức thấp, không vẽ viền điện thoại: nhẹ hơn trên máy không có card đồ hoạ rời.
    defaults write com.apple.iphonesimulator GraphicsQualityOverride -int 10
    defaults write com.apple.iphonesimulator ShowChrome -bool false
    UDID="$(udid_of "$DEVICE")"
    [ -n "$UDID" ] || { echo "Không thấy máy ảo \"$DEVICE\". Xem danh sách: xcrun simctl list devices available"; exit 1; }
    # Chỉ để một máy ảo chạy.
    xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}' | grep -v "$UDID" | xargs -n1 xcrun simctl shutdown 2>/dev/null
    xcrun simctl boot "$UDID" 2>/dev/null
    open -a Simulator --args -CurrentDeviceUDID "$UDID"
    xcrun simctl bootstatus "$UDID" -b >/dev/null
    echo "Máy ảo $DEVICE đã bật."
    if [ "$1" = chay ]; then
      exec flutter run -d "$UDID" --dart-define=API_BASE="${API_BASE:-http://localhost:3000}"
    fi
    ;;
  tat)
    pkill -f "flutter_tools.snapshot run" 2>/dev/null
    xcrun simctl shutdown all 2>/dev/null
    osascript -e 'quit app "Simulator"' 2>/dev/null
    (cd android && ./gradlew --stop >/dev/null 2>&1)
    pkill -f KotlinCompileDaemon 2>/dev/null
    echo "Đã tắt máy ảo và các tiến trình build chạy nền."
    ;;
  don)
    xcrun simctl delete unavailable
    # Bản build cũ của Xcode; lần build sau tự tạo lại (lâu hơn một lần).
    du -sh ~/Library/Developer/Xcode/DerivedData 2>/dev/null
    rm -rf ~/Library/Developer/Xcode/DerivedData/*
    echo "Đã dọn máy ảo hỏng và bộ nhớ đệm build của Xcode."
    ;;
  ram)
    echo "RAM đang dùng nhiều nhất (MB):"
    ps -Ao rss,comm -m | awk 'NR>1 && NR<=13 {printf "%7.0f  %s\n", $1/1024, $2}' | sed 's#.*/\(.*\)$#&#'
    memory_pressure | tail -1
    ;;
  *)
    sed -n 2,8p "$0" | sed 's/^# \{0,1\}//'
    exit 1
    ;;
esac
