import 'dart:async';
import 'dart:convert';

import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/analyzing_screen.dart';
import 'package:aquora_app/ui/diagnosis_result_screen.dart';
import 'package:aquora_app/ui/disease_screen.dart';
import 'package:aquora_app/ui/order_done_screen.dart';
import 'package:aquora_app/ui/product_screen.dart';
import 'package:aquora_app/ui/water_screen.dart';
import 'package:aquora_app/ui/profile_screen.dart';
import 'package:aquora_app/ui/welcome_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _FakeCatalog extends CatalogModel {
  _FakeCatalog(super.api, Catalog c) {
    catalog = c;
  }

  @override
  Future<void> load() async {}
}

final _product = {
  'id': 'iodine',
  'name': 'Iodine 90 — diệt khuẩn nước ao nuôi',
  'category': 'Xử lý nước',
  'unit': 'Chai 1 lít',
  'price': 185000,
  'dose': '1 lít / 1.500–2.000 m³',
  'description': 'Diệt khuẩn nước, dùng buổi tối.',
};

final _disease = {
  'id': 'ems',
  'name': 'Hoại tử gan tuỵ cấp (EMS/AHPND) trên tôm thẻ chân trắng giai đoạn đầu',
  'agent': 'Vibrio parahaemolyticus mang gen độc tố',
  'group': 'Vi khuẩn',
  'severity': 'Rất nguy hiểm',
  'species': ['tom-the'],
  'summary': 'Tôm bỏ ăn, gan tuỵ nhạt màu.',
  'symptoms': ['Gan tuỵ nhạt màu'],
  'protocol': ['Giảm 30–50% lượng thức ăn trong 3–5 ngày', 'Diệt khuẩn nước bằng Iodine, tạt buổi tối'],
  'productIds': ['iodine'],
};

Catalog _catalog() => Catalog.fromJson({
      'species': {'tom-the': 'Tôm thẻ chân trắng'},
      'diseases': [_disease],
      'products': [_product],
    });

Map<String, dynamic> _order() => {
      'id': 'DH82614450',
      'createdAt': '2026-11-06T09:41:00.000Z',
      'phone': '0912345678',
      'items': [
        {'id': 'iodine', 'name': 'Iodine 90 — diệt khuẩn nước ao nuôi', 'qty': 2, 'price': 185000},
      ],
      'subtotal': 370000,
      'shipping': 30000,
      'total': 400000,
    };

Map<String, dynamic> _responseJson() => {
      'id': 'x',
      'result': {
        'species': 'Tôm thẻ chân trắng',
        'disease_id': 'ems',
        'confidence': 82,
        'summary': 'Gan tuỵ nhạt màu, ruột rỗng, vỏ mềm — phù hợp hoại tử gan tuỵ cấp.',
        'observed_signs': ['Gan tuỵ nhạt màu', 'Ruột rỗng'],
        'differentials': [
          {'disease_id': 'ems', 'probability': 12}
        ],
        'needs_lab_test': true,
        'immediate_actions': ['Giảm 30–50% lượng thức ăn', 'Diệt khuẩn nước bằng Iodine 1 lít / 1.500–2.000 m³'],
      },
      'disease': _disease,
      'products': [_product],
    };

DiagnoseResponse _response() =>
    DiagnoseResponse.fromJson(jsonDecode(jsonEncode(_responseJson())) as Map<String, dynamic>);

/// Hai màn mới (Chào mừng, Kết quả chẩn đoán) phải dựng được, không tràn bố cục ở mọi cỡ màn hình và cỡ chữ.
void main() {
  const sizes = {
    'điện thoại nhỏ': Size(320, 568),
    'điện thoại': Size(390, 844),
    'điện thoại ngang': Size(844, 390),
    'máy tính bảng dọc': Size(768, 1024),
    'máy tính': Size(1440, 900),
  };

  for (final entry in sizes.entries) {
    for (final scale in [1.0, 1.3]) {
      for (final name in ['chào mừng', 'kết quả', 'sản phẩm', 'đơn hàng', 'phân tích', 'tài khoản']) {
        testWidgets('$name · ${entry.key} · chữ x$scale', (tester) async {
          SharedPreferences.setMockInitialValues({});
          final prefs = await SharedPreferences.getInstance();
          final api = ApiClient();
          tester.view.physicalSize = entry.value;
          tester.view.devicePixelRatio = 1;
          addTearDown(tester.view.reset);

          await tester.pumpWidget(MultiProvider(
            providers: [
              Provider<ApiClient>.value(value: api),
              ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api, _catalog())),
              ChangeNotifierProvider(create: (_) => NavModel()),
              ChangeNotifierProvider(create: (_) => CartModel(prefs)),
              ChangeNotifierProvider(create: (_) => ProfileModel(prefs)..save(phone: '0912345678')),
              ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
              ChangeNotifierProvider(create: (_) => SettingsModel(prefs)),
              ChangeNotifierProvider(create: (_) => AuthModel(prefs, api)),
            ],
            child: MaterialApp(
              theme: buildTheme(),
              builder: (context, child) => MediaQuery(
                data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(scale)),
                child: child!,
              ),
              home: switch (name) {
                'chào mừng' => WelcomeScreen(onStart: () {}),
                'sản phẩm' => ProductScreen(_catalog().products.first),
                'đơn hàng' => OrderDoneScreen(_order()),
                'phân tích' => AnalyzingScreen(work: Completer<DiagnoseResponse>().future),
                'tài khoản' => const ProfileScreen(),
                _ => DiagnosisResultScreen(_response()),
              },
            ),
          ));
          await tester.pump(const Duration(milliseconds: 300));
          expect(tester.takeException(), isNull);
        });
      }
    }
  }

  group('kinh nghiệm từ kỹ thuật viên', () {
    final note = {
      'title': 'Xử lý mới sau mưa lớn',
      'content': 'Kiểm tra pH dưới 8,5 trước khi dùng thuốc xử lý nước.',
      'author': 'KTV Minh',
    };
    Future<void> pump(WidgetTester tester, Widget home) async {
      SharedPreferences.setMockInitialValues({});
      final prefs = await SharedPreferences.getInstance();
      final api = ApiClient();
      await tester.pumpWidget(MultiProvider(
        providers: [
          Provider<ApiClient>.value(value: api),
          ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api, _catalog())),
          ChangeNotifierProvider(create: (_) => NavModel()),
          ChangeNotifierProvider(create: (_) => CartModel(prefs)),
          ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
          ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
          ChangeNotifierProvider(create: (_) => SettingsModel(prefs)),
          ChangeNotifierProvider(create: (_) => AuthModel(prefs, api)),
        ],
        child: MaterialApp(theme: buildTheme(), home: home),
      ));
      await tester.pump(const Duration(milliseconds: 300));
    }

    testWidgets('hiện ở màn Chi tiết bệnh khi bệnh có mục đã xuất bản', (tester) async {
      tester.view.physicalSize = const Size(390, 2400);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final d = Disease.fromJson({..._disease, 'advisorNotes': [note]});
      await pump(tester, DiseaseScreen(d));
      expect(find.text('Kinh nghiệm từ kỹ thuật viên'), findsOneWidget);
      expect(find.text('Xử lý mới sau mưa lớn'), findsOneWidget);
      expect(find.textContaining('pH dưới 8,5'), findsOneWidget);
      expect(find.text('— KTV Minh'), findsOneWidget);
    });

    testWidgets('hiện ở màn Kết quả chẩn đoán, đúng nguyên văn', (tester) async {
      tester.view.physicalSize = const Size(390, 3600);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final json = jsonDecode(jsonEncode(_responseJson())) as Map<String, dynamic>;
      (json['disease'] as Map<String, dynamic>)['advisorNotes'] = [note];
      await pump(tester, DiagnosisResultScreen(DiagnoseResponse.fromJson(json)));
      expect(find.text('Kinh nghiệm từ kỹ thuật viên'), findsOneWidget);
      expect(find.textContaining('pH dưới 8,5'), findsOneWidget);
    });

    testWidgets('không hiện gì khi chưa có mục nào', (tester) async {
      tester.view.physicalSize = const Size(390, 2400);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      await pump(tester, DiseaseScreen(Disease.fromJson(_disease)));
      expect(find.text('Kinh nghiệm từ kỹ thuật viên'), findsNothing);
    });
  });

  group('kết quả nước ao qua ảnh', () {
    Future<void> pumpWater(WidgetTester tester, Map<String, dynamic> result) async {
      SharedPreferences.setMockInitialValues({});
      final prefs = await SharedPreferences.getInstance();
      final api = ApiClient();
      tester.view.physicalSize = const Size(390, 2400);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final res = WaterDiagnoseResponse.fromJson({
        'id': 'w1',
        'result': result,
        'products': [_product],
      });
      await tester.pumpWidget(MultiProvider(
        providers: [
          Provider<ApiClient>.value(value: api),
          ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api, _catalog())),
          ChangeNotifierProvider(create: (_) => NavModel()),
          ChangeNotifierProvider(create: (_) => CartModel(prefs)),
          ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
          ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
          ChangeNotifierProvider(create: (_) => SettingsModel(prefs)),
          ChangeNotifierProvider(create: (_) => AuthModel(prefs, api)),
        ],
        child: MaterialApp(theme: buildTheme(), home: WaterResultScreen(res)),
      ));
      await tester.pump(const Duration(milliseconds: 300));
    }

    testWidgets('ảnh không phải nước ao: không hiện độ tin cậy, sản phẩm, việc cần làm', (tester) async {
      await pumpWater(tester, {
        'image_type': 'khac',
        'status': 'warn',
        'confidence': 85, // dù máy chủ cũ lỡ trả về cao
        'summary': 'Ảnh chụp tôm lột vỏ.',
        'actions': ['Bổ sung khoáng'],
      });
      expect(find.text('Chưa đánh giá được ảnh này'), findsOneWidget);
      expect(find.textContaining('Ảnh chụp tôm lột vỏ'), findsOneWidget);
      expect(find.text('Chụp lại'), findsOneWidget);
      expect(find.text('Độ tin cậy'), findsNothing);
      expect(find.text('Sản phẩm gợi ý'), findsNothing);
      expect(find.text('Việc cần làm'), findsNothing);
    });

    testWidgets('ảnh nước ao thật vẫn hiện đầy đủ kết quả', (tester) async {
      await pumpWater(tester, {
        'image_type': 'mau-nuoc',
        'status': 'warn',
        'confidence': 65,
        'water_color': 'xanh lá đậm',
        'summary': 'Tảo phát triển dày.',
        'issues': ['Tảo dày'],
        'actions': ['Giảm thức ăn'],
      });
      expect(find.text('Chưa đánh giá được ảnh này'), findsNothing);
      expect(find.text('Cần theo dõi'), findsOneWidget);
      expect(find.text('Độ tin cậy'), findsOneWidget);
      expect(find.text('Việc cần làm'), findsOneWidget);
    });
  });
}
