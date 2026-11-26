import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/feeding.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/state/case_updates.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/nutrition_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _token = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';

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

Map<String, dynamic> _case(String id, {String? replyAt, String? labAt}) => {
      'id': id,
      'createdAt': '2026-11-20T00:00:00Z',
      'type': 'chan-doan',
      if (replyAt != null) 'reply': {'text': 'Chào anh', 'at': replyAt},
      if (labAt != null) 'lab': {'labelName': 'Bệnh đốm trắng', 'at': labAt},
    };

void main() {
  group('tin mới từ chuyên gia', () {
    test('ca có lời nhắn / kết quả xét nghiệm sau lần xem cuối là tin mới; mở "Ảnh của tôi" thì hết', () async {
      var cases = [
        _case('a', replyAt: '2026-11-25T03:00:00Z'),
        _case('b', labAt: '2026-11-25T05:00:00Z'),
        _case('c'),
      ];
      SharedPreferences.setMockInitialValues({
        'auth.token': _token,
        'auth.user': jsonEncode({'id': 'u1', 'phone': '0912345678'}),
      });
      final prefs = await SharedPreferences.getInstance();
      final api = ApiClient(
        baseUrl: 'http://test',
        client: MockClient((req) async =>
            http.Response(jsonEncode(cases), 200, headers: {'content-type': 'application/json; charset=utf-8'})),
      );
      final auth = AuthModel(prefs, api);
      TestWidgetsFlutterBinding.ensureInitialized();
      final m = CaseUpdatesModel(api, auth, prefs, every: const Duration(hours: 1));
      await Future<void>.delayed(const Duration(milliseconds: 50));
      expect(m.updates.map((c) => c.id), ['b', 'a'], reason: 'mới nhất trước, ca chưa có tin không tính');
      await m.markSeen();
      expect(m.count, 0);
      await m.refresh();
      expect(m.count, 0, reason: 'đã xem rồi thì không báo lại');
      cases = [...cases, _case('d', replyAt: DateTime.now().toUtc().add(const Duration(minutes: 1)).toIso8601String())];
      await m.refresh();
      expect(m.updates.single.id, 'd', reason: 'chuyên gia nhắn thêm sau lần xem');
      await auth.expire();
      expect(m.count, 0, reason: 'đăng xuất thì không hiện tin của tài khoản cũ');
      m.dispose();
    });
  });

  group('chi phí và tổng kết vụ', () {
    test('giá thành, doanh thu, lãi, tỉ lệ sống thực tế; xoá khoản chi thì nhớ mã', () async {
      SharedPreferences.setMockInitialValues({});
      final m = PondModel(await SharedPreferences.getInstance());
      m.add(Pond(id: 'a', name: 'Ao 1', species: 'tom-the', stocked: 100000, stockedAt: DateTime(2026, 8, 1)));
      m.addCost('a', 'feed', 60000000);
      m.addCost('a', 'seed', 15000000);
      m.addCost('a', 'other', 5000000, note: 'điện');
      final extra = m.ponds.single.costs.firstWhere((c) => c.note == 'điện');
      m.removeCost('a', extra);
      m.update('a', (p) {
        p.harvestKg = 1500;
        p.harvestSize = 50;
        p.salePrice = 110000;
        p.harvestedAt = DateTime(2026, 11, 1);
      });
      final p = Pond.fromJson(jsonDecode(jsonEncode(m.ponds.single.toJson())) as Map<String, dynamic>);
      expect(p.totalCost, 75000000);
      expect(p.costPerKg, 50000);
      expect(p.revenue, 165000000);
      expect(p.profit, 90000000);
      expect(p.actualSurvival, 75, reason: '1500 kg × 50 con/kg ÷ 100.000 con');
      expect(p.removedCostIds, contains(extra.id));
      expect(formatVnd(90000000), '90.000.000 đ');
      expect(formatVnd(-1500), '-1.500 đ');
    });

    for (final (name, size, scale) in [
      ('điện thoại nhỏ, chữ to', const Size(320, 568), 1.3),
      ('máy tính', const Size(1440, 900), 1.0),
    ]) {
      testWidgets('ghi chi phí, thu hoạch, xem tổng kết vụ, bắt đầu vụ mới · $name', (tester) async {
        SharedPreferences.setMockInitialValues({});
        final prefs = await SharedPreferences.getInstance();
        final ponds = PondModel(prefs)
          ..add(Pond(
              id: 'a',
              name: 'Ao số 1',
              species: 'tom-the',
              stocked: 100000,
              stockedAt: DateTime.now().subtract(const Duration(days: 90))));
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
            home: const Scaffold(body: Center(child: Text('Danh sách'))),
          ),
        ));
        final nav = tester.state<NavigatorState>(find.byType(Navigator));
        nav.push(MaterialPageRoute(builder: (_) => const PondScreen(pondId: 'a')));
        await tester.pumpAndSettle();

        // Ghi chi phí.
        final scroll = find.byType(Scrollable).first;
        await tester.scrollUntilVisible(find.text('Ghi chi phí'), 200, scrollable: scroll);
        await tester.tap(find.text('Ghi chi phí'));
        await tester.pumpAndSettle();
        await tester.enterText(find.byKey(const Key('cost-amount')), '80.000.000');
        await tester.tap(find.text('Lưu'));
        await tester.pumpAndSettle();
        expect(ponds.byId('a')!.totalCost, 80000000);
        expect(find.textContaining('Thức ăn ·'), findsOneWidget, reason: 'khoản chi trong danh sách');

        // Thu hoạch kèm cỡ và giá bán.
        await tester.scrollUntilVisible(find.text('Thu hoạch'), -200, scrollable: scroll);
        await tester.tap(find.text('Thu hoạch'));
        await tester.pumpAndSettle();
        final fields = find.descendant(of: find.byType(AlertDialog), matching: find.byType(TextFormField));
        await tester.enterText(fields.at(0), '1600');
        await tester.enterText(fields.at(1), '50');
        await tester.enterText(fields.at(2), '100000');
        await tester.tap(find.text('Lưu'));
        await tester.pumpAndSettle();
        await tester.scrollUntilVisible(find.byKey(const Key('season-summary')), 200, scrollable: scroll);
        expect(find.text('Lãi: 80.000.000 đ'), findsOneWidget);
        expect(find.textContaining('Giá thành: 50.000 đ/kg'), findsOneWidget);
        expect(find.textContaining('Tỉ lệ sống thực tế: 80%'), findsOneWidget);

        // Bắt đầu vụ mới: ao mới cùng tên, loài; vụ cũ giữ lại.
        await tester.scrollUntilVisible(find.text('Bắt đầu vụ mới'), -200, scrollable: scroll);
        await tester.tap(find.text('Bắt đầu vụ mới'));
        await tester.pumpAndSettle();
        expect(find.text('Vụ mới'), findsOneWidget);
        await tester.enterText(find.widgetWithText(TextFormField, 'Số con thả *'), '120000');
        await tester.scrollUntilVisible(find.widgetWithText(FilledButton, 'Lưu'), 200,
            scrollable: find.ancestor(of: find.text('Số con thả *'), matching: find.byType(Scrollable)).first);
        await tester.tap(find.widgetWithText(FilledButton, 'Lưu'));
        await tester.pumpAndSettle();
        expect(ponds.ponds, hasLength(2));
        expect(ponds.ponds.first.name, 'Ao số 1');
        expect(ponds.ponds.first.harvested, isFalse);
        expect(find.text('Danh sách'), findsOneWidget, reason: 'quay về danh sách ao');
        expect(tester.takeException(), isNull);
      });
    }
  });
}
