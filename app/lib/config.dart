/// Địa chỉ máy chủ (dùng chung với website). Bản phát hành bắt buộc truyền khi build (tool/build-android-release.sh):
/// `flutter build appbundle --dart-define=API_BASE=https://ten-mien.vn`. Không truyền thì dùng máy chủ chạy trên máy
/// (chỉ để phát triển; Android cần 10.0.2.2 thay localhost trên máy ảo).
const apiBase = String.fromEnvironment('API_BASE', defaultValue: 'http://localhost:3000');

const appName = 'Tôm Cá Khoẻ';
