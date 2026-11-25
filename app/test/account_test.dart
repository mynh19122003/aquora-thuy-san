import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/account_screens.dart';
import 'package:aquora_app/ui/profile_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _FakeCatalog extends CatalogModel {
  _FakeCatalog(super.api) {
    catalog = Catalog.fromJson({'species': {}, 'diseases': [], 'products': []});
  }

  @override
  Future<void> load() async {}
}

const _token = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
http.Response _json(Object body, [int status = 200]) =>
    http.Response(jsonEncode(body), status, headers: {'content-type': 'application/json; charset=utf-8'});
Map<String, dynamic> _user({bool temp = false}) =>
    {'id': 'u1', 'phone': '0912345678', 'name': 'Anh Ba', if (temp) 'mustChangePassword': true};

/// Máy chủ giả ghi lại các yêu cầu; mật khẩu đúng là "dung123" (hoặc "tam123" cho mật khẩu tạm).
class _Server {
  final requests = <String>[];
  late final client = MockClient((req) async {
    requests.add(req.url.path);
    final body = req.body.isEmpty ? <String, dynamic>{} : jsonDecode(req.body) as Map<String, dynamic>;
    switch (req.url.path) {
      case '/api/auth/login':
        if (body['password'] == 'tam123') return _json({'token': _token, 'user': _user(temp: true)});
        if (body['password'] == 'dung123') return _json({'token': _token, 'user': _user()});
        return _json({'error': 'Số điện thoại hoặc mật khẩu không đúng.'}, 401);
      case '/api/me/password':
        if (body['current'] != 'dung123' && body['current'] != 'tam123') {
          return _json({'error': 'Mật khẩu hiện tại không đúng.'}, 400);
        }
        return _json({'token': _token, 'user': _user()});
      case '/api/me/delete':
        if (body['password'] != 'dung123') return _json({'error': 'Mật khẩu hiện tại không đúng.'}, 400);
        return _json({'ok': true, 'deletedCases': 2});
      case '/api/auth/logout':
        return _json({'ok': true});
    }
    return _json({'error': 'không có'}, 404);
  });
}

Future<(SharedPreferences, ApiClient)> _setup(_Server server, {bool loggedIn = false}) async {
  SharedPreferences.setMockInitialValues({
    if (loggedIn) 'auth.token': _token,
    if (loggedIn) 'auth.user': jsonEncode(_user()),
  });
  return (await SharedPreferences.getInstance(), ApiClient(client: server.client, baseUrl: 'http://test'));
}

Future<void> _pump(WidgetTester tester, Widget home, SharedPreferences prefs, ApiClient api,
    {Size size = const Size(390, 844), double scale = 1}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(MultiProvider(
    providers: [
      Provider<ApiClient>.value(value: api),
      ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api)),
      ChangeNotifierProvider(create: (_) => NavModel()),
      ChangeNotifierProvider(create: (_) => CartModel(prefs)),
      ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
      ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
      ChangeNotifierProvider(create: (_) => SettingsModel(prefs)),
      ChangeNotifierProvider(create: (_) => AuthModel(prefs, api)),
    ],
    child: MaterialApp(
      theme: buildTheme(),
      builder: (context, c) =>
          MediaQuery(data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(scale)), child: c!),
      home: home,
    ),
  ));
  await tester.pumpAndSettle();
}

AuthModel _auth(WidgetTester t) => t.element(find.byType(Scaffold).first).read<AuthModel>();

void main() {
  testWidgets('đăng nhập bằng mật khẩu tạm: bắt buộc đổi mật khẩu mới rồi mới vào', (tester) async {
    final server = _Server();
    final (prefs, api) = await _setup(server);
    await _pump(tester, const AuthScreen(), prefs, api);
    await tester.enterText(find.widgetWithText(TextFormField, 'Số điện thoại *'), '0912345678');
    await tester.enterText(find.widgetWithText(TextFormField, 'Mật khẩu *'), 'tam123');
    await tester.tap(find.widgetWithText(FilledButton, 'Đăng nhập'));
    await tester.pumpAndSettle();
    expect(find.byType(ChangePasswordScreen), findsOneWidget);
    expect(find.textContaining('mật khẩu tạm do chuyên gia đặt'), findsOneWidget);

    await tester.enterText(find.byKey(const Key('pw-current')), 'tam123');
    await tester.enterText(find.byKey(const Key('pw-new')), 'moi12345');
    await tester.enterText(find.byKey(const Key('pw-again')), 'khac1234');
    await tester.tap(find.widgetWithText(FilledButton, 'Đổi mật khẩu'));
    await tester.pumpAndSettle();
    expect(find.text('Hai lần nhập không khớp'), findsOneWidget);
    expect(server.requests, isNot(contains('/api/me/password')));

    await tester.enterText(find.byKey(const Key('pw-again')), 'moi12345');
    await tester.tap(find.widgetWithText(FilledButton, 'Đổi mật khẩu'));
    await tester.pumpAndSettle();
    expect(server.requests, contains('/api/me/password'));
    expect(find.byType(ChangePasswordScreen), findsNothing);
    final auth = tester.element(find.byType(MaterialApp)).read<AuthModel>();
    expect(auth.loggedIn, isTrue);
    expect(auth.user!.mustChangePassword, isFalse);
  });

  testWidgets('mật khẩu tạm mà bấm quay lại không đổi: đăng xuất', (tester) async {
    final server = _Server();
    final (prefs, api) = await _setup(server);
    await _pump(tester, const AuthScreen(), prefs, api);
    await tester.enterText(find.widgetWithText(TextFormField, 'Số điện thoại *'), '0912345678');
    await tester.enterText(find.widgetWithText(TextFormField, 'Mật khẩu *'), 'tam123');
    await tester.tap(find.widgetWithText(FilledButton, 'Đăng nhập'));
    await tester.pumpAndSettle();
    await tester.pageBack();
    await tester.pumpAndSettle();
    expect(tester.element(find.byType(MaterialApp)).read<AuthModel>().loggedIn, isFalse);
  });

  testWidgets('quên mật khẩu: mở yêu cầu chuyên gia gọi lại, ghi sẵn số điện thoại', (tester) async {
    final (prefs, api) = await _setup(_Server());
    await _pump(tester, const AuthScreen(), prefs, api);
    await tester.enterText(find.widgetWithText(TextFormField, 'Số điện thoại *'), '0912345678');
    await tester.tap(find.text('Quên mật khẩu?'));
    await tester.pumpAndSettle();
    expect(find.text('Yêu cầu chuyên gia gọi lại'), findsOneWidget);
    expect(find.textContaining('Quên mật khẩu tài khoản 0912345678'), findsOneWidget);
  });

  testWidgets('đăng ký có dòng đồng ý Điều khoản và Chính sách quyền riêng tư', (tester) async {
    final (prefs, api) = await _setup(_Server());
    await _pump(tester, const AuthScreen(startWithRegister: true), prefs, api);
    expect(find.text('Điều khoản sử dụng'), findsOneWidget);
    expect(find.text('Chính sách quyền riêng tư'), findsOneWidget);
  });

  testWidgets('tài khoản: có đổi mật khẩu, xoá tài khoản, chính sách; xoá sai mật khẩu báo ngay trong hộp thoại',
      (tester) async {
    final server = _Server();
    final (prefs, api) = await _setup(server, loggedIn: true);
    await _pump(tester, const ProfileScreen(), prefs, api);
    for (final t in ['Đổi mật khẩu', 'Chính sách quyền riêng tư', 'Điều khoản sử dụng']) {
      await tester.scrollUntilVisible(find.text(t), 200, scrollable: find.byType(Scrollable).first);
      expect(find.text(t), findsOneWidget);
    }
    await tester.scrollUntilVisible(find.text('Xoá tài khoản'), -200, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('Xoá tài khoản'));
    await tester.pumpAndSettle();
    expect(find.text('Xoá tài khoản?'), findsOneWidget);
    expect(find.textContaining('không khôi phục được'), findsOneWidget);

    await tester.enterText(find.byKey(const Key('delete-password')), 'sai');
    await tester.tap(find.widgetWithText(TextButton, 'Xoá tài khoản'));
    await tester.pumpAndSettle();
    expect(find.text('Mật khẩu hiện tại không đúng.'), findsOneWidget);
    expect(_auth(tester).loggedIn, isTrue);

    await tester.enterText(find.byKey(const Key('delete-password')), 'dung123');
    await tester.tap(find.widgetWithText(TextButton, 'Xoá tài khoản'));
    await tester.pumpAndSettle();
    expect(find.text('Xoá tài khoản?'), findsNothing);
    expect(_auth(tester).loggedIn, isFalse);
    expect(prefs.getString('auth.token'), isNull, reason: 'xoá phiên trên máy');
    expect(find.text('Đã xoá tài khoản'), findsOneWidget);
    expect(find.text('Đăng nhập / Đăng ký'), findsOneWidget);
  });

  // Không tràn bố cục ở mọi cỡ màn hình và cỡ chữ.
  const sizes = {'điện thoại nhỏ': Size(320, 568), 'điện thoại ngang': Size(844, 390), 'máy tính': Size(1440, 900)};
  for (final e in sizes.entries) {
    for (final scale in [1.0, 1.3]) {
      testWidgets('bố cục Đổi mật khẩu, Tài khoản, hộp thoại xoá · ${e.key} · chữ x$scale', (tester) async {
        final (prefs, api) = await _setup(_Server(), loggedIn: true);
        await _pump(tester, const ChangePasswordScreen(forced: true), prefs, api, size: e.value, scale: scale);
        expect(tester.takeException(), isNull);
        await _pump(tester, const ProfileScreen(), prefs, api, size: e.value, scale: scale);
        await tester.scrollUntilVisible(find.text('Xoá tài khoản'), 200, scrollable: find.byType(Scrollable).first);
        await tester.ensureVisible(find.text('Xoá tài khoản'));
        await tester.pumpAndSettle();
        await tester.tap(find.text('Xoá tài khoản'));
        await tester.pumpAndSettle();
        expect(find.text('Xoá tài khoản?'), findsOneWidget);
        expect(tester.takeException(), isNull);
      });
    }
  }
}
