import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/feeding.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/data/water_standards.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/state/pending.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/diagnose_screen.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _FakeCatalog extends CatalogModel {
  _FakeCatalog(super.api) {
    catalog = Catalog.fromJson({
      'species': {'tom-the': 'Tôm thẻ chân trắng'},
      'diseases': [],
      'products': [],
      'aiEnabled': true,
    });
  }

  @override
  Future<void> load() async {}
}

http.Response _json(Object body, [int status = 200]) =>
    http.Response(jsonEncode(body), status, headers: {'content-type': 'application/json; charset=utf-8'});

Map<String, dynamic> _diagnoseReply(String id) => {
      'id': id,
      'result': {'disease_id': 'unknown', 'confidence': 40, 'summary': 'Chưa rõ', 'species': 'Tôm'},
      'disease': null,
      'products': [],
    };

/// Ảnh JPEG nhỏ hợp lệ (để Image.memory dựng được trong test).
final _jpg = Uint8List.fromList(base64Decode(
    '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA='));

void main() {
  group('ao: nhật ký nước và tóm tắt gửi kèm chẩn đoán', () {
    test('lưu lần đo nước vào ao, đọc lại đúng; tóm tắt có ngày nuôi, lượng ăn, nước đo gần nhất', () async {
      SharedPreferences.setMockInitialValues({});
      final m = PondModel(await SharedPreferences.getInstance());
      final now = DateTime(2026, 11, 25, 10);
      m.add(Pond(
          id: 'a',
          name: 'Ao 1',
          species: 'tom-the',
          stocked: 50000,
          stockedAt: DateTime(2026, 10, 22),
          survival: 90,
          avgWeight: 5.2));
      m.addFeed('a', 12, date: now);
      m.addFeed('a', 11.5, date: now.subtract(const Duration(days: 1)));
      m.addWater('a', {'ph': 7.8, 'nh3': 0.1}, date: now.subtract(const Duration(days: 1)));
      final back = Pond.fromJson(jsonDecode(jsonEncode(m.ponds.single.toJson())) as Map<String, dynamic>);
      expect(back.water.single.values, {'ph': 7.8, 'nh3': 0.1});
      final labels = {for (final p in waterParams) p.key: p.label};
      final s = pondSummary(back, 'Tôm thẻ chân trắng', labels, now: now);
      expect(s, contains('Ao "Ao 1", Tôm thẻ chân trắng'));
      expect(s, contains('ngày nuôi 35'));
      expect(s, contains('cỡ 5,2 g/con'));
      expect(s, contains('thức ăn 3 ngày gần nhất (hôm nay trước): 12; 11,5; 0 kg'));
      expect(s, contains('nước đo 24/11: pH 7,8, NH₃ 0,1'));
      expect(pondSummary(back, 'Tôm', labels, now: now.add(const Duration(days: 10))), isNot(contains('nước đo')),
          reason: 'lần đo cũ hơn 7 ngày không gửi');
    });
  });

  group('gửi nhiều ảnh, mã yêu cầu', () {
    test('ApiClient gửi từng ảnh trong trường "images" kèm mã yêu cầu', () async {
      late String body;
      final api = ApiClient(
        baseUrl: 'http://test',
        client: MockClient((req) async {
          body = utf8.decode(req.bodyBytes, allowMalformed: true);
          return _json(_diagnoseReply('ca1'));
        }),
      );
      await api.diagnose(
        phone: '0912345678',
        images: [PickedImage(_jpg, 'a.jpg'), PickedImage(_jpg, 'b.jpg'), PickedImage(_jpg, 'c.jpg')],
        clientRef: 'cabc123456',
      );
      expect('name="images"'.allMatches(body).length, 3);
      expect(body, contains('name="clientRef"'));
      expect(body, contains('cabc123456'));
    });

    testWidgets('ô chọn nhiều ảnh: hiện ảnh đã chọn, bỏ từng ảnh, đủ 4 ảnh thì khoá nút thêm', (tester) async {
      var images = [for (var i = 0; i < 4; i++) PickedImage(_jpg, '$i.jpg')];
      await tester.pumpWidget(MaterialApp(
        theme: buildTheme(),
        home: Scaffold(
          body: StatefulBuilder(
            builder: (context, set) => MultiImagePickerField(
              images: images,
              hint: 'gợi ý',
              onChanged: (v) => set(() => images = v),
            ),
          ),
        ),
      ));
      expect(find.text('Đã đủ 4 ảnh.'), findsOneWidget);
      expect(find.text('Chọn ảnh từ máy'), findsNothing, reason: 'đủ ảnh thì ẩn nút thêm');
      await tester.tap(find.byTooltip('Bỏ ảnh 2'));
      await tester.pump();
      expect(images, hasLength(3));
      expect(find.textContaining('Đã chọn 3/4 ảnh'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  });

  group('hàng chờ khi mất mạng', () {
    late Directory dir;
    setUp(() async {
      dir = await Directory.systemTemp.createTemp('aquora-pending-');
      SharedPreferences.setMockInitialValues({});
    });
    tearDown(() => dir.delete(recursive: true));

    Future<(PendingModel, HistoryModel)> make(Future<http.Response> Function(http.Request) handler) async {
      final api = ApiClient(baseUrl: 'http://test', client: MockClient(handler));
      final history = HistoryModel(await SharedPreferences.getInstance());
      final m = PendingModel(api, history, directory: () async => dir, retryEvery: const Duration(hours: 1));
      await m.init();
      return (m, history);
    }

    Map<String, String> fields(String ref) => {'clientRef': ref, 'phone': '0912345678', 'description': 'Tôm bỏ ăn'};

    test('mất mạng: giữ ca và ảnh trên máy; có mạng lại thì gửi, đưa kết quả vào Lịch sử, xoá file', () async {
      var online = false;
      final sentRefs = <String>[];
      final (m, history) = await make((req) async {
        if (!online) throw http.ClientException('mất mạng');
        sentRefs.add(RegExp(r'name="clientRef"\r\n\r\n([^\r]+)')
            .firstMatch(utf8.decode(req.bodyBytes, allowMalformed: true))!
            .group(1)!);
        return _json(_diagnoseReply('ca-moi'));
      });
      await m.enqueue(fields('c1aaaaaaaa'), [PickedImage(_jpg, 'a.jpg'), PickedImage(_jpg, 'b.jpg')]);
      await m.trySend();
      expect(m.items, hasLength(1));
      expect(dir.listSync().whereType<File>().where((f) => f.path.endsWith('.jpg')), hasLength(2));

      // Mở lại app: hàng chờ vẫn còn.
      final again = PendingModel(
          ApiClient(baseUrl: 'http://test', client: MockClient((_) async => throw http.ClientException('x'))), history,
          directory: () async => dir, retryEvery: const Duration(hours: 1));
      await again.init();
      expect(again.items.single.ref, 'c1aaaaaaaa');

      online = true;
      await m.trySend();
      expect(sentRefs, ['c1aaaaaaaa'], reason: 'gửi kèm đúng mã yêu cầu');
      expect(m.items, isEmpty);
      expect(m.sentUnseen, 1);
      expect(history.entries.single.raw['id'], 'ca-moi');
      expect(dir.listSync().whereType<File>().where((f) => f.path.endsWith('.jpg')), isEmpty, reason: 'xoá ảnh đã gửi');
      m.markSeen();
      expect(m.sentUnseen, 0);
    });

    test('máy chủ từ chối (lỗi dữ liệu): giữ ca kèm lý do để người dùng xoá, không gửi lại mãi', () async {
      var calls = 0;
      final (m, _) = await make((req) async {
        calls++;
        return _json({'error': 'Số điện thoại không hợp lệ.'}, 400);
      });
      await m.enqueue(fields('c2bbbbbbbb'), []);
      await m.trySend();
      expect(m.items.single.error, 'Số điện thoại không hợp lệ.');
      await m.trySend();
      expect(calls, 1, reason: 'ca lỗi dữ liệu không gửi lại');
      await m.remove(m.items.single);
      expect(m.items, isEmpty);
    });

    test('ca cũ chỉ được gửi sau khi người dùng đồng ý chia sẻ cho AI', () async {
      final old = PendingCase(ref: 'ca-cu', createdAt: DateTime.now(), fields: fields('ca-cu'), files: []);
      await File('${dir.path}/queue.json').writeAsString(jsonEncode([old.toJson()]));
      var calls = 0;
      final (m, _) = await make((req) async {
        calls++;
        return _json(_diagnoseReply('ca-da-gui'));
      });
      addTearDown(m.dispose);
      await m.trySend();
      expect(calls, 0);
      expect(m.items.single.hasAiConsent, isFalse);

      await m.approveAiSharing(m.items.single);
      expect(calls, 1);
      expect(m.items, isEmpty);
    });

    test('dọn ca chờ khi xoá tài khoản bỏ cả ảnh và phản hồi đến muộn', () async {
      final started = Completer<void>();
      final response = Completer<http.Response>();
      final (m, history) = await make((_) {
        started.complete();
        return response.future;
      });
      addTearDown(m.dispose);
      await m.enqueue(fields('ca-cu'), [PickedImage(_jpg, 'a.jpg')]);
      final sending = m.trySend();
      await started.future;
      await m.clearLocal();
      response.complete(_json(_diagnoseReply('ca-da-gui')));
      await sending;

      expect(history.entries, isEmpty);
      expect(m.items, isEmpty);
      expect(dir.listSync().where((file) => file.path.endsWith('.jpg')), isEmpty);
      expect(await File('${dir.path}/queue.json').readAsString(), '[]');
    });
  });

  testWidgets('màn Chẩn đoán: chọn ao thì tự điền loài và thông tin ao; có ca chờ thì hiện dải báo', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final prefs = await SharedPreferences.getInstance();
    final api = ApiClient(baseUrl: 'http://test', client: MockClient((_) async => throw http.ClientException('x')));
    final ponds = PondModel(prefs)
      ..add(
          Pond(id: 'a', name: 'Ao số 1', species: 'tom-the', stocked: 50000, stockedAt: DateTime.now(), avgWeight: 3));
    final history = HistoryModel(prefs);
    final pending =
        PendingModel(api, history, directory: () async => Directory.systemTemp, retryEvery: const Duration(hours: 1));
    // Đưa thẳng ca chờ vào danh sách (phần ghi file đã có test riêng ở nhóm "hàng chờ khi mất mạng").
    pending.items.add(PendingCase(
        ref: 'c3cccccccc', createdAt: DateTime.now(), fields: {'phone': '0912345678', 'aiConsent': '1'}, files: []));
    tester.view.physicalSize = const Size(390, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(MultiProvider(
      providers: [
        Provider<ApiClient>.value(value: api),
        ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api)),
        ChangeNotifierProvider(create: (_) => NavModel()),
        ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
        ChangeNotifierProvider.value(value: history),
        ChangeNotifierProvider.value(value: ponds),
        ChangeNotifierProvider.value(value: pending),
      ],
      child: MaterialApp(theme: buildTheme(), home: const DiagnoseScreen()),
    ));
    await tester.pump();
    expect(find.textContaining('1 ca đang chờ gửi'), findsOneWidget);

    await tester.tap(find.widgetWithText(ChoiceChip, 'Ao số 1'));
    await tester.pump();
    final pondField = find.widgetWithText(TextFormField, 'Thông tin ao (không bắt buộc)');
    expect((tester.widget<TextFormField>(pondField).controller!.text), contains('Ao "Ao số 1"'));
    final picker = tester.state<FormFieldState<String>>(find.byType(DropdownButtonFormField<String>));
    expect(picker.value, 'tom-the', reason: 'tự chọn loài của ao');
    expect(tester.takeException(), isNull);
  });
}
