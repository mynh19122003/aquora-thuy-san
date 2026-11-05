import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/data/water_standards.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('Định dạng', () {
    test('tiền VND có dấu chấm ngăn cách', () {
      expect(vnd(185000), '185.000 ₫');
      expect(vnd(2150000), '2.150.000 ₫');
      expect(vnd(0), '0 ₫');
    });

    test('kiểm tra số điện thoại Việt Nam', () {
      expect(validatePhone('0912 345 678'), isNull);
      expect(validatePhone('+84912345678'), isNull);
      expect(validatePhone('012345'), isNotNull);
      expect(validatePhone(''), isNotNull);
    });
  });

  group('Ngưỡng nước', () {
    final std = waterStandards['tom-the']!;

    test('pH trong khoảng tối ưu là tốt', () {
      expect(judgeWater(8.0, std['ph']!).level, Level.ok);
    });

    test('pH 8,9 vượt ngưỡng chấp nhận (cao)', () {
      final j = judgeWater(8.9, std['ph']!);
      expect(j.level, Level.bad);
      expect(j.direction, 'high');
    });

    test('oxy 4,2 cần theo dõi (thấp)', () {
      final j = judgeWater(4.2, std['do']!);
      expect(j.level, Level.warn);
      expect(j.direction, 'low');
    });

    test('nhập số có dấu phẩy', () {
      expect(parseNumber('7,8'), 7.8);
      expect(parseNumber('abc'), isNull);
    });
  });

  test('máy chủ cũ chưa có "groups" vẫn chia được nhóm loài', () {
    final c = Catalog.fromJson({
      'species': {'tom-the': 'Tôm thẻ', 'ca-tra': 'Cá tra'},
      'diseases': [],
      'products': [],
    });
    expect(c.groups.map((g) => g.name), ['Cá', 'Tôm', 'Ốc', 'Ếch']);
    expect(c.groups.first.species, ['ca-tra']);
  });

  testWidgets('thanh độ tin cậy hiện phần trăm và mức', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: Scaffold(body: ConfidenceMeter(88))));
    expect(find.text('88%'), findsOneWidget);
    expect(find.textContaining('Cao'), findsOneWidget);
  });
}
