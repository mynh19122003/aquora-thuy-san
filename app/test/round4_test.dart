import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/feeding.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/state/reminders.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/charts.dart';
import 'package:aquora_app/ui/nutrition_screen.dart';
import 'package:aquora_app/ui/reminders_screen.dart';
import 'package:aquora_app/ui/share.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Lên lịch giả: ghi lại các lần gọi thay vì tạo thông báo thật.
class _FakeScheduler implements ReminderScheduler {
  _FakeScheduler({this.supported = true, this.grant = true, bool? permitted}) : permitted = permitted ?? grant;

  @override
  final bool supported;
  final bool grant;
  bool permitted;
  int permissionRequests = 0;
  final calls = <String>[];

  @override
  Future<bool> hasPermission() async => permitted;
  @override
  Future<bool> requestPermission() async {
    permissionRequests++;
    return permitted = grant;
  }

  @override
  Future<void> cancelAll() async => calls.add('cancelAll');
  @override
  Future<void> daily(int id, String title, String body, ClockTime at) async => calls.add('daily $id ${at.label}');
  @override
  Future<void> weekly(int id, String title, String body, int weekday, ClockTime at) async =>
      calls.add('weekly $id $weekday ${at.label}');
}

class _FakeCatalog extends CatalogModel {
  _FakeCatalog(super.api) {
    catalog = Catalog.fromJson({
      'species': {'tom-the': 'Tôm thẻ chân trắng'},
      'diseases': [],
      'products': [],
    });
  }

  @override
  Future<void> load() async {}
}

/// Cuộn để [f] nằm giữa màn (màn hẹp: nút sát mép dưới thì chạm không trúng, phần dưới chưa được dựng).
Future<void> _center(WidgetTester tester, Finder f) async {
  Scrollable.ensureVisible(tester.element(f), alignment: 0.3);
  await tester.pumpAndSettle();
}

Future<void> _flush() => Future<void>.delayed(Duration.zero);

void main() {
  group('nhắc việc', () {
    test('đọc giờ dạng HH:mm', () {
      expect(ClockTime.parse('6:30')?.label, '06:30');
      expect(ClockTime.parse('24:00'), isNull);
      expect(ClockTime.parse('abc'), isNull);
    });

    test('bật nhắc: lên lịch từng cữ ăn mỗi ngày, đo nước mỗi ngày, cân mẫu mỗi tuần; tắt thì huỷ', () async {
      SharedPreferences.setMockInitialValues({});
      final prefs = await SharedPreferences.getInstance();
      final s = _FakeScheduler();
      final m = ReminderModel(prefs, s);
      m.update((x) {
        x.feedOn = true;
        x.feedTimes = [const ClockTime(17, 0), const ClockTime(6, 0)];
        x.waterOn = true;
        x.weighOn = true;
        x.weighDay = 1;
      });
      await _flush();
      expect(s.calls, ['cancelAll', 'daily 100 06:00', 'daily 101 17:00', 'daily 200 06:00', 'weekly 300 1 07:00'],
          reason: 'cữ ăn xếp theo giờ');
      s.calls.clear();
      m.update((x) => x.feedOn = x.waterOn = x.weighOn = false);
      await _flush();
      expect(s.calls, ['cancelAll']);

      final again = ReminderModel(prefs, s);
      expect(again.feedTimes.map((t) => t.label), ['06:00', '17:00'], reason: 'cài đặt lưu trên máy');
      expect(again.weighDay, 1);
    });

    test('không cho phép thông báo: không lên lịch, báo để hướng dẫn bật trong Cài đặt', () async {
      SharedPreferences.setMockInitialValues({});
      final s = _FakeScheduler(grant: false);
      final m = ReminderModel(await SharedPreferences.getInstance(), s);
      m.update((x) => x.waterOn = true);
      await _flush();
      expect(m.permissionDenied, isTrue);
      expect(s.permissionRequests, 0);
      expect(s.calls, ['cancelAll']);
    });

    testWidgets('bật nhắc việc chỉ xin quyền hệ điều hành sau khi người dùng bấm Tiếp tục', (tester) async {
      SharedPreferences.setMockInitialValues({});
      final s = _FakeScheduler(permitted: false);
      final m = ReminderModel(await SharedPreferences.getInstance(), s);
      addTearDown(m.dispose);
      await tester.pumpWidget(ChangeNotifierProvider.value(
        value: m,
        child: const MaterialApp(home: RemindersScreen()),
      ));
      await tester.tap(find.text('Nhắc giờ cho ăn'));
      await tester.pumpAndSettle();
      expect(find.text('Bật thông báo nhắc việc?'), findsOneWidget);
      await tester.tap(find.text('Để sau'));
      await tester.pumpAndSettle();
      expect(m.feedOn, isFalse);
      expect(s.permissionRequests, 0);

      await tester.tap(find.text('Nhắc giờ cho ăn'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Tiếp tục'));
      await tester.pumpAndSettle();
      expect(m.feedOn, isTrue);
      expect(s.permissionRequests, 1);
      expect(s.calls.where((c) => c.startsWith('daily')), hasLength(4));
    });

    test('máy không hỗ trợ (Windows): không gọi lên lịch', () async {
      SharedPreferences.setMockInitialValues({});
      final s = _FakeScheduler(supported: false);
      ReminderModel(await SharedPreferences.getInstance(), s).update((x) => x.feedOn = true);
      await _flush();
      expect(s.calls, isEmpty);
    });

    for (final (name, size, scale) in [
      ('điện thoại nhỏ, chữ to', const Size(320, 568), 1.3),
      ('máy tính', const Size(1440, 900), 1.0),
    ]) {
      testWidgets('màn Nhắc việc: bật nhắc cho ăn, bỏ một cữ · $name', (tester) async {
        SharedPreferences.setMockInitialValues({});
        final s = _FakeScheduler();
        final m = ReminderModel(await SharedPreferences.getInstance(), s);
        tester.view.physicalSize = size;
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        await tester.pumpWidget(ChangeNotifierProvider.value(
          value: m,
          child: MaterialApp(
            theme: buildTheme(),
            builder: (c, child) =>
                MediaQuery(data: MediaQuery.of(c).copyWith(textScaler: TextScaler.linear(scale)), child: child!),
            home: const RemindersScreen(),
          ),
        ));
        expect(find.text('06:30'), findsOneWidget);
        await tester.tap(find.text('Nhắc giờ cho ăn'));
        await tester.pumpAndSettle();
        expect(m.feedOn, isTrue);
        expect(s.calls.where((c) => c.startsWith('daily 10')), hasLength(4));
        await tester.tap(find.byTooltip('Bỏ cữ 06:30'));
        await tester.pumpAndSettle();
        expect(m.feedTimes, hasLength(3));
        expect(tester.takeException(), isNull);
      });
    }
  });

  group('chia sẻ kết quả', () {
    test('nội dung chẩn đoán: tên bệnh, độ tin cậy, việc cần làm, mã ca, lưu ý tham khảo', () {
      final res = DiagnoseResponse.fromJson({
        'id': 'ca123',
        'result': {
          'disease_id': 'dom-trang',
          'confidence': 72,
          'summary': 'Đốm trắng trên vỏ.',
          'immediate_actions': ['Tăng sục khí', 'Ngưng cho ăn 1 ngày'],
          'needs_lab_test': true,
        },
        'disease': {
          'id': 'dom-trang',
          'name': 'Bệnh đốm trắng',
          'species': ['tom-the'],
          'symptoms': []
        },
        'products': [],
      });
      final t = diagnosisShareText(res, speciesName: 'Tôm thẻ');
      expect(t, contains('Kết quả: Bệnh đốm trắng · độ tin cậy 72%'));
      expect(t, contains('- Ngưng cho ăn 1 ngày'));
      expect(t, contains('Nên gửi mẫu xét nghiệm'));
      expect(t, contains('Mã ca: ca123'));
      expect(t, contains('chỉ để tham khảo'));
    });

    test('nội dung đánh giá nước', () {
      final t = waterShareText(WaterDiagnoseResponse.fromJson({
        'id': 'n1',
        'result': {
          'status': 'bad',
          'confidence': 60,
          'water_color': 'xanh đậm',
          'actions': ['Thay 20% nước']
        },
        'products': [],
      }));
      expect(t, contains('Cần xử lý ngay'));
      expect(t, contains('Màu nước: xanh đậm'));
      expect(t, contains('- Thay 20% nước'));
    });
  });

  group('biểu đồ ao', () {
    test('cân mẫu ghi vào nhật ký cân, lưu và đọc lại được', () async {
      SharedPreferences.setMockInitialValues({});
      final m = PondModel(await SharedPreferences.getInstance());
      m.add(Pond(id: 'a', name: 'Ao 1', species: 'tom-the', stocked: 1000, stockedAt: DateTime(2026, 10, 1)));
      m.weigh('a', 2.5, 90, date: DateTime(2026, 11, 1));
      m.weigh('a', 5.1, 85, date: DateTime(2026, 11, 15));
      final p = Pond.fromJson(jsonDecode(jsonEncode(m.ponds.single.toJson())) as Map<String, dynamic>);
      expect(p.weights.map((w) => w.weight), [5.1, 2.5]);
      expect(p.avgWeight, 5.1);
      expect(p.survival, 85);
    });

    for (final (name, size, scale) in [
      ('điện thoại nhỏ, chữ to', const Size(320, 568), 1.3),
      ('điện thoại ngang', const Size(844, 390), 1.0),
      ('máy tính', const Size(1440, 900), 1.0),
    ]) {
      testWidgets('chi tiết ao có biểu đồ lượng ăn, tăng trưởng, chỉ số nước · $name', (tester) async {
        SharedPreferences.setMockInitialValues({});
        final prefs = await SharedPreferences.getInstance();
        final now = DateTime.now();
        final ponds = PondModel(prefs)
          ..add(Pond(
              id: 'a',
              name: 'Ao nuôi tôm số 1',
              species: 'tom-the',
              stocked: 50000,
              stockedAt: now.subtract(const Duration(days: 40))));
        for (var i = 0; i < 10; i++) {
          ponds.addFeed('a', 8 + i * 0.5, date: now.subtract(Duration(days: i)));
        }
        ponds.weigh('a', 2, 95, date: now.subtract(const Duration(days: 20)));
        ponds.weigh('a', 4.2, 90, date: now.subtract(const Duration(days: 5)));
        ponds.addWater('a', {'ph': 7.6, 'temp': 29}, date: now.subtract(const Duration(days: 3)));
        ponds.addWater('a', {'ph': 8.9, 'temp': 31}, date: now.subtract(const Duration(days: 1)));
        final api = ApiClient(baseUrl: 'http://test');
        tester.view.physicalSize = size;
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        await tester.pumpWidget(MultiProvider(
          providers: [
            Provider<ApiClient>.value(value: api),
            ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api)),
            ChangeNotifierProvider.value(value: ponds),
          ],
          child: MaterialApp(
            theme: buildTheme(),
            builder: (c, child) =>
                MediaQuery(data: MediaQuery.of(c).copyWith(textScaler: TextScaler.linear(scale)), child: child!),
            home: const PondScreen(pondId: 'a'),
          ),
        ));
        await tester.scrollUntilVisible(find.byType(DailyBars), 200, scrollable: find.byType(Scrollable).first);
        expect(find.byType(DailyBars), findsOneWidget);
        await _center(tester, find.text('Tăng trưởng'));
        await tester.tap(find.text('Tăng trưởng'));
        await tester.pumpAndSettle();
        await _center(tester, find.text('Tăng trưởng'));
        expect(find.byType(TrendChart), findsOneWidget);
        expect(find.bySemanticsLabel(RegExp('2 lần đo')), findsOneWidget);
        await _center(tester, find.text('Chỉ số nước'));
        await tester.tap(find.text('Chỉ số nước'));
        await tester.pumpAndSettle();
        expect(find.widgetWithText(ChoiceChip, 'pH'), findsOneWidget);
        expect(find.widgetWithText(ChoiceChip, 'Nhiệt độ'), findsOneWidget);
        expect(tester.takeException(), isNull);
      });
    }
  });
}
