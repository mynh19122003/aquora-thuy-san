import 'dart:convert';
import 'dart:typed_data';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

void main() {
  test('chỉ gửi trainConsent khi người nuôi đồng ý (chẩn đoán và ảnh nước)', () async {
    final bodies = <String>[];
    final api = ApiClient(
      baseUrl: 'http://test',
      client: MockClient.streaming((req, stream) async {
        bodies.add(utf8.decode(await stream.toBytes(), allowMalformed: true));
        final body = req.url.path.contains('water')
            ? {'id': 'n1', 'result': {'status': 'ok', 'confidence': 70}, 'products': []}
            : {'id': 'c1', 'result': {'disease_id': 'unknown', 'confidence': 0}, 'products': []};
        return http.StreamedResponse(Stream.value(utf8.encode(jsonEncode(body))), 200,
            headers: {'content-type': 'application/json'});
      }),
    );
    final img = PickedImage(Uint8List.fromList([0xff, 0xd8, 0xff, 0xd9]), 'a.jpg');
    await api.diagnose(phone: '0912345678', images: [img]);
    await api.diagnose(phone: '0912345678', images: [img], trainConsent: true);
    await api.diagnoseWater(phone: '0912345678', image: img, trainConsent: true);
    expect(bodies[0], isNot(contains('trainConsent')), reason: 'mặc định không đồng ý');
    expect(bodies[1], contains('name="trainConsent"'));
    expect(bodies[2], contains('name="trainConsent"'));
  });

  testWidgets('ô đồng ý dùng ảnh cho AI mặc định không chọn', (tester) async {
    var value = false;
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: Scaffold(
        body: StatefulBuilder(
          builder: (c, set) => TrainConsentTile(value: value, onChanged: (v) => set(() => value = v)),
        ),
      ),
    ));
    expect(tester.widget<CheckboxListTile>(find.byKey(const Key('train-consent'))).value, isFalse);
    await tester.tap(find.text('Cho phép dùng ảnh để cải thiện AI'));
    await tester.pump();
    expect(value, isTrue);
  });
}
