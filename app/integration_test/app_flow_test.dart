// Test tích hợp: chạy app thật trên simulator/thiết bị, nối với máy chủ thử chạy cục bộ.
//
//   app/tool/test-android.sh   # dùng máy chủ thử cổng 3200, AI demo, OTP cố định; xem hướng dẫn đầu script
//   flutter test integration_test -d <thiết bị> \
//     --dart-define=API_BASE=http://localhost:3000 --dart-define=ADMIN_KEY=<mật-khẩu-thử> --dart-define=OTP_CODE=246810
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
import 'package:aquora_app/ui/home_screen.dart';
import 'package:aquora_app/ui/nutrition_screen.dart';
import 'package:aquora_app/ui/widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:integration_test/integration_test.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

const adminKey = String.fromEnvironment('ADMIN_KEY');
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

Future<void> tap(WidgetTester t, Finder f, {int settleFrames = 8}) async {
  await reveal(t, f);
  await t.ensureVisible(f);
  await clearOfBottomBar(t, f);
  await t.tap(f);
  await settle(t, settleFrames);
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

Future<void> scrollTo(WidgetTester t, Finder f) async {
  await t.scrollUntilVisible(f, 300,
      scrollable:
          find.byWidgetPredicate((w) => w is Scrollable && w.axisDirection == AxisDirection.down).hitTestable().first);
  await settle(t, 3);
}

Future<void> enter(WidgetTester t, Finder f, String text) async {
  await reveal(t, f);
  await t.ensureVisible(f);
  await clearOfBottomBar(t, f);
  await t.enterText(f, text);
  await settle(t, 3);
}

/// Chữ nằm trong Trang chủ (tránh trùng với nhãn cùng tên ở thanh điều hướng dưới).
Finder onHome(String text) => find.descendant(of: find.byType(HomeScreen), matching: find.text(text));

Finder navItem(String label) => find.descendant(of: find.byType(HNavigationBar), matching: find.text(label));

Future<void> goTab(WidgetTester t, String label) async => tap(t, navItem(label));

/// Bấm nút quay lại trên thanh tiêu đề. Không dùng t.pageBack(): hàm đó tìm nút theo chữ "Back" tiếng Anh, còn app
/// hiện chữ tiếng Việt ("Quay lại").
Future<void> back(WidgetTester t) async {
  final button = find.byType(BackButton).hitTestable();
  if (button.evaluate().isNotEmpty) {
    await t.tap(button.last);
  } else {
    await t.tap(find.byType(CloseButton).hitTestable().last);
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

/// Gửi chẩn đoán bằng mô tả ở tab Chẩn đoán và đợi màn kết quả.
Future<void> diagnoseByText(WidgetTester t, {String phone = '0912345678', bool verifyDecline = false}) async {
  await goTab(t, 'Chẩn đoán');
  await toTop(t);
  await tap(t, find.widgetWithText(ChoiceChip, 'Tôm thẻ chân trắng'));
  await enter(t, find.widgetWithText(TextFormField, 'Mô tả tình trạng'),
      'Tôm thẻ 35 ngày tuổi, bỏ ăn, gan tuỵ nhạt màu, ruột rỗng, chết rải rác ở đáy ao sau hai ngày mưa lớn');
  await scrollTo(t, find.text('Liên hệ'));
  final phoneField = find.byWidgetPredicate((w) => w is TextField && w.decoration?.labelText == 'Số điện thoại *');
  await enter(t, phoneField.first, phone);
  await scrollTo(t, find.widgetWithText(FilledButton, 'Chẩn đoán'));
  await tap(t, find.widgetWithText(FilledButton, 'Chẩn đoán'));
  await pumpUntil(t, find.text('Gửi dữ liệu cho AI?'));
  if (verifyDecline) {
    await tap(t, find.text('Để sau'));
    expect(find.text('Kết quả chẩn đoán'), findsNothing);
    await tap(t, find.widgetWithText(FilledButton, 'Chẩn đoán'));
    await pumpUntil(t, find.text('Gửi dữ liệu cho AI?'));
  }
  await tap(t, find.text('Đồng ý gửi'));
  // AI thật mất 5–40 giây (có màn "Đang phân tích"); AI demo trả ngay nên màn chờ có thể chỉ chớp qua.
  await pumpUntil(t, find.text('Kết quả chẩn đoán'), seconds: 90);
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

  /// Trang chủ đã hiện: lời chào luôn ở đầu trang (các mục bên dưới có thể nằm ngoài khung nhìn nên chưa được dựng).
  final homeReady = find.textContaining('Chào buổi');

  /// Vào thẳng Trang chủ (bỏ qua màn Chào mừng nếu có) và đợi danh mục tải xong.
  Future<void> launchToHome(WidgetTester t) async {
    await launch(t);
    await pumpUntil(t, homeReady);
  }

  setUpAll(() async {
    prefs = await SharedPreferences.getInstance();
    await prefs.clear(); // bắt đầu như người dùng mới cài app
  });

  testWidgets('01 Lần đầu mở app: màn Chào mừng, bấm Bắt đầu vào Trang chủ', (t) async {
    await launch(t);
    await pumpUntil(t, find.text('Bắt đầu'));
    expect(find.textContaining('Phát hiện bệnh sớm'), findsOneWidget);
    await tap(t, find.text('Bắt đầu'));
    await pumpUntil(t, homeReady, seconds: 40);
    expect(onHome('Chẩn đoán bệnh'), findsOneWidget, reason: 'Trang chủ hiện điểm vào chẩn đoán');
    await reveal(t, find.text('Gần đây'));
    expect(find.text('Gần đây'), findsOneWidget);
  });

  testWidgets('02 Cửa hàng, giỏ hàng bị ẩn (khách chưa đăng ký kinh doanh)', (t) async {
    await launchToHome(t);
    expect(find.text('Bắt đầu'), findsNothing, reason: 'mở lại app không hiện Chào mừng');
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
    await tap(t, onHome('Thư viện bệnh'));
    expect(find.text('Tìm theo tên bệnh hoặc dấu hiệu'), findsOneWidget);
    await goTab(t, 'Trang chủ');
    await tap(t, onHome('Nước ao'));
    expect(find.text('Quản lý nước ao'), findsOneWidget);
    await goTab(t, 'Trang chủ');
    await tap(t, onHome('Lịch sử'));
    expect(find.text('Chưa có lần chẩn đoán nào.'), findsOneWidget);
    await back(t);
    await tap(t, onHome('Ảnh của tôi'));
    expect(find.text('Đăng nhập để xem ảnh đã gửi'), findsOneWidget, reason: 'chưa đăng nhập thì mời đăng nhập');
    await back(t);
    await tap(t, onHome('Chuyên gia'));
    expect(find.text('Yêu cầu chuyên gia gọi lại'), findsOneWidget);
    await t.tapAt(const Offset(20, 60)); // đóng bảng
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
    await reveal(t, find.textContaining('đang được kỹ sư biên soạn'));
    expect(find.textContaining('đang được kỹ sư biên soạn'), findsOneWidget, reason: 'nhóm Ốc chưa có bài bệnh');
    await tap(t, find.widgetWithText(ChoiceChip, 'Tất cả'));

    await tap(t, find.text('Bệnh đốm trắng'));
    expect(find.text('Chi tiết bệnh'), findsOneWidget);
    await scrollTo(t, find.text('Liên hệ chuyên gia'));
    expect(find.text('Sản phẩm điều trị'), findsNothing, reason: 'cửa hàng tắt thì không hiện sản phẩm');
    await back(t);
  });

  testWidgets('05 Nước ao: nhập chỉ số và đánh giá ngay, có Liên hệ chuyên gia', (t) async {
    await launchToHome(t);
    await goTab(t, 'Nước ao');
    await reveal(t, find.byType(TextField).at(1));
    final fields = find.byType(TextField);
    await t.enterText(fields.at(1), '9.2'); // pH quá cao
    await settle(t);
    await reveal(t, find.text('Cần xử lý ngay'));
    expect(find.text('Cần xử lý ngay'), findsOneWidget);
    await toTop(t);
    await t.enterText(fields.at(1), '8,0'); // dấu phẩy kiểu Việt Nam
    await settle(t);
    await reveal(t, find.text('Môi trường tốt'));
    expect(find.text('Môi trường tốt'), findsOneWidget);
    expect(find.text('Sản phẩm hỗ trợ'), findsNothing);
    await scrollTo(t, find.text('Liên hệ chuyên gia'));
    await toTop(t);
    await t.enterText(fields.at(1), '');
    await settle(t);
  });

  testWidgets('06 Chẩn đoán: kiểm tra dữ liệu nhập trước khi gửi', (t) async {
    await launchToHome(t);
    await goTab(t, 'Chẩn đoán');
    await scrollTo(t, find.widgetWithText(FilledButton, 'Chẩn đoán'));
    await tap(t, find.widgetWithText(FilledButton, 'Chẩn đoán'));
    expect(find.text('Vui lòng nhập số điện thoại'), findsOneWidget);
    // Kiểm tra thông báo tiếp theo riêng để thông báo trước không che mất kết quả lần bấm thứ hai.
    t.state<ScaffoldMessengerState>(find.byType(ScaffoldMessenger)).removeCurrentSnackBar();
    final phoneField = find.byWidgetPredicate((w) => w is TextField && w.decoration?.labelText == 'Số điện thoại *');
    await enter(t, phoneField.first, '0912345678');
    await tap(t, find.widgetWithText(FilledButton, 'Chẩn đoán'), settleFrames: 0);
    await pumpUntil(t, find.textContaining('Vui lòng chụp ảnh hoặc mô tả'), seconds: 5);
  });

  testWidgets('07 Chẩn đoán bằng mô tả (chưa đăng nhập), Liên hệ chuyên gia gửi được', (t) async {
    await launchToHome(t);
    await diagnoseByText(t, verifyDecline: true);
    final result = find.byType(DiagnosisResultScreen);
    expect(find.descendant(of: result, matching: find.textContaining('Độ tin cậy:')), findsOneWidget);
    final catalog = read<CatalogModel>(t).catalog!;
    expect(find.text('Thuốc theo phác đồ'), findsNothing, reason: 'cửa hàng tắt thì không hiện thuốc kèm giá');
    expect(read<HistoryModel>(t).entries.length, 1);

    // Thẻ gửi mẫu chỉ hiện khi AI không chắc (≤ ngưỡng): kiểm tra đúng theo kết quả AI lần này.
    final res = read<HistoryModel>(t).entries.first.raw;
    final confidence = (res['result'] as Map)['confidence'] as int;
    final threshold = catalog.labThreshold;
    expect(find.text('Nên gửi mẫu xét nghiệm').evaluate().isNotEmpty, confidence <= threshold,
        reason: 'độ tin cậy $confidence%, ngưỡng $threshold%');
    final demoNotice = find.textContaining('Kết quả chế độ thử');
    if (!catalog.aiEnabled) await reveal(t, demoNotice);
    expect(demoNotice, catalog.aiEnabled ? findsNothing : findsOneWidget);

    await tap(t, find.widgetWithText(FilledButton, 'Liên hệ chuyên gia').first);
    expect(find.textContaining('Mã ca: ${res['id']}'), findsOneWidget, reason: 'yêu cầu gắn đúng mã ca');
    await tap(t, find.widgetWithText(FilledButton, 'Gửi yêu cầu'));
    await pumpUntil(t, find.textContaining('Đã gửi yêu cầu'), seconds: 20);
    await t.tapAt(const Offset(20, 60));
    await settle(t);
    await back(t);
  });

  testWidgets('08 Lịch sử: hiện lần chẩn đoán vừa rồi, mở lại và xoá', (t) async {
    await launchToHome(t);
    await tap(t, onHome('Lịch sử'));
    expect(find.textContaining('Độ tin cậy'), findsWidgets);
    await tap(t, find.byIcon(Icons.chevron_right).first);
    expect(find.text('Kết quả chẩn đoán'), findsOneWidget, reason: 'mở lại kết quả cũ từ lịch sử');
    await back(t);
    await tap(t, find.text('Xoá hết'));
    await tap(t, find.text('Huỷ'));
    expect(read<HistoryModel>(t).entries.length, 1, reason: 'bấm Huỷ thì không được xoá');
    await tap(t, find.text('Xoá hết'));
    await tap(t, find.text('Xoá').last);
    expect(read<HistoryModel>(t).entries, isEmpty);
    await back(t);
  });

  testWidgets('09 Tài khoản (chưa đăng nhập): sửa thông tin, bật Chữ to', (t) async {
    await launchToHome(t);
    await tap(t, onHome('A'));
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
    await tap(t, onHome('N'));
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
    // Đăng ký cần mã OTP gửi tới số điện thoại; máy chủ thử dùng mã cố định.
    await pumpUntil(t, find.byKey(const Key('otp-code')), seconds: 20);
    expect(find.textContaining('Mã 6 số đã gửi tới'), findsOneWidget);
    await enter(t, find.byKey(const Key('otp-code')), otpCode);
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
    if (adminKey.isEmpty) {
      markTestSkipped('Cần --dart-define=ADMIN_KEY để thay vai chuyên gia nhập kết quả.');
      return;
    }
    await launchToHome(t);
    final cases = await read<ApiClient>(t).myCases();
    expect(cases, hasLength(1));
    final res = await http.post(
      Uri.parse('$apiBase/api/admin/leads/${cases.first.id}/lab'),
      headers: {'content-type': 'application/json', 'x-admin-key': adminKey},
      body:
          jsonEncode({'label': 'dom-trang', 'method': 'PCR', 'note': 'Ca thử nghiệm tự động', 'actor': 'Test tự động'}),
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
    await tap(t, onHome('N'));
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
    await tap(t, onHome('Tính lượng ăn'));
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
    await tap(t, find.widgetWithText(ChoiceChip, 'Tôm thẻ chân trắng'));
    await enter(t, find.widgetWithText(TextFormField, 'Số con thả *'), '50000');
    await tap(t, find.widgetWithText(FilledButton, 'Lưu'));
    await pumpUntil(t, find.text('Ao thử tự động'), seconds: 10);
    await tap(t, find.text('Ao thử tự động'));
    await tap(t, find.text('Ghi thức ăn'));
    await t.enterText(find.widgetWithText(TextFormField, 'Lượng thức ăn'), '2,5');
    await settle(t, 3);
    await t.tap(find.widgetWithText(TextButton, 'Lưu'));
    await settle(t);
    expect(read<PondModel>(t).ponds.single.totalFeedKg, 2.5);
    await back(t);

    await tap(t, tab('Cẩm nang'));
    expect(find.text('Nguyên tắc 4 đúng khi cho ăn'), findsOneWidget);
    await tap(t, tab('Hỏi AI'));
    // Máy chủ thử chạy AI ở chế độ demo (không tốn lượt Gemini): app phải báo rõ và mời liên hệ chuyên gia.
    if (!read<CatalogModel>(t).catalog!.aiEnabled) {
      expect(find.textContaining('chưa bật'), findsOneWidget);
      expect(find.text('Liên hệ chuyên gia'), findsOneWidget);
    } else {
      expect(find.byKey(const Key('ask-send')), findsOneWidget);
    }
    await back(t);
  });
}
