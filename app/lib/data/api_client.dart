import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:http/http.dart' as http;
import 'package:http_parser/http_parser.dart';

import '../config.dart';
import 'models.dart';
import 'phone.dart';

const sessionExpired = ApiException('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.', expired: true);

class ApiException implements Exception {
  const ApiException(this.message, {this.network = false, this.expired = false});

  final String message;

  /// Máy chủ không nhận phiên đăng nhập (hết hạn, đã đăng xuất ở nơi khác, tài khoản đã xoá): đăng xuất trên máy.
  final bool expired;

  /// Lỗi do mất mạng / máy chủ không trả lời (khác lỗi dữ liệu): yêu cầu có thể lưu lại để gửi sau.
  final bool network;

  @override
  String toString() => message;
}

/// Ảnh người dùng chụp hoặc chọn, giữ dạng bytes để chạy giống nhau trên Android, iOS và Windows.
class PickedImage {
  const PickedImage(this.bytes, this.name);

  final Uint8List bytes;
  final String name;

  http.MultipartFile toMultipart({String field = 'image'}) {
    final ext = name.split('.').last.toLowerCase();
    final subtype = switch (ext) { 'png' => 'png', 'webp' => 'webp', 'gif' => 'gif', _ => 'jpeg' };
    return http.MultipartFile.fromBytes(field, bytes, filename: name, contentType: MediaType('image', subtype));
  }
}

/// Gọi API của máy chủ. App không giữ khoá AI — mọi phân tích đều chạy ở máy chủ.
class ApiClient {
  ApiClient({http.Client? client, this.baseUrl = apiBase}) : _http = client ?? http.Client();

  final http.Client _http;
  final String baseUrl;

  /// Gọi mỗi khi máy chủ trả lời (kể cả trả lỗi nghiệp vụ): báo mạng đã thông lại, để app tự tải lại dữ liệu.
  void Function()? onReachable;

  /// Mã phiên đăng nhập. Có thì gửi kèm mọi yêu cầu, để ảnh người dùng gửi được gắn với tài khoản.
  String? token;

  Map<String, String> get authHeaders => token == null ? const {} : {'authorization': 'Bearer $token'};

  Uri _uri(String path) => Uri.parse('$baseUrl$path');

  /// Địa chỉ đầy đủ của một ảnh trên máy chủ (ví dụ ảnh trong "Ảnh của tôi").
  String absoluteUrl(String path) => '$baseUrl$path';

  Future<Catalog> fetchCatalog() async => Catalog.fromJson(await fetchCatalogJson());

  /// Catalog dạng JSON gốc (để lưu lại trên máy, mở app khi mất mạng vẫn có dữ liệu).
  Future<Map<String, dynamic>> fetchCatalogJson() => _guard(() async {
        final res = await _http.get(_uri('/api/catalog')).timeout(const Duration(seconds: 20));
        return _decode(res);
      });

  Future<DiagnoseResponse> diagnose({
    required String phone,
    String name = '',
    String species = '',
    String description = '',
    String pondInfo = '',
    String region = '',
    String speciesOther = '',
    PickedImage? image,
    List<PickedImage> images = const [],
    String clientRef = '',
    bool trainConsent = false,
  }) =>
      _guard(() async {
        final req = http.MultipartRequest('POST', _uri('/api/diagnose'))
          ..headers.addAll(authHeaders)
          ..fields.addAll({
            'phone': phone,
            'name': name,
            'species': species,
            'description': description,
            'pondInfo': pondInfo,
            'region': region,
            'speciesOther': speciesOther,
            if (clientRef.isNotEmpty) 'clientRef': clientRef,
            if (trainConsent) 'trainConsent': '1',
          });
        // Nhiều ảnh (tối đa 4) gửi trong trường "images"; một ảnh lẻ giữ trường "image" như bản cũ.
        for (final img in [if (image != null) image, ...images].take(4)) {
          req.files.add(img.toMultipart(field: 'images'));
        }
        return DiagnoseResponse.fromJson(await _send(req));
      });

  Future<WaterDiagnoseResponse> diagnoseWater({
    required String phone,
    required PickedImage image,
    String name = '',
    String species = '',
    String params = '',
    String region = '',
    bool trainConsent = false,
  }) =>
      _guard(() async {
        final req = http.MultipartRequest('POST', _uri('/api/water/diagnose'))
          ..headers.addAll(authHeaders)
          ..fields.addAll({
            'phone': phone,
            'name': name,
            'species': species,
            'params': params,
            'region': region,
            if (trainConsent) 'trainConsent': '1',
          })
          ..files.add(image.toMultipart());
        return WaterDiagnoseResponse.fromJson(await _send(req));
      });

  /// Trả về mã đơn hàng. Giá được máy chủ tính lại, app chỉ gửi mã sản phẩm và số lượng.
  Future<Map<String, dynamic>> placeOrder({
    required String name,
    required String phone,
    required String address,
    required Map<String, int> items,
    String note = '',
  }) =>
      _guard(() async {
        final res = await _http
            .post(
              _uri('/api/orders'),
              headers: {'content-type': 'application/json'},
              body: jsonEncode({
                'name': name,
                'phone': phone,
                'address': address,
                'note': note,
                'items': [
                  for (final e in items.entries) {'id': e.key, 'qty': e.value}
                ],
              }),
            )
            .timeout(const Duration(seconds: 30));
        final body = _decode(res);
        return (body['order'] as Map).cast<String, dynamic>();
      });

  /// Yêu cầu chuyên gia gọi lại, kèm mã ca (nếu có) để chuyên gia mở đúng ca.
  Future<void> contactExpert(
          {required String phone, String name = '', String message = '', String caseId = '', String region = ''}) =>
      _guard(() async {
        _decode(await _postJson(
            '/api/contact', {'phone': phone, 'name': name, 'message': message, 'caseId': caseId, 'region': region}));
      });

  /// Hỏi AI về dinh dưỡng, cho ăn. Câu hỏi và câu trả lời được lưu để chuyên gia xem lại.
  Future<NutritionAnswer> askNutrition({required String question, String species = '', String region = ''}) =>
      _guard(() async {
        final res = await _http
            .post(_uri('/api/nutrition/ask'),
                headers: {'content-type': 'application/json', ...authHeaders},
                body: jsonEncode({'question': question, 'species': species, 'region': region}))
            .timeout(const Duration(seconds: 90));
        return NutritionAnswer.fromJson(_decode(res));
      });

  /// Trò chuyện với AI. [history]: vài lượt gần nhất để AI hiểu mạch (máy chủ không lưu phiên).
  Future<NutritionAnswer> chatAi(
          {required String message,
          List<ChatMessage> history = const [],
          String species = '',
          String region = '',
          ChatCaseContext? diagnosis}) =>
      _guard(() async {
        final res = await _http
            .post(_uri('/api/chat/ai'),
                headers: {'content-type': 'application/json', ...authHeaders},
                body: jsonEncode({
                  'message': message,
                  'consent': true,
                  'species': species,
                  'region': region,
                  if (diagnosis != null)
                    'diagnosis': {
                      'species': diagnosis.species,
                      'disease': diagnosis.disease,
                      'confidence': diagnosis.confidence,
                    },
                  'history': [
                    for (final m in history) {'role': m.mine ? 'user' : 'ai', 'text': m.text}
                  ],
                }))
            .timeout(const Duration(seconds: 90));
        if (res.statusCode == 401) throw sessionExpired;
        return NutritionAnswer.fromJson(_decode(res));
      });

  Future<void> rateChat(
    ChatMessage reply, {
    required String vote,
    String? reason,
    String? note,
  }) =>
      _guard(() async {
        _decode(await _postJson('/api/chat/ai/${reply.id}/feedback', {
          'vote': vote,
          if (reason != null) 'reason': reason,
          if (note != null) 'note': note,
          if (reply.feedbackToken.isNotEmpty) 'feedbackToken': reply.feedbackToken,
        }));
      });

  /// Tin nhắn với chuyên gia (cần đăng nhập). Đọc xong thì máy chủ đánh dấu đã xem.
  Future<List<ChatMessage>> expertChat() => _guard(() async {
        final res = await _http.get(_uri('/api/me/chat'), headers: authHeaders).timeout(const Duration(seconds: 20));
        if (res.statusCode == 401) throw sessionExpired;
        return _messages(_decode(res));
      });

  Future<List<ChatMessage>> sendExpertChat(String text) => _guard(() async {
        final res = await _postJson('/api/me/chat', {'text': text});
        if (res.statusCode == 401) throw sessionExpired;
        return _messages(_decode(res));
      });

  List<ChatMessage> _messages(Map<String, dynamic> body) =>
      (body['messages'] is List ? body['messages'] as List : const [])
          .whereType<Map>()
          .map((e) => ChatMessage.fromJson(e.cast<String, dynamic>()))
          .toList();

  Future<void> reportAiResult({required String kind, required String resultId, required String reason}) =>
      _guard(() async {
        _decode(await _postJson('/api/ai-reports', {'kind': kind, 'resultId': resultId, 'reason': reason},
            authenticated: false));
      });

  /// Gửi mã OTP tới số điện thoại. [purpose]: 'register' (đăng ký) hoặc 'reset' (quên mật khẩu).
  /// Trả số giây phải chờ và mã nếu máy chủ đang chạy chế độ giả lập.
  Future<({int resendIn, String? demoCode})> requestOtp({required String phone, required String purpose}) =>
      _guard(() async {
        final body = _decode(await _postJson('/api/auth/otp', {'phone': toE164(phone), 'purpose': purpose}));
        final code = body['demoCode'];
        return (
          resendIn: body['resendIn'] is num ? (body['resendIn'] as num).round() : 60,
          demoCode: code is String && RegExp(r'^\d{6}$').hasMatch(code) ? code : null,
        );
      });

  /// Đăng ký, cần mã OTP vừa gửi tới số điện thoại.
  Future<({String token, AppUser user})> register(
          {required String phone, required String password, required String otp, String name = ''}) =>
      _guard(() async => _session(_decode(await _postJson(
          '/api/auth/register', {'phone': toE164(phone), 'password': password, 'name': name, 'otp': otp}))));

  /// Quên mật khẩu: đặt mật khẩu mới bằng mã OTP. Máy chủ đăng xuất các máy khác và trả phiên mới.
  Future<({String token, AppUser user})> resetPassword(
          {required String phone, required String otp, required String password}) =>
      _guard(() async => _session(
          _decode(await _postJson('/api/auth/reset', {'phone': toE164(phone), 'otp': otp, 'password': password}))));

  Future<({String token, AppUser user})> login({required String phone, required String password}) => _guard(() async =>
      _session(_decode(await _postJson('/api/auth/login', {'phone': toE164(phone), 'password': password}))));

  /// Đổi mật khẩu (cần mật khẩu hiện tại). Máy chủ đăng xuất các máy khác và trả phiên mới.
  Future<({String token, AppUser user})> changePassword({required String current, required String password}) => _guard(
      () async => _session(_decode(await _postJson('/api/me/password', {'current': current, 'password': password}))));

  Future<AppUser> setChatMemory(bool enabled) => _guard(() async {
        final res = await _postJson('/api/me/chat-memory', {'enabled': enabled});
        if (res.statusCode == 401) throw sessionExpired;
        return AppUser.fromJson((_decode(res)['user'] as Map).cast<String, dynamic>());
      });

  /// Đồng bộ ao, nhật ký cho ăn, lịch sử: gửi toàn bộ dữ liệu trên máy, nhận bản đã gộp với máy chủ.
  Future<Map<String, dynamic>> sync(Map<String, dynamic> data) => _guard(() async {
        final res = await _http
            .post(_uri('/api/me/sync'),
                headers: {'content-type': 'application/json', ...authHeaders}, body: jsonEncode(data))
            .timeout(const Duration(seconds: 45));
        if (res.statusCode == 401) throw sessionExpired;
        return _decode(res);
      });

  /// Xoá tài khoản cùng các ca và ảnh đã gửi khi đăng nhập (không khôi phục được).
  Future<void> deleteAccount(String password) => _guard(() async {
        _decode(await _postJson('/api/me/delete', {'password': password}));
      });

  /// Đăng xuất phía máy chủ; lỗi mạng bỏ qua (app vẫn xoá phiên trên máy).
  Future<void> logout() async {
    try {
      await _postJson('/api/auth/logout', const {});
    } catch (_) {}
  }

  /// Các ca đã gửi khi đăng nhập, kèm kết quả AI và kết quả xét nghiệm.
  Future<List<MyCase>> myCases() => _guard(() async {
        final res = await _http.get(_uri('/api/me/cases'), headers: authHeaders).timeout(const Duration(seconds: 20));
        if (res.statusCode == 401) throw sessionExpired;
        final list = jsonDecode(utf8.decode(res.bodyBytes));
        if (res.statusCode != 200 || list is! List) throw ApiException('Lỗi máy chủ (${res.statusCode}).');
        return list.whereType<Map>().map((e) => MyCase.fromJson(e.cast<String, dynamic>())).toList();
      });

  ({String token, AppUser user}) _session(Map<String, dynamic> body) =>
      (token: '${body['token']}', user: AppUser.fromJson((body['user'] as Map).cast<String, dynamic>()));

  Future<http.Response> _postJson(String path, Map<String, dynamic> body, {bool authenticated = true}) => _http
      .post(_uri(path),
          headers: {'content-type': 'application/json', if (authenticated) ...authHeaders}, body: jsonEncode(body))
      .timeout(const Duration(seconds: 30));

  Future<Map<String, dynamic>> _send(http.MultipartRequest req) async {
    // AI có thể mất 10–40 giây, nhất là khi máy chủ phải thử lại vì quá tải.
    final streamed = await _http.send(req).timeout(const Duration(seconds: 90));
    return _decode(await http.Response.fromStream(streamed));
  }

  Map<String, dynamic> _decode(http.Response res) {
    Map<String, dynamic>? body;
    try {
      body = (jsonDecode(utf8.decode(res.bodyBytes)) as Map).cast<String, dynamic>();
    } catch (_) {}
    if (res.statusCode >= 200 && res.statusCode < 300 && body != null) return body;
    // Máy chủ đứng sau Caddy bị tắt / khởi động lại: Caddy trả 502–504 không kèm dữ liệu. Coi như mất mạng (gửi lại sau).
    if (body == null && const [502, 503, 504].contains(res.statusCode)) {
      throw const ApiException('Máy chủ tạm thời không truy cập được. Vui lòng thử lại sau ít phút.', network: true);
    }
    if (res.statusCode == 404) throw const ApiException('Máy chủ chưa hỗ trợ chức năng này, cần cập nhật máy chủ.');
    if (res.statusCode == 413) throw const ApiException('Ảnh quá lớn, vui lòng chọn ảnh nhỏ hơn 4 MB.');
    throw ApiException(body?['error']?.toString() ?? 'Lỗi máy chủ (${res.statusCode}).');
  }

  Future<T> _guard<T>(Future<T> Function() run) async {
    try {
      final r = await run();
      onReachable?.call();
      return r;
    } on ApiException catch (e) {
      if (!e.network) onReachable?.call();
      rethrow;
    } on TimeoutException {
      throw const ApiException('Máy chủ phản hồi quá lâu. Vui lòng thử lại sau ít phút.', network: true);
    } catch (_) {
      throw const ApiException('Không kết nối được máy chủ. Kiểm tra kết nối mạng rồi thử lại.', network: true);
    }
  }
}
