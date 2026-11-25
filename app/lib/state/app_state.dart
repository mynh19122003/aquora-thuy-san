import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../data/api_client.dart';
import '../data/feeding.dart';
import '../data/models.dart';

/// Danh mục (bệnh, loài, dinh dưỡng, bộ ảnh…) tải từ máy chủ. Bản tải được gần nhất lưu trên máy: mở app khi mạng
/// yếu hoặc máy chủ tạm lỗi vẫn dùng được thư viện bệnh, bảng khẩu phần, cẩm nang; có mạng lại thì tự cập nhật.
class CatalogModel extends ChangeNotifier {
  CatalogModel(this._api, {SharedPreferences? prefs}) : _prefs = prefs {
    final raw = prefs?.getString(_cacheKey);
    if (raw != null) {
      try {
        catalog = Catalog.fromJson((jsonDecode(raw) as Map).cast<String, dynamic>());
        savedAt = DateTime.tryParse(prefs?.getString(_cacheAtKey) ?? '');
        offline = true; // chưa xác nhận với máy chủ; load() sẽ cập nhật
      } catch (_) {}
    }
  }

  static const _cacheKey = 'catalog.cache', _cacheAtKey = 'catalog.cachedAt';

  final ApiClient _api;
  final SharedPreferences? _prefs;
  Catalog? catalog;
  String? error;
  bool loading = false;

  /// Đang hiện dữ liệu lưu trên máy (chưa tải được bản mới từ máy chủ).
  bool offline = false;
  DateTime? savedAt;

  Future<void> load() async {
    loading = true;
    error = null;
    notifyListeners();
    try {
      final json = await _api.fetchCatalogJson();
      catalog = Catalog.fromJson(json);
      offline = false;
      savedAt = DateTime.now();
      await _prefs?.setString(_cacheKey, jsonEncode(json));
      await _prefs?.setString(_cacheAtKey, savedAt!.toIso8601String());
    } on ApiException catch (e) {
      error = e.message;
      offline = catalog != null;
    }
    loading = false;
    notifyListeners();
  }
}

/// Tab đang mở của thanh điều hướng, để màn này chuyển sang màn khác (ví dụ "Gửi ảnh chẩn đoán").
class NavModel extends ChangeNotifier {
  static const home = 0, water = 1, diagnose = 2, library = 3, shop = 4;

  int index = home;

  /// Trang chủ bấm "Nói triệu chứng": mở tab Chẩn đoán và bật micro ngay.
  bool listenOnOpen = false;

  void openDiagnoseByVoice() {
    listenOnOpen = true;
    index = diagnose;
    notifyListeners();
  }

  void go(int i) {
    if (i == index) return;
    index = i;
    notifyListeners();
  }
}

class CartModel extends ChangeNotifier {
  CartModel(this._prefs) {
    final raw = _prefs.getString(_key);
    if (raw != null) {
      try {
        items.addAll((jsonDecode(raw) as Map).map((k, v) => MapEntry('$k', (v as num).toInt())));
      } catch (_) {}
    }
  }

  static const _key = 'cart';
  static const freeShipFrom = 1000000, shippingFee = 30000;

  final SharedPreferences _prefs;
  final Map<String, int> items = {};

  int get count => items.values.fold(0, (s, q) => s + q);
  int qtyOf(String id) => items[id] ?? 0;

  void add(String id, [int qty = 1]) => setQty(id, qtyOf(id) + qty);

  void setQty(String id, int qty) {
    if (qty <= 0) {
      items.remove(id);
    } else {
      items[id] = qty.clamp(1, 999).toInt();
    }
    _save();
  }

  void clear() {
    items.clear();
    _save();
  }

  void _save() {
    _prefs.setString(_key, jsonEncode(items));
    notifyListeners();
  }
}

/// Họ tên, số điện thoại, địa chỉ — nhớ lại để người nuôi không phải nhập mỗi lần.
class ProfileModel extends ChangeNotifier {
  ProfileModel(this._prefs)
      : name = _prefs.getString('profile.name') ?? '',
        phone = _prefs.getString('profile.phone') ?? '',
        address = _prefs.getString('profile.address') ?? '',
        region = _prefs.getString('profile.region') ?? '';

  final SharedPreferences _prefs;
  String name, phone, address;

  /// Vùng nuôi (tỉnh, huyện), gửi kèm chẩn đoán để chuyên gia và AI biết điều kiện địa phương.
  String region;

  void save({String? name, String? phone, String? address, String? region}) {
    if (name != null) _prefs.setString('profile.name', this.name = name.trim());
    if (phone != null) _prefs.setString('profile.phone', this.phone = phone.trim());
    if (address != null) _prefs.setString('profile.address', this.address = address.trim());
    if (region != null) _prefs.setString('profile.region', this.region = region.trim());
    notifyListeners();
  }
}

class HistoryModel extends ChangeNotifier {
  HistoryModel(this._prefs) {
    try {
      final raw = jsonDecode(_prefs.getString(_key) ?? '[]') as List;
      entries.addAll(raw.whereType<Map>().map((e) => HistoryEntry.fromJson(e.cast<String, dynamic>())));
    } catch (_) {}
  }

  static const _key = 'history';
  static const _max = 50;

  final SharedPreferences _prefs;
  final List<HistoryEntry> entries = [];

  void add(HistoryKind kind, Map<String, dynamic> raw) {
    entries.insert(0, HistoryEntry(kind: kind, createdAt: DateTime.now(), raw: raw));
    if (entries.length > _max) entries.removeRange(_max, entries.length);
    _save();
  }

  void clear() {
    entries.clear();
    _save();
  }

  void _save() {
    _prefs.setString(_key, jsonEncode(entries.map((e) => e.toJson()).toList()));
    notifyListeners();
  }
}

/// Cài đặt hiển thị của người dùng, lưu trên máy.
class SettingsModel extends ChangeNotifier {
  SettingsModel(this._prefs) : largeText = _prefs.getBool(_largeTextKey) ?? false;

  static const _largeTextKey = 'settings.largeText';

  final SharedPreferences _prefs;

  /// Chữ to, dễ đọc: nhân thêm 15% lên cỡ chữ hệ thống.
  bool largeText;

  void setLargeText(bool value) {
    if (value == largeText) return;
    largeText = value;
    _prefs.setBool(_largeTextKey, value);
    notifyListeners();
  }
}

/// Phiên đăng nhập, lưu trên máy để không phải đăng nhập lại.
class AuthModel extends ChangeNotifier {
  AuthModel(this._prefs, this._api) {
    final token = _prefs.getString(_tokenKey);
    final raw = _prefs.getString(_userKey);
    if (token != null && raw != null) {
      try {
        user = AppUser.fromJson((jsonDecode(raw) as Map).cast<String, dynamic>());
        _api.token = token;
      } catch (_) {}
    }
  }

  static const _tokenKey = 'auth.token', _userKey = 'auth.user';

  final SharedPreferences _prefs;
  final ApiClient _api;
  AppUser? user;

  bool get loggedIn => user != null;

  Future<void> login(String phone, String password) async => _save(await _api.login(phone: phone, password: password));

  Future<void> register(String phone, String password, {String name = ''}) async =>
      _save(await _api.register(phone: phone, password: password, name: name));

  Future<void> changePassword(String current, String next) async =>
      _save(await _api.changePassword(current: current, password: next));

  /// Xoá tài khoản trên máy chủ rồi xoá phiên trên máy.
  Future<void> deleteAccount(String password) async {
    await _api.deleteAccount(password);
    await expire();
  }

  Future<void> logout() async {
    await _api.logout();
    _api.token = null;
    user = null;
    await _prefs.remove(_tokenKey);
    await _prefs.remove(_userKey);
    notifyListeners();
  }

  /// Máy chủ báo phiên hết hạn: xoá phiên trên máy để người dùng đăng nhập lại.
  Future<void> expire() async {
    _api.token = null;
    user = null;
    await _prefs.remove(_tokenKey);
    await _prefs.remove(_userKey);
    notifyListeners();
  }

  Future<void> _save(({String token, AppUser user}) s) async {
    _api.token = s.token;
    user = s.user;
    await _prefs.setString(_tokenKey, s.token);
    await _prefs.setString(_userKey, jsonEncode(s.user.toJson()));
    notifyListeners();
  }
}

/// Ao nuôi và nhật ký cho ăn, lưu trên máy (dùng được khi không có mạng ở ao).
class PondModel extends ChangeNotifier {
  PondModel(this._prefs) {
    try {
      final raw = jsonDecode(_prefs.getString(_key) ?? '[]') as List;
      ponds.addAll(raw.whereType<Map>().map((e) => Pond.fromJson(e.cast<String, dynamic>())));
    } catch (_) {}
  }

  static const _key = 'ponds';

  /// Mỗi ao giữ tối đa chừng này lần ghi (khoảng 2 vụ nuôi, mỗi ngày vài lần).
  static const maxFeeds = 1000;

  final SharedPreferences _prefs;
  final List<Pond> ponds = [];

  Pond? byId(String id) => ponds.where((p) => p.id == id).firstOrNull;

  String newId() => DateTime.now().microsecondsSinceEpoch.toRadixString(36);

  void add(Pond pond) {
    ponds.insert(0, pond);
    _save();
  }

  /// Sửa ao: [edit] thay đổi trực tiếp đối tượng, sau đó lưu.
  void update(String id, void Function(Pond p) edit) {
    final p = byId(id);
    if (p == null) return;
    edit(p);
    _save();
  }

  void remove(String id) {
    ponds.removeWhere((p) => p.id == id);
    _save();
  }

  void addFeed(String id, double kg, {DateTime? date, String note = ''}) => update(id, (p) {
        p.feeds.insert(0, FeedLog(date: date ?? DateTime.now(), kg: kg, note: note.trim()));
        p.feeds.sort((a, b) => b.date.compareTo(a.date));
        if (p.feeds.length > maxFeeds) p.feeds.removeRange(maxFeeds, p.feeds.length);
      });

  void removeFeed(String id, FeedLog log) => update(id, (p) => p.feeds.remove(log));

  void _save() {
    _prefs.setString(_key, jsonEncode(ponds.map((p) => p.toJson()).toList()));
    notifyListeners();
  }
}
