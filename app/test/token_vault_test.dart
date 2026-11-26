import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/state/token_vault.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Kho giả thay Keychain / Keystore.
class _Vault implements TokenVault {
  String? value;
  @override
  Future<String?> read() async => value;
  @override
  Future<void> write(String token) async => value = token;
  @override
  Future<void> delete() async => value = null;
}

const _user = {'id': 'u1', 'phone': '0912345678'};

void main() {
  test('bản app cũ lưu mã phiên trong SharedPreferences: chuyển sang kho bảo mật, xoá bản cũ, vẫn đăng nhập', () async {
    SharedPreferences.setMockInitialValues({'auth.token': 'cu', 'auth.user': jsonEncode(_user)});
    final prefs = await SharedPreferences.getInstance();
    final vault = _Vault();
    final token = await loadToken(prefs, vault);
    expect(token, 'cu');
    expect(vault.value, 'cu');
    expect(prefs.getString('auth.token'), isNull, reason: 'không còn mã phiên dạng chữ thường');
    final api = ApiClient(baseUrl: 'http://test');
    final auth = AuthModel(prefs, api, vault: vault, token: token);
    expect(auth.loggedIn, isTrue);
    expect(api.token, 'cu');
  });

  test('cài lại app (iPhone còn giữ Keychain) mà không còn thông tin tài khoản: bỏ mã cũ', () async {
    SharedPreferences.setMockInitialValues({});
    final vault = _Vault()..value = 'sot-lai';
    expect(await loadToken(await SharedPreferences.getInstance(), vault), isNull);
    expect(vault.value, isNull);
  });

  test('đăng nhập ghi mã vào kho bảo mật, không ghi vào SharedPreferences; đăng xuất xoá khỏi kho', () async {
    SharedPreferences.setMockInitialValues({});
    final prefs = await SharedPreferences.getInstance();
    final vault = _Vault();
    final api = ApiClient(
      baseUrl: 'http://test',
      client: MockClient((req) async => http.Response(
            jsonEncode(req.url.path == '/api/auth/login' ? {'token': 'moi', 'user': _user} : {'ok': true}),
            200,
            headers: {'content-type': 'application/json'},
          )),
    );
    final auth = AuthModel(prefs, api, vault: vault);
    await auth.login('0912345678', 'matkhau');
    expect(vault.value, 'moi');
    expect(prefs.getString('auth.token'), isNull);
    expect(prefs.getString('auth.user'), isNotNull);
    await auth.logout();
    expect(vault.value, isNull);
    expect(auth.loggedIn, isFalse);
  });
}
