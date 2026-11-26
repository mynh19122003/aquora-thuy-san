import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Nơi giữ mã phiên đăng nhập. Mã này cho phép dùng tài khoản mà không cần mật khẩu, nên không để chung với dữ liệu
/// thường (SharedPreferences là file chữ thường, Android còn có thể sao lưu lên mạng).
abstract class TokenVault {
  Future<String?> read();
  Future<void> write(String token);
  Future<void> delete();
}

/// Kho bảo mật của hệ điều hành: Keychain (iPhone), Keystore (Android), Credential Locker / DPAPI (Windows).
class SecureTokenVault implements TokenVault {
  static const _key = 'auth.token';
  final _storage = const FlutterSecureStorage(
    // Chỉ đọc được khi máy đã mở khoá ít nhất một lần, không đi theo bản sao lưu iCloud sang máy khác.
    iOptions: IOSOptions(accessibility: KeychainAccessibility.first_unlock_this_device),
  );

  @override
  Future<String?> read() async {
    try {
      return await _storage.read(key: _key);
    } catch (_) {
      return null; // kho hỏng (hiếm, vd. đổi khoá máy): coi như chưa đăng nhập
    }
  }

  @override
  Future<void> write(String token) async {
    try {
      await _storage.write(key: _key, value: token);
    } catch (_) {}
  }

  @override
  Future<void> delete() async {
    try {
      await _storage.delete(key: _key);
    } catch (_) {}
  }
}

/// Đọc mã phiên khi mở app. Bản app cũ lưu mã trong SharedPreferences: chuyển sang kho bảo mật rồi xoá bản cũ.
/// Mã còn trong kho nhưng không có thông tin tài khoản (cài lại app trên iPhone, Keychain còn giữ): bỏ.
Future<String?> loadToken(SharedPreferences prefs, TokenVault vault) async {
  const oldKey = 'auth.token', userKey = 'auth.user';
  final old = prefs.getString(oldKey);
  if (old != null) {
    await vault.write(old);
    await prefs.remove(oldKey);
  }
  final token = await vault.read();
  if (token != null && prefs.getString(userKey) == null) {
    await vault.delete();
    return null;
  }
  return token;
}
