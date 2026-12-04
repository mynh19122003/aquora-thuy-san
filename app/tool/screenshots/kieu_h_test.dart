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
import 'package:aquora_app/ui/otp_screen.dart';
import 'package:aquora_app/ui/permissions.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:aquora_app/data/feeding.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/ui/analyzing_screen.dart';
import 'package:aquora_app/ui/diagnosis_result_screen.dart';
import 'package:aquora_app/ui/disease_screen.dart';
import 'package:aquora_app/ui/chat_screen.dart';
import 'package:aquora_app/ui/expert.dart';
import 'package:aquora_app/ui/history_screen.dart';
import 'package:aquora_app/ui/nutrition_screen.dart';
import 'package:aquora_app/ui/profile_screen.dart';
import 'package:aquora_app/ui/reminders_screen.dart';
import 'package:aquora_app/ui/water_screen.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:provider/provider.dart';

const _out = '../../build/screenshots/kieu-h';

/// Nạp Inter và Material Icons để ảnh giống app thật.
Future<void> _loadFonts() async {
  final inter = FontLoader('Inter')..addFont(rootBundle.load('assets/fonts/Inter-Variable.ttf'));
  await inter.load();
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

Map<String, dynamic> _catalog() {
  final file = File('build/screenshots/catalog.json');
  final data = file.existsSync() ? jsonDecode(file.readAsStringSync()) as Map<String, dynamic> : <String, dynamic>{};
  data['species'] ??= {'tom-the': 'Tôm thẻ chân trắng', 'tom-su': 'Tôm sú', 'ca-tra': 'Cá tra'};
  data['features'] = {...(data['features'] as Map<String, dynamic>? ?? {}), 'shop': true};
  data['aiEnabled'] = true;
  data['galleries'] = {};
  data['contact'] = {};
  final diseases = (data['diseases'] as List?) ?? [];
  data['diseases'] = [
    if (diseases.isEmpty)
      {
        'id': 'benh-minh-hoa',
        'name': 'Bệnh đường ruột ở tôm',
        'group': 'tom',
        'species': ['tom-the'],
        'summary': 'Tôm giảm ăn, đường ruột đứt đoạn.',
        'symptoms': ['Giảm ăn', 'Đường ruột đứt đoạn'],
      },
    for (final disease in diseases.cast<Map<String, dynamic>>()) {...disease, 'images': []},
  ];
  final nutrition = data['nutrition'] as Map<String, dynamic>? ?? {};
  final guides = (nutrition['guides'] as List?) ?? [];
  nutrition['guides'] = [
    if (guides.isEmpty)
      {
        'id': 'cam-nang-minh-hoa',
        'title': 'Theo dõi sức ăn của tôm',
        'summary': 'Quan sát lượng thức ăn còn lại sau mỗi cữ.',
        'species': ['tom-the'],
        'points': ['Kiểm tra sàng ăn sau mỗi cữ.'],
      },
    for (final guide in guides.cast<Map<String, dynamic>>()) {...guide, 'images': []},
  ];
  data['nutrition'] = nutrition;
  return data;
}

ApiClient _api(Map<String, dynamic> catalog, {required bool offline}) => ApiClient(
      baseUrl: 'http://test',
      client: MockClient((req) async {
        final path = req.url.path;
        if (offline && path == '/api/catalog') throw http.ClientException('Mất mạng giả lập');
        final Object body = switch (path) {
          '/api/catalog' => catalog,
          '/api/me/cases' => [
              {
                'id': 'ca-minh-hoa',
                'createdAt': '2026-12-02T09:00:00+07:00',
                'type': 'benh',
                'description': 'Tôm giảm ăn và gan nhạt màu.',
                'ai': {'name': 'Kết quả minh hoạ', 'confidence': 72},
                'status': 'da-lien-he',
                'reply': {'text': 'Theo dõi lượng ăn và kiểm tra oxy.'},
              },
            ],
          '/api/me/sync' => {},
          '/api/me/chat' => {
              'messages': [
                {
                  'id': 'c1',
                  'from': 'user',
                  'text': 'Ao tôm 40 ngày, sáng nay thấy phân trắng nổi ở góc ao.',
                  'at': '2026-12-04T07:10:00+07:00'
                },
                {
                  'id': 'c2',
                  'from': 'staff',
                  'by': 'Kỹ sư Hà',
                  'text': 'Anh giảm 30% thức ăn hôm nay, bật thêm quạt nước và chụp giúp em ảnh đường ruột tôm nhé.',
                  'at': '2026-12-04T07:25:00+07:00'
                },
                {
                  'id': 'c3',
                  'from': 'user',
                  'text': 'Dạ, em gửi ảnh qua mục Chẩn đoán rồi.',
                  'at': '2026-12-04T07:40:00+07:00'
                },
              ],
              'unread': 0,
            },
          _ => {'error': 'Không có dữ liệu giả lập'},
        };
        return http.Response.bytes(utf8.encode(jsonEncode(body)),
            {'/api/catalog', '/api/me/cases', '/api/me/sync', '/api/me/chat'}.contains(path) ? 200 : 404,
            headers: {'content-type': 'application/json; charset=utf-8'});
      }),
    );
Future<void> _shot(WidgetTester t, String name, {required bool animated}) async {
  if (animated) {
    await t.pump();
    await t.pump(const Duration(milliseconds: 400));
  } else {
    await t.pumpAndSettle(const Duration(milliseconds: 100));
  }
  // Ảnh trong app (logo…) tải bất đồng bộ: nạp xong rồi mới chụp.
  await t.runAsync(() async {
    for (final e in find.byType(Image).evaluate()) {
      await precacheImage((e.widget as Image).image, e);
    }
  });
  if (animated) {
    await t.pump();
    await t.pump(const Duration(milliseconds: 400));
  } else {
    await t.pumpAndSettle(const Duration(milliseconds: 100));
  }
  await expectLater(find.byType(MaterialApp).first, matchesGoldenFile('$_out/$name.png'));
}

void main() {
  setUpAll(_loadFonts);

  void capture(String suffix, Size size, TargetPlatform platform, {bool checkAccessibleLayout = false}) {
    testWidgets(checkAccessibleLayout ? 'Bố cục và giảm chuyển động $suffix' : 'Ảnh sau khi sửa $suffix', (t) async {
      if (checkAccessibleLayout) {
        t.platformDispatcher.textScaleFactorTestValue = 1.3;
        t.platformDispatcher.accessibilityFeaturesTestValue = const FakeAccessibilityFeatures(disableAnimations: true);
        addTearDown(t.platformDispatcher.clearTextScaleFactorTestValue);
        addTearDown(t.platformDispatcher.clearAccessibilityFeaturesTestValue);
      }

      final catalog = _catalog();
      final diseases = (catalog['diseases'] as List).cast<Map<String, dynamic>>();
      final disease =
          diseases.firstWhere((d) => (d['species'] as List).contains('tom-the'), orElse: () => diseases.first);
      final diagnosis = DiagnoseResponse.fromJson({
        'id': 'ca-minh-hoa',
        'disease': disease,
        'result': {
          'species': 'Tôm thẻ chân trắng',
          'disease_id': disease['id'],
          'confidence': 72,
          'summary': 'Tôm giảm ăn, màu gan nhạt. Cần kiểm tra thêm.',
          'observed_signs': ['Giảm ăn', 'Gan nhạt màu'],
          'immediate_actions': ['Kiểm tra oxy và pH trong ao.', 'Theo dõi lượng ăn của tôm.'],
          'needs_lab_test': true,
        },
      });
      final unknown = DiagnoseResponse.fromJson({
        'id': 'ca-chua-ro',
        'result': {
          'confidence': 0,
          'photo_tips': 'Chụp rõ toàn thân, mang và gan tuỵ.',
        },
      });
      final water = WaterDiagnoseResponse.fromJson({
        'id': 'nuoc-minh-hoa',
        'result': {
          'image_type': 'nuoc',
          'water_color': 'Xanh đậm',
          'status': 'warn',
          'confidence': 74,
          'summary': 'Màu nước cần được theo dõi thêm.',
          'issues': ['Nước có màu xanh đậm.'],
          'actions': ['Đo pH và oxy vào sáng sớm.'],
        },
      });
      final pond = Pond(
        id: 'ao-mau',
        name: 'Ao số 1',
        species: 'tom-the',
        stocked: 50000,
        stockedAt: DateTime(2026, 11, 1),
        initialWeight: 0.5,
        avgWeight: 8.5,
      );
      Future<void> start({bool welcomed = true, bool offline = false, bool signedIn = false}) async {
        await t.pumpWidget(const SizedBox.shrink());
        await t.pump();
        SharedPreferences.setMockInitialValues({
          'welcomed': welcomed,
          'ponds': jsonEncode([pond.toJson()]),
          'history': jsonEncode([
            HistoryEntry(kind: HistoryKind.disease, createdAt: DateTime(2026, 12, 2, 9), raw: diagnosis.raw).toJson(),
            HistoryEntry(kind: HistoryKind.water, createdAt: DateTime(2026, 12, 1, 15), raw: water.raw).toJson(),
          ]),
          if (signedIn) ...{
            'auth.token': 'gia-lap-cuc-bo',
            'auth.user': jsonEncode({'phone': '0912345678', 'name': 'Người nuôi thử'}),
          },
          if (offline) 'catalog.cache': jsonEncode(catalog),
        });
        await t.pumpWidget(buildApp(await SharedPreferences.getInstance(),
            api: _api(catalog, offline: offline), token: signedIn ? 'gia-lap-cuc-bo' : null));
        await t.pumpAndSettle();
      }

      t.view.physicalSize = size;
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);

      Finder navigatorFinder() => find.byType(Navigator).first;
      NavigatorState navigator() => t.state<NavigatorState>(navigatorFinder());
      BuildContext screenContext() => t.element(navigatorFinder());
      Future<void> shot(String name, {bool animated = false}) async {
        if (!checkAccessibleLayout) {
          await _shot(t, '$name-$suffix', animated: animated);
          return;
        }
        if (animated) {
          await t.pump();
          await t.pump(const Duration(milliseconds: 400));
        } else {
          await t.pumpAndSettle();
        }
        expect(t.takeException(), isNull, reason: '$name · $suffix · chữ ×1,3');
      }

      Future<void> open(Widget screen) async {
        unawaited(navigator().push<void>(MaterialPageRoute(builder: (_) => screen)));
        await t.pumpAndSettle();
      }

      Future<void> close() async {
        navigator().pop();
        await t.pumpAndSettle();
      }

      Future<void> route(String name, Widget screen) async {
        await open(screen);
        await shot(name);
        await close();
      }

      Future<void> tab(int tab) async {
        screenContext().read<NavModel>().go(tab);
        await t.pumpAndSettle();
      }

      await start(welcomed: false);
      await shot('H06-ChaoMung');
      await start();
      await shot('H1-TrangChu');

      await tab(NavModel.diagnose);
      await shot('H2-ChanDoanBenh');
      final description = find.byWidgetPredicate((w) => w is TextField && w.controller != null && w.maxLines == 6);
      await t.scrollUntilVisible(description, 170,
          scrollable: find.descendant(of: find.byType(PageList), matching: find.byType(Scrollable)).first);
      await t.enterText(description, 'Tôm 35 ngày, ăn ít và gan nhạt màu.');
      FocusManager.instance.primaryFocus?.unfocus();
      await t.pumpAndSettle();
      unawaited(confirmAiSharing(screenContext(), 'ảnh và thông tin về tình trạng ao nuôi bạn cung cấp'));
      await shot('H11-DongY');
      await close();
      final work = Completer<DiagnoseResponse>();
      unawaited(navigator().push<void>(MaterialPageRoute(builder: (_) => AnalyzingScreen(work: work.future))));
      await shot('H12-DangPhanTich', animated: true);
      await close();
      await route('H13-KetQuaBenh', DiagnosisResultScreen(diagnosis));
      await route('H14-ChuaRo', DiagnosisResultScreen(unknown));

      await tab(NavModel.water);
      await shot('H16-NhapNuoc');
      await route('H3-MauNuoc', WaterResultScreen(water));

      await route('H5-TinhLuongAn', const NutritionScreen());
      await route('H17-AoCuaToi', const NutritionScreen(initialTab: NutritionScreen.ponds));
      await route('H18-ChiTietAo', const PondScreen(pondId: 'ao-mau'));
      await route('H4-HuongDanChoAn', const NutritionScreen(initialTab: NutritionScreen.guides));
      await route('H19-HoiAI', const NutritionScreen(initialTab: NutritionScreen.ask));

      await tab(NavModel.library);
      await shot('H20-ThuVien');
      await route('H21-ChiTietBenh', DiseaseScreen(Disease.fromJson(disease)));
      await route('H22-LichSu', const HistoryScreen());
      await route('H07-DangNhap', const AuthScreen());
      await route('H08-DangKy', const AuthScreen(startWithRegister: true));
      await route('H09-OTP', OtpScreen(phone: '0912345678', purpose: 'register', submit: (_) async {}));
      await route('H10-QuenMatKhau', const ForgotPasswordScreen());
      await route('H25-NhacViec', const RemindersScreen());
      unawaited(ContactExpertSheet.show(screenContext()));
      await shot('H26-ChuyenGia');
      await close();
      await start(signedIn: true);
      await route('H23-AnhCuaToi', const MyCasesScreen());
      await route('H28-NhanChuyenGia', const ExpertChatScreen());
      await route('H29-TroChuyenAI', const AiChatScreen());
      await open(const ProfileScreen());
      await shot('H24-TaiKhoan');
      unawaited(DeleteAccountDialog.show(screenContext()));
      await shot('H27-XoaTaiKhoan');
      await close();
      await close();
      await start(offline: true);
      await shot('H15-MatMang');
    }, variant: TargetPlatformVariant({platform}));
  }

  capture('360', const Size(360, 780), TargetPlatform.android);
  capture('390', const Size(390, 844), TargetPlatform.android);
  capture('1280', const Size(1280, 800), TargetPlatform.windows);
  capture('375×780', const Size(375, 780), TargetPlatform.android, checkAccessibleLayout: true);
  capture('780×375', const Size(780, 375), TargetPlatform.android, checkAccessibleLayout: true);
}
