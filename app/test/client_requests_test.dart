// Kiểm tra các yêu cầu của khách (11/2026):
// - ẩn cửa hàng, giỏ hàng khi chưa đăng ký kinh doanh (bật lại từ máy chủ);
// - AI không chắc (≤ ngưỡng) thì gợi ý gửi mẫu xét nghiệm kèm mã ca;
// - mọi màn kết quả đều có nút "Liên hệ chuyên gia";
// - "Ảnh của tôi" yêu cầu đăng nhập.
import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/account_screens.dart';
import 'package:aquora_app/ui/chat_screen.dart';
import 'package:aquora_app/ui/diagnose_screen.dart';
import 'package:aquora_app/ui/diagnosis_result_screen.dart';
import 'package:aquora_app/ui/disease_screen.dart';
import 'package:aquora_app/ui/expert.dart';
import 'package:aquora_app/ui/library_screen.dart';
import 'package:aquora_app/ui/media.dart';
import 'package:aquora_app/ui/profile_screen.dart';
import 'package:aquora_app/ui/shell.dart';
import 'package:aquora_app/ui/water_screen.dart';
import 'package:aquora_app/ui/home_screen.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _FakeCatalog extends CatalogModel {
  _FakeCatalog(super.api, Catalog c) {
    catalog = c;
  }

  @override
  Future<void> load() async {}
}

final _product = {
  'id': 'iodine',
  'name': 'Iodine 90',
  'category': 'Xử lý nước',
  'unit': 'Chai 1 lít',
  'price': 185000,
  'dose': '1 lít / 1.500 m³',
  'description': 'Diệt khuẩn nước.',
};

final _disease = {
  'id': 'ems',
  'name': 'Hoại tử gan tuỵ cấp',
  'group': 'Vi khuẩn',
  'severity': 'Rất nguy hiểm',
  'species': ['tom-the'],
  'protocol': ['Giảm thức ăn'],
  'productIds': ['iodine'],
};

Catalog _catalog({
  bool shop = false,
  String labAddress = '',
  List<Map<String, String>> diagnoseGallery = const [],
}) =>
    Catalog.fromJson({
      'species': {
        'tom-the': 'Tôm thẻ chân trắng',
        'ca-chep': 'Cá chép',
        'tram-co': 'Cá trắm cỏ',
        'oc-buou': 'Ốc bươu, ốc nhồi'
      },
      'groups': [
        {
          'id': 'ca',
          'name': 'Cá',
          'subgroups': [
            {
              'id': 'ca',
              'name': 'Cá',
              'species': ['ca-chep', 'tram-co']
            }
          ]
        },
        {
          'id': 'tom',
          'name': 'Tôm',
          'subgroups': [
            {
              'id': 'tom',
              'name': 'Tôm',
              'species': ['tom-the']
            }
          ]
        },
        {
          'id': 'oc',
          'name': 'Ốc',
          'subgroups': [
            {
              'id': 'oc',
              'name': 'Ốc',
              'species': ['oc-buou']
            }
          ]
        },
      ],
      'diseases': [_disease],
      'products': [_product],
      'features': {'shop': shop},
      'contact': {'hotline': '', 'zalo': '', 'labAddress': labAddress},
      'labThreshold': 60,
      'galleries': {'diagnose': diagnoseGallery},
    });

const _outsideNotice = 'Chưa có trong thư viện — nhận định tham khảo của AI, cần chuyên gia xác nhận';
const _outsideSuggestion = {
  'name': 'Hội chứng tổn thương vây',
  'agent': 'Chưa rõ',
  'signs': ['Vây rách ở nhiều cá'],
  'actions': ['Kiểm tra và theo dõi chất lượng nước ao.', 'Liên hệ chuyên gia để được hướng dẫn lấy mẫu.'],
  'confidence': 78,
};

DiagnoseResponse _diagnosis(int confidence, {String diseaseId = 'ems', bool outside = false}) =>
    DiagnoseResponse.fromJson(jsonDecode(jsonEncode({
      'id': 'ca12345',
      'result': {
        'species': 'Tôm thẻ chân trắng',
        'disease_id': diseaseId,
        'confidence': confidence,
        'summary': 'Nhận định.',
        if (diseaseId == 'unknown') 'photo_tips': 'Chụp cận vùng tổn thương.',
        if (outside) 'outside_catalog': _outsideSuggestion,
      },
      'disease': diseaseId == 'ems' ? _disease : null,
      'products': [_product],
      if (outside) 'outside_catalog_notice': _outsideNotice,
    })) as Map<String, dynamic>);

Future<void> _pump(
  WidgetTester tester,
  Widget home, {
  bool shop = false,
  String labAddress = '',
  List<Map<String, String>> diagnoseGallery = const [],
  ApiClient? apiClient,
  String profilePhone = '',
  Size screenSize = const Size(390, 2600),
}) async {
  SharedPreferences.setMockInitialValues({if (profilePhone.isNotEmpty) 'profile.phone': profilePhone});
  final prefs = await SharedPreferences.getInstance();
  final api = apiClient ?? ApiClient();
  tester.view.physicalSize = screenSize;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(MultiProvider(
    providers: [
      Provider<ApiClient>.value(value: api),
      ChangeNotifierProvider<CatalogModel>(
        create: (_) => _FakeCatalog(
          api,
          _catalog(shop: shop, labAddress: labAddress, diagnoseGallery: diagnoseGallery),
        ),
      ),
      ChangeNotifierProvider(create: (_) => NavModel()),
      ChangeNotifierProvider(create: (_) => CartModel(prefs)),
      ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
      ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
      ChangeNotifierProvider(create: (_) => SettingsModel(prefs)),
      ChangeNotifierProvider(create: (_) => PondModel(prefs)),
      ChangeNotifierProvider(create: (_) => AuthModel(prefs, api)),
    ],
    child: MaterialApp(theme: buildTheme(), home: home),
  ));
  await tester.pump(const Duration(milliseconds: 300));
}

Finder _nav(String label) => find.descendant(of: find.byType(HNavigationBar), matching: find.text(label));

void main() {
  testWidgets('nút chat nổi ở trên thanh hành động chẩn đoán và mở chat', (tester) async {
    await _pump(tester, const AppShell(), screenSize: const Size(390, 844));
    const fab = Key('floating-ai-chat');
    expect(find.byKey(fab), findsOneWidget);
    await tester.tap(_nav('Chẩn đoán'));
    await tester.pumpAndSettle();
    final action = find.byType(BottomActionBar);
    expect(tester.getRect(find.byKey(fab)).bottom, lessThan(tester.getRect(action).top));
    await tester.tap(find.byKey(fab));
    await tester.pumpAndSettle();
    expect(find.byType(AiChatScreen), findsOneWidget);
    expect(_nav('Chẩn đoán').hitTestable(), findsOneWidget);
    expect(find.byKey(fab), findsNothing);

    await tester.tap(_nav('Tài khoản'));
    await tester.pumpAndSettle();
    expect(find.byType(ProfileScreen), findsOneWidget);
    expect(find.byType(AiChatScreen), findsNothing);
    await tester.tap(find.text('Đăng nhập / Đăng ký'));
    await tester.pumpAndSettle();
    expect(find.byType(AuthScreen), findsOneWidget);
    expect(_nav('Chẩn đoán').hitTestable(), findsNothing);
    await tester.binding.handlePopRoute();
    await tester.pumpAndSettle();
    expect(find.byType(ProfileScreen), findsOneWidget);

    await tester.tap(_nav('Chẩn đoán'));
    await tester.pumpAndSettle();
    expect(find.byType(AiChatScreen), findsOneWidget);
    await tester.binding.handlePopRoute();
    await tester.pumpAndSettle();
    expect(find.byType(AiChatScreen), findsNothing);
    expect(find.byKey(fab), findsOneWidget);

    await tester.tap(find.byKey(fab));
    await tester.pumpAndSettle();
    await tester.tap(_nav('Chẩn đoán'));
    await tester.pumpAndSettle();
    expect(find.byType(AiChatScreen), findsNothing);
    expect(find.byKey(fab), findsOneWidget);
  });

  testWidgets('hỏi tiếp từ kết quả chẩn đoán truyền loài, bệnh và độ tin cậy', (tester) async {
    final response = _diagnosis(90);
    await _pump(tester, DiagnosisResultScreen(response));
    final followup = find.byKey(const Key('diagnosis-ai-chat'));
    await tester.ensureVisible(followup);
    await tester.tap(followup);
    await tester.pumpAndSettle();
    expect(tester.widget<AiChatScreen>(find.byType(AiChatScreen)).diagnosis,
        (species: response.result.species, disease: response.disease!.name, confidence: 90));
  });

  group('ẩn cửa hàng khi chưa đăng ký kinh doanh', () {
    testWidgets('mặc định: 5 tab, không có Cửa hàng, Giỏ hàng; có Ảnh của tôi, Chuyên gia', (tester) async {
      await _pump(tester, const AppShell());
      expect(tester.widget<HNavigationBar>(find.byType(HNavigationBar)).destinations, hasLength(5));
      expect(_nav('Cửa hàng'), findsNothing);
      expect(find.text('Giỏ hàng'), findsNothing);
      expect(find.text('Sản phẩm thường dùng'), findsNothing);
      expect(find.byTooltip('Giỏ hàng'), findsNothing);
      await tester.scrollUntilVisible(find.text('Ảnh của tôi'), 240,
          scrollable: find.descendant(of: find.byType(HomeScreen), matching: find.byType(Scrollable)).first);
      expect(find.text('Ảnh của tôi'), findsOneWidget);
      expect(find.text('Chuyên gia'), findsOneWidget);
    });

    testWidgets('máy chủ bật lại thì hiện đủ 6 tab và giỏ hàng', (tester) async {
      await _pump(tester, const AppShell(), shop: true);
      expect(tester.widget<HNavigationBar>(find.byType(HNavigationBar)).destinations, hasLength(6));
      expect(_nav('Cửa hàng'), findsOneWidget);
      await tester.scrollUntilVisible(find.text('Giỏ hàng'), 240,
          scrollable: find.descendant(of: find.byType(HomeScreen), matching: find.byType(Scrollable)).first);
      expect(find.text('Giỏ hàng'), findsOneWidget);
    });

    testWidgets('kết quả chẩn đoán không hiện thuốc kèm giá khi cửa hàng tắt', (tester) async {
      await _pump(tester, DiagnosisResultScreen(_diagnosis(90)));
      expect(find.text('Thuốc theo phác đồ'), findsNothing);
      expect(find.textContaining('185.000'), findsNothing);
      expect(find.textContaining('Thêm phác đồ'), findsNothing);
    });

    testWidgets('chi tiết bệnh không hiện sản phẩm khi cửa hàng tắt', (tester) async {
      await _pump(tester, DiseaseScreen(Disease.fromJson(_disease)));
      expect(find.text('Sản phẩm điều trị'), findsNothing);
      expect(find.text('Liên hệ chuyên gia'), findsOneWidget);
    });
  });

  group('AI không chắc → gợi ý gửi mẫu xét nghiệm', () {
    testWidgets('độ tin cậy 55% (≤ 60): hiện thẻ gửi mẫu kèm mã ca', (tester) async {
      await _pump(tester, DiagnosisResultScreen(_diagnosis(55)), labAddress: '12 Trần Hưng Đạo, Cần Thơ');
      expect(find.text('Nên gửi mẫu xét nghiệm'), findsOneWidget);
      expect(find.textContaining('độ tin cậy 55%'), findsOneWidget);
      expect(find.text('ca12345'), findsOneWidget, reason: 'mã ca để ghi lên túi mẫu');
      expect(find.textContaining('12 Trần Hưng Đạo'), findsOneWidget, reason: 'địa chỉ nhận mẫu lấy từ máy chủ');
    });

    testWidgets('đúng ngưỡng 60% vẫn gợi ý gửi mẫu', (tester) async {
      await _pump(tester, DiagnosisResultScreen(_diagnosis(60)));
      expect(find.text('Nên gửi mẫu xét nghiệm'), findsOneWidget);
    });

    testWidgets('độ tin cậy 90%: không làm phiền bằng thẻ gửi mẫu', (tester) async {
      await _pump(tester, DiagnosisResultScreen(_diagnosis(90)));
      expect(find.text('Nên gửi mẫu xét nghiệm'), findsNothing);
    });

    testWidgets('AI không xác định được bệnh: luôn gợi ý gửi mẫu', (tester) async {
      await _pump(tester, DiagnosisResultScreen(_diagnosis(80, diseaseId: 'unknown')));
      expect(find.text('Nên gửi mẫu xét nghiệm'), findsOneWidget);
      expect(find.textContaining('chưa xác định được'), findsWidgets);
      expect(find.text('Thử lại cho rõ hơn'), findsOneWidget);
      expect(find.text('Chụp cận vùng tổn thương.'), findsOneWidget);
      expect(find.text(_outsideNotice), findsNothing);
    });

    testWidgets('nhận định ngoài thư viện có cảnh báo, dấu hiệu, cách xử lý và liên hệ chuyên gia', (tester) async {
      await _pump(tester, DiagnosisResultScreen(_diagnosis(80, diseaseId: 'unknown', outside: true)));
      expect(find.text(_outsideNotice), findsOneWidget);
      expect(find.text('Hội chứng tổn thương vây'), findsOneWidget);
      expect(find.text('Vây rách ở nhiều cá'), findsOneWidget);
      expect(find.text('Kiểm tra và theo dõi chất lượng nước ao.'), findsOneWidget);
      expect(find.text('Nên gửi mẫu xét nghiệm'), findsOneWidget);
      expect(find.text('Liên hệ chuyên gia'), findsWidgets);
      expect(find.text('Thử lại cho rõ hơn'), findsNothing);
      expect(find.text('Phác đồ điều trị'), findsNothing);
    });

    testWidgets('khớp thư viện vẫn hiện phác đồ và chi tiết bệnh', (tester) async {
      await _pump(tester, DiagnosisResultScreen(_diagnosis(90, outside: true)));
      expect(find.text('Hoại tử gan tuỵ cấp'), findsOneWidget);
      expect(find.text('Phác đồ điều trị'), findsOneWidget);
      expect(find.text('Giảm thức ăn'), findsOneWidget);
      expect(find.text('Xem chi tiết bệnh'), findsOneWidget);
      expect(find.text(_outsideNotice), findsNothing);
    });

    testWidgets('chưa đăng nhập: nói rõ chuyên gia sẽ gọi báo kết quả', (tester) async {
      await _pump(tester, DiagnosisResultScreen(_diagnosis(40)));
      expect(find.textContaining('Chuyên gia sẽ gọi báo kết quả'), findsOneWidget);
      expect(find.text('Đăng nhập / Đăng ký'), findsOneWidget);
    });

    testWidgets('nước ao qua ảnh độ tin cậy thấp cũng gợi ý gửi mẫu nước', (tester) async {
      final res = WaterDiagnoseResponse.fromJson({
        'id': 'nuoc777',
        'result': {'image_type': 'mau-nuoc', 'status': 'warn', 'confidence': 50, 'summary': 'Nước đục.'},
        'products': [],
      });
      await _pump(tester, WaterResultScreen(res));
      expect(find.text('Nên gửi mẫu xét nghiệm'), findsOneWidget);
      expect(find.textContaining('mẫu nước ao'), findsOneWidget);
      expect(find.text('nuoc777'), findsOneWidget);
    });
  });

  group('nút Liên hệ chuyên gia', () {
    testWidgets('khách thấy lỗi rồi gửi lại yêu cầu gọi từ kết quả chẩn đoán', (tester) async {
      const error = 'Chưa thể nhận yêu cầu. Vui lòng thử lại.';
      final requests = <http.Request>[];
      final api = ApiClient(client: MockClient((request) async {
        requests.add(request);
        if (requests.length == 1) {
          return http.Response.bytes(utf8.encode(jsonEncode({'error': error})), 503);
        }
        return http.Response('{"ok":true}', 200);
      }));
      await _pump(
        tester,
        DiagnosisResultScreen(_diagnosis(90)),
        apiClient: api,
        profilePhone: '0912345678',
        screenSize: const Size(390, 844),
      );
      await tester.tap(find.widgetWithText(FilledButton, 'Liên hệ chuyên gia').hitTestable());
      await tester.pumpAndSettle();
      expect(find.text('Yêu cầu chuyên gia gọi lại'), findsOneWidget);
      expect(find.text('Mã ca: ca12345'), findsOneWidget);

      final sheet = find.byType(ContactExpertSheet);
      final scrollable = find.descendant(of: sheet, matching: find.byType(SingleChildScrollView));
      final submit = find.widgetWithText(FilledButton, 'Gửi yêu cầu');
      await tester.drag(scrollable, const Offset(0, -500));
      await tester.pumpAndSettle();
      await tester.tap(submit.hitTestable());
      await tester.pumpAndSettle();

      expect(requests, hasLength(1));
      final feedback = find.text(error);
      expect(feedback, findsOneWidget);
      expect(feedback.hitTestable(), findsOneWidget);

      await tester.drag(scrollable, const Offset(0, -100));
      await tester.pumpAndSettle();
      await tester.tap(submit.hitTestable());
      await tester.pumpAndSettle();

      expect(requests, hasLength(2));
      for (final request in requests) {
        expect(request.method, 'POST');
        expect(request.url.path, '/api/contact');
        expect(request.headers['authorization'], isNull);
        final body = jsonDecode(request.body);
        expect(body, containsPair('phone', '0912345678'));
        expect(body, containsPair('caseId', 'ca12345'));
      }
      expect(feedback, findsNothing);
      expect(find.textContaining('Đã gửi yêu cầu').hitTestable(), findsOneWidget);
    });

    testWidgets('có ở kết quả nước ao (kể cả ảnh không phải nước ao)', (tester) async {
      final res = WaterDiagnoseResponse.fromJson({
        'id': 'n1',
        'result': {'image_type': 'khac', 'confidence': 0, 'summary': 'Ảnh chụp tôm.'},
        'products': [],
      });
      await _pump(tester, WaterResultScreen(res));
      expect(find.text('Liên hệ chuyên gia'), findsOneWidget);
    });
  });

  group('tài khoản', () {
    testWidgets('Ảnh của tôi: chưa đăng nhập thì mời đăng nhập', (tester) async {
      await _pump(tester, const MyCasesScreen());
      expect(find.text('Đăng nhập để xem ảnh đã gửi'), findsOneWidget);
      expect(find.text('Đăng nhập / Đăng ký'), findsOneWidget);
    });

    testWidgets('đăng nhập: kiểm tra số điện thoại và mật khẩu trước khi gửi', (tester) async {
      await _pump(tester, const AuthScreen());
      await tester.tap(find.widgetWithText(FilledButton, 'Đăng nhập'));
      await tester.pump();
      expect(find.text('Vui lòng nhập số điện thoại'), findsOneWidget);
      expect(find.text('Mật khẩu cần ít nhất 6 ký tự'), findsOneWidget);
    });

    testWidgets('chuyển sang đăng ký thì có ô họ tên và lời nhắc quyền riêng tư', (tester) async {
      await _pump(tester, const AuthScreen());
      await tester.tap(find.text('Đăng ký').first);
      await tester.pump(const Duration(milliseconds: 300));
      expect(find.widgetWithText(TextFormField, 'Họ tên (không bắt buộc)'), findsOneWidget);
      expect(find.textContaining('chỉ bạn và chuyên gia của app xem được'), findsOneWidget);
    });
  });

  group('phản hồi khách 20/11', () {
    testWidgets('chọn đối tượng nuôi: có cá chép, trắm; "Đối tượng khác" thay "Chưa rõ" và cho ghi tên',
        (tester) async {
      await _pump(tester, const DiagnoseScreen());
      expect(find.text('Chưa rõ'), findsNothing);
      expect(find.widgetWithText(TextFormField, 'Tên đối tượng nuôi'), findsOneWidget,
          reason: 'mặc định là đối tượng khác thì cho ghi tên');
      final picker = find.byType(DropdownButtonFormField<String>);
      await tester.ensureVisible(picker);
      await tester.tap(picker);
      await tester.pumpAndSettle();
      final menu = find.descendant(of: find.byType(Scrollbar), matching: find.byType(Scrollable));
      final grassCarp = find.descendant(of: menu, matching: find.text('Cá trắm cỏ'));
      await tester.scrollUntilVisible(grassCarp, 160, scrollable: menu);
      await tester.pumpAndSettle();
      expect(grassCarp.hitTestable(), findsOneWidget);

      final carp = find.descendant(of: menu, matching: find.text('Cá chép'));
      await tester.scrollUntilVisible(carp, -160, scrollable: menu);
      await tester.pumpAndSettle();
      await tester.tap(carp.hitTestable());
      await tester.pumpAndSettle();
      expect(find.widgetWithText(TextFormField, 'Tên đối tượng nuôi'), findsNothing);
    });

    testWidgets('chẩn đoán có nút giọng nói, ô vùng nuôi và ảnh minh hoạ', (tester) async {
      await _pump(tester, const DiagnoseScreen());
      expect(find.byTooltip('Nói triệu chứng'), findsOneWidget);
      expect(find.widgetWithText(TextFormField, 'Vùng nuôi (tỉnh, huyện)'), findsOneWidget);
      // Chưa có ảnh thật: băng ảnh không chiếm chỗ (khung chụp ảnh lên ngay đầu màn); có ảnh thì hiện (xem test bên dưới).
      expect(find.byType(PageView), findsNothing);
    });

    testWidgets('chẩn đoán dùng ảnh minh hoạ có sẵn khi chưa có bộ ảnh', (tester) async {
      await _pump(tester, const DiagnoseScreen());
      final hero = find.byWidgetPredicate((widget) => widget is WaveHero && widget.asset == AppPhotos.sickShrimp);
      final credit = find.textContaining('CC BY');
      expect(hero, findsOneWidget);
      expect(credit, findsNothing);

      await tester.pumpWidget(const SizedBox.shrink());
      await _pump(tester, const DiagnoseScreen(), diagnoseGallery: const [
        {'file': 'anh-may-chu.jpg'},
      ]);
      expect(find.byType(AutoGallery), findsOneWidget);
      expect(hero, findsNothing);
      expect(credit, findsNothing);
    });

    testWidgets('chỉ xin quyền micro khi người dùng chọn tiếp tục', (tester) async {
      const channel = MethodChannel('plugin.csdcorp.com/speech_to_text');
      final messenger = TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger;
      var requests = 0;
      messenger.setMockMethodCallHandler(channel, (call) async {
        if (call.method == 'initialize') requests++;
        return false;
      });
      addTearDown(() => messenger.setMockMethodCallHandler(channel, null));
      await _pump(tester, const DiagnoseScreen());
      final mic = find.byTooltip('Nói triệu chứng');
      await tester.ensureVisible(mic);
      await tester.tap(mic);
      await tester.pumpAndSettle();
      expect(find.text('Dùng micro để nhập bằng giọng nói?'), findsOneWidget);
      expect(requests, 0);
      await tester.tap(find.text('Để sau'));
      await tester.pumpAndSettle();
      expect(requests, 0);
      await tester.tap(mic);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Tiếp tục'));
      await tester.pumpAndSettle();
      expect(requests, 1);
      expect(find.textContaining('Kiểm tra quyền micro'), findsOneWidget);
    });

    testWidgets('thư viện và chi tiết bệnh có chỗ ảnh minh hoạ', (tester) async {
      await _pump(tester, const LibraryScreen());
      expect(find.byIcon(Icons.image_outlined), findsWidgets, reason: 'ô ảnh của từng bệnh');
      await _pump(tester, DiseaseScreen(Disease.fromJson(_disease)));
      expect(find.byType(PageView), findsNothing, reason: 'chưa có ảnh: không hiện khung trống');
      await _pump(
          tester,
          DiseaseScreen(Disease.fromJson({
            ..._disease,
            'images': [
              {'file': 'dom-trang-1.jpg', 'caption': 'Đốm trắng trên vỏ đầu'},
            ],
          })));
      expect(find.byType(PageView), findsOneWidget, reason: 'quản trị tải ảnh lên là hiện');
      expect(find.text('Đốm trắng trên vỏ đầu'), findsOneWidget);
    });

    testWidgets('thư viện có nhóm Ốc với loài ốc', (tester) async {
      await _pump(tester, const LibraryScreen());
      expect(find.widgetWithText(ChoiceChip, 'Ốc'), findsOneWidget);
    });
  });
}
