// ignore_for_file: invalid_use_of_visible_for_testing_member
// Chụp màn hình các màn chính KHÔNG cần máy ảo (nhẹ hơn nhiều so với Simulator trên máy ít RAM).
// Chạy bằng tool/chup-man-hinh.sh; ảnh ra build/screenshots/*.png. Không nằm trong thư mục test/ nên `flutter test`
// thường không chạy file này (ảnh phụ thuộc font của từng máy, không dùng để so sánh tự động).
import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/main.dart';
import 'package:aquora_app/ui/account_screens.dart';
import 'package:aquora_app/ui/ai_report.dart';
import 'package:aquora_app/ui/otp_screen.dart';
import 'package:aquora_app/ui/permissions.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Đường dẫn ảnh so với file test này; đọc file thì so với thư mục app/.
const _play = bool.fromEnvironment('PLAY_SCREENSHOTS');
const _out = _play ? '../../build/screenshots/play' : '../../build/screenshots';
const _outFromApp = 'build/screenshots';

/// Nạp font thật (Inter của app, biểu tượng Material của Flutter) để ảnh có chữ thay vì ô vuông.
Future<void> _loadFonts() async {
  final arimo = FontLoader('Inter')..addFont(rootBundle.load('assets/fonts/Inter-Variable.ttf'));
  await arimo.load();
  final root = Platform.environment['FLUTTER_ROOT'] ?? '';
  final dir = '$root/bin/cache/artifacts/material_fonts';
  // Biểu tượng Material, và Roboto (font mặc định của Material trên Android, dùng cho chữ trên nút).
  for (final (family, files) in [
    ('MaterialIcons', ['MaterialIcons-Regular.otf']),
    ('Roboto', ['Roboto-Regular.ttf', 'Roboto-Medium.ttf', 'Roboto-Bold.ttf']),
  ]) {
    final loader = FontLoader(family);
    for (final f in files.map((n) => File('$dir/$n')).where((f) => f.existsSync())) {
      loader.addFont(Future.value(ByteData.sublistView(f.readAsBytesSync())));
    }
    await loader.load();
  }
}

/// Máy chủ giả trả danh mục thật (lấy từ máy chủ local khi chạy script) để màn hình giống thật.
ApiClient _api() {
  final file = File('$_outFromApp/catalog.json');
  final catalog = file.existsSync() ? file.readAsStringSync() : '{"species":{},"diseases":[],"products":[]}';
  return ApiClient(
    baseUrl: 'http://test',
    client: MockClient((req) async {
      final body = req.url.path == '/api/catalog' ? catalog : jsonEncode({'error': 'không có'});
      return http.Response.bytes(utf8.encode(body), req.url.path == '/api/catalog' ? 200 : 404,
          headers: {'content-type': 'application/json; charset=utf-8'});
    }),
  );
}

Future<void> _shot(WidgetTester t, String name) async {
  await t.pumpAndSettle(const Duration(milliseconds: 100));
  // Ảnh trong app (logo…) tải bất đồng bộ: nạp xong rồi mới chụp.
  await t.runAsync(() async {
    for (final e in find.byType(Image).evaluate()) {
      await precacheImage((e.widget as Image).image, e);
    }
  });
  await t.pumpAndSettle(const Duration(milliseconds: 100));
  await expectLater(find.byType(MaterialApp).first, matchesGoldenFile('$_out/$name.png'));
}

void main() {
  setUpAll(_loadFonts);

  Future<void> start(WidgetTester t,
      {bool welcomed = true, Size size = _play ? const Size(360, 640) : const Size(390, 844)}) async {
    SharedPreferences.setMockInitialValues({'welcomed': welcomed});
    final scale = _play ? 3.0 : 2.0;
    t.view.physicalSize = size * scale;
    t.view.devicePixelRatio = scale;
    addTearDown(t.view.reset);
    await t.pumpWidget(buildApp(await SharedPreferences.getInstance(), api: _api()));
    await t.pumpAndSettle(const Duration(milliseconds: 100));
  }

  testWidgets('01 chào mừng', (t) async {
    await start(t, welcomed: false);
    await _shot(t, '01-chao-mung');
  });

  testWidgets('02-05 bốn tab chính', (t) async {
    await start(t);
    await _shot(t, '02-trang-chu');
    for (final (i, tab) in [('03-nuoc-ao', 'Nước ao'), ('04-chan-doan', 'Chẩn đoán'), ('05-thu-vien', 'Thư viện')]) {
      await t.tap(find.descendant(of: find.byType(HNavigationBar), matching: find.text(tab)));
      await _shot(t, i);
    }
  });

  testWidgets('Trang chủ và Chẩn đoán ở bố cục Windows 1280×800', (t) async {
    await start(t, size: const Size(1280, 800));
    await _shot(t, 'windows-trang-chu');
    await t.tap(find.text('Chẩn đoán bệnh').last);
    await _shot(t, 'windows-chan-doan');
  }, variant: const TargetPlatformVariant({TargetPlatform.windows}));

  testWidgets('06-07 đăng nhập, nhập mã OTP', (t) async {
    await start(t);
    final nav = t.state<NavigatorState>(find.byType(Navigator).first);
    nav.push(MaterialPageRoute(builder: (_) => const AuthScreen(startWithRegister: true)));
    await _shot(t, '06-dang-ky');
    nav.push(
        MaterialPageRoute(builder: (_) => OtpScreen(phone: '0912345678', purpose: 'register', submit: (_) async {})));
    await _shot(t, '07-nhap-ma');
  });

  testWidgets('mã OTP giả lập tự điền ở màn hình Android 360 dp', (t) async {
    await start(t, size: const Size(360, 780));
    final confirmed = Completer<void>();
    final nav = t.state<NavigatorState>(find.byType(Navigator).first);
    nav.push(MaterialPageRoute(
      builder: (_) => OtpScreen(
        phone: '0912345678',
        purpose: 'register',
        demoCode: '123456',
        submit: (_) => confirmed.future,
      ),
    ));
    await t.pumpAndSettle();
    await t.pump(const Duration(seconds: 1));
    await _shot(t, '07b-ma-gia-lap');
    confirmed.complete();
    await t.pumpAndSettle();
  });

  testWidgets('08 xin đồng ý gửi dữ liệu cho AI', (t) async {
    await start(t, size: const Size(320, 568));
    final context = t.element(find.byType(Navigator).first);
    confirmAiSharing(context, 'ảnh và thông tin về tình trạng ao nuôi bạn cung cấp');
    await _shot(t, '08-dong-y-gui-ai');
    await t.tap(find.text('Để sau'));
    await t.pumpAndSettle();
  });

  testWidgets('09 báo cáo nội dung AI', (t) async {
    await start(t, size: const Size(320, 568));
    final nav = t.state<NavigatorState>(find.byType(Navigator).first);
    nav.push(MaterialPageRoute(
        builder: (_) => Scaffold(
              appBar: AppBar(title: const Text('Kết quả chẩn đoán'), actions: const [
                ReportAiButton(kind: 'diagnosis', resultId: '001122334455', iconOnly: true),
              ]),
            )));
    await t.pumpAndSettle();
    await t.tap(find.byTooltip('Báo cáo nội dung AI'));
    await _shot(t, '09-bao-cao-noi-dung-ai');
  });
}
