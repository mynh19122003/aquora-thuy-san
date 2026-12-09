// Test tích hợp: chạy app thật trên simulator/thiết bị, nối với máy chủ thử chạy cục bộ.
//
//   app/tool/test-android.sh   # dùng máy chủ thử cổng 3200, AI demo, OTP cố định; xem hướng dẫn đầu script
//   flutter test integration_test -d <thiết bị> \
//     --dart-define=API_BASE=http://localhost:3000 --dart-define=OTP_CODE=246810 \
//     --dart-define=E2E_ADMIN_PHONE=<số-thử> --dart-define=E2E_ADMIN_PASSWORD=<mật-khẩu-thử>
//
// Các test chạy THEO THỨ TỰ và dùng chung dữ liệu lưu trên máy như người dùng thật.
// KHÔNG chạy với máy chủ thật: có gửi chẩn đoán, yêu cầu chuyên gia, tạo tài khoản, nhập kết quả xét nghiệm.
// Máy chủ cục bộ để mặc định (cửa hàng TẮT) — đúng cấu hình khách đang dùng.
import 'dart:convert';

import 'package:aquora_app/config.dart';
import 'package:aquora_app/data/api_client.dart';
import 'package:aquora_app/main.dart';
import 'package:aquora_app/state/app_state.dart';
import 'package:aquora_app/ui/diagnosis_result_screen.dart';
import 'package:aquora_app/ui/expert.dart';
import 'package:aquora_app/ui/history_screen.dart';
import 'package:aquora_app/ui/home_screen.dart';
import 'package:aquora_app/ui/nutrition_screen.dart';
import 'package:aquora_app/ui/otp_screen.dart';
import 'package:aquora_app/ui/welcome_screen.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:integration_test/integration_test.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

const e2eAdminPhone = String.fromEnvironment('E2E_ADMIN_PHONE');
const e2eAdminPassword = String.fromEnvironment('E2E_ADMIN_PASSWORD');
// Mã OTP cố định máy chủ thử dùng (OTP_FIXED_CODE).
const otpCode = String.fromEnvironment('OTP_CODE', defaultValue: '246810');

/// Chờ tới khi [finder] xuất hiện (bơm khung hình từng đoạn, không dùng pumpAndSettle vì có hiệu ứng lặp vô hạn).
Future<void> pumpUntil(WidgetTester t, Finder finder, {int seconds = 30}) async {
  final end = DateTime.now().add(Duration(seconds: seconds * slow));
  while (DateTime.now().isBefore(end)) {
    await t.pump(const Duration(milliseconds: 200));
    if (finder.evaluate().isNotEmpty) return;
  }
  throw TestFailure('Không thấy $finder sau ${seconds}s');
}

/// Hệ số chờ cho thiết bị chậm (máy ảo Android trên máy yếu: một khung hình có thể mất vài giây).
/// Mặc định 1; tool/test-android.sh truyền --dart-define=SLOW=3.
const slow = int.fromEnvironment('SLOW', defaultValue: 1);

Future<void> settle(WidgetTester t, [int frames = 8]) async {
  for (var i = 0; i < frames * slow; i++) {
    await t.pump(const Duration(milliseconds: 120));
  }
}

/// Cuộn danh sách đang thấy cho tới khi [f] được dựng (danh sách chỉ dựng phần trên màn hình;
/// ảnh chạy ở đầu trang đẩy nội dung xuống dưới).
Future<void> reveal(WidgetTester t, Finder f) async {
  if (f.evaluate().isNotEmpty) return;
  // Chỉ khung cuộn dọc: ảnh chạy (PageView) cũng là Scrollable nhưng cuộn ngang.
  final scrollable =
      find.byWidgetPredicate((w) => w is Scrollable && w.axisDirection == AxisDirection.down).hitTestable();
  if (scrollable.evaluate().isEmpty) return;
  try {
    await t.scrollUntilVisible(f, 250, scrollable: scrollable.last, maxScrolls: 40);
  } on StateError {
    throw TestFailure('Không cuộn tới được: $f');
  }
  // Chờ trang hết trượt theo quán tính: chạm khi trang còn trượt chỉ làm dừng cuộn, không bấm được nút.
  await settle(t, 14);
}

/// Kéo phần tử lên nếu nó đang nằm sau thanh điều hướng dưới (bấm vào sẽ trúng thanh điều hướng).
Future<void> clearOfBottomBar(WidgetTester t, Finder f) async {
  final bar = find.byType(HNavigationBar).hitTestable();
  final bottom =
      bar.evaluate().isNotEmpty ? t.getTopLeft(bar.first).dy : t.view.physicalSize.height / t.view.devicePixelRatio;
  final y = t.getCenter(f.first).dy;
  if (y < bottom - 40) return;
  final scrollable =
      find.byWidgetPredicate((w) => w is Scrollable && w.axisDirection == AxisDirection.down).hitTestable();
  if (scrollable.evaluate().isEmpty) return;
  await t.drag(scrollable.last, Offset(0, -(y - bottom + 160)));
  await settle(t, 14);
}

Future<void> tap(WidgetTester t, Finder f) async {
  await reveal(t, f);
  await Scrollable.ensureVisible(t.element(f), alignment: 0.5);
  // Cập nhật vị trí sau khi cuộn trước khi tính điểm chạm.
  await t.pump();
  await clearOfBottomBar(t, f);
  await t.tap(f);
  await settle(t);
}

/// Cuộn danh sách đang thấy về đầu trang (ô nhập ở đầu trang bị bỏ khỏi cây widget khi đã cuộn xa trên màn thấp).
Future<void> toTop(WidgetTester t) async {
  final scrollable =
      find.byWidgetPredicate((w) => w is Scrollable && w.axisDirection == AxisDirection.down).hitTestable();
  if (scrollable.evaluate().isEmpty) return;
  final position = t.state<ScrollableState>(scrollable.last).position;
  position.jumpTo(position.minScrollExtent);
  await t.pump();
}

Future<void> enter(WidgetTester t, Finder f, String text) async {
  await reveal(t, f);
  await t.ensureVisible(f);
  await t.pump();
  await clearOfBottomBar(t, f);
  await t.enterText(f, text);
  await settle(t, 3);
}

/// Chữ nằm trong Trang chủ (tránh trùng với nhãn cùng tên ở thanh điều hướng dưới).
Finder onHome(String text) => find.descendant(of: find.byType(HomeScreen), matching: find.text(text));

Finder homeFeature(String title) =>
    find.descendant(of: find.byType(HomeScreen), matching: find.widgetWithText(PhotoFeatureCard, title));

Finder navItem(String label) => find.descendant(of: find.byType(HNavigationBar), matching: find.text(label));

Future<void> goTab(WidgetTester t, String label) async {
  await t.tap(navItem(label));
  await settle(t);
}

/// Bấm nút quay lại trên thanh tiêu đề. Không dùng t.pageBack(): hàm đó tìm nút theo chữ "Back" tiếng Anh, còn app
/// hiện chữ tiếng Việt ("Quay lại").
Future<void> back(WidgetTester t) async {
  final headerBack = find.byTooltip('Quay lại');
  final button = find.byType(BackButton).hitTestable();
  final close = find.byType(CloseButton).hitTestable();
  if (headerBack.hitTestable().evaluate().isNotEmpty) {
    await t.tap(headerBack.hitTestable().last);
  } else if (button.evaluate().isNotEmpty) {
    await t.tap(button.last);
  } else if (close.evaluate().isNotEmpty) {
    await t.tap(close.last);
  } else {
    await toTop(t);
    await t.tap(headerBack.hitTestable().last);
  }
  await settle(t);
}

/// In các chữ đang hiển thị (để biết test đang đứng ở màn nào khi lỗi).
void dumpTexts(WidgetTester t, String where) {
  final texts =
      find.byType(Text).hitTestable().evaluate().map((e) => (e.widget as Text).data).whereType<String>().take(25);
  // ignore: avoid_print
  print('DUMP[$where]: ${texts.join(' | ')}');
}

T read<T>(WidgetTester t) => Provider.of<T>(t.element(find.byType(MaterialApp)), listen: false);

final diagnoseButton = find.descendant(of: find.byType(BottomActionBar), matching: find.text('Chẩn đoán'));
final diagnosisResult = find.byType(DiagnosisResultScreen);
final diagnosePhone = find.widgetWithText(TextFormField, 'Số điện thoại *');

/// Gửi chẩn đoán bằng mô tả ở tab Chẩn đoán và đợi màn kết quả.
Future<void> diagnoseByText(WidgetTester t, {String phone = '0912345678', bool verifyDecline = false}) async {
  await goTab(t, 'Chẩn đoán');
  await toTop(t);
  final shrimp = find.widgetWithText(ChoiceChip, 'Tôm thẻ chân trắng');
  await reveal(t, shrimp);
  await Scrollable.ensureVisible(t.element(shrimp), alignment: 0.5);
  await settle(t);
  expect(shrimp.hitTestable(), findsOneWidget);
  await t.tap(shrimp);
  await settle(t);
  await enter(t, find.widgetWithText(TextFormField, 'Mô tả tình trạng'),
      'Tôm thẻ 35 ngày tuổi, bỏ ăn, gan tuỵ nhạt màu, ruột rỗng, chết rải rác ở đáy ao sau hai ngày mưa lớn');
  await enter(t, diagnosePhone, phone);
  await t.tap(diagnoseButton);
  await pumpUntil(t, find.text('Gửi dữ liệu cho AI?'));
  if (verifyDecline) {
    await tap(t, find.text('Để sau'));
    expect(diagnosisResult, findsNothing);
    await t.tap(diagnoseButton);
    await pumpUntil(t, find.text('Gửi dữ liệu cho AI?'));
  }
  await tap(t, find.text('Đồng ý gửi'));
  // AI thật mất 5–40 giây (có màn "Đang phân tích"); AI demo trả ngay nên màn chờ có thể chỉ chớp qua.
  await pumpUntil(t, diagnosisResult, seconds: 90);
}

void main() {
  final binding = IntegrationTestWidgetsFlutterBinding.ensureInitialized();
  binding.framePolicy = LiveTestWidgetsFlutterBindingFramePolicy.onlyPumps;
  // Test tích hợp không bật sẵn bộ giả lập bàn phím: không bật thì t.enterText() không tới được ô nhập trên Android
  // (iOS tình cờ vẫn chạy). Bật thì bàn phím thật không hiện trong lúc test.
  binding.testTextInput.register();
  late SharedPreferences prefs;
  // Số điện thoại mới mỗi lần chạy để đăng ký không bị trùng.
  final testPhone = '098${DateTime.now().millisecondsSinceEpoch % 10000000}'.padRight(10, '0');

  Future<void> launch(WidgetTester t) async {
    await t.pumpWidget(buildApp(prefs));
    await settle(t, 4);
  }

  // AppShell chỉ dựng Trang chủ sau khi có danh mục.
  final homeReady = find.byType(HomeScreen);
  final welcome = find.byType(WelcomeScreen);
  final start = find.descendant(of: welcome, matching: find.text('Bắt đầu'));

  /// Vào thẳng Trang chủ (bỏ qua màn Chào mừng nếu có) và đợi danh mục tải xong.
  Future<void> launchToHome(WidgetTester t) async {
    await launch(t);
    if (welcome.evaluate().isNotEmpty) await t.tap(start);
    await pumpUntil(t, homeReady);
  }

  setUpAll(() async {
    prefs = await SharedPreferences.getInstance();
    await prefs.clear(); // bắt đầu như người dùng mới cài app
  });

  testWidgets('01 Lần đầu mở app: màn Chào mừng, bấm Bắt đầu vào Trang chủ', (t) async {
    await launch(t);
    await pumpUntil(t, start);
    for (final label in [
      'Chụp hình xem bệnh biết ngay,\nGiữ màu nước đẹp, chắc tay trúng mùa.',
      'Chẩn đoán bệnh qua ảnh',
      'Đọc màu nước ao',
      'Nhắc giờ cho ăn, tính lượng cám',
    ]) {
      final text = find.text(label);
      await reveal(t, text);
      expect(text, findsOneWidget);
    }
    await t.tap(start);
    await pumpUntil(t, homeReady, seconds: 40);
    expect(onHome('Chẩn đoán bệnh'), findsOneWidget, reason: 'Trang chủ hiện điểm vào chẩn đoán');
    await reveal(t, find.text('Gần đây'));
    expect(find.text('Gần đây'), findsOneWidget);

    await t.pumpWidget(const SizedBox.shrink());
    await launch(t);
    expect(welcome, findsNothing, reason: 'mở lại app không hiện Chào mừng');
    await pumpUntil(t, homeReady);
  });

  testWidgets('02 Cửa hàng, giỏ hàng bị ẩn (khách chưa đăng ký kinh doanh)', (t) async {
    await launchToHome(t);
    expect(read<CatalogModel>(t).catalog!.shopEnabled, isFalse, reason: 'máy chủ để mặc định: cửa hàng tắt');
    for (final label in ['Trang chủ', 'Nước ao', 'Chẩn đoán', 'Thư viện']) {
      expect(navItem(label), findsOneWidget, reason: 'thanh dưới phải có "$label"');
    }
    expect(navItem('Cửa hàng'), findsNothing);
    expect(onHome('Giỏ hàng'), findsNothing);
    expect(onHome('Sản phẩm thường dùng'), findsNothing);
    expect(find.byTooltip('Giỏ hàng'), findsNothing);
  });

  testWidgets('03 Trang chủ: các ô tính năng dẫn đúng màn', (t) async {
    await launchToHome(t);
    await tap(t, homeFeature('Chẩn đoán bệnh'));
    expect(find.widgetWithText(ScreenHeader, 'Chẩn đoán bệnh'), findsOneWidget);
    await goTab(t, 'Thư viện');
    expect(find.widgetWithText(TextField, 'Tìm bệnh'), findsOneWidget);
    await goTab(t, 'Trang chủ');
    await tap(t, homeFeature('Màu nước ao'));
    expect(find.text('Đo nước ao'), findsOneWidget);
    await goTab(t, 'Trang chủ');
    await tap(t, onHome('Lịch sử'));
    expect(find.text('Chưa có lần chẩn đoán nào.'), findsOneWidget);
    await back(t);
    await tap(t, onHome('Ảnh của tôi'));
    expect(find.text('Đăng nhập để xem ảnh đã gửi'), findsOneWidget, reason: 'chưa đăng nhập thì mời đăng nhập');
    await back(t);
    await tap(t, onHome('Chuyên gia'));
    expect(find.text('Yêu cầu chuyên gia gọi lại'), findsOneWidget);
    await t.binding.handlePopRoute(); // đóng bảng
    await settle(t);
  });

  testWidgets('04 Thư viện: tìm kiếm, lọc nhóm, chi tiết bệnh có Liên hệ chuyên gia, không có sản phẩm', (t) async {
    await launchToHome(t);
    await goTab(t, 'Thư viện');
    await t.enterText(find.byType(TextField).hitTestable().first, 'đốm');
    await settle(t);
    expect(find.text('Bệnh đốm trắng'), findsOneWidget);
    expect(find.text('Hoại tử gan tuỵ cấp (EMS/AHPND)'), findsNothing, reason: 'tìm "đốm" phải lọc bớt bệnh khác');
    await t.enterText(find.byType(TextField).hitTestable().first, 'zzzkhongco');
    await settle(t);
    expect(find.text('Không tìm thấy bệnh phù hợp.'), findsOneWidget);
    await t.enterText(find.byType(TextField).hitTestable().first, '');
    await settle(t);
    await tap(t, find.widgetWithText(ChoiceChip, 'Ốc'));
    final snailDisease = find.text('Bệnh sưng vòi ở ốc bươu, ốc nhồi');
    final draftingNotice = find.textContaining('đang được kỹ sư biên soạn');
    await reveal(t, snailDisease);
    expect(snailDisease, findsOneWidget);
    expect(draftingNotice, findsNothing);

    await toTop(t);
    final crabChip = find.widgetWithText(ChoiceChip, 'Cua');
    if (crabChip.evaluate().isNotEmpty) {
      await tap(t, crabChip);
      final crabDisease = find.text('Bệnh đốm trắng ở cua biển');
      await reveal(t, crabDisease);
      expect(crabDisease, findsOneWidget);
      expect(draftingNotice, findsNothing);
    }

    await toTop(t);
    await tap(t, find.widgetWithText(ChoiceChip, 'Lươn'));
    final eelDisease = find.text('Bệnh xuất huyết, đỏ bụng, sưng hậu môn ở lươn');
    await reveal(t, eelDisease);
    expect(eelDisease, findsOneWidget);

    await toTop(t);
    final bivalveChip = find.widgetWithText(ChoiceChip, 'Nhuyễn thể hai mảnh vỏ');
    await tap(t, bivalveChip);
    expect(t.widget<ChoiceChip>(bivalveChip).selected, isTrue);
    final shellfishDisease = find.text('Bệnh ký sinh trùng Perkinsus ở nghêu, sò huyết');
    await reveal(t, shellfishDisease);
    expect(shellfishDisease, findsOneWidget);
    expect(eelDisease, findsNothing);

    await toTop(t);
    await tap(t, find.widgetWithText(ChoiceChip, 'Tất cả'));

    await tap(t, find.text('Bệnh đốm trắng'));
    expect(find.text('Chi tiết bệnh'), findsOneWidget);
    expect(find.text('Liên hệ chuyên gia').hitTestable(), findsOneWidget);
    expect(find.text('Sản phẩm điều trị'), findsNothing, reason: 'cửa hàng tắt thì không hiện sản phẩm');
    await back(t);
  });

  testWidgets('05 Nước ao: nhập chỉ số và đánh giá ngay, có Liên hệ chuyên gia', (t) async {
    await launchToHome(t);
    await goTab(t, 'Nước ao');
    final ph = find.widgetWithText(TextField, 'pH');
    await enter(t, ph, '9.2'); // pH quá cao
    await reveal(t, find.text('Cần xử lý ngay'));
    expect(find.text('Cần xử lý ngay'), findsOneWidget);
    await toTop(t);
    await enter(t, ph, '8,0'); // dấu phẩy kiểu Việt Nam
    await reveal(t, find.text('Môi trường tốt'));
    expect(find.text('Môi trường tốt'), findsOneWidget);
    expect(find.text('Sản phẩm hỗ trợ'), findsNothing);
    final expert = find.text('Liên hệ chuyên gia');
    await reveal(t, expert);
    expect(expert, findsOneWidget);
    await toTop(t);
    await enter(t, ph, '');
  });

  testWidgets('06 Chẩn đoán: kiểm tra dữ liệu nhập trước khi gửi', (t) async {
    await launchToHome(t);
    await goTab(t, 'Chẩn đoán');
    await enter(t, diagnosePhone, '');
    await t.tap(diagnoseButton);
    await pumpUntil(t, find.text('Vui lòng nhập số điện thoại'), seconds: 5);
    await enter(t, diagnosePhone, '0912345678');
    await t.tap(diagnoseButton);
    await pumpUntil(t, find.textContaining('Vui lòng chụp ảnh hoặc mô tả'), seconds: 5);
  });

  testWidgets('07 Chẩn đoán bằng mô tả (chưa đăng nhập), Liên hệ chuyên gia gửi được', (t) async {
    const callbackPhone = '0912345678';
    await launchToHome(t);
    await diagnoseByText(t, phone: callbackPhone, verifyDecline: true);
    expect(find.descendant(of: diagnosisResult, matching: find.textContaining('Độ tin cậy:')), findsOneWidget);
    final catalog = read<CatalogModel>(t).catalog!;
    expect(find.text('Thuốc theo phác đồ'), findsNothing, reason: 'cửa hàng tắt thì không hiện thuốc kèm giá');
    expect(read<HistoryModel>(t).entries.length, 1);

    // Thẻ gửi mẫu chỉ hiện khi AI không chắc (≤ ngưỡng): kiểm tra đúng theo kết quả AI lần này.
    final res = read<HistoryModel>(t).entries.first.raw;
    final confidence = (res['result'] as Map)['confidence'] as int;
    final threshold = catalog.labThreshold;
    final labNotice = find.text('Nên gửi mẫu xét nghiệm');
    if (confidence <= threshold) await reveal(t, labNotice);
    expect(labNotice, confidence <= threshold ? findsOneWidget : findsNothing,
        reason: 'độ tin cậy $confidence%, ngưỡng $threshold%');
    final demoNotice = find.textContaining('Kết quả chế độ thử');
    if (!catalog.aiEnabled) await reveal(t, demoNotice);
    expect(demoNotice, catalog.aiEnabled ? findsNothing : findsOneWidget);

    final contact = find.descendant(of: find.byType(BottomActionBar), matching: find.text('Liên hệ chuyên gia'));
    expect(contact.hitTestable(), findsOneWidget);
    await t.tap(contact);
    await settle(t);
    final sheet = find.byType(ContactExpertSheet);
    Finder inSheet(Finder matching) => find.descendant(of: sheet, matching: matching);
    expect(inSheet(find.text('Mã ca: ${res['id']}')), findsOneWidget, reason: 'yêu cầu gắn đúng mã ca');
    final phone = inSheet(find.descendant(of: find.byType(PhoneField), matching: find.byType(EditableText)));
    expect(normalizePhone(t.widget<EditableText>(phone).controller.text), callbackPhone,
        reason: 'số gọi lại phải được điền sẵn từ chẩn đoán');
    final submit = inSheet(find.widgetWithText(FilledButton, 'Gửi yêu cầu'));
    await Scrollable.ensureVisible(t.element(submit), alignment: 0.5);
    await settle(t);
    expect(submit.hitTestable(), findsOneWidget, reason: 'nút gửi phải bấm được sau khi cuộn trong bảng liên hệ');
    await t.tap(submit);
    final outcome = inSheet(find.byWidgetPredicate(
      (widget) =>
          widget is Text &&
          (widget.key == const Key('contact-send-error') || (widget.data?.startsWith('Đã gửi yêu cầu') ?? false)),
      description: 'xác nhận hoặc lỗi gửi yêu cầu',
    ));
    await pumpUntil(t, outcome, seconds: 40);
    expect(t.widget<Text>(outcome).data, startsWith('Đã gửi yêu cầu'));
    Navigator.of(t.element(sheet)).pop();
    await settle(t);
    expect(sheet, findsNothing);
    Navigator.of(t.element(diagnosisResult)).pop();
    await settle(t);
    expect(diagnosisResult, findsNothing);
  });

  testWidgets('08 Lịch sử: hiện lần chẩn đoán vừa rồi, mở lại và xoá', (t) async {
    await launchToHome(t);
    await tap(t, onHome('Lịch sử'));
    expect(find.textContaining('Độ tin cậy'), findsWidgets);
    await tap(t, find.byType(HistoryTile));
    expect(diagnosisResult, findsOneWidget, reason: 'mở lại kết quả cũ từ lịch sử');
    await back(t);
    await tap(t, find.byTooltip('Xoá hết'));
    await tap(t, find.text('Huỷ'));
    expect(read<HistoryModel>(t).entries.length, 1, reason: 'bấm Huỷ thì không được xoá');
    await tap(t, find.byTooltip('Xoá hết'));
    await tap(t, find.text('Xoá').last);
    expect(read<HistoryModel>(t).entries, isEmpty);
    await back(t);
  });

  testWidgets('09 Tài khoản (chưa đăng nhập): sửa thông tin, bật Chữ to', (t) async {
    await launchToHome(t);
    await tap(t, find.byTooltip('Tài khoản'));
    expect(find.text('Đăng nhập / Đăng ký'), findsOneWidget);
    expect(find.text('Giỏ hàng'), findsNothing, reason: 'cửa hàng tắt thì không có mục Giỏ hàng');
    await tap(t, find.text('Sửa'));
    await enter(t, find.widgetWithText(TextFormField, 'Họ tên'), 'Nguyễn Kiểm Thử');
    await enter(t, find.widgetWithText(TextFormField, 'Số điện thoại'), '12345');
    await tap(t, find.text('Lưu'));
    expect(find.textContaining('Số điện thoại chưa đúng'), findsOneWidget, reason: 'không được lưu số sai');
    await enter(t, find.widgetWithText(TextFormField, 'Số điện thoại'), testPhone);
    await tap(t, find.text('Lưu'));
    expect(find.text('Nguyễn Kiểm Thử'), findsOneWidget);

    expect(read<SettingsModel>(t).largeText, isFalse);
    await tap(t, find.byType(Switch));
    expect(read<SettingsModel>(t).largeText, isTrue);
    await tap(t, find.byType(Switch));
    expect(read<SettingsModel>(t).largeText, isFalse);
  });

  testWidgets('10 Đăng ký tài khoản', (t) async {
    await launchToHome(t);
    await tap(t, find.byTooltip('Tài khoản'));
    await tap(t, find.text('Đăng nhập / Đăng ký'));
    await tap(t, find.text('Đăng ký').first);
    // Ô số có sẵn +84, chỉ hiện 9 số phía sau.
    expect(find.widgetWithText(TextFormField, testPhone.substring(1)), findsOneWidget,
        reason: 'điền sẵn số điện thoại đã lưu');
    final password = find.byWidgetPredicate((w) => w is TextField && w.decoration?.labelText == 'Mật khẩu *');
    await enter(t, password, '123');
    await tap(t, find.widgetWithText(FilledButton, 'Đăng ký'));
    expect(find.text('Mật khẩu cần ít nhất 6 ký tự'), findsOneWidget);
    await enter(t, password, 'matkhau-thu-nghiem');
    await tap(t, find.widgetWithText(FilledButton, 'Đăng ký'));
    final otpScreen = find.byType(OtpScreen);
    await pumpUntil(t, otpScreen, seconds: 20);
    final demoOtp = t.widget<OtpScreen>(otpScreen).demoCode != null;
    expect(find.text('Nhập mã xác nhận'), findsOneWidget);
    expect(find.textContaining(demoOtp ? 'Mã xác minh thử nghiệm cho' : 'Mã 6 số đã gửi tới'), findsOneWidget);
    if (demoOtp) {
      await tap(t, find.byKey(const Key('demo-otp-code')));
    } else {
      await enter(t, find.byKey(const Key('otp-code')), otpCode);
    }
    await pumpUntil(t, find.text('Đăng xuất'), seconds: 20);
    expect(read<AuthModel>(t).user!.phone, testPhone);
    expect(find.text('Ảnh của tôi'), findsOneWidget);
    await back(t);
  });

  testWidgets('11 Chẩn đoán khi đã đăng nhập: ca hiện trong Ảnh của tôi', (t) async {
    await launchToHome(t);
    // Cố ý KHÔNG đọc AuthModel trước khi gửi: phiên đăng nhập phải tự nạp khi mở app (lỗi cũ: ảnh không gắn tài khoản).
    await diagnoseByText(t, phone: testPhone);
    await back(t);
    expect(read<AuthModel>(t).loggedIn, isTrue, reason: 'phiên đăng nhập được nhớ khi mở lại app');
    await goTab(t, 'Trang chủ');
    await tap(t, onHome('Ảnh của tôi'));
    await pumpUntil(t, find.textContaining('AI: '), seconds: 20);
    expect(find.text('Chẩn đoán bệnh'), findsOneWidget);
    expect(find.text('Chưa có kết quả xét nghiệm'), findsOneWidget);
    await back(t);
  });

  testWidgets('12 Chuyên gia nhập kết quả xét nghiệm → người dùng thấy trong Ảnh của tôi', (t) async {
    if (e2eAdminPhone.trim().isEmpty || e2eAdminPassword.isEmpty) {
      markTestSkipped(
        'Cần E2E_ADMIN_PHONE và E2E_ADMIN_PASSWORD của tài khoản quản trị trên máy chủ thử để nhập kết quả xét nghiệm.',
      );
      return;
    }
    const jsonHeaders = {'content-type': 'application/json'};
    final login = await http.post(
      Uri.parse('$apiBase/api/admin/login'),
      headers: jsonHeaders,
      body: jsonEncode({'phone': e2eAdminPhone, 'password': e2eAdminPassword}),
    );
    expect(login.statusCode, 200, reason: 'API đăng nhập cần tài khoản quản trị đã được cấp quyền trên máy chủ thử');
    final token = (jsonDecode(login.body) as Map<String, dynamic>)['token'];
    expect(token, allOf(isA<String>(), isNotEmpty), reason: 'API đăng nhập phải trả về mã phiên');

    await launchToHome(t);
    final cases = await read<ApiClient>(t).myCases();
    expect(cases, hasLength(1));
    final res = await http.post(
      Uri.parse('$apiBase/api/admin/leads/${cases.first.id}/lab'),
      headers: {...jsonHeaders, 'authorization': 'Bearer $token'},
      body: jsonEncode({'label': 'dom-trang', 'method': 'PCR', 'note': 'Ca thử nghiệm tự động'}),
    );
    expect(res.statusCode, 200, reason: res.body);

    await tap(t, onHome('Ảnh của tôi'));
    await pumpUntil(t, find.textContaining('Kết quả xét nghiệm: Bệnh đốm trắng'), seconds: 20);
    expect(find.text('Phương pháp: PCR'), findsOneWidget);
    expect(find.text('Ca thử nghiệm tự động'), findsOneWidget, reason: 'ghi chú của chuyên gia hiện cho người nuôi');
    await back(t);
  });

  testWidgets('13 Đăng xuất: không còn xem được Ảnh của tôi', (t) async {
    await launchToHome(t);
    await tap(t, find.byTooltip('Tài khoản'));
    await tap(t, find.text('Đăng xuất'));
    await tap(t, find.text('Đăng xuất').last);
    await pumpUntil(t, find.text('Đăng nhập / Đăng ký'), seconds: 10);
    expect(read<AuthModel>(t).loggedIn, isFalse);
    await back(t);
    await tap(t, onHome('Ảnh của tôi'));
    expect(find.text('Đăng nhập để xem ảnh đã gửi'), findsOneWidget);
    await back(t);
  });

  testWidgets('14 Dinh dưỡng: tính lượng ăn, thêm ao và ghi thức ăn, cẩm nang, hỏi AI', (t) async {
    await launchToHome(t);
    expect(read<CatalogModel>(t).catalog!.nutrition.feeding, isNotEmpty, reason: 'máy chủ trả bảng khẩu phần');
    final homeList = find.descendant(of: find.byType(HomeScreen), matching: find.byType(PageList));
    final aiButton = find.byKey(const Key('floating-ai-chat'));
    expect(t.getRect(homeList).bottom, lessThanOrEqualTo(t.getRect(aiButton).top));
    await tap(t, homeFeature('Tính lượng ăn'));
    expect(find.byType(NutritionScreen), findsOneWidget);
    Finder tab(String label) => find.descendant(of: find.byType(TabBar), matching: find.text(label));

    // 100.000 con × 80% × 5,2 g = 416 kg; tôm 5–10 g ăn 4%/ngày = 16,6 kg.
    await enter(t, find.byKey(const Key('feed-count')), '100.000');
    await enter(t, find.byKey(const Key('feed-weight')), '5,2');
    await reveal(t, find.byKey(const Key('feed-result')));
    expect(find.text('16,6 kg'), findsOneWidget);

    await tap(t, tab('Ao của tôi'));
    await tap(t, find.text('Thêm ao'));
    await enter(t, find.widgetWithText(TextFormField, 'Tên ao *'), 'Ao thử tự động');
    await tap(t, find.widgetWithText(DropdownButtonFormField<String>, 'Loài nuôi *'));
    await tap(t, find.widgetWithText(DropdownMenuItem<String>, 'Tôm thẻ chân trắng'));
    await enter(t, find.widgetWithText(TextFormField, 'Số con thả *'), '50000');
    await tap(t, find.widgetWithText(FilledButton, 'Lưu'));
    await pumpUntil(t, find.text('Ao thử tự động'), seconds: 10);
    expect(read<PondModel>(t).ponds.single.species, 'tom-the');
    await tap(t, find.text('Ao thử tự động'));
    await tap(t, find.text('Ghi thức ăn'));
    await t.enterText(find.widgetWithText(TextFormField, 'Lượng thức ăn'), '2,5');
    await settle(t, 3);
    await t.tap(find.widgetWithText(TextButton, 'Lưu'));
    await settle(t);
    expect(read<PondModel>(t).ponds.single.totalFeedKg, 2.5);
    await back(t);

    await tap(t, tab('Cẩm nang'));
    final guide = find.text('Nguyên tắc 4 đúng khi cho ăn');
    await reveal(t, guide);
    expect(guide, findsOneWidget);
    await tap(t, tab('Hỏi AI'));
    // Máy chủ thử chạy AI ở chế độ demo (không tốn lượt Gemini): app phải báo rõ và mời liên hệ chuyên gia.
    if (!read<CatalogModel>(t).catalog!.aiEnabled) {
      expect(find.textContaining('chưa bật'), findsOneWidget);
      expect(find.text('Liên hệ chuyên gia'), findsOneWidget);
    } else {
      final ask = find.byKey(const Key('ask-send'));
      await reveal(t, ask);
      expect(ask, findsOneWidget);
    }
    await back(t);
  });
}
