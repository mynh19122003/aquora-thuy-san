import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:http/http.dart' as http;
import 'package:http_parser/http_parser.dart';

import '../config.dart';
import 'models.dart';

class ApiException implements Exception {
  const ApiException(this.message);

  final String message;

  @override
  String toString() => message;
}

/// Ảnh người dùng chụp hoặc chọn, giữ dạng bytes để chạy giống nhau trên Android, iOS và Windows.
class PickedImage {
  const PickedImage(this.bytes, this.name);

  final Uint8List bytes;
  final String name;

  http.MultipartFile toMultipart() {
    final ext = name.split('.').last.toLowerCase();
    final subtype = switch (ext) { 'png' => 'png', 'webp' => 'webp', 'gif' => 'gif', _ => 'jpeg' };
    return http.MultipartFile.fromBytes('image', bytes, filename: name, contentType: MediaType('image', subtype));
  }
}

/// Gọi API của máy chủ. App không giữ khoá AI — mọi phân tích đều chạy ở máy chủ.
class ApiClient {
  ApiClient({http.Client? client, this.baseUrl = apiBase}) : _http = client ?? http.Client();

  final http.Client _http;
  final String baseUrl;

  Uri _uri(String path) => Uri.parse('$baseUrl$path');

  Future<Catalog> fetchCatalog() => _guard(() async {
        final res = await _http.get(_uri('/api/catalog')).timeout(const Duration(seconds: 20));
        return Catalog.fromJson(_decode(res));
      });

  Future<DiagnoseResponse> diagnose({
    required String phone,
    String name = '',
    String species = '',
    String description = '',
    String pondInfo = '',
    PickedImage? image,
  }) =>
      _guard(() async {
        final req = http.MultipartRequest('POST', _uri('/api/diagnose'))
          ..fields.addAll({'phone': phone, 'name': name, 'species': species, 'description': description, 'pondInfo': pondInfo});
        if (image != null) req.files.add(image.toMultipart());
        return DiagnoseResponse.fromJson(await _send(req));
      });

  Future<WaterDiagnoseResponse> diagnoseWater({
    required String phone,
    required PickedImage image,
    String name = '',
    String species = '',
    String params = '',
  }) =>
      _guard(() async {
        final req = http.MultipartRequest('POST', _uri('/api/water/diagnose'))
          ..fields.addAll({'phone': phone, 'name': name, 'species': species, 'params': params})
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
                'items': [for (final e in items.entries) {'id': e.key, 'qty': e.value}],
              }),
            )
            .timeout(const Duration(seconds: 30));
        final body = _decode(res);
        return (body['order'] as Map).cast<String, dynamic>();
      });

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
    if (res.statusCode == 404) throw const ApiException('Máy chủ chưa hỗ trợ chức năng này, cần cập nhật máy chủ.');
    if (res.statusCode == 413) throw const ApiException('Ảnh quá lớn, vui lòng chọn ảnh nhỏ hơn 4 MB.');
    throw ApiException(body?['error']?.toString() ?? 'Lỗi máy chủ (${res.statusCode}).');
  }

  Future<T> _guard<T>(Future<T> Function() run) async {
    try {
      return await run();
    } on ApiException {
      rethrow;
    } on TimeoutException {
      throw const ApiException('Máy chủ phản hồi quá lâu. Vui lòng thử lại sau ít phút.');
    } catch (_) {
      throw const ApiException('Không kết nối được máy chủ. Kiểm tra kết nối mạng rồi thử lại.');
    }
  }
}
