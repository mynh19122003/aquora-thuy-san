import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/ui/ai_report.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:provider/provider.dart';

void main() {
  testWidgets('báo cáo không gửi mã phiên và chỉ gửi sau khi chọn lý do', (tester) async {
    final requests = <http.Request>[];
    final client = ApiClient(
      baseUrl: 'http://test',
      client: MockClient((request) async {
        requests.add(request);
        return http.Response('{"ok":true}', 201);
      }),
    )..token = 'test-token';
    await tester.pumpWidget(Provider<ApiClient>.value(
      value: client,
      child: const MaterialApp(
        home: Scaffold(body: ReportAiButton(kind: 'water', resultId: '001122334455')),
      ),
    ));
    await tester.tap(find.text('Báo cáo nội dung AI'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Huỷ'));
    await tester.pumpAndSettle();
    expect(requests, isEmpty);

    await tester.tap(find.text('Báo cáo nội dung AI'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Nội dung phản cảm'));
    await tester.pumpAndSettle();
    expect(requests.single.url.path, '/api/ai-reports');
    expect(requests.single.headers['authorization'], isNull);
    expect(jsonDecode(requests.single.body), {'kind': 'water', 'resultId': '001122334455', 'reason': 'offensive'});
    expect(find.text('Đã gửi báo cáo. Cảm ơn bạn.'), findsOneWidget);
  });
}
