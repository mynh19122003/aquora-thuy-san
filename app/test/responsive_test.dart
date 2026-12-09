import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/cart_screen.dart';
import 'package:aquora_app/ui/library_screen.dart';
import 'package:aquora_app/ui/shell.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:desktop_drop/desktop_drop.dart';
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

Catalog _catalog() => Catalog.fromJson({
      'features': {'shop': true}, // bật cửa hàng để vẫn kiểm tra bố cục các màn mua hàng
      'species': {'tom-the': 'Tôm thẻ chân trắng', 'ca-tra': 'Cá tra', 'ro-phi': 'Cá rô phi'},
      'diseases': [
        {
          'id': 'ems',
          'name': 'Hoại tử gan tuỵ cấp (EMS/AHPND) trên tôm thẻ chân trắng giai đoạn đầu',
          'group': 'Vi khuẩn',
          'species': ['tom-the'],
          'summary': 'Tôm bỏ ăn, gan tuỵ nhạt màu.',
          'symptoms': ['Gan tuỵ nhạt màu', 'Ruột rỗng'],
          'productIds': ['iodine'],
        },
      ],
      'products': [
        {
          'id': 'iodine',
          'name': 'Iodine 90 — diệt khuẩn nước ao nuôi',
          'category': 'Xử lý nước',
          'unit': 'Chai 1 lít',
          'price': 185000,
          'dose': '1 lít / 1.500–2.000 m³',
          'description': 'Diệt khuẩn nước, dùng buổi tối.',
        },
      ],
    });

/// Mỗi tab phải dựng được, không tràn bố cục, ở mọi cỡ màn hình và cỡ chữ.
void main() {
  testWidgets('chọn được loài cuối danh sách và lọc thư viện trên màn 320 dp chữ lớn', (tester) async {
    tester.view.physicalSize = const Size(320, 568);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final catalog = Catalog.fromJson({
      'species': {
        for (var i = 1; i <= 28; i++) 'ca-mau-$i': 'Cá mẫu $i',
        'ca-hoi-van': 'Cá hồi vân',
        'ca-chim-vay-vang': 'Cá chim vây vàng',
        'tom-the': 'Tôm thẻ chân trắng',
        'oc-huong': 'Ốc hương',
        'ech': 'Ếch',
        'cua-bien': 'Cua biển',
        'ghe-xanh': 'Ghẹ xanh',
        'luon': 'Lươn đồng',
        'ngheu-so': 'Nghêu, sò huyết',
        'hau': 'Hàu',
        'tu-hai': 'Tu hài',
        'so-diep': 'Sò điệp',
        'vem-xanh': 'Vẹm xanh',
        'bao-ngu': 'Bào ngư',
      },
      'diseases': [
        {
          'id': 'hau',
          'name': 'Bệnh của hàu',
          'species': ['hau']
        },
        {
          'id': 'bao-ngu',
          'name': 'Bệnh của bào ngư',
          'species': ['bao-ngu']
        },
      ],
    });

    Future<void> show(Widget child) async {
      await tester.pumpWidget(ChangeNotifierProvider<CatalogModel>(
        create: (_) => _FakeCatalog(ApiClient(), catalog),
        child: MaterialApp(
          theme: buildTheme(),
          builder: (context, child) => MediaQuery(
            data: MediaQuery.of(context).copyWith(textScaler: const TextScaler.linear(1.3)),
            child: child!,
          ),
          home: child,
        ),
      ));
      await tester.pumpAndSettle();
    }

    var selected = '';
    await show(Scaffold(body: SafeArea(child: SpeciesPicker(value: selected, onChanged: (id) => selected = id))));
    await tester.tap(find.byType(DropdownButtonFormField<String>));
    await tester.pumpAndSettle();
    final menu = find.descendant(of: find.byType(Scrollbar), matching: find.byType(Scrollable));
    final abalone = find.descendant(of: menu, matching: find.text('Bào ngư'));
    await tester.scrollUntilVisible(abalone, 210, scrollable: menu);
    await tester.pumpAndSettle();
    await tester.tap(abalone.hitTestable());
    await tester.pumpAndSettle();
    expect(selected, 'bao-ngu');
    expect(tester.takeException(), isNull);

    await show(const LibraryScreen());
    await tester.tap(find.widgetWithText(ChoiceChip, 'Nhuyễn thể').hitTestable());
    await tester.pumpAndSettle();
    final libraryList = find.descendant(
      of: find.byType(PageList),
      matching: find.byWidgetPredicate((widget) => widget is Scrollable && widget.axisDirection == AxisDirection.down),
    );
    final filter = find.widgetWithText(FilterChip, 'Bào ngư');
    await tester.scrollUntilVisible(filter, 160, scrollable: libraryList);
    await tester.pumpAndSettle();
    await tester.tap(filter.hitTestable());
    await tester.pumpAndSettle();
    final disease = find.text('Bệnh của bào ngư');
    await tester.scrollUntilVisible(disease, 160, scrollable: libraryList);
    await tester.pumpAndSettle();
    expect(disease.hitTestable(), findsOneWidget);
    expect(find.text('Bệnh của hàu'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  const sizes = {
    'điện thoại nhỏ': Size(320, 568),
    'điện thoại': Size(390, 844),
    'máy tính bảng dọc': Size(768, 1024),
    'điện thoại ngang': Size(844, 390), // đủ rộng cho thanh bên nhưng không đủ cao
    'máy tính bảng ngang': Size(1024, 768),
    'máy tính': Size(1440, 900),
    'Windows': Size(1280, 800),
  };

  for (final entry in sizes.entries) {
    for (final scale in [1.0, 1.3]) {
      // Kiểm tra tất cả tab, sau đó kiểm tra màn Giỏ hàng (mở từ biểu tượng túi hàng).
      for (var tab = 0; tab <= NavModel.shop + 1; tab++) {
        testWidgets('tab $tab · ${entry.key} · chữ x$scale', (tester) async {
          final windows = entry.key == 'Windows';
          SharedPreferences.setMockInitialValues({});
          final prefs = await SharedPreferences.getInstance();
          final api = ApiClient();
          tester.view.physicalSize = entry.value;
          tester.view.devicePixelRatio = 1;
          addTearDown(tester.view.reset);

          final isTab = tab <= NavModel.shop;
          final nav = NavModel()..index = isTab ? tab : NavModel.home;
          await tester.pumpWidget(MultiProvider(
            providers: [
              Provider<ApiClient>.value(value: api),
              ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api, _catalog())),
              ChangeNotifierProvider<NavModel>.value(value: nav),
              ChangeNotifierProvider(create: (_) => CartModel(prefs)..add('iodine', 2)),
              ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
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
              home: isTab ? const AppShell() : const CartScreen(),
            ),
          ));
          await tester.pump(const Duration(milliseconds: 300));
          expect(tester.takeException(), isNull);
          if (windows && (tab == NavModel.home || tab == NavModel.diagnose)) {
            expect(find.byType(NavigationRail), findsOneWidget);
            if (tab == NavModel.diagnose) {
              expect(find.text('Chọn ảnh từ máy'), findsOneWidget);
              expect(find.byType(DropTarget), findsOneWidget);
            } else {
              expect(find.text('Chẩn đoán bệnh'), findsOneWidget);
            }
            expect(find.text('Chụp ảnh'), findsNothing);
            expect(find.byIcon(Icons.mic_none_rounded), findsNothing);
          }
        },
            variant: entry.key == 'Windows'
                ? const TargetPlatformVariant({TargetPlatform.windows})
                : const DefaultTestVariant());
      }
    }
  }
}
