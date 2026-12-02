import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:timezone/data/latest.dart' as tzdata;
import 'package:timezone/timezone.dart' as tz;

import '../config.dart';

/// Giờ trong ngày (giờ Việt Nam).
class ClockTime {
  const ClockTime(this.hour, this.minute);

  final int hour, minute;

  String get label => '${hour.toString().padLeft(2, '0')}:${minute.toString().padLeft(2, '0')}';

  int get minutes => hour * 60 + minute;

  static ClockTime? parse(String s) {
    final m = RegExp(r'^(\d{1,2}):(\d{2})$').firstMatch(s);
    if (m == null) return null;
    final h = int.parse(m[1]!), min = int.parse(m[2]!);
    return h < 24 && min < 60 ? ClockTime(h, min) : null;
  }

  @override
  bool operator ==(Object other) => other is ClockTime && other.minutes == minutes;

  @override
  int get hashCode => minutes;
}

/// Lên lịch thông báo trên máy. Tách riêng để test không cần thông báo thật.
abstract class ReminderScheduler {
  /// Máy này có hỗ trợ thông báo lặp lại không (Android, iOS; Windows chỉ hẹn được một lần nên không dùng).
  bool get supported;
  Future<bool> hasPermission();
  Future<bool> requestPermission();
  Future<void> cancelAll();
  Future<void> daily(int id, String title, String body, ClockTime at);

  /// [weekday]: 1 = thứ Hai … 7 = Chủ nhật.
  Future<void> weekly(int id, String title, String body, int weekday, ClockTime at);
}

abstract class DemoOtpNotifier {
  Future<void> showDemoOtp(String code);
}

/// Lên lịch bằng flutter_local_notifications, theo giờ Việt Nam (Asia/Ho_Chi_Minh).
class LocalNotificationScheduler implements ReminderScheduler, DemoOtpNotifier {
  final _plugin = FlutterLocalNotificationsPlugin();
  bool _ready = false;

  @override
  bool get supported => !kIsWeb && (Platform.isAndroid || Platform.isIOS);

  static const _details = NotificationDetails(
    android: AndroidNotificationDetails('nhac-viec', 'Nhắc việc',
        channelDescription: 'Nhắc giờ cho ăn, đo nước, cân mẫu', importance: Importance.high, priority: Priority.high),
    iOS: DarwinNotificationDetails(),
  );

  Future<void> _init() async {
    if (_ready) return;
    tzdata.initializeTimeZones();
    tz.setLocalLocation(tz.getLocation('Asia/Ho_Chi_Minh'));
    await _plugin.initialize(
      settings: const InitializationSettings(
        android: AndroidInitializationSettings('@mipmap/ic_launcher'),
        iOS: DarwinInitializationSettings(
            requestAlertPermission: false, requestBadgePermission: false, requestSoundPermission: false),
      ),
    );
    _ready = true;
  }

  @override
  Future<bool> hasPermission() async {
    if (!supported) return false;
    await _init();
    if (Platform.isAndroid) {
      return await _plugin
              .resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()
              ?.areNotificationsEnabled() ??
          false;
    }
    final permissions =
        await _plugin.resolvePlatformSpecificImplementation<IOSFlutterLocalNotificationsPlugin>()?.checkPermissions();
    return permissions?.isEnabled ?? false;
  }

  @override
  Future<bool> requestPermission() async {
    if (!supported) return false;
    await _init();
    if (Platform.isAndroid) {
      return await _plugin
              .resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()
              ?.requestNotificationsPermission() ??
          false;
    }
    return await _plugin
            .resolvePlatformSpecificImplementation<IOSFlutterLocalNotificationsPlugin>()
            ?.requestPermissions(alert: true, sound: true) ??
        false;
  }

  @override
  Future<void> showDemoOtp(String code) async {
    if (!supported || !(await hasPermission() || await requestPermission())) return;
    await _plugin.show(
      id: 1,
      title: appName,
      body: 'Mã xác minh của bạn là $code (thử nghiệm, dùng trong 5 phút).',
      notificationDetails: const NotificationDetails(
        android: AndroidNotificationDetails('ma-xac-minh', 'Mã xác minh',
            importance: Importance.high, priority: Priority.high, visibility: NotificationVisibility.private),
        iOS: DarwinNotificationDetails(),
      ),
    );
  }

  @override
  Future<void> cancelAll() async {
    if (!supported) return;
    await _init();
    await _plugin.cancelAll();
  }

  tz.TZDateTime _next(ClockTime at, {int? weekday}) {
    final now = tz.TZDateTime.now(tz.local);
    var t = tz.TZDateTime(tz.local, now.year, now.month, now.day, at.hour, at.minute);
    while (!t.isAfter(now) || (weekday != null && t.weekday != weekday)) {
      t = t.add(const Duration(days: 1));
    }
    return t;
  }

  @override
  Future<void> daily(int id, String title, String body, ClockTime at) async {
    await _init();
    await _plugin.zonedSchedule(
      id: id,
      title: title,
      body: body,
      scheduledDate: _next(at),
      notificationDetails: _details,
      // Không cần đúng từng giây: không phải xin quyền "báo thức chính xác" (Google Play kiểm duyệt chặt).
      androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
      matchDateTimeComponents: DateTimeComponents.time,
    );
  }

  @override
  Future<void> weekly(int id, String title, String body, int weekday, ClockTime at) async {
    await _init();
    await _plugin.zonedSchedule(
      id: id,
      title: title,
      body: body,
      scheduledDate: _next(at, weekday: weekday),
      notificationDetails: _details,
      androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
      matchDateTimeComponents: DateTimeComponents.dayOfWeekAndTime,
    );
  }
}

/// Cài đặt nhắc việc, lưu trên máy: giờ cho ăn (nhiều cữ), đo nước mỗi ngày, cân mẫu mỗi tuần.
class ReminderModel extends ChangeNotifier {
  ReminderModel(this._prefs, this.scheduler) {
    try {
      final j = jsonDecode(_prefs.getString(_key) ?? '{}') as Map<String, dynamic>;
      feedOn = j['feedOn'] == true;
      feedTimes = [
        for (final s in (j['feedTimes'] as List? ?? const []))
          if (ClockTime.parse('$s') case final t?) t
      ];
      waterOn = j['waterOn'] == true;
      waterTime = ClockTime.parse('${j['waterTime']}') ?? waterTime;
      weighOn = j['weighOn'] == true;
      weighDay = (j['weighDay'] as num?)?.toInt().clamp(1, 7) ?? weighDay;
      weighTime = ClockTime.parse('${j['weighTime']}') ?? weighTime;
    } catch (_) {}
    if (feedTimes.isEmpty) feedTimes = [...defaultFeedTimes];
  }

  static const _key = 'reminders';
  static const maxFeedTimes = 6;
  static const defaultFeedTimes = [ClockTime(6, 30), ClockTime(10, 30), ClockTime(14, 30), ClockTime(18, 30)];
  static const weekdays = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];

  final SharedPreferences _prefs;
  final ReminderScheduler scheduler;

  bool feedOn = false, waterOn = false, weighOn = false;
  List<ClockTime> feedTimes = [];
  ClockTime waterTime = const ClockTime(6, 0);
  int weighDay = 7;
  ClockTime weighTime = const ClockTime(7, 0);

  /// Người dùng chưa cho phép thông báo (lần bật nhắc việc gần nhất).
  bool permissionDenied = false;

  bool get anyOn => feedOn || waterOn || weighOn;

  void update(void Function(ReminderModel m) edit, {bool askPermission = false}) {
    edit(this);
    feedTimes = ({...feedTimes}.toList()..sort((a, b) => a.minutes.compareTo(b.minutes))).take(maxFeedTimes).toList();
    _prefs.setString(
        _key,
        jsonEncode({
          'feedOn': feedOn,
          'feedTimes': feedTimes.map((t) => t.label).toList(),
          'waterOn': waterOn,
          'waterTime': waterTime.label,
          'weighOn': weighOn,
          'weighDay': weighDay,
          'weighTime': weighTime.label,
        }));
    notifyListeners();
    apply(askPermission: askPermission);
  }

  /// Đặt lại lịch nhắc. Chỉ hiện hộp xin quyền khi người dùng chủ động yêu cầu.
  Future<void> apply({bool askPermission = false}) async {
    if (!scheduler.supported) return;
    await scheduler.cancelAll();
    if (!anyOn) return;
    final granted = askPermission ? await scheduler.requestPermission() : await scheduler.hasPermission();
    if (permissionDenied != !granted) {
      permissionDenied = !granted;
      notifyListeners();
    }
    if (!granted) return;
    if (feedOn) {
      for (final (i, t) in feedTimes.indexed) {
        await scheduler.daily(
            100 + i, 'Đến giờ cho ăn (cữ ${i + 1})', 'Mở Tôm Cá Khoẻ để xem lượng ăn gợi ý và ghi vào nhật ký ao.', t);
      }
    }
    if (waterOn) {
      await scheduler.daily(200, 'Đo nước ao', 'Đo pH, oxy, nhiệt độ… rồi lưu vào ao để theo dõi.', waterTime);
    }
    if (weighOn) {
      await scheduler.weekly(
          300, 'Cân mẫu tôm, cá', 'Cân 30–50 con để app tính lại lượng ăn theo cỡ mới.', weighDay, weighTime);
    }
  }
}
