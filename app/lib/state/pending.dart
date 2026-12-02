import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path_provider/path_provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import 'app_state.dart';

/// Một ca chẩn đoán chưa gửi được (mất mạng ở ao). Ảnh lưu thành file trong thư mục của app.
class PendingCase {
  PendingCase({required this.ref, required this.createdAt, required this.fields, required this.files, this.error});

  /// Mã yêu cầu gửi lên máy chủ: gửi lặp (lần trước máy chủ đã nhận nhưng mạng rớt) thì máy chủ trả lại ca cũ.
  final String ref;
  final DateTime createdAt;
  final Map<String, String> fields;
  final List<String> files;

  /// Máy chủ từ chối (lỗi dữ liệu, không phải mất mạng): giữ lại để người dùng xem và xoá.
  String? error;

  bool get hasAiConsent => fields['aiConsent'] == '1';

  String get title =>
      fields['description']?.trim().isNotEmpty == true ? fields['description']!.trim() : 'Ca có ${files.length} ảnh';

  Map<String, dynamic> toJson() =>
      {'ref': ref, 'createdAt': createdAt.toIso8601String(), 'fields': fields, 'files': files, 'error': error};

  factory PendingCase.fromJson(Map<String, dynamic> j) => PendingCase(
        ref: '${j['ref']}',
        createdAt: DateTime.tryParse('${j['createdAt']}') ?? DateTime.now(),
        fields: (j['fields'] as Map? ?? const {}).map((k, v) => MapEntry('$k', '$v')),
        files: [for (final f in (j['files'] as List? ?? const [])) '$f'],
        error: j['error'] as String?,
      );
}

/// Hàng chờ ca chẩn đoán khi mất mạng: lưu trên máy, tự gửi lại mỗi phút và mỗi lần mở app; gửi được thì đưa kết quả
/// vào Lịch sử. Thứ tự gửi giữ đúng thứ tự tạo.
class PendingModel extends ChangeNotifier {
  PendingModel(this._api, this._history,
      {Future<Directory> Function()? directory, this.retryEvery = const Duration(minutes: 1)})
      : _directory = directory ?? _defaultDir;

  static Future<Directory> _defaultDir() async =>
      Directory('${(await getApplicationSupportDirectory()).path}${Platform.pathSeparator}pending_cases');

  final ApiClient _api;
  final HistoryModel _history;
  final Future<Directory> Function() _directory;
  final Duration retryEvery;

  final List<PendingCase> items = [];

  /// Số ca đã gửi được từ hàng chờ mà người dùng chưa xem (hiện thông báo ở màn Chẩn đoán).
  int sentUnseen = 0;
  bool sending = false;
  Directory? _dir;
  Timer? _timer;
  Future<void> _writes = Future.value();

  Future<Directory> get _folder async => _dir ??= await (await _directory()).create(recursive: true);
  Future<File> get _index async => File('${(await _folder).path}${Platform.pathSeparator}queue.json');

  /// Đọc hàng chờ đã lưu và thử gửi ngay.
  Future<void> init() async {
    try {
      final f = await _index;
      if (await f.exists()) {
        final raw = jsonDecode(await f.readAsString()) as List;
        items.addAll(raw.whereType<Map>().map((e) => PendingCase.fromJson(e.cast<String, dynamic>())));
      }
    } catch (_) {}
    notifyListeners();
    _schedule();
    await trySend();
  }

  Future<void> enqueue(Map<String, String> fields, List<PickedImage> images) async {
    final ref = fields['clientRef']!;
    final dir = await _folder;
    final files = <String>[];
    for (final (i, img) in images.indexed) {
      final name = '$ref-$i.jpg';
      await File('${dir.path}${Platform.pathSeparator}$name').writeAsBytes(img.bytes, flush: true);
      files.add(name);
    }
    items.add(PendingCase(ref: ref, createdAt: DateTime.now(), fields: {...fields, 'aiConsent': '1'}, files: files));
    await _save();
    _schedule();
  }

  /// Gửi lần lượt các ca chờ. Mất mạng thì dừng, chờ lần sau.
  Future<void> trySend() async {
    if (sending || !items.any((c) => c.error == null && c.hasAiConsent)) return;
    sending = true;
    notifyListeners();
    try {
      final dir = await _folder;
      for (final c in [...items]) {
        if (c.error != null || !c.hasAiConsent) continue;
        final images = [
          for (final f in c.files)
            if (File('${dir.path}${Platform.pathSeparator}$f') case final file when file.existsSync())
              PickedImage(await file.readAsBytes(), f),
        ];
        if (!items.contains(c)) continue;
        try {
          final res = await _api.diagnose(
            phone: c.fields['phone'] ?? '',
            name: c.fields['name'] ?? '',
            species: c.fields['species'] ?? '',
            description: c.fields['description'] ?? '',
            pondInfo: c.fields['pondInfo'] ?? '',
            region: c.fields['region'] ?? '',
            speciesOther: c.fields['speciesOther'] ?? '',
            images: images,
            clientRef: c.ref,
            trainConsent: c.fields['trainConsent'] == '1',
          );
          if (!items.contains(c)) continue;
          _history.add(HistoryKind.disease, res.raw);
          await _drop(c);
          sentUnseen++;
        } on ApiException catch (e) {
          if (!items.contains(c)) continue;
          if (e.network) break; // vẫn mất mạng: thử lại sau
          c.error = e.message;
          await _save();
        }
      }
    } finally {
      sending = false;
      _schedule();
      notifyListeners();
    }
  }

  Future<void> approveAiSharing(PendingCase c) async {
    if (!items.contains(c)) return;
    c.fields['aiConsent'] = '1';
    await _save();
    await trySend();
  }

  Future<void> remove(PendingCase c) async {
    await _drop(c);
    notifyListeners();
  }

  Future<void> clearLocal() async {
    final files = items.expand((c) => c.files).toList();
    items.clear();
    sentUnseen = 0;
    _schedule();
    await _deleteFiles(files);
    await _save();
  }

  void markSeen() {
    if (sentUnseen == 0) return;
    sentUnseen = 0;
    notifyListeners();
  }

  Future<void> _drop(PendingCase c) async {
    items.remove(c);
    await _deleteFiles(c.files);
    await _save();
  }

  Future<void> _deleteFiles(List<String> files) async {
    if (files.isEmpty) return;
    final dir = await _folder;
    for (final f in files) {
      try {
        await File('${dir.path}${Platform.pathSeparator}$f').delete();
      } catch (_) {}
    }
  }

  Future<void> _save() {
    _writes = _writes.catchError((Object _) {}).then((_) async {
      await (await _index).writeAsString(jsonEncode(items.map((c) => c.toJson()).toList()), flush: true);
      notifyListeners();
    });
    return _writes;
  }

  /// Thử lại định kỳ khi còn ca chờ gửi.
  void _schedule() {
    final waiting = items.any((c) => c.error == null && c.hasAiConsent);
    if (!waiting) {
      _timer?.cancel();
      _timer = null;
    } else {
      _timer ??= Timer.periodic(retryEvery, (_) => trySend());
    }
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }
}
