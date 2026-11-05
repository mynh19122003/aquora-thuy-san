import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../data/api_client.dart';
import '../data/models.dart';

class CatalogModel extends ChangeNotifier {
  CatalogModel(this._api);

  final ApiClient _api;
  Catalog? catalog;
  String? error;
  bool loading = false;

  Future<void> load() async {
    loading = true;
    error = null;
    notifyListeners();
    try {
      catalog = await _api.fetchCatalog();
    } on ApiException catch (e) {
      error = e.message;
    }
    loading = false;
    notifyListeners();
  }
}

/// Tab đang mở của thanh điều hướng, để màn này chuyển sang màn khác (ví dụ "Gửi ảnh chẩn đoán").
class NavModel extends ChangeNotifier {
  static const diagnose = 0, water = 1, library = 2, shop = 3, cart = 4;

  int index = diagnose;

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
        address = _prefs.getString('profile.address') ?? '';

  final SharedPreferences _prefs;
  String name, phone, address;

  void save({String? name, String? phone, String? address}) {
    if (name != null) _prefs.setString('profile.name', this.name = name.trim());
    if (phone != null) _prefs.setString('profile.phone', this.phone = phone.trim());
    if (address != null) _prefs.setString('profile.address', this.address = address.trim());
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
