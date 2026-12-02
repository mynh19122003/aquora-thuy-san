import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/feeding.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/account_screens.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _token = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
http.Response _json(Object body, [int status = 200]) =>
    http.Response(jsonEncode(body), status, headers: {'content-type': 'application/json; charset=utf-8'});

/// Máy chủ giả: lưu dữ liệu đồng bộ, gộp ao theo id (bản gửi lên ghi đè), lịch sử theo id.
class _Server {
  Map<String, dynamic> stored = {'ponds': <dynamic>[], 'history': <dynamic>[], 'historyDeleted': <dynamic>[]};
  final sent = <Map<String, dynamic>>[];
  bool fail = false, expired = false;
  String loginId = 'u1';

  late final client = MockClient((req) async {
    if (req.url.path == '/api/auth/login') {
      return _json({
        'token': _token,
        'user': {'id': loginId, 'phone': '0912345678'},
      });
    }
    if (req.url.path == '/api/me/delete') return _json({'ok': true});
    if (req.url.path == '/api/me/sync') {
      if (fail) throw http.ClientException('mất mạng');
      if (expired) return _json({'error': 'Cần đăng nhập.'}, 401);
      final body = jsonDecode(req.body) as Map<String, dynamic>;
      sent.add(body);
      final ponds = {for (final p in stored['ponds'] as List) (p as Map)['id']: p};
      for (final p in body['ponds'] as List) {
        ponds[(p as Map)['id']] = p;
      }
      final history = {for (final h in stored['history'] as List) (h as Map)['id']: h};
      for (final h in body['history'] as List) {
        history[(h as Map)['id']] = h;
      }
      stored = {
        'ponds': ponds.values.toList(),
        'history': history.values.toList(),
        'historyDeleted': body['historyDeleted']
      };
      return _json({...stored, 'syncedAt': DateTime.now().toUtc().toIso8601String()});
    }
    return _json({'error': 'không có'}, 404);
  });
}

Map<String, dynamic> _pondJson(String id, String name) => Pond(
      id: id,
      name: name,
      species: 'tom-the',
      stocked: 1000,
      stockedAt: DateTime(2026, 11, 1),
    ).toJson();

Future<({SharedPreferences prefs, AuthModel auth, PondModel ponds, HistoryModel history, SyncModel sync})> _setup(
    _Server server,
    {bool loggedIn = true,
    bool temp = false,
    Map<String, Object> extra = const {}}) async {
  SharedPreferences.setMockInitialValues({
    if (loggedIn) 'auth.token': _token,
    if (loggedIn) 'auth.user': jsonEncode({'id': 'u1', 'phone': '0912345678', if (temp) 'mustChangePassword': true}),
    ...extra,
  });
  final prefs = await SharedPreferences.getInstance();
  final api = ApiClient(client: server.client, baseUrl: 'http://test');
  final ponds = PondModel(prefs), history = HistoryModel(prefs);
  final auth = AuthModel(prefs, api, onAccountDeleted: () async {
    await Future.wait([ponds.clearLocal(), history.clearLocal()]);
  });
  final sync = SyncModel(api, auth, ponds, history, prefs, debounce: const Duration(milliseconds: 10));
  return (prefs: prefs, auth: auth, ponds: ponds, history: history, sync: sync);
}

Future<void> _settle() => Future.delayed(const Duration(milliseconds: 80));

void main() {
  group('dữ liệu ao, lịch sử', () {
    test('mỗi lần ghi thức ăn và mỗi mục lịch sử có mã; đọc lại giữ nguyên mã', () {
      final f = FeedLog(date: DateTime(2026, 11, 2, 7), kg: 2.5);
      expect(FeedLog.fromJson(f.toJson()).id, f.id);
      expect(FeedLog.fromJson({'date': '2026-11-02T00:00:00Z', 'kg': 2.5}).id, isNotEmpty,
          reason: 'bản ghi cũ chưa có mã thì tự tạo');
      final h = HistoryEntry(kind: HistoryKind.water, createdAt: DateTime(2026, 11, 3), raw: {'a': 1});
      expect(HistoryEntry.fromJson(h.toJson()).id, h.id);
    });

    test('xoá ao: ẩn khỏi danh sách nhưng giữ dấu xoá để đồng bộ; xoá một lần ghi thì nhớ mã', () async {
      SharedPreferences.setMockInitialValues({});
      final m = PondModel(await SharedPreferences.getInstance());
      m.add(Pond(id: 'a', name: 'Ao A', species: 'tom-the', stocked: 10, stockedAt: DateTime(2026, 11, 1)));
      m.addFeed('a', 1.5);
      final log = m.ponds.single.feeds.single;
      m.removeFeed('a', log);
      expect(m.ponds.single.removedFeedIds, contains(log.id));
      m.remove('a');
      expect(m.ponds, isEmpty);
      final sync = (m.syncJson()['ponds'] as List).single as Map;
      expect(sync['deleted'], isTrue, reason: 'dấu xoá vẫn gửi lên máy chủ');
    });

    test('xoá lịch sử thì nhớ mã các mục đã xoá', () async {
      SharedPreferences.setMockInitialValues({});
      final h = HistoryModel(await SharedPreferences.getInstance());
      h.add(HistoryKind.disease, {'id': 'x'});
      final id = h.entries.single.id;
      h.clear();
      expect(h.syncJson()['historyDeleted'], [id]);
    });
  });

  group('đồng bộ với tài khoản', () {
    test('mở app khi đã đăng nhập: gửi dữ liệu trên máy, nhận cả ao từ máy khác', () async {
      final server = _Server()..stored['ponds'] = [_pondJson('tu-may-khac', 'Ao máy cũ')];
      final s = await _setup(server, extra: {
        'ponds': jsonEncode([_pondJson('tren-may', 'Ao máy này')])
      });
      await _settle();
      expect(server.sent, hasLength(1));
      expect(s.ponds.ponds.map((p) => p.name), containsAll(['Ao máy này', 'Ao máy cũ']));
      expect(s.sync.lastSyncedAt, isNotNull);
      expect(s.sync.error, isNull);
    });

    test('ghi thức ăn: tự đồng bộ sau một lúc, gom nhiều thay đổi thành một lần', () async {
      final server = _Server();
      final s = await _setup(server);
      await _settle();
      server.sent.clear();
      s.ponds.add(Pond(id: 'a', name: 'Ao A', species: 'tom-the', stocked: 10, stockedAt: DateTime(2026, 11, 1)));
      s.ponds.addFeed('a', 1);
      s.ponds.addFeed('a', 2);
      await _settle();
      expect(server.sent, hasLength(1), reason: 'gom 3 thay đổi');
      expect(((server.sent.single['ponds'] as List).single as Map)['feeds'], hasLength(2));
    });

    test('chưa đăng nhập thì không đồng bộ; đăng nhập xong thì đồng bộ ngay', () async {
      final server = _Server();
      final s = await _setup(server, loggedIn: false);
      s.ponds.add(Pond(id: 'a', name: 'Ao A', species: 'tom-the', stocked: 10, stockedAt: DateTime(2026, 11, 1)));
      await _settle();
      expect(server.sent, isEmpty);
      await s.auth.login('0912345678', 'matkhau');
      await _settle();
      expect(server.sent, hasLength(1), reason: 'đăng nhập xong thì đồng bộ ngay');
      expect(((server.sent.single['ponds'] as List).single as Map)['name'], 'Ao A',
          reason: 'ao tạo trước khi đăng nhập được lưu vào tài khoản');
    });

    test('máy đang giữ dữ liệu của tài khoản khác: xoá trên máy trước khi đồng bộ, không trộn dữ liệu', () async {
      final server = _Server();
      final s = await _setup(server, extra: {
        'sync.owner': 'nguoi-khac',
        'ponds': jsonEncode([_pondJson('ao-nguoi-khac', 'Ao của người khác')]),
      });
      await _settle();
      expect(server.sent.single['ponds'], isEmpty, reason: 'không gửi ao của người khác vào tài khoản này');
      expect(s.ponds.ponds, isEmpty);
      expect(s.prefs.getString('sync.owner'), 'u1');
    });

    test('xoá tài khoản rồi đăng nhập tài khoản khác trên cùng máy: dữ liệu cũ không được gửi lại', () async {
      final server = _Server();
      final s = await _setup(server, extra: {
        'sync.owner': 'u1',
        'ponds': jsonEncode([_pondJson('ao-cua-toi', 'Ao của tôi')]),
      });
      s.history.add(HistoryKind.disease, {'id': 'ca1'});
      await _settle();
      await s.auth.deleteAccount('matkhau');
      expect(s.auth.loggedIn, isFalse);
      expect(s.ponds.ponds, isEmpty);
      expect(s.history.entries, isEmpty);
      expect(s.prefs.containsKey('ponds'), isFalse);
      expect(s.prefs.containsKey('history'), isFalse);
      server
        ..stored = {'ponds': <dynamic>[], 'history': <dynamic>[], 'historyDeleted': <dynamic>[]}
        ..sent.clear()
        ..loginId = 'u2';
      await s.auth.login('0912345678', 'matkhaumoi');
      await _settle();
      expect(server.sent.single['ponds'], isEmpty);
      expect(server.sent.single['history'], isEmpty);
      expect(s.prefs.getString('sync.owner'), 'u2');
    });

    test('sau khi cập nhật, dữ liệu của tài khoản đã xoá bằng bản cũ không gửi lên tài khoản khác', () async {
      final server = _Server()..loginId = 'u2';
      final s = await _setup(server, loggedIn: false, extra: {
        'sync.at': '2026-11-28T00:00:00Z',
        'ponds': jsonEncode([_pondJson('ao-cu', 'Ao cũ')]),
      });
      await s.auth.login('0912345678', 'matkhau');
      await _settle();
      expect(server.sent.single['ponds'], isEmpty);
      expect(s.ponds.ponds, isEmpty);
    });

    test('máy chủ không nhận phiên (tài khoản đã xoá / đăng xuất nơi khác): app tự đăng xuất, giữ dữ liệu trên máy',
        () async {
      final server = _Server()..expired = true;
      final s = await _setup(server, extra: {
        'ponds': jsonEncode([_pondJson('a', 'Ao A')])
      });
      await _settle();
      expect(s.auth.loggedIn, isFalse);
      expect(s.sync.error, isNull);
      expect(s.ponds.ponds.single.name, 'Ao A');
    });

    test('đang dùng mật khẩu tạm thì chưa đồng bộ', () async {
      final server = _Server();
      await _setup(server, temp: true);
      await _settle();
      expect(server.sent, isEmpty);
    });

    test('mất mạng: báo lỗi, giữ nguyên dữ liệu trên máy', () async {
      final server = _Server()..fail = true;
      final s = await _setup(server, extra: {
        'ponds': jsonEncode([_pondJson('a', 'Ao A')])
      });
      await _settle();
      expect(s.sync.error, isNotNull);
      expect(s.ponds.ponds.single.name, 'Ao A');
      server.fail = false;
      await s.sync.syncNow();
      expect(s.sync.error, isNull);
    });
  });

  testWidgets('Ảnh của tôi: yêu cầu chuyên gia có trạng thái và lời nhắn của chuyên gia', (tester) async {
    SharedPreferences.setMockInitialValues({
      'auth.token': _token,
      'auth.user': jsonEncode({'id': 'u1', 'phone': '0912345678'}),
    });
    final prefs = await SharedPreferences.getInstance();
    final api = ApiClient(
      baseUrl: 'http://test',
      client: MockClient((req) async => _json([
            {
              'id': 'r1',
              'createdAt': '2026-11-25T03:00:00Z',
              'type': 'tu-van',
              'description': 'Tôm chết nhiều, nhờ gọi gấp',
              'status': 'da-lien-he',
              'reply': {'text': 'Chiều nay 3 giờ kỹ sư Hà gọi lại anh nhé.', 'at': '2026-11-25T04:00:00Z'},
            },
            {'id': 'c1', 'createdAt': '2026-11-24T03:00:00Z', 'type': 'chan-doan', 'status': 'moi'},
          ])),
    );
    await tester.pumpWidget(MultiProvider(
      providers: [
        Provider<ApiClient>.value(value: api),
        ChangeNotifierProvider(create: (_) => AuthModel(prefs, api)),
        ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
        ChangeNotifierProvider<CatalogModel>(create: (_) => CatalogModel(api)),
      ],
      child: MaterialApp(theme: buildTheme(), home: const MyCasesScreen()),
    ));
    await tester.pumpAndSettle();
    expect(find.text('Yêu cầu chuyên gia gọi lại'), findsOneWidget);
    expect(find.text('Tôm chết nhiều, nhờ gọi gấp'), findsOneWidget);
    expect(find.text('Chuyên gia đã liên hệ'), findsOneWidget);
    expect(find.text('Chiều nay 3 giờ kỹ sư Hà gọi lại anh nhé.'), findsOneWidget);
    expect(find.text('Đang chờ chuyên gia xem'), findsOneWidget, reason: 'ca chẩn đoán chưa xử lý');
    expect(tester.takeException(), isNull);
  });
}
