import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/chat_screen.dart';
import 'package:aquora_app/ui/expert.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _token = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
const _json = {'content-type': 'application/json; charset=utf-8'};

class _FakeCatalog extends CatalogModel {
  _FakeCatalog(super.api) {
    catalog = Catalog.fromJson({
      'species': {'tom-the': 'Tôm thẻ chân trắng', 'ca-tra': 'Cá tra'},
      'diseases': [],
      'products': [],
      'aiEnabled': true,
      'contact': {'hotline': '0900000000'},
    });
  }

  @override
  Future<void> load() async {}
}

/// Máy chủ giả: ghi lại các yêu cầu, trả lời AI và giữ tin nhắn chuyên gia.
class _Server {
  final requests = <http.Request>[];
  final expert = <Map<String, dynamic>>[];
  int aiStatus = 200;

  http.Client get client => MockClient((req) async {
        requests.add(req);
        if (req.url.path == '/api/chat/ai') {
          if (aiStatus != 200) {
            return http.Response(jsonEncode({'error': 'AI đang bận, thử lại sau.'}), aiStatus, headers: _json);
          }
          return http.Response(
              jsonEncode({
                'id': '00aa11bb22cc',
                'answer': 'Tôm nổi đầu thường do thiếu oxy lúc sáng sớm.',
                'tips': ['Bật quạt nước từ 2 giờ sáng'],
                'askExpert': true,
              }),
              200,
              headers: _json);
        }
        if (req.url.path == '/api/chat/ai/00aa11bb22cc/feedback') {
          return http.Response('{"ok":true}', 200, headers: _json);
        }
        if (req.url.path == '/api/me/chat') {
          if (req.headers['authorization'] != 'Bearer $_token') return http.Response('{}', 401, headers: _json);
          if (req.method == 'POST') {
            expert.add({
              'id': 'm${expert.length}',
              'from': 'user',
              'text': (jsonDecode(req.body) as Map)['text'],
              'at': '2026-12-04T08:00:00Z'
            });
          }
          return http.Response(jsonEncode({'messages': expert, 'unread': 0}), req.method == 'POST' ? 201 : 200,
              headers: _json);
        }
        return http.Response('{}', 404, headers: _json);
      });
}

Future<_Server> _pump(WidgetTester tester, Widget home,
    {bool loggedIn = true, bool consent = false, List<Map<String, dynamic>> seed = const []}) async {
  SharedPreferences.setMockInitialValues({
    if (consent) 'chat.consent.v1.${loggedIn ? 'u1' : 'guest'}': true,
    if (loggedIn) 'auth.token': _token,
    if (loggedIn) 'auth.user': jsonEncode({'id': 'u1', 'phone': '0912345678', 'name': 'Anh Ba'}),
  });
  final prefs = await SharedPreferences.getInstance();
  final server = _Server()..expert.addAll(seed);
  final api = ApiClient(baseUrl: 'http://test', client: server.client);
  tester.view.physicalSize = const Size(390, 844);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(MultiProvider(
    providers: [
      Provider<ApiClient>.value(value: api),
      ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api)),
      ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
      ChangeNotifierProvider(create: (_) => PondModel(prefs)),
      ChangeNotifierProvider(lazy: false, create: (_) => AuthModel(prefs, api)),
    ],
    child: MaterialApp(theme: buildTheme(), home: home),
  ));
  await tester.pump(const Duration(milliseconds: 300));
  return server;
}

void main() {
  testWidgets('chat AI: hỏi ý một lần, gửi kèm lượt trước, hiện việc nên làm và gợi ý hỏi chuyên gia', (tester) async {
    final server = await _pump(tester, const AiChatScreen());
    expect(find.text('Trò chuyện với AI'), findsOneWidget);

    expect(find.text('Cho phép lưu cuộc trò chuyện?'), findsOneWidget);
    expect(server.requests.where((r) => r.url.path == '/api/chat/ai'), isEmpty);
    await tester.tap(find.text('Để sau'));
    await tester.pumpAndSettle();
    expect(tester.widget<TextField>(find.byKey(const Key('chat-input'))).enabled, isFalse);
    await tester.tap(find.text('Xem và đồng ý lưu cuộc trò chuyện'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Đồng ý'));
    await tester.pumpAndSettle();

    await tester.enterText(find.byKey(const Key('chat-input')), 'Tôm nổi đầu buổi sáng là sao?');
    await tester.tap(find.byKey(const Key('chat-send')));
    await tester.pumpAndSettle();

    expect(find.text('Tôm nổi đầu thường do thiếu oxy lúc sáng sớm.'), findsOneWidget);
    expect(find.text('Bật quạt nước từ 2 giờ sáng'), findsOneWidget);
    expect(find.text('Hỏi thêm chuyên gia'), findsOneWidget);
    expect(find.byTooltip('Báo cáo nội dung AI'), findsOneWidget);

    await tester.enterText(find.byKey(const Key('chat-input')), 'Còn buổi chiều thì sao?');
    await tester.tap(find.byKey(const Key('chat-send')));
    await tester.pumpAndSettle();
    expect(find.text('Cho phép lưu cuộc trò chuyện?'), findsNothing, reason: 'đã đồng ý thì không hỏi lại');
    final body = jsonDecode(server.requests.last.body) as Map;
    expect(body['message'], 'Còn buổi chiều thì sao?');
    expect(body['consent'], isTrue);
    expect((body['history'] as List).map((m) => m['role']), ['user', 'ai'], reason: 'AI hiểu mạch trò chuyện');

    // Lỗi máy chủ: không mất chữ đã gõ, báo lỗi rõ.
    server.aiStatus = 503;
    await tester.enterText(find.byKey(const Key('chat-input')), 'Câu thứ ba');
    await tester.tap(find.byKey(const Key('chat-send')));
    await tester.pumpAndSettle();
    expect(find.text('AI đang bận, thử lại sau.'), findsOneWidget);
    expect(find.widgetWithText(TextField, 'Câu thứ ba'), findsOneWidget);

    await tester.tap(find.byTooltip('Bắt đầu cuộc trò chuyện mới'));
    await tester.pumpAndSettle();
    expect(find.text('Tôm nổi đầu thường do thiếu oxy lúc sáng sớm.'), findsNothing);
  });

  testWidgets('đánh giá hữu ích và gửi lý do chưa hữu ích cho đúng câu trả lời', (tester) async {
    final server = await _pump(tester, const AiChatScreen(), consent: true);
    await tester.enterText(find.byKey(const Key('chat-input')), 'Ao tôm nổi đầu');
    await tester.tap(find.byKey(const Key('chat-send')));
    await tester.pumpAndSettle();
    await tester.tap(find.byTooltip('Câu trả lời hữu ích'));
    await tester.pumpAndSettle();
    expect(jsonDecode(server.requests.last.body), {'vote': 'up'});
    await tester.tap(find.byTooltip('Câu trả lời chưa hữu ích'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chọn lý do'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chưa rõ').last);
    await tester.pumpAndSettle();
    await tester.enterText(find.widgetWithText(TextField, 'Ghi thêm (không bắt buộc)'), 'Cần ví dụ');
    await tester.tap(find.text('Gửi đánh giá'));
    await tester.pumpAndSettle();
    expect(server.requests.last.url.path, '/api/chat/ai/00aa11bb22cc/feedback');
    expect(jsonDecode(server.requests.last.body), {'vote': 'down', 'reason': 'unclear', 'note': 'Cần ví dụ'});
  });

  testWidgets('nhắn chuyên gia: chưa có tin thì hướng dẫn cách nhắn; có tin thì hiện tên chuyên gia', (tester) async {
    await _pump(tester, const ExpertChatScreen(pollEvery: Duration(hours: 1)));
    await tester.pumpAndSettle();
    expect(find.textContaining('Mô tả tình trạng ao'), findsOneWidget);
    expect(find.textContaining('0900000000'), findsOneWidget);

    await tester.pumpWidget(const SizedBox());
    await _pump(tester, const ExpertChatScreen(pollEvery: Duration(hours: 1)), seed: [
      {
        'id': 's0',
        'from': 'staff',
        'text': 'Anh gửi ảnh phân tôm giúp em.',
        'by': 'Kỹ sư Hà',
        'at': '2026-12-04T07:00:00Z'
      }
    ]);
    await tester.pumpAndSettle();
    expect(find.text('Anh gửi ảnh phân tôm giúp em.'), findsOneWidget);
    expect(find.textContaining('Kỹ sư Hà'), findsOneWidget);
  });

  testWidgets('nhắn chuyên gia: gửi tin và nhận lại danh sách từ máy chủ', (tester) async {
    final server = await _pump(tester, const ExpertChatScreen(pollEvery: Duration(hours: 1)));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const Key('chat-input')), 'Ao tôm 40 ngày bị phân trắng');
    await tester.tap(find.byKey(const Key('chat-send')));
    await tester.pumpAndSettle();
    expect(find.text('Ao tôm 40 ngày bị phân trắng'), findsOneWidget);
    expect(server.requests.where((r) => r.method == 'POST').single.headers['authorization'], 'Bearer $_token');
    expect(find.widgetWithText(TextField, 'Ao tôm 40 ngày bị phân trắng'), findsNothing,
        reason: 'gửi xong thì xoá ô nhập');
  });

  testWidgets('mục Chuyên gia có lối vào chat; chưa đăng nhập thì mời đăng nhập trước khi nhắn', (tester) async {
    await _pump(tester, Builder(builder: (c) => const Scaffold(body: Center(child: ContactExpertButton(filled: true)))),
        loggedIn: false);
    await tester.tap(find.text('Liên hệ chuyên gia'));
    await tester.pumpAndSettle();
    expect(find.text('Trò chuyện với AI'), findsOneWidget);
    await tester.tap(find.byKey(const Key('open-expert-chat')));
    await tester.pumpAndSettle();
    expect(find.text('Đăng nhập để nhắn chuyên gia'), findsOneWidget);
    await tester.tap(find.text('Để sau'));
    await tester.pumpAndSettle();
    expect(find.byType(ExpertChatScreen), findsNothing);
  });
}
