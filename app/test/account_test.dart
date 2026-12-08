import 'dart:async';
import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/state/reminders.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/account_screens.dart';
import 'package:aquora_app/ui/otp_screen.dart';
import 'package:aquora_app/ui/profile_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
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
  _Server({this.demoCode, this.confirmation});

  final String? demoCode;
  final Completer<void>? confirmation;
  final requests = <String>[];
  final bodies = <String, Map<String, dynamic>>{};
  late final client = MockClient((req) async {
    requests.add(req.url.path);
    final body = req.body.isEmpty ? <String, dynamic>{} : jsonDecode(req.body) as Map<String, dynamic>;
    bodies[req.url.path] = body;
    switch (req.url.path) {
      // OTP thử: mã đúng là 123456.
      case '/api/auth/otp':
        return _json({'ok': true, 'resendIn': 60, 'expiresIn': 300, if (demoCode != null) 'demoCode': demoCode});
      case '/api/auth/register':
      case '/api/auth/reset':
        if (body['otp'] != '123456') return _json({'error': 'Mã không đúng. Còn 4 lần thử.', 'otp': true}, 400);
        await confirmation?.future;
        return _json({'token': _token, 'user': _user()});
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

class _FakeDemoOtpNotifier implements DemoOtpNotifier {
  final codes = <String>[];

  @override
  Future<void> showDemoOtp(String code) async => codes.add(code);
}

Future<(SharedPreferences, ApiClient)> _setup(_Server server, {bool loggedIn = false}) async {
  SharedPreferences.setMockInitialValues({
    if (loggedIn) 'auth.token': _token,
    if (loggedIn) 'auth.user': jsonEncode(_user()),
  });
  return (await SharedPreferences.getInstance(), ApiClient(client: server.client, baseUrl: 'http://test'));
}

Future<void> _pump(WidgetTester tester, Widget home, SharedPreferences prefs, ApiClient api,
    {Size size = const Size(390, 844), double scale = 1, DemoOtpNotifier? notifications}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(MultiProvider(
    providers: [
      Provider<ApiClient>.value(value: api),
      if (notifications != null) Provider<DemoOtpNotifier>.value(value: notifications),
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
  group('mã OTP', () {
    testWidgets('đăng ký giả lập: hiện thông báo, chạm mã để điền và xác nhận', (tester) async {
      final confirmation = Completer<void>();
      final server = _Server(demoCode: '123456', confirmation: confirmation);
      final notifications = _FakeDemoOtpNotifier();
      final (prefs, api) = await _setup(server);
      await _pump(tester, const AuthScreen(startWithRegister: true), prefs, api, notifications: notifications);
      await tester.enterText(find.widgetWithText(TextFormField, 'Số điện thoại *'), '0912345678');
      await tester.enterText(find.widgetWithText(TextFormField, 'Mật khẩu *'), 'matkhau1');
      await tester.tap(find.widgetWithText(FilledButton, 'Đăng ký'));
      await tester.pumpAndSettle();
      expect(notifications.codes, ['123456']);
      final demoOtp = find.byKey(const Key('demo-otp-code'));
      final otpInput = find.byKey(const Key('otp-code'));
      expect(find.text('Mã OTP của bạn: 123456'), findsOneWidget);
      expect(find.text('Chạm để tự điền'), findsOneWidget);
      await tester.pump(const Duration(seconds: 1));
      expect(tester.widget<TextField>(otpInput).controller!.text, isEmpty);
      expect(server.requests, isNot(contains('/api/auth/register')));
      await tester.tap(demoOtp);
      await tester.pump();
      expect(tester.widget<TextField>(otpInput).controller!.text, '123456');
      expect(server.bodies['/api/auth/register']!['otp'], '123456');
      confirmation.complete();
      await tester.pumpAndSettle();
      expect(find.byType(OtpScreen), findsNothing);
      expect(tester.element(find.byType(MaterialApp)).read<AuthModel>().loggedIn, isTrue);
    });

    testWidgets('gửi lại mã giả lập: chạm mã mới để xác nhận khi không có thông báo', (tester) async {
      final server = _Server(demoCode: '123456');
      final (prefs, api) = await _setup(server);
      String? submitted;
      await _pump(
          tester,
          OtpScreen(
            phone: '0912345678',
            purpose: 'reset',
            resendIn: 0,
            demoCode: '654321',
            submit: (code) async => submitted = code,
          ),
          prefs,
          api);
      expect(find.text('Mã OTP của bạn: 654321'), findsOneWidget);
      await tester.tap(find.widgetWithText(TextButton, 'Gửi lại mã'));
      await tester.pumpAndSettle();
      expect(find.text('Mã OTP của bạn: 654321'), findsNothing);
      expect(find.text('Mã OTP của bạn: 123456'), findsOneWidget);
      expect(submitted, isNull);
      await tester.tap(find.byKey(const Key('demo-otp-code')));
      await tester.pumpAndSettle();
      expect(submitted, '123456');
      expect(server.bodies['/api/auth/otp']!['purpose'], 'reset');
      await tester.pumpWidget(const SizedBox());
    });

    testWidgets('đăng ký: mã sai báo dưới ô, Ctrl+V trên Windows điền đủ 6 số và xác nhận', (tester) async {
      final messenger = tester.binding.defaultBinaryMessenger;
      messenger.setMockMethodCallHandler(SystemChannels.platform, (call) async {
        if (call.method == 'Clipboard.getData') return {'text': '123456'};
        return null;
      });
      addTearDown(() => messenger.setMockMethodCallHandler(SystemChannels.platform, null));
      final confirmation = Completer<void>();
      final server = _Server(confirmation: confirmation);
      final (prefs, api) = await _setup(server);
      await _pump(tester, const AuthScreen(startWithRegister: true), prefs, api);
      await tester.enterText(find.widgetWithText(TextFormField, 'Số điện thoại *'), '0912345678');
      await tester.enterText(find.widgetWithText(TextFormField, 'Mật khẩu *'), 'matkhau1');
      await tester.tap(find.widgetWithText(FilledButton, 'Đăng ký'));
      await tester.pumpAndSettle();
      expect(server.bodies['/api/auth/otp'], {'phone': '+84912345678', 'purpose': 'register'});
      expect(server.requests, isNot(contains('/api/auth/register')), reason: 'chưa nhập mã thì chưa tạo tài khoản');
      expect(find.byType(OtpScreen), findsOneWidget);
      expect(find.byKey(const Key('demo-otp-code')), findsNothing);
      expect(find.textContaining('+84 912 345 678'), findsOneWidget);
      // 6 ô mã riêng: gõ dở thì hiện từng số trong từng ô.
      await tester.enterText(find.byKey(const Key('otp-code')), '12');
      await tester.pump();
      expect(find.text('1'), findsOneWidget);
      expect(find.text('2'), findsOneWidget);
      expect(find.text('Gửi lại mã sau 60s'), findsOneWidget);

      await tester.enterText(find.byKey(const Key('otp-code')), '111111'); // đủ 6 số thì tự gửi
      await tester.pumpAndSettle();
      expect(find.text('Mã không đúng. Còn 4 lần thử.'), findsOneWidget);
      expect(find.text('1'), findsNothing, reason: 'mã sai thì xoá 6 ô để gõ lại ngay');
      expect(tester.element(find.byType(MaterialApp)).read<AuthModel>().loggedIn, isFalse);

      await tester.tap(find.byKey(const Key('otp-code')));
      await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft, platform: 'windows');
      await tester.sendKeyEvent(LogicalKeyboardKey.keyV, platform: 'windows');
      await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft, platform: 'windows');
      await tester.pump();
      for (final digit in '123456'.split('')) {
        expect(find.text(digit), findsOneWidget);
      }
      confirmation.complete();
      await tester.pumpAndSettle();
      expect(server.bodies['/api/auth/register']!['otp'], '123456');
      expect(server.bodies['/api/auth/register']!['password'], 'matkhau1');
      expect(find.byType(OtpScreen), findsNothing);
      expect(tester.element(find.byType(MaterialApp)).read<AuthModel>().loggedIn, isTrue);
    }, variant: const TargetPlatformVariant({TargetPlatform.windows}));

    testWidgets('gửi lại mã: chờ hết 60 giây mới bấm được', (tester) async {
      final server = _Server();
      final (prefs, api) = await _setup(server);
      await _pump(tester, OtpScreen(phone: '0912345678', purpose: 'register', submit: (_) async {}), prefs, api);
      final resend = find.widgetWithText(TextButton, 'Gửi lại mã sau 60s');
      expect(tester.widget<TextButton>(resend).onPressed, isNull);
      await tester.pump(const Duration(seconds: 61));
      await tester.tap(find.widgetWithText(TextButton, 'Gửi lại mã'));
      await tester.pumpAndSettle();
      expect(server.requests.where((r) => r == '/api/auth/otp'), hasLength(1));
      expect(find.text('Gửi lại mã sau 60s'), findsOneWidget, reason: 'đếm lại từ đầu');
      await tester.pumpWidget(const SizedBox()); // đóng màn để dừng đồng hồ đếm
    });

    testWidgets('quên mật khẩu: nhập mật khẩu mới, nhận mã, đặt lại và đăng nhập luôn', (tester) async {
      final server = _Server();
      final (prefs, api) = await _setup(server);
      await _pump(tester, const AuthScreen(), prefs, api);
      await tester.enterText(find.widgetWithText(TextFormField, 'Số điện thoại *'), '0912345678');
      await tester.tap(find.text('Quên mật khẩu?'));
      await tester.pumpAndSettle();
      expect(find.byType(ForgotPasswordScreen), findsOneWidget);
      expect(find.widgetWithText(TextFormField, '912345678'), findsOneWidget, reason: 'điền sẵn số');
      await tester.enterText(find.byKey(const Key('reset-new')), 'moi12345');
      await tester.enterText(find.byKey(const Key('reset-again')), 'khac1234');
      await tester.tap(find.widgetWithText(FilledButton, 'Gửi mã xác minh'));
      await tester.pumpAndSettle();
      expect(find.text('Hai lần nhập không khớp'), findsOneWidget);
      expect(server.requests, isNot(contains('/api/auth/otp')));

      await tester.enterText(find.byKey(const Key('reset-again')), 'moi12345');
      await tester.tap(find.widgetWithText(FilledButton, 'Gửi mã xác minh'));
      await tester.pumpAndSettle();
      expect(server.bodies['/api/auth/otp']!['purpose'], 'reset');
      expect(find.byType(OtpScreen), findsOneWidget);
      await tester.enterText(find.byKey(const Key('otp-code')), '123456');
      await tester.pumpAndSettle();
      expect(server.bodies['/api/auth/reset'], {'phone': '+84912345678', 'otp': '123456', 'password': 'moi12345'});
      expect(find.byType(ForgotPasswordScreen), findsNothing);
      expect(tester.element(find.byType(MaterialApp)).read<AuthModel>().loggedIn, isTrue);
    });
  });

  testWidgets('đăng nhập tài khoản khác số đang lưu trên máy: hồ sơ đổi theo tài khoản, không hiện số cũ',
      (tester) async {
    final server = _Server();
    final (prefs, api) = await _setup(server);
    await prefs.setString('profile.phone', '0987000111');
    await prefs.setString('profile.name', 'Người cũ');
    await _pump(tester, const AuthScreen(), prefs, api);
    expect(find.widgetWithText(TextFormField, '987000111'), findsOneWidget,
        reason: 'điền sẵn số trên máy, dạng sau +84');
    await tester.enterText(find.widgetWithText(TextFormField, 'Số điện thoại *'), '0912345678');
    await tester.enterText(find.widgetWithText(TextFormField, 'Mật khẩu *'), 'dung123');
    await tester.tap(find.widgetWithText(FilledButton, 'Đăng nhập'));
    await tester.pumpAndSettle();
    expect(server.bodies['/api/auth/login']!['phone'], '+84912345678');
    expect(prefs.getString('profile.phone'), '0912345678');
    expect(prefs.getString('profile.name'), 'Anh Ba');
  });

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

  testWidgets('không nhận được mã: mở yêu cầu chuyên gia gọi lại, ghi sẵn số điện thoại', (tester) async {
    final (prefs, api) = await _setup(_Server());
    await _pump(tester, OtpScreen(phone: '0912345678', purpose: 'reset', submit: (_) async {}), prefs, api);
    await tester.tap(find.text('Không nhận được mã?'));
    await tester.pumpAndSettle();
    expect(find.text('Yêu cầu chuyên gia gọi lại'), findsOneWidget);
    expect(find.textContaining('Không nhận được mã xác minh gửi tới số 0912345678'), findsOneWidget);
    await tester.pumpWidget(const SizedBox()); // đóng màn để dừng đồng hồ đếm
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
    final deleteRow = find.text('Xoá tài khoản');
    await tester.scrollUntilVisible(deleteRow, -200, scrollable: find.byType(Scrollable).first);
    await tester.ensureVisible(deleteRow);
    await tester.pumpAndSettle();
    await tester.tap(deleteRow);
    await tester.pumpAndSettle();
    expect(find.text('Xoá tài khoản?'), findsOneWidget);
    expect(find.textContaining('không khôi phục được'), findsOneWidget);

    await tester.enterText(find.byKey(const Key('delete-password')), 'sai');
    await tester.tap(find.widgetWithText(FilledButton, 'Xoá tài khoản'));
    await tester.pumpAndSettle();
    expect(find.text('Mật khẩu hiện tại không đúng.'), findsOneWidget);
    expect(_auth(tester).loggedIn, isTrue);

    await tester.enterText(find.byKey(const Key('delete-password')), 'dung123');
    await tester.tap(find.widgetWithText(FilledButton, 'Xoá tài khoản'));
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
