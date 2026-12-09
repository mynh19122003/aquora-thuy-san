import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/feeding.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/nutrition_screen.dart';
import 'package:flutter/material.dart';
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

final _tomThe = {
  'temp': [28, 32],
  'molt': true,
  'check': 'Đặt sàng ăn với 1–2% lượng thức ăn của cữ.',
  'note': '',
  'stages': [
    {'upTo': 1, 'rate': 10, 'meals': 4, 'feed': 'Số 0–1', 'protein': '40–42%'},
    {'upTo': 5, 'rate': 5, 'meals': 4, 'feed': 'Số 2', 'protein': '38–40%'},
    {'upTo': 9999, 'rate': 2.2, 'meals': 4, 'feed': 'Số 4–5', 'protein': '35%'},
  ],
};

Catalog _catalog({bool ai = true}) => Catalog.fromJson({
      'species': {'tom-the': 'Tôm thẻ chân trắng', 'ca-tra': 'Cá tra'},
      'groups': [
        {
          'id': 'tom',
          'name': 'Tôm',
          'subgroups': [
            {
              'id': 'tom',
              'name': 'Tôm',
              'species': ['tom-the']
            },
          ],
        },
        {
          'id': 'ca',
          'name': 'Cá',
          'subgroups': [
            {
              'id': 'ca-nuoc-ngot',
              'name': 'Cá nước ngọt',
              'species': ['ca-tra']
            },
          ],
        },
      ],
      'diseases': [],
      'products': [],
      'aiEnabled': ai,
      'nutrition': {
        'feeding': {
          'tom-the': _tomThe,
          'ca-tra': {
            'temp': [26, 32],
            'stages': [
              {'upTo': 99999, 'rate': 2, 'meals': 2, 'feed': 'Viên 6 mm', 'protein': '26%'},
            ],
          },
          // Bảng hỏng (không có mức nào) bị bỏ qua.
          'ech': {'stages': []},
        },
        'guides': [
          {
            'id': 'nguyen-tac',
            'title': 'Nguyên tắc 4 đúng khi cho ăn',
            'species': [],
            'summary': 'Cho ăn đúng chất lượng, số lượng, giờ, chỗ.',
            'points': ['Đúng chất lượng', 'Đúng số lượng'],
          },
          {
            'id': 'sang-an',
            'title': 'Kiểm tra sàng ăn (nhá) cho tôm',
            'species': ['tom-the'],
            'points': ['Đặt 2–4 sàng mỗi ao'],
          },
        ],
      },
    });

Future<void> _pump(WidgetTester tester, Widget child,
    {SharedPreferences? prefs,
    ApiClient? api,
    Catalog? catalog,
    Size size = const Size(390, 844),
    double scale = 1}) async {
  prefs ??= await SharedPreferences.getInstance();
  final client = api ?? ApiClient();
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(MultiProvider(
    providers: [
      Provider<ApiClient>.value(value: client),
      ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(client, catalog ?? _catalog())),
      ChangeNotifierProvider(create: (_) => NavModel()),
      ChangeNotifierProvider(create: (_) => ProfileModel(prefs!)),
      ChangeNotifierProvider(create: (_) => AuthModel(prefs!, client)),
      ChangeNotifierProvider(create: (_) => PondModel(prefs!)),
    ],
    child: MaterialApp(
      theme: buildTheme(),
      builder: (context, c) =>
          MediaQuery(data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(scale)), child: c!),
      home: child,
    ),
  ));
  await tester.pumpAndSettle();
}

/// Danh sách cuộn dọc của trang đang mở (bỏ qua thanh tab cuộn ngang).
final _scroll = find.byWidgetPredicate((w) => w is Scrollable && w.axisDirection == AxisDirection.down).last;

/// Khung cuộn của màn chi tiết ao (màn bên dưới vẫn nằm trong cây widget nên không lấy "khung cuộn cuối cùng").
final _pondScroll = find
    .descendant(
        of: find.byType(PondScreen),
        matching: find.byWidgetPredicate((w) => w is Scrollable && w.axisDirection == AxisDirection.down))
    .first;

void main() {
  final table = _catalog().nutrition.feeding['tom-the']!;

  group('tính lượng ăn', () {
    test('đọc bảng từ máy chủ, bỏ bảng hỏng', () {
      final n = _catalog().nutrition;
      expect(n.feeding.keys, ['tom-the', 'ca-tra']);
      expect(n.guides.length, 2);
      expect(table.stageFor(0.5).rate, 10);
      expect(table.stageFor(5).rate, 5, reason: 'đúng bằng mức trên vẫn thuộc mức đó');
      expect(table.stageFor(12).feed, 'Số 4–5');
      expect(table.stageFor(1e6).feed, 'Số 4–5', reason: 'vượt mức cuối thì dùng mức cuối');
      expect(n.guides[1].appliesTo('ca-tra'), isFalse);
      expect(n.guides[0].appliesTo('ca-tra'), isTrue);
    });

    test('máy chủ cũ không có dinh dưỡng: dữ liệu rỗng, không lỗi', () {
      final c = Catalog.fromJson({'species': {}, 'diseases': [], 'products': []});
      expect(c.nutrition.feeding, isEmpty);
      expect(c.nutrition.guides, isEmpty);
    });

    test('khối lượng đàn và lượng ăn theo bảng', () {
      // 100.000 con × 80% × 10 g = 800 kg; 2,2%/ngày = 17,6 kg; 4 cữ.
      final p = planFeeding(table, count: 100000, survivalPct: 80, weightG: 10);
      expect(p.biomassKg, closeTo(800, 1e-9));
      expect(p.kgPerDay, closeTo(17.6, 1e-9));
      expect(p.kgPerMeal, closeTo(4.4, 1e-9));
      expect(p.adjusts, isEmpty);
    });

    test('điều chỉnh theo nhiệt độ, oxy, bệnh, lột xác, thời tiết', () {
      double f(FeedConditions c) =>
          planFeeding(table, count: 1000, survivalPct: 100, weightG: 10, conditions: c).factor;
      expect(f(const FeedConditions(temp: 30)), 1);
      expect(f(const FeedConditions(temp: 26)), 0.7);
      expect(f(const FeedConditions(temp: 23)), 0.5);
      expect(f(const FeedConditions(temp: 33)), 0.8);
      expect(f(const FeedConditions(temp: 35)), 0.6);
      expect(f(const FeedConditions(oxygen: 3.5)), 0.7);
      expect(f(const FeedConditions(oxygen: 2.5, temp: 30)), 0, reason: 'oxy dưới 3: ngưng cho ăn');
      expect(f(const FeedConditions(sick: true)), 0.6);
      expect(f(const FeedConditions(molting: true)), 0.8);
      expect(f(const FeedConditions(badWeather: true)), 0.8);
      expect(f(const FeedConditions(temp: 23, sick: true, badWeather: true)), minFactor, reason: 'giảm tối đa 70%');
      final tra = _catalog().nutrition.feeding['ca-tra']!;
      expect(
          planFeeding(tra, count: 10, survivalPct: 100, weightG: 500, conditions: const FeedConditions(molting: true))
              .factor,
          1,
          reason: 'cá không có lột xác');
    });

    test('đọc số nhập kiểu Việt Nam, hiển thị kg / g', () {
      expect(parseNum('1.200'), 1200);
      expect(parseNum('100.000'), 100000);
      expect(parseNum('2,5'), 2.5);
      expect(parseNum('1.234,5'), 1234.5);
      expect(parseNum('0.5'), 0.5);
      expect(parseNum(''), isNull);
      expect(formatKg(0.35), '350 g');
      expect(formatKg(17.6), '17,6 kg');
      expect(formatKg(18), '18 kg');
      expect(formatKg(250.4), '250 kg');
    });
  });

  group('ao và FCR', () {
    test('FCR ước tính, FCR thực tế khi thu hoạch, lưu và đọc lại', () {
      final p = Pond(
        id: 'a',
        name: 'Ao 1',
        species: 'tom-the',
        stocked: 100000,
        stockedAt: DateTime(2026, 9, 1),
        initialWeight: 0.01,
        survival: 80,
        avgWeight: 10,
      );
      expect(p.fcr, isNull, reason: 'chưa ghi thức ăn');
      p.feeds.addAll([FeedLog(date: DateTime(2026, 9, 2), kg: 500), FeedLog(date: DateTime(2026, 9, 3), kg: 499)]);
      // Tăng thêm 800 − 1 = 799 kg; 999 kg thức ăn → FCR 1,25.
      expect(p.fcr, closeTo(999 / 799, 1e-9));
      expect(p.daysOfCulture(DateTime(2026, 9, 30)), 30);
      p
        ..harvestKg = 1000
        ..harvestedAt = DateTime(2026, 11, 20);
      expect(p.fcr, closeTo(999 / 999, 1e-9));
      final back = Pond.fromJson(jsonDecode(jsonEncode(p.toJson())) as Map<String, dynamic>);
      expect(back.feeds.length, 2);
      expect(back.harvestKg, 1000);
      expect(back.daysOfCulture(), 81);
      expect(back.fedOn(DateTime(2026, 9, 2)), 500);
    });

    test('PondModel lưu trên máy, mở lại app vẫn còn', () async {
      SharedPreferences.setMockInitialValues({});
      final prefs = await SharedPreferences.getInstance();
      final m = PondModel(prefs);
      m.add(Pond(id: 'x', name: 'Ao A', species: 'tom-the', stocked: 1000, stockedAt: DateTime(2026, 11, 1)));
      m.addFeed('x', 1.5, date: DateTime(2026, 11, 2));
      m.addFeed('x', 2, date: DateTime(2026, 11, 3));
      final again = PondModel(prefs);
      expect(again.ponds.single.totalFeedKg, 3.5);
      expect(again.ponds.single.feeds.first.kg, 2, reason: 'mới nhất lên đầu');
      again.removeFeed('x', again.ponds.single.feeds.first);
      expect(PondModel(prefs).ponds.single.totalFeedKg, 1.5);
    });
  });

  group('màn Dinh dưỡng', () {
    setUp(() => SharedPreferences.setMockInitialValues({}));

    testWidgets('nhập số con và cỡ con thì ra lượng ăn; trời mưa thì giảm', (tester) async {
      await _pump(tester, const NutritionScreen());
      expect(find.byKey(const Key('feed-result')), findsNothing);
      await tester.enterText(find.byKey(const Key('feed-count')), '100.000');
      await tester.enterText(find.byKey(const Key('feed-weight')), '10');
      await tester.pumpAndSettle();
      await tester.scrollUntilVisible(find.byKey(const Key('feed-result')), 200, scrollable: _scroll);
      expect(find.text('17,6 kg'), findsOneWidget);
      expect(find.text('4 cữ'), findsOneWidget);
      expect(find.text('Mỗi cữ khoảng 4,4 kg'), findsOneWidget);
      await tester.scrollUntilVisible(find.text('Mưa lớn, trời âm u'), 200, scrollable: find.byType(Scrollable).last);
      await tester.ensureVisible(find.text('Mưa lớn, trời âm u'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Mưa lớn, trời âm u'));
      await tester.pumpAndSettle();
      await tester.scrollUntilVisible(find.byKey(const Key('feed-result')), 200, scrollable: _scroll);
      expect(find.text('14,1 kg'), findsOneWidget);
      expect(find.textContaining('Mưa lớn, trời âm u: giảm 20%'), findsOneWidget);
    });

    testWidgets('thêm ao, ghi thức ăn, lấy số liệu ao để tính và ghi vào nhật ký', (tester) async {
      await _pump(tester, const NutritionScreen(initialTab: NutritionScreen.ponds));
      await tester.tap(find.text('Thêm ao'));
      await tester.pumpAndSettle();
      await tester.enterText(find.widgetWithText(TextFormField, 'Tên ao *'), 'Ao số 1');
      await tester.tap(find.widgetWithText(DropdownButtonFormField<String>, 'Loài nuôi *'));
      await tester.pumpAndSettle();
      await tester.tap(find.widgetWithText(DropdownMenuItem<String>, 'Tôm thẻ chân trắng'));
      await tester.pumpAndSettle();
      await tester.enterText(find.widgetWithText(TextFormField, 'Số con thả *'), '50000');
      await tester.tap(find.text('Lưu'));
      await tester.pumpAndSettle();
      expect(find.text('Ao số 1'), findsOneWidget);

      await tester.tap(find.text('Ao số 1'));
      await tester.pumpAndSettle();
      expect(find.text('Cân mẫu để app gợi ý lượng thức ăn mỗi ngày.'), findsOneWidget);
      await tester.tap(find.text('Cân mẫu'));
      await tester.pumpAndSettle();
      await tester.enterText(find.widgetWithText(TextFormField, 'Cỡ con trung bình'), '4');
      await tester.tap(find.text('Lưu'));
      await tester.pumpAndSettle();
      // 50.000 × 90% × 4 g = 180 kg; 5%/ngày = 9 kg.
      expect(find.textContaining('Gợi ý theo bảng: 9 kg/ngày'), findsOneWidget);
      await tester.tap(find.text('Ghi thức ăn'));
      await tester.pumpAndSettle();
      await tester.enterText(find.widgetWithText(TextFormField, 'Lượng thức ăn'), '2,5');
      await tester.tap(find.text('Lưu'));
      await tester.pumpAndSettle();
      // Nhật ký nằm dưới phần biểu đồ: cuộn tới.
      await tester.scrollUntilVisible(find.text('2,5 kg'), 180, scrollable: _pondScroll);
      expect(find.text('2,5 kg'), findsWidgets);

      final back = find.byTooltip('Quay lại');
      await tester.scrollUntilVisible(back, -200, scrollable: _pondScroll);
      await tester.tap(back);
      await tester.pumpAndSettle();
      final calcTab = find.widgetWithText(Tab, 'Tính lượng ăn');
      await tester.ensureVisible(calcTab);
      await tester.tap(calcTab);
      await tester.pumpAndSettle();
      await tester.tap(find.widgetWithText(ChoiceChip, 'Ao số 1'));
      await tester.pumpAndSettle();
      await tester.scrollUntilVisible(find.byKey(const Key('feed-result')), 200, scrollable: _scroll);
      expect(find.text('9 kg'), findsOneWidget);
      await tester.scrollUntilVisible(find.text('Ghi vào nhật ký Ao số 1'), 200,
          scrollable: find.byType(Scrollable).last);
      await tester.ensureVisible(find.text('Ghi vào nhật ký Ao số 1'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Ghi vào nhật ký Ao số 1'));
      await tester.pumpAndSettle();
      final pond = tester.element(find.byType(NutritionScreen)).read<PondModel>().ponds.single;
      expect(pond.totalFeedKg, 11.5);
    });

    testWidgets('cẩm nang lọc theo loài, có bảng khẩu phần, mở được bài', (tester) async {
      await _pump(tester, const NutritionScreen(initialTab: NutritionScreen.guides));
      final shrimpGuide = find.text('Kiểm tra sàng ăn (nhá) cho tôm');
      final speciesChip = find.widgetWithText(ChoiceChip, 'Cá tra');
      await tester.scrollUntilVisible(shrimpGuide, 180, scrollable: _scroll);
      expect(shrimpGuide, findsOneWidget);
      await tester.scrollUntilVisible(speciesChip, -180, scrollable: _scroll);
      await tester.ensureVisible(speciesChip);
      await tester.pumpAndSettle();
      await tester.tap(speciesChip);
      await tester.pumpAndSettle();
      expect(find.text('Bảng khẩu phần: Cá tra'), findsOneWidget);
      final guide = find.text('Nguyên tắc 4 đúng khi cho ăn');
      await tester.scrollUntilVisible(guide, 180, scrollable: _scroll);
      await tester.pumpAndSettle();
      expect(shrimpGuide, findsNothing);
      await tester.tap(guide);
      await tester.pumpAndSettle();
      expect(find.text('Đúng số lượng'), findsOneWidget);
      expect(find.text('Liên hệ chuyên gia'), findsOneWidget);
    });

    testWidgets('hỏi AI: gửi loài và câu hỏi, hiện trả lời và nút chuyên gia khi cần', (tester) async {
      Map<String, dynamic>? sent;
      final api = ApiClient(
        client: MockClient((req) async {
          sent = jsonDecode(req.body) as Map<String, dynamic>;
          return http.Response(
              jsonEncode({
                'id': 'q1',
                'answer': 'Tôm 30 ngày cho ăn 4 cữ.',
                'tips': ['Kiểm tra sàng ăn'],
                'askExpert': true,
              }),
              200,
              headers: {'content-type': 'application/json; charset=utf-8'});
        }),
        baseUrl: 'http://test',
      );
      await _pump(tester, const NutritionScreen(initialTab: NutritionScreen.ask), api: api);
      await tester.tap(find.byType(DropdownButtonFormField<String>));
      await tester.pumpAndSettle();
      await tester.tap(find.widgetWithText(DropdownMenuItem<String>, 'Tôm thẻ chân trắng').hitTestable());
      await tester.pumpAndSettle();
      await tester.enterText(find.byKey(const Key('ask-input')), 'Tôm 30 ngày cho ăn mấy cữ?');
      await tester.tap(find.byKey(const Key('ask-send')));
      await tester.pumpAndSettle();
      expect(sent, isNull, reason: 'chờ người dùng đồng ý trước khi gửi');
      await tester.tap(find.text('Để sau'));
      await tester.pumpAndSettle();
      expect(sent, isNull);
      expect(find.text('Tôm 30 ngày cho ăn mấy cữ?'), findsWidgets);
      await tester.tap(find.byKey(const Key('ask-send')));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Đồng ý gửi'));
      await tester.pumpAndSettle();
      expect(sent!['species'], 'tom-the');
      expect(sent!['question'], 'Tôm 30 ngày cho ăn mấy cữ?');
      expect(find.text('Tôm 30 ngày cho ăn 4 cữ.'), findsOneWidget);
      expect(find.text('Kiểm tra sàng ăn'), findsOneWidget);
      expect(find.text('Liên hệ chuyên gia'), findsOneWidget);
    });

    testWidgets('lỗi mạng: thẻ có nút Thử lại, bấm thì gửi lại đúng câu và hiện trả lời', (tester) async {
      var calls = 0;
      final api = ApiClient(
        client: MockClient((req) async {
          calls++;
          if (calls == 1) throw http.ClientException('Connection refused');
          return http.Response(jsonEncode({'answer': 'Trộn đều rồi áo dầu mực.', 'tips': [], 'askExpert': false}), 200,
              headers: {'content-type': 'application/json; charset=utf-8'});
        }),
        baseUrl: 'http://test',
      );
      await _pump(tester, const NutritionScreen(initialTab: NutritionScreen.ask), api: api);
      await tester.enterText(find.byKey(const Key('ask-input')), 'Trộn vitamin C cho cá tra thế nào?');
      await tester.tap(find.byKey(const Key('ask-send')));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Đồng ý gửi'));
      await tester.pumpAndSettle();
      expect(find.textContaining('Không kết nối được máy chủ'), findsOneWidget);
      await tester.ensureVisible(find.text('Thử lại'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Thử lại'));
      await tester.pumpAndSettle();
      expect(calls, 2);
      expect(find.text('Trộn đều rồi áo dầu mực.'), findsOneWidget);
      expect(find.text('Thử lại'), findsNothing);
      expect(find.text('Trộn vitamin C cho cá tra thế nào?'), findsOneWidget, reason: 'không tạo thẻ trùng');
    });

    testWidgets('AI chưa bật: báo rõ và mời liên hệ chuyên gia', (tester) async {
      await _pump(tester, const NutritionScreen(initialTab: NutritionScreen.ask), catalog: _catalog(ai: false));
      expect(find.textContaining('chưa bật'), findsOneWidget);
      expect(find.text('Liên hệ chuyên gia'), findsOneWidget);
    });
  });

  // Không tràn bố cục ở mọi cỡ màn hình và cỡ chữ.
  const sizes = {
    'điện thoại nhỏ': Size(320, 568),
    'điện thoại': Size(390, 844),
    'điện thoại ngang': Size(844, 390),
    'máy tính bảng': Size(768, 1024),
    'máy tính': Size(1440, 900),
  };
  for (final e in sizes.entries) {
    for (final scale in [1.0, 1.3]) {
      testWidgets('bố cục Dinh dưỡng · ${e.key} · chữ x$scale', (tester) async {
        SharedPreferences.setMockInitialValues({});
        final prefs = await SharedPreferences.getInstance();
        PondModel(prefs).add(Pond(
            id: 'p',
            name: 'Ao nuôi tôm thẻ số 12 phía đông',
            species: 'tom-the',
            stocked: 120000,
            stockedAt: DateTime(2026, 10, 1),
            avgWeight: 8.5,
            survival: 85,
            feeds: [FeedLog(date: DateTime(2026, 11, 20, 7), kg: 12.4, note: 'Cữ sáng, thức ăn số 3')]));
        await _pump(tester, const NutritionScreen(), prefs: prefs, size: e.value, scale: scale);
        final count = find.byKey(const Key('feed-count'));
        final weight = find.byKey(const Key('feed-weight'));
        await tester.scrollUntilVisible(count, 180, scrollable: _scroll);
        await tester.enterText(count, '120000');
        await tester.scrollUntilVisible(weight, 180, scrollable: _scroll);
        await tester.enterText(weight, '8,5');
        await tester.pumpAndSettle();
        await tester.scrollUntilVisible(find.byKey(const Key('feed-result')), 200, scrollable: _scroll);
        // Chuyển tab bằng bộ điều khiển: trên điện thoại nhỏ thanh tab cuộn ngang, tab có thể nằm ngoài khung.
        final tabs = DefaultTabController.of(tester.element(find.byType(TabBarView)));
        for (final i in [NutritionScreen.ponds, NutritionScreen.guides, NutritionScreen.ask, NutritionScreen.ponds]) {
          tabs.animateTo(i);
          await tester.pumpAndSettle();
        }
        // Bấm đúng thẻ ao trong "Ao của tôi" (ô chọn ao cùng tên ở tab Tính lượng ăn vẫn nằm trong cây widget).
        final card = find.widgetWithText(ListTile, 'Ao nuôi tôm thẻ số 12 phía đông');
        await tester.scrollUntilVisible(card, 130, scrollable: _scroll);
        await tester.pumpAndSettle();
        await tester.tap(card);
        await tester.pumpAndSettle();
        await tester.scrollUntilVisible(find.text('12,4 kg'), 200, scrollable: _pondScroll);
        expect(find.text('12,4 kg'), findsOneWidget);
        expect(tester.takeException(), isNull);
      });
    }
  }
}
