import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/water_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _FakeCatalog extends CatalogModel {
  _FakeCatalog(super.api) {
    catalog = Catalog.fromJson({
      'species': {'tom-the': 'Tôm thẻ chân trắng'},
      'diseases': [],
      'products': [],
    });
  }

  @override
  Future<void> load() async {}
}

void main() {
  testWidgets('nước ao: gõ số sai (vd. "3,53,5") thì báo ngay dưới ô, sửa đúng thì hết báo', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final prefs = await SharedPreferences.getInstance();
    final api = ApiClient(baseUrl: 'http://test');
    tester.view.physicalSize = const Size(400, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(MultiProvider(
      providers: [
        Provider<ApiClient>.value(value: api),
        ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api)),
        ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
        ChangeNotifierProvider(create: (_) => PondModel(prefs)),
        ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
        ChangeNotifierProvider(create: (_) => NavModel()),
      ],
      child: MaterialApp(theme: buildTheme(), home: const WaterScreen()),
    ));
    await tester.pumpAndSettle();
    final ph = find.widgetWithText(TextField, 'pH');
    await tester.ensureVisible(ph);
    await tester.enterText(ph, '3,53,5');
    await tester.pump();
    expect(find.text('Số không hợp lệ'), findsOneWidget);
    await tester.enterText(ph, '7,8');
    await tester.pump();
    expect(find.text('Số không hợp lệ'), findsNothing);
    expect(tester.takeException(), isNull);
  });
}
