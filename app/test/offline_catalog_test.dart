import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/main.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

final _catalogJson = {
  'species': {'tom-the': 'Tôm thẻ chân trắng'},
  'diseases': [
    {
      'id': 'dom-trang',
      'name': 'Bệnh đốm trắng',
      'agent': 'WSSV',
      'group': 'Virus',
      'severity': 'Rất nguy hiểm',
      'species': ['tom-the'],
      'symptoms': ['Đốm trắng trên vỏ'],
    },
  ],
  'products': [],
};

/// Máy chủ giả: [up] = false thì như mất mạng.
ApiClient _api(bool Function() up) => ApiClient(
      baseUrl: 'http://test',
      client: MockClient((req) async {
        if (!up()) throw http.ClientException('mất mạng');
        return http.Response(jsonEncode(_catalogJson), 200,
            headers: {'content-type': 'application/json; charset=utf-8'});
      }),
    );

void main() {
  test('tải được thì lưu lại; lần sau mất mạng vẫn có dữ liệu, báo đang dùng bản đã lưu', () async {
    SharedPreferences.setMockInitialValues({});
    final prefs = await SharedPreferences.getInstance();
    var up = true;
    final first = CatalogModel(_api(() => up), prefs: prefs);
    await first.load();
    expect(first.catalog!.diseases.single.name, 'Bệnh đốm trắng');
    expect(first.offline, isFalse);

    up = false;
    final again = CatalogModel(_api(() => up), prefs: prefs);
    expect(again.catalog, isNotNull, reason: 'có ngay dữ liệu đã lưu khi mở app');
    await again.load();
    expect(again.catalog!.diseases.single.name, 'Bệnh đốm trắng');
    expect(again.offline, isTrue);
    expect(again.error, contains('Không kết nối được máy chủ'));

    up = true;
    await again.load();
    expect(again.offline, isFalse);
    expect(again.error, isNull);
  });

  test('đang báo mất kết nối mà yêu cầu khác tới được máy chủ: tự tải lại, hết báo (không phải bấm Thử lại)', () async {
    SharedPreferences.setMockInitialValues({});
    final prefs = await SharedPreferences.getInstance();
    var up = true;
    final api = _api(() => up);
    await CatalogModel(api, prefs: prefs).load(); // lưu sẵn một bản
    up = false;
    final m = CatalogModel(api, prefs: prefs);
    await m.load();
    expect(m.offline, isTrue);
    up = true;
    await api.fetchCatalogJson(); // vd. đăng nhập / đồng bộ vừa thành công
    for (var i = 0; i < 5 && m.offline; i++) {
      await Future<void>.delayed(Duration.zero);
    }
    expect(m.offline, isFalse);
    expect(m.error, isNull);
  });

  test('chưa từng tải được và mất mạng: không có dữ liệu, báo lỗi để thử lại', () async {
    SharedPreferences.setMockInitialValues({});
    final m = CatalogModel(_api(() => false), prefs: await SharedPreferences.getInstance());
    await m.load();
    expect(m.catalog, isNull);
    expect(m.error, isNotNull);
  });

  testWidgets('mở app khi mất mạng: vào được Trang chủ, có dải báo và nút Thử lại', (tester) async {
    SharedPreferences.setMockInitialValues({
      'welcomed': true,
      'catalog.cache': jsonEncode(_catalogJson),
    });
    final prefs = await SharedPreferences.getInstance();
    var up = false;
    await tester.pumpWidget(buildApp(prefs, api: _api(() => up)));
    await tester.pumpAndSettle();
    expect(find.textContaining('đang dùng dữ liệu đã lưu'), findsOneWidget);
    expect(find.textContaining('Chào buổi'), findsOneWidget, reason: 'vẫn vào được Trang chủ');

    up = true;
    await tester.tap(find.text('Thử lại'));
    await tester.pumpAndSettle();
    expect(find.textContaining('đang dùng dữ liệu đã lưu'), findsNothing, reason: 'có mạng lại thì dải báo biến mất');
    expect(tester.takeException(), isNull);
  });
}
