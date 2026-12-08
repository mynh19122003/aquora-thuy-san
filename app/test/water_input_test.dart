import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/data/models.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/theme.dart';
import 'package:aquora_app/ui/water_screen.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _FakeCatalog extends CatalogModel {
  _FakeCatalog(super.api, {required bool withGallery}) {
    catalog = Catalog.fromJson({
      'species': {'tom-the': 'Tôm thẻ chân trắng'},
      'diseases': [],
      'products': [],
      if (withGallery)
        'galleries': {
          'water': [
            {'file': 'nuoc.webp'},
          ],
        },
    });
  }

  @override
  Future<void> load() async {}
}

Future<void> _pumpWater(WidgetTester tester, {required Size size, bool withGallery = false}) async {
  SharedPreferences.setMockInitialValues({});
  final prefs = await SharedPreferences.getInstance();
  final api = ApiClient(baseUrl: 'http://test');
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(MultiProvider(
    providers: [
      Provider<ApiClient>.value(value: api),
      ChangeNotifierProvider<CatalogModel>(create: (_) => _FakeCatalog(api, withGallery: withGallery)),
      ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
      ChangeNotifierProvider(create: (_) => PondModel(prefs)),
      ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
      ChangeNotifierProvider(create: (_) => NavModel()),
    ],
    child: MaterialApp(theme: buildTheme(), home: const WaterScreen()),
  ));
  await tester.pumpAndSettle();
}

void main() {
  setUpAll(() async {
    final font = FontLoader(appFontFamily)..addFont(rootBundle.load('assets/fonts/Inter-Variable.ttf'));
    await font.load();
  });

  testWidgets('nước ao: gõ số sai (vd. "3,53,5") thì báo ngay dưới ô, sửa đúng thì hết báo', (tester) async {
    await _pumpWater(tester, size: const Size(400, 1600));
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

  for (final (width, scale, withGallery) in [(360.0, 1.3, false), (320.0, 1.0, true)]) {
    testWidgets('tab nước ao đủ chữ và có khoảng cách dưới ảnh ở ${width.toInt()} dp ×$scale', (tester) async {
      tester.platformDispatcher.textScaleFactorTestValue = scale;
      addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
      await _pumpWater(tester, size: Size(width, 844), withGallery: withGallery);

      final tabLabel = find.text('Chụp ảnh nước');
      final paragraph = tester.renderObject<RenderParagraph>(tabLabel);
      expect(paragraph.didExceedMaxLines, isFalse);
      expect(paragraph.textSize.height, lessThanOrEqualTo(paragraph.size.height));
      final photo = withGallery ? find.byType(PageView).last : find.byType(WaveHero);
      final photoLink = find.widgetWithText(SectionCard, 'Ảnh màu nước');
      expect(tester.getTopLeft(photoLink).dy - tester.getBottomLeft(photo).dy, AppSpace.gap);

      await tester.tap(tabLabel);
      await tester.pumpAndSettle();
      final referenceCard = find.widgetWithText(SectionCard, 'Màu nước tham khảo');
      expect(tester.getTopLeft(referenceCard).dy - tester.getBottomLeft(photo).dy, AppSpace.gap);
      expect(tester.takeException(), isNull);
    });
  }

  for (final (description, index) in [
    ('xanh lá chuối non', 1),
    ('vàng nâu', 4),
    ('nâu đen', 6),
    ('trong', 0),
    ('xanh đậm', 3),
    ('  Nước có màu XANH NÂU. ', 5),
    ('xanh', 2),
    ('Có bọt trong ao', null),
  ]) {
    test('nhận diện màu nước từ “$description”', () {
      expect(WaterColorScale.indexFor(description), index);
    });
  }
}
