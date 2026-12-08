import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'config.dart';
import 'data/api_client.dart';
import 'state/app_state.dart';
import 'state/case_updates.dart';
import 'state/pending.dart';
import 'state/reminders.dart';
import 'state/token_vault.dart';
import 'theme.dart';
import 'ui/welcome_screen.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  LicenseRegistry.addLicense(() async* {
    yield const LicenseEntryWithLineBreaks(
      ['Ảnh tôm bệnh'],
      'Ảnh tôm bệnh (màn Chẩn đoán): Islam và cộng sự, CC BY 4.0',
    );
  });
  final prefs = await SharedPreferences.getInstance();
  final vault = SecureTokenVault();
  runApp(buildApp(prefs, vault: vault, token: await loadToken(prefs, vault)));
}

/// Dựng toàn bộ app (các model dùng chung + MaterialApp). Tách riêng để test tích hợp dựng lại app với cùng dữ liệu lưu.
Widget buildApp(SharedPreferences prefs, {ApiClient? api, TokenVault? vault, String? token}) {
  final client = api ?? ApiClient();
  final notifications = LocalNotificationScheduler();
  return MultiProvider(
    providers: [
      Provider<ApiClient>.value(value: client),
      ChangeNotifierProvider(create: (_) => CatalogModel(client, prefs: prefs)..load()),
      ChangeNotifierProvider(create: (_) => NavModel()),
      ChangeNotifierProvider(create: (_) => CartModel(prefs)),
      ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
      ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
      ChangeNotifierProvider(create: (_) => SettingsModel(prefs)),
      ChangeNotifierProvider(create: (_) => PondModel(prefs)),
      ChangeNotifierProvider(create: (c) => PendingModel(client, c.read<HistoryModel>())),
      // Không tạo lười: phiên đăng nhập phải được nạp vào ApiClient ngay khi mở app, nếu không ảnh gửi trước khi
      // có màn nào đọc AuthModel sẽ không gắn vào tài khoản (và "Ảnh của tôi" báo phiên hết hạn rồi đăng xuất nhầm).
      ChangeNotifierProvider(
        lazy: false,
        create: (c) {
          final pending = c.read<PendingModel>();
          final auth = AuthModel(prefs, client, vault: vault, token: token, onAccountDeleted: () async {
            await Future.wait([
              c.read<PondModel>().clearLocal(),
              c.read<HistoryModel>().clearLocal(),
              c.read<ProfileModel>().clearLocal(),
              pending.clearLocal(),
            ]);
          });
          pending.init();
          return auth;
        },
      ),
      // Tin mới từ chuyên gia (lời nhắn, kết quả xét nghiệm): hỏi máy chủ khi mở / quay lại app.
      ChangeNotifierProvider(lazy: false, create: (c) => CaseUpdatesModel(client, c.read<AuthModel>(), prefs)),
      // Nhắc việc trên máy (giờ cho ăn, đo nước, cân mẫu). Đặt lại lịch mỗi lần mở app.
      Provider<DemoOtpNotifier>.value(value: notifications),
      ChangeNotifierProvider(lazy: false, create: (_) => ReminderModel(prefs, notifications)..apply()),
      // Đồng bộ ao, nhật ký, lịch sử với tài khoản (chạy nền khi đã đăng nhập).
      ChangeNotifierProvider(
        lazy: false,
        create: (c) => SyncModel(client, c.read<AuthModel>(), c.read<PondModel>(), c.read<HistoryModel>(), prefs),
      ),
    ],
    child: AquoraApp(prefs: prefs),
  );
}

class AquoraApp extends StatelessWidget {
  const AquoraApp({super.key, required this.prefs});

  final SharedPreferences prefs;

  @override
  Widget build(BuildContext context) => MaterialApp(
        title: appName,
        debugShowCheckedModeBanner: false,
        theme: buildTheme(),
        // Chữ có sẵn của Flutter (hộp chọn giờ, nút quay lại, chọn/chép chữ…) hiện tiếng Việt thay vì tiếng Anh.
        locale: const Locale('vi'),
        supportedLocales: const [Locale('vi'), Locale('en')],
        localizationsDelegates: GlobalMaterialLocalizations.delegates,
        // Giữ cỡ chữ hệ thống trong khoảng an toàn để bố cục không vỡ khi người dùng phóng chữ quá lớn.
        builder: (context, child) {
          final largeText = context.select<SettingsModel, bool>((m) => m.largeText);
          final system = MediaQuery.textScalerOf(context).clamp(minScaleFactor: 0.9, maxScaleFactor: 1.3);
          return MediaQuery(
            data: MediaQuery.of(context).copyWith(
              textScaler: largeText ? TextScaler.linear((system.scale(1) * 1.15).clamp(1.0, 1.5)) : system,
            ),
            child: child!,
          );
        },
        home: AppRoot(prefs: prefs),
      );
}
