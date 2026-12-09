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

    test('số điện thoại: ô +84 nhận mọi cách gõ, lưu dạng 0…, gửi OTP dạng +84…', () {
      for (final v in ['912345678', '0912345678', '+84912345678', '84912345678', '+84 912 345 678', '+84 0912345678']) {
        expect(phoneNational(v), '912345678', reason: v);
        expect(normalizePhone(v), '0912345678', reason: v);
        expect(toE164(v), '+84912345678', reason: v);
      }
      // Số 0848… trong nước: bỏ 0 còn 848…, không nhầm 84 là mã nước.
      expect(normalizePhone('848123456'), '0848123456');
      expect(normalizePhone('0848123456'), '0848123456');
      expect(normalizePhone(''), '');
      expect(validatePhone('12345678'), isNotNull, reason: 'thiếu số');
      expect(validatePhone('212345678'), isNotNull, reason: 'đầu số không phải di động');
    });

    testWidgets('ô số điện thoại hiện +84, đổi số cũ 0… sang 9 số, dán số dài tự bỏ 0 / +84', (tester) async {
      final c = TextEditingController(text: '0912345678');
      await tester.pumpWidget(MaterialApp(home: Scaffold(body: PhoneField(controller: c))));
      expect(find.text('+84'), findsOneWidget);
      expect(c.text, '912345678');
      await tester.enterText(find.byType(TextFormField), '+84 0987 654 321');
      expect(c.text, '987654321');
      expect(normalizePhone(c.text), '0987654321');
      await tester.enterText(find.byType(TextFormField), '0912345678999');
      expect(c.text.length, 9, reason: 'tối đa 9 số sau +84');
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

  test('danh mục thiếu "groups" vẫn xếp đúng các loài bổ sung', () {
    final c = Catalog.fromJson({
      'species': {
        'tom-cang-xanh': 'Tôm càng xanh',
        'ca-loc': 'Cá lóc',
        'ca-tre': 'Cá trê',
        'ca-me': 'Cá mè (mè trắng, mè hoa)',
        'ca-dieu-hong': 'Cá điêu hồng',
        'ca-keo': 'Cá kèo',
        'luon': 'Lươn đồng',
        'ngheu-so': 'Nghêu, sò huyết',
        'tom-hum-bong': 'Tôm hùm bông',
        'tram-den': 'Cá trắm đen',
        'ca-ro-dong': 'Cá rô đồng',
        'ca-bong-tuong': 'Cá bống tượng',
        'ca-chinh': 'Cá chình',
        'ca-sac-ran': 'Cá sặc rằn',
        'ca-chim-vay-vang': 'Cá chim vây vàng',
        'ca-that-lat': 'Cá thát lát',
        'ca-chach': 'Cá chạch',
        'ca-tam': 'Cá tầm',
        'ca-hoi-van': 'Cá hồi vân',
        'ca-hong': 'Cá hồng',
        'ca-trap': 'Cá tráp',
        'cua-dong': 'Cua đồng',
        'ghe-xanh': 'Ghẹ xanh',
        'hau': 'Hàu',
        'tu-hai': 'Tu hài',
        'so-diep': 'Sò điệp',
        'vem-xanh': 'Vẹm xanh',
        'bao-ngu': 'Bào ngư',
        'ba-ba': 'Ba ba',
      },
    });
    expect(
      {
        for (final g in c.groups)
          for (final s in g.subgroups)
            if (s.species.isNotEmpty) s.id: s.species
      },
      {
        'tom': ['tom-cang-xanh', 'tom-hum-bong'],
        'ca-nuoc-ngot': [
          'ca-loc',
          'ca-tre',
          'ca-me',
          'ca-dieu-hong',
          'tram-den',
          'ca-ro-dong',
          'ca-bong-tuong',
          'ca-chinh',
          'ca-sac-ran',
          'ca-that-lat',
          'ca-chach',
        ],
        'ca-nuoc-man': ['ca-keo', 'ca-chim-vay-vang', 'ca-hong', 'ca-trap'],
        'ca-nuoc-lanh': ['ca-tam', 'ca-hoi-van'],
        'cua': ['cua-dong'],
        'ghe': ['ghe-xanh'],
        'luon': ['luon'],
        'ngheu-so': ['ngheu-so'],
        'hau': ['hau'],
        'tu-hai': ['tu-hai'],
        'so-diep': ['so-diep'],
        'vem-xanh': ['vem-xanh'],
        'bao-ngu': ['bao-ngu'],
        'ba-ba': ['ba-ba'],
      },
    );
    expect(c.groups.singleWhere((g) => g.id == 'nhuyen-the').name, 'Nhuyễn thể');
    expect(c.groups.singleWhere((g) => g.id == 'cua').name, 'Cua, ghẹ');
    expect(c.groups.singleWhere((g) => g.id == 'bo-sat').name, 'Bò sát');
  });

  testWidgets('thanh độ tin cậy hiện phần trăm và mức', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: Scaffold(body: ConfidenceMeter(88))));
    expect(find.text('88%'), findsOneWidget);
    expect(find.textContaining('Cao'), findsOneWidget);
  });
}
