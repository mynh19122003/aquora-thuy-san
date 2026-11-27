#!/bin/sh
# Tạo khoá ký bản phát hành (upload key) cho Google Play. Chạy MỘT LẦN, tự đặt mật khẩu khi được hỏi.
# Kết quả: ~/aquora-keys/aquora-upload.jks và app/android/key.properties (cả hai KHÔNG đưa lên git).
# MẤT khoá này hoặc mật khẩu thì phải nhờ Google đặt lại khoá upload (mất vài ngày): sao lưu thư mục ~/aquora-keys.
set -e
DIR="$HOME/aquora-keys"; JKS="$DIR/aquora-upload.jks"
PROPS="$(cd "$(dirname "$0")/.." && pwd)/android/key.properties"
[ -f "$JKS" ] && { echo "Đã có $JKS, không tạo lại."; exit 1; }
mkdir -p "$DIR"; chmod 700 "$DIR"
printf "Mật khẩu cho khoá (ít nhất 6 ký tự, không hiện khi gõ): "; stty -echo; read -r PW; stty echo; echo
[ ${#PW} -ge 6 ] || { echo "Mật khẩu quá ngắn."; exit 1; }
keytool -genkeypair -v -keystore "$JKS" -alias upload -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass "$PW" -keypass "$PW" -dname "CN=Aquora, O=Aquora, C=VN"
printf "storeFile=%s\nstorePassword=%s\nkeyAlias=upload\nkeyPassword=%s\n" "$JKS" "$PW" "$PW" > "$PROPS"
chmod 600 "$PROPS" "$JKS"
echo "Xong. Khoá: $JKS · cấu hình: $PROPS. Hãy sao lưu thư mục $DIR và ghi nhớ mật khẩu."
