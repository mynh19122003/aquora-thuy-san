import 'dart:async';
import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../data/api_client.dart';
import '../data/feeding.dart';
import '../data/models.dart';
import 'token_vault.dart';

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
    // Đang báo "chưa kết nối" mà một yêu cầu khác (đăng nhập, đồng bộ…) vừa tới được máy chủ: tự tải lại, ẩn báo.
    _api.onReachable = () {
      if (offline && !loading) load();
    };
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
  static const home = 0, water = 1, diagnose = 2, library = 3, account = 4, shop = 5;

  int index = home;
  bool _showRoot = false;
  bool get showRoot => _showRoot;

  /// Trang chủ bấm "Nói triệu chứng": mở tab Chẩn đoán và bật micro ngay.
  bool listenOnOpen = false;

  void openDiagnoseByVoice() {
    listenOnOpen = true;
    go(diagnose);
  }

  /// Lối tắt mở thẳng màn gốc. Thanh chức năng có thể giữ màn đang mở trong tab đích.
  void go(int i, {bool showRoot = true}) {
    if (i == index && !showRoot) return;
    index = i;
    _showRoot = showRoot;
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

  Future<void> clearLocal() async {
    name = phone = address = region = '';
    await Future.wait([
      for (final field in ['name', 'phone', 'address', 'region']) _prefs.remove('profile.$field'),
    ]);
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

  static const _key = 'history', _deletedKey = 'history.deleted';
  static const _max = 100;

  final SharedPreferences _prefs;
  final List<HistoryEntry> entries = [];

  /// Mã các mục đã xoá, để khi đồng bộ máy khác không đưa chúng quay lại.
  late final Set<String> deletedIds = {...?_prefs.getStringList(_deletedKey)};

  void add(HistoryKind kind, Map<String, dynamic> raw) {
    entries.insert(0, HistoryEntry(kind: kind, createdAt: DateTime.now(), raw: raw));
    if (entries.length > _max) entries.removeRange(_max, entries.length);
    _save();
  }

  void clear() {
    deletedIds.addAll(entries.map((e) => e.id));
    entries.clear();
    _save();
  }

  /// Xoá lịch sử trên máy (khi một tài khoản khác đăng nhập trên máy này), không ghi dấu xoá.
  Future<void> clearLocal() async {
    entries.clear();
    deletedIds.clear();
    await Future.wait([_prefs.remove(_key), _prefs.remove(_deletedKey)]);
    notifyListeners();
  }

  /// Dữ liệu gửi lên máy chủ khi đồng bộ.
  Map<String, dynamic> syncJson() =>
      {'history': entries.map((e) => e.toJson()).toList(), 'historyDeleted': deletedIds.toList()};

  /// Nhận bản đã gộp từ máy chủ.
  void applySync(List<dynamic> history, List<dynamic> deleted) {
    entries
      ..clear()
      ..addAll(history.whereType<Map>().map((e) => HistoryEntry.fromJson(e.cast<String, dynamic>())));
    deletedIds
      ..clear()
      ..addAll(deleted.map((e) => '$e'));
    _save();
  }

  void _save() {
    _prefs.setString(_key, jsonEncode(entries.map((e) => e.toJson()).toList()));
    _prefs.setStringList(_deletedKey, deletedIds.toList());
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
  /// [vault]: kho bảo mật giữ mã phiên, [token] là mã đã đọc sẵn từ kho khi mở app (xem loadToken). Không truyền
  /// [vault] (test) thì mã phiên lưu trong SharedPreferences như cũ.
  AuthModel(this._prefs, this._api, {TokenVault? vault, String? token, this.onAccountDeleted}) : _vault = vault {
    token = vault != null ? token : _prefs.getString(_tokenKey);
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
  final TokenVault? _vault;
  final Future<void> Function()? onAccountDeleted;
  AppUser? user;

  Future<void> _storeToken(String? token) async {
    if (_vault != null) {
      token == null ? await _vault.delete() : await _vault.write(token);
      await _prefs.remove(_tokenKey);
    } else {
      token == null ? await _prefs.remove(_tokenKey) : await _prefs.setString(_tokenKey, token);
    }
  }

  bool get loggedIn => user != null;

  Future<void> login(String phone, String password) async => _save(await _api.login(phone: phone, password: password));

  Future<void> register(String phone, String password, {required String otp, String name = ''}) async =>
      _save(await _api.register(phone: phone, password: password, otp: otp, name: name));

  /// Quên mật khẩu: đặt mật khẩu mới bằng mã OTP rồi đăng nhập luôn.
  Future<void> resetPassword(String phone, String otp, String password) async =>
      _save(await _api.resetPassword(phone: phone, otp: otp, password: password));

  Future<void> changePassword(String current, String next) async =>
      _save(await _api.changePassword(current: current, password: next));

  bool get canUseGuestPonds =>
      !loggedIn && !_prefs.containsKey(SyncModel.ownerKey) && !_prefs.containsKey(SyncModel._atKey);

  String get _chatConsentKey => 'chat.consent.v1.${user?.id ?? 'guest'}';
  bool get chatConsent => _prefs.getBool(_chatConsentKey) ?? false;
  Future<void> acceptChatConsent() async {
    await _prefs.setBool(_chatConsentKey, true);
  }

  bool savingChatMemory = false;

  Future<void> setChatMemory(bool enabled) async {
    if (!loggedIn || savingChatMemory) return;
    final token = _api.token;
    savingChatMemory = true;
    notifyListeners();
    try {
      final updated = await _api.setChatMemory(enabled);
      if (token != _api.token) return;
      user = updated;
      await _prefs.setString(_userKey, jsonEncode(updated.toJson()));
    } on ApiException catch (e) {
      if (token == _api.token && e.expired) await expire();
      rethrow;
    } finally {
      savingChatMemory = false;
      notifyListeners();
    }
  }

  /// Xoá tài khoản trên máy chủ rồi xoá phiên và dữ liệu trên máy này.
  Future<void> deleteAccount(String password) async {
    final owner = user?.id;
    await _api.deleteAccount(password);
    // Giữ dấu chủ cũ cho tới khi dọn xong, kể cả nếu app đóng giữa chừng.
    if (owner != null && !_prefs.containsKey(SyncModel.ownerKey)) {
      await _prefs.setString(SyncModel.ownerKey, owner);
    }
    await expire();
    if (onAccountDeleted != null) {
      await onAccountDeleted!();
      await _prefs.remove(SyncModel._atKey);
      await _prefs.remove(SyncModel.ownerKey);
    }
  }

  Future<void> logout() async {
    await _api.logout();
    _api.token = null;
    user = null;
    await _storeToken(null);
    await _prefs.remove(_userKey);
    notifyListeners();
  }

  /// Máy chủ báo phiên hết hạn: xoá phiên trên máy để người dùng đăng nhập lại.
  Future<void> expire() async {
    _api.token = null;
    user = null;
    await _storeToken(null);
    await _prefs.remove(_userKey);
    notifyListeners();
  }

  Future<void> _save(({String token, AppUser user}) s) async {
    _api.token = s.token;
    user = s.user;
    await _storeToken(s.token);
    await _prefs.setString(_userKey, jsonEncode(s.user.toJson()));
    notifyListeners();
  }
}

/// Ao nuôi và nhật ký cho ăn, lưu trên máy (dùng được khi không có mạng ở ao).
class PondModel extends ChangeNotifier {
  PondModel(this._prefs) {
    try {
      final raw = jsonDecode(_prefs.getString(_key) ?? '[]') as List;
      _all.addAll(raw.whereType<Map>().map((e) => Pond.fromJson(e.cast<String, dynamic>())));
    } catch (_) {}
  }

  static const _key = 'ponds';

  /// Mỗi ao giữ tối đa chừng này lần ghi (khoảng 2 vụ nuôi, mỗi ngày vài lần).
  static const maxFeeds = 1000;

  final SharedPreferences _prefs;

  /// Gồm cả ao đã xoá (giữ dấu xoá cho việc đồng bộ); màn hình chỉ dùng [ponds].
  final List<Pond> _all = [];

  List<Pond> get ponds => _all.where((p) => !p.deleted).toList();

  Pond? byId(String id) => _all.where((p) => p.id == id && !p.deleted).firstOrNull;

  String newId() => DateTime.now().microsecondsSinceEpoch.toRadixString(36);

  void add(Pond pond) {
    _all.insert(0, pond);
    _save();
  }

  /// Sửa ao: [edit] thay đổi trực tiếp đối tượng, sau đó lưu.
  void update(String id, void Function(Pond p) edit) {
    final p = byId(id);
    if (p == null) return;
    edit(p);
    p.updatedAt = DateTime.now();
    _save();
  }

  /// Xoá ao: giữ "dấu xoá" (không còn dữ liệu nuôi) để khi đồng bộ, máy khác cũng xoá theo.
  void remove(String id) {
    update(id, (p) {
      p.deleted = true;
      p.feeds.clear();
    });
  }

  /// Dữ liệu gửi lên máy chủ khi đồng bộ (gồm cả dấu xoá).
  Map<String, dynamic> syncJson() => {'ponds': _all.map((p) => p.toJson()).toList()};

  /// Nhận bản đã gộp từ máy chủ.
  void applySync(List<dynamic> ponds) {
    _all
      ..clear()
      ..addAll(ponds.whereType<Map>().map((e) => Pond.fromJson(e.cast<String, dynamic>())));
    _save();
  }

  /// Xoá toàn bộ dữ liệu ao trên máy (khi một tài khoản khác đăng nhập trên máy này).
  Future<void> clearLocal() async {
    _all.clear();
    await _prefs.remove(_key);
    notifyListeners();
  }

  void addFeed(String id, double kg, {DateTime? date, String note = ''}) => update(id, (p) {
        p.feeds.insert(0, FeedLog(date: date ?? DateTime.now(), kg: kg, note: note.trim()));
        p.feeds.sort((a, b) => b.date.compareTo(a.date));
        if (p.feeds.length > maxFeeds) p.feeds.removeRange(maxFeeds, p.feeds.length);
      });

  /// Cân mẫu: cập nhật cỡ con, tỉ lệ sống và ghi vào nhật ký cân (giữ 60 lần gần nhất).
  void weigh(String id, double weight, double survival, {DateTime? date}) => update(id, (p) {
        final at = date ?? DateTime.now();
        p.avgWeight = weight;
        p.survival = survival.clamp(1, 100).toDouble();
        p.weighedAt = at;
        p.weights.insert(0, WeightLog(date: at, weight: weight, survival: p.survival));
        p.weights.sort((a, b) => b.date.compareTo(a.date));
        if (p.weights.length > 60) p.weights.removeRange(60, p.weights.length);
      });

  /// Lưu một lần đo nước vào ao (giữ 60 lần gần nhất).
  void addWater(String id, Map<String, double> values, {DateTime? date}) => update(id, (p) {
        p.water.insert(0, WaterLog(date: date ?? DateTime.now(), values: Map.of(values)));
        p.water.sort((a, b) => b.date.compareTo(a.date));
        if (p.water.length > 60) p.water.removeRange(60, p.water.length);
      });

  void removeFeed(String id, FeedLog log) => update(id, (p) {
        p.feeds.remove(log);
        p.removedFeedIds.add(log.id);
      });

  /// Ghi một khoản chi (giữ 500 khoản gần nhất, như máy chủ).
  void addCost(String id, String kind, double amount, {DateTime? date, String note = ''}) => update(id, (p) {
        p.costs.insert(0, CostLog(date: date ?? DateTime.now(), kind: kind, amount: amount, note: note.trim()));
        p.costs.sort((a, b) => b.date.compareTo(a.date));
        if (p.costs.length > 500) p.costs.removeRange(500, p.costs.length);
      });

  void removeCost(String id, CostLog c) => update(id, (p) {
        p.costs.remove(c);
        p.removedCostIds.add(c.id);
      });

  void _save() {
    _prefs.setString(_key, jsonEncode(_all.map((p) => p.toJson()).toList()));
    notifyListeners();
  }
}

/// Đồng bộ ao, nhật ký cho ăn và lịch sử với tài khoản, để đổi máy / mất máy không mất dữ liệu.
///
/// Chỉ chạy khi đã đăng nhập. Đồng bộ khi đăng nhập, khi mở app, và 3 giây sau mỗi thay đổi (gom nhiều thay đổi).
/// Máy gửi toàn bộ dữ liệu, máy chủ gộp với bản đã lưu và trả bản gộp (xem src/user-data.js ở máy chủ).
/// Máy đang giữ dữ liệu của tài khoản KHÁC (người khác từng đăng nhập trên máy này) thì xoá dữ liệu đó trên máy trước
/// khi đồng bộ, để không trộn dữ liệu hai người; dữ liệu đó vẫn còn trong tài khoản của họ.
class SyncModel extends ChangeNotifier {
  SyncModel(this._api, this._auth, this._ponds, this._history, this._prefs,
      {this.debounce = const Duration(seconds: 3)}) {
    lastSyncedAt = DateTime.tryParse(_prefs.getString(_atKey) ?? '');
    _auth.addListener(_onAuth);
    _ponds.addListener(_onLocalChange);
    _history.addListener(_onLocalChange);
    _wasSyncable = _syncable;
    if (_syncable) Future.microtask(syncNow);
  }

  static const _atKey = 'sync.at', _ownerKey = ownerKey;

  /// Tài khoản sở hữu dữ liệu trên máy: tài khoản khác đăng nhập thì xoá dữ liệu trên máy trước khi đồng bộ.
  static const ownerKey = 'sync.owner';

  final ApiClient _api;
  final AuthModel _auth;
  final PondModel _ponds;
  final HistoryModel _history;
  final SharedPreferences _prefs;
  final Duration debounce;

  bool syncing = false;
  String? error;
  DateTime? lastSyncedAt;

  bool _applying = false, _again = false, _wasSyncable = false;
  Timer? _timer;

  /// Đã đăng nhập và không còn dùng mật khẩu tạm.
  bool get _syncable => _auth.user != null && !_auth.user!.mustChangePassword;

  void _onAuth() {
    final now = _syncable;
    if (now && !_wasSyncable) syncNow(); // vừa đăng nhập, hoặc vừa đổi xong mật khẩu tạm
    if (!_auth.loggedIn) {
      _timer?.cancel();
      error = null;
      notifyListeners();
    }
    _wasSyncable = now;
  }

  void _onLocalChange() {
    if (_applying || !_auth.loggedIn) return;
    _timer?.cancel();
    _timer = Timer(debounce, syncNow);
  }

  Future<void> syncNow() async {
    final user = _auth.user;
    if (user == null || user.mustChangePassword) return;
    if (syncing) {
      _again = true; // có thay đổi trong lúc đang đồng bộ: đồng bộ thêm một lần khi xong
      return;
    }
    _timer?.cancel();
    syncing = true;
    error = null;
    notifyListeners();
    try {
      final owner = _prefs.getString(_ownerKey);
      // Bản cũ từng bỏ mã chủ sau khi xoá tài khoản nhưng vẫn giữ ngày đồng bộ và dữ liệu.
      if (owner != user.id && (owner != null || _prefs.containsKey(_atKey))) {
        _applying = true;
        await Future.wait([_ponds.clearLocal(), _history.clearLocal()]);
        _applying = false;
      }
      if (_auth.user?.id != user.id) return;
      final merged = await _api.sync({..._ponds.syncJson(), ..._history.syncJson()});
      if (_auth.user?.id != user.id) return; // đã đăng xuất / đổi tài khoản trong lúc chờ
      _applying = true;
      _ponds.applySync(merged['ponds'] is List ? merged['ponds'] as List : const []);
      _history.applySync(
        merged['history'] is List ? merged['history'] as List : const [],
        merged['historyDeleted'] is List ? merged['historyDeleted'] as List : const [],
      );
      _applying = false;
      lastSyncedAt = DateTime.now();
      await _prefs.setString(_atKey, lastSyncedAt!.toIso8601String());
      await _prefs.setString(_ownerKey, user.id);
    } on ApiException catch (e) {
      error = e.message;
      if (e.expired && _auth.user?.id == user.id) {
        error = null;
        await _auth.expire(); // phiên không còn hợp lệ: đăng xuất để người dùng đăng nhập lại
      }
    } finally {
      _applying = false;
      syncing = false;
      notifyListeners();
    }
    if (_again) {
      _again = false;
      await syncNow();
    }
  }

  @override
  void dispose() {
    _timer?.cancel();
    _auth.removeListener(_onAuth);
    _ponds.removeListener(_onLocalChange);
    _history.removeListener(_onLocalChange);
    super.dispose();
  }
}
