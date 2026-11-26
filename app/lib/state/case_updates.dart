import 'dart:async';

import 'package:flutter/widgets.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import 'app_state.dart';

/// Tin mới từ chuyên gia: ca có lời nhắn hoặc kết quả xét nghiệm SAU lần cuối người nuôi mở "Ảnh của tôi".
///
/// Chưa có thông báo đẩy (cần Firebase), nên app tự hỏi máy chủ khi mở app, khi quay lại app, và 5 phút một lần
/// lúc đang mở; có tin mới thì hiện dấu ở Trang chủ và Tài khoản.
class CaseUpdatesModel extends ChangeNotifier with WidgetsBindingObserver {
  CaseUpdatesModel(this._api, this._auth, this._prefs, {this.every = const Duration(minutes: 5)}) {
    _auth.addListener(_onAuth);
    WidgetsBinding.instance.addObserver(this);
    _onAuth();
  }

  final ApiClient _api;
  final AuthModel _auth;
  final SharedPreferences _prefs;
  final Duration every;
  Timer? _timer;
  bool _loading = false;

  /// Các ca có tin mới, mới nhất trước.
  List<MyCase> updates = const [];
  int get count => updates.length;
  Set<String> get ids => {for (final c in updates) c.id};

  String get _seenKey => 'cases.seenAt.${_auth.user?.id ?? ''}';

  /// Lần cuối có tin từ chuyên gia cho ca này (lời nhắn hoặc kết quả xét nghiệm).
  static DateTime? newsAt(MyCase c) {
    final times = [c.replyAt, c.lab?.at].whereType<DateTime>().toList()..sort();
    return times.lastOrNull;
  }

  void _onAuth() {
    _timer?.cancel();
    if (!_auth.loggedIn || (_auth.user?.mustChangePassword ?? false)) {
      if (updates.isNotEmpty) {
        updates = const [];
        notifyListeners();
      }
      return;
    }
    refresh();
    _timer = Timer.periodic(every, (_) => refresh());
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed && _auth.loggedIn) refresh();
  }

  Future<void> refresh() async {
    if (_loading || !_auth.loggedIn) return;
    _loading = true;
    try {
      final cases = await _api.myCases();
      final seen = DateTime.tryParse(_prefs.getString(_seenKey) ?? '');
      final next = cases.where((c) {
        final at = newsAt(c);
        return at != null && (seen == null || at.isAfter(seen));
      }).toList()
        ..sort((a, b) => newsAt(b)!.compareTo(newsAt(a)!));
      if (next.length != updates.length || !next.every((c) => ids.contains(c.id))) {
        updates = next;
        notifyListeners();
      }
    } on ApiException catch (e) {
      // Mất mạng: giữ nguyên, lần sau hỏi lại. Phiên không còn hợp lệ: đăng xuất trên máy.
      if (e.expired) await _auth.expire();
    } finally {
      _loading = false;
    }
  }

  /// Người nuôi đã mở "Ảnh của tôi": đánh dấu đã xem hết.
  Future<void> markSeen() async {
    await _prefs.setString(_seenKey, DateTime.now().toUtc().toIso8601String());
    if (updates.isNotEmpty) {
      updates = const [];
      notifyListeners();
    }
  }

  @override
  void dispose() {
    _timer?.cancel();
    _auth.removeListener(_onAuth);
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }
}
