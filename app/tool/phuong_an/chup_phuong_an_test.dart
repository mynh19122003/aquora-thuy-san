import 'dart:io';
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'mau.dart';
import 'pa01_xanh_ngoc.dart';
import 'pa02_bento.dart';
import 'pa03_mat_nuoc_kinh.dart';
import 'pa04_dem_ao.dart';
import 'pa05_chu_lam_chu.dart';
import 'pa06_dai_mau_nuoc.dart';
import 'pa07_camera.dart';
import 'pa08_material.dart';
import 'pa09_dong_que.dart';
import 'pa10_tro_ly.dart';

const _proposals = [pa01, pa02, pa03, pa04, pa05, pa06, pa07, pa08, pa09, pa10];
const _directory = '../../../.design/tom-ca-khoe/phuong-an';
final _photos = <String, ui.Image>{};

Future<void> _loadFont(String family, String path) async {
  final bytes = await File(path).readAsBytes();
  final loader = FontLoader(family)..addFont(Future.value(ByteData.sublistView(bytes)));
  await loader.load();
}

Future<void> _loadResources() async {
  final sdk = Platform.environment['FLUTTER_ROOT'];
  if (sdk == null) throw StateError('Chạy qua flutter test để tìm Material Icons.');
  await Future.wait([
    _loadFont(arimo, 'assets/fonts/Arimo-Variable.ttf'),
    _loadFont(beVietnam, 'assets/fonts/BeVietnamPro-Regular.ttf'),
    _loadFont('Be Vietnam Pro Bold', 'assets/fonts/BeVietnamPro-Bold.ttf'),
    _loadFont(lexend, 'assets/fonts/Lexend-Variable.ttf'),
    _loadFont('MaterialIcons', '$sdk/bin/cache/artifacts/material_fonts/MaterialIcons-Regular.otf'),
  ]);
  for (final name in ['ao', 'ca', 'an', 'nuoc']) {
    final bytes = await File('tool/phuong_an/photos/$name.webp').readAsBytes();
    final codec = await ui.instantiateImageCodec(bytes);
    _photos[name] = (await codec.getNextFrame()).image;
    codec.dispose();
  }
}

Future<void> _open(WidgetTester tester, Proposal proposal, PreviewScreen view, Size size) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = size;
  tester.view.padding = const FakeViewPadding(top: 20, bottom: 13);
  await tester.pumpWidget(
      ProposalApp(key: ValueKey((proposal.slug, view, size)), proposal: proposal, view: view, photos: _photos));
  await tester.runAsync(() async {
    for (final element in find.byType(Image).evaluate()) {
      await precacheImage((element.widget as Image).image, element);
    }
  });
  await tester.pumpAndSettle();
  expect(tester.takeException(), isNull);
}

Future<void> _capture(Proposal proposal, String name) async {
  await expectLater(find.byType(MaterialApp), matchesGoldenFile('$_directory/${proposal.slug}/$name.png'));
}

Finder _target(String id) => find.byKey(ValueKey('touch-$id'));

void _touch(WidgetTester tester, String id, double minimumHeight) {
  final finder = _target(id);
  expect(finder, findsOneWidget);
  final size = tester.getSize(finder);
  expect(size.width, greaterThanOrEqualTo(Tokens.touch));
  expect(size.height, greaterThanOrEqualTo(minimumHeight));
  expect(finder.hitTestable(), findsOneWidget);
}

void main() {
  setUpAll(_loadResources);
  tearDownAll(() {
    for (final image in _photos.values) {
      image.dispose();
    }
  });

  for (final proposal in _proposals) {
    testWidgets('${proposal.slug} · bốn ảnh và các vùng bấm chính', (tester) async {
      addTearDown(tester.view.reset);
      const phone = Size(390, 844);
      await _open(tester, proposal, PreviewScreen.home, phone);
      for (var index = 0; index < 4; index++) {
        _touch(tester, 'nav-$index', Tokens.touch);
      }
      expect(find.text('Kết quả gần đây').hitTestable(), findsOneWidget);
      await _capture(proposal, '1-trang-chu');

      await _open(tester, proposal, PreviewScreen.diagnosis, phone);
      _touch(tester, 'send', Tokens.mainButton);
      for (final name in ['Tôm', 'Cá', 'Ốc', 'Ếch']) {
        _touch(tester, 'species-$name', Tokens.touch);
      }
      _touch(tester, 'camera', Tokens.mainButton);
      _touch(tester, 'gallery', Tokens.touch);
      expect(find.byType(CheckboxListTile), findsWidgets);
      await _capture(proposal, '2-chan-doan');

      await tester.tap(_target('send'));
      await tester.pumpAndSettle();
      _touch(tester, 'expert', Tokens.mainButton);
      expect(find.text('Nghi bệnh đốm trắng'), findsOneWidget);
      expect(find.text('Độ tin cậy cao'), findsOneWidget);
      expect(find.text('Trao đổi với kỹ thuật viên.'), findsOneWidget);
      await _capture(proposal, '3-ket-qua');

      await _open(tester, proposal, PreviewScreen.home, const Size(360, 780));
      expect(find.text('Nghi bệnh đốm trắng').hitTestable(), findsOneWidget);
      await _capture(proposal, '1-trang-chu-360');
    });

    testWidgets('${proposal.slug} · thích ứng, chữ lớn và giảm chuyển động', (tester) async {
      addTearDown(tester.view.reset);
      final dispatcher = tester.platformDispatcher;
      addTearDown(dispatcher.clearTextScaleFactorTestValue);
      addTearDown(dispatcher.clearAccessibilityFeaturesTestValue);
      dispatcher.textScaleFactorTestValue = 1.5;
      dispatcher.accessibilityFeaturesTestValue = const FakeAccessibilityFeatures(disableAnimations: true);

      for (final size in [const Size(375, 812), const Size(844, 390), const Size(768, 1024)]) {
        await _open(tester, proposal, PreviewScreen.home, size);
        _touch(tester, 'nav-1', Tokens.touch);
        await _open(tester, proposal, PreviewScreen.diagnosis, size);
        _touch(tester, 'send', Tokens.mainButton);
        await _open(tester, proposal, PreviewScreen.result, size);
        _touch(tester, 'expert', Tokens.mainButton);
      }
    });
  }

  testWidgets('Mẫu chữ tiếng Việt theo từng họ font', (tester) async {
    const sample = 'Tôm Cá Khoẻ, ỗ ữ ặ ợ';
    for (final (index, font) in [arimo, beVietnam, 'Be Vietnam Pro Bold', lexend].indexed) {
      await tester.pumpWidget(MaterialApp(
        key: ValueKey(index),
        home: Scaffold(body: Center(child: Text(sample, style: TextStyle(fontFamily: font, fontSize: 26)))),
      ));
      expect(tester.takeException(), isNull);
      expect(find.text(sample), findsOneWidget);
    }
  });
}
