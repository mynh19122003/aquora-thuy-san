// Số điện thoại Việt Nam. Ô nhập hiện sẵn +84 ở đầu, người dùng chỉ gõ 9 số sau (gõ hay dán cả 0 / 84 / +84 ở đầu
// cũng được, app tự bỏ). Trong app và trên máy chủ số lưu dạng 0xxxxxxxxx; gửi lên các API đăng ký, đăng nhập, mã
// OTP thì dùng dạng quốc tế +84xxxxxxxxx (dịch vụ gửi tin SMS / Zalo nhận dạng này).
import 'package:flutter/services.dart';

final _phoneRe = RegExp(r'^0(3|5|7|8|9)\d{8}$');

/// Phần số sau +84 (bỏ 0, 84, +84 ở đầu, bỏ khoảng trắng và dấu).
String phoneNational(String v) {
  var d = v.replaceAll(RegExp(r'\D'), '');
  // "84" chỉ là mã nước khi số dài hơn 9 chữ số (số 0848… trong nước bỏ 0 cũng bắt đầu bằng 84).
  if (d.length > 9 && d.startsWith('84')) d = d.substring(2);
  return d.replaceFirst(RegExp(r'^0+'), '');
}

/// Dạng lưu trong app và trên máy chủ: 0912345678.
String normalizePhone(String v) {
  final n = phoneNational(v);
  return n.isEmpty ? '' : '0$n';
}

/// Dạng quốc tế để gửi mã OTP: +84912345678.
String toE164(String v) => '+84${phoneNational(v)}';

String? validatePhone(String? v) {
  final p = normalizePhone(v ?? '');
  if (p.isEmpty) return 'Vui lòng nhập số điện thoại';
  if (!_phoneRe.hasMatch(p)) return 'Số điện thoại chưa đúng (ví dụ 912 345 678)';
  return null;
}

/// Ô nhập sau +84: chỉ giữ chữ số, bỏ 0 / 84 / +84 ở đầu (khi dán hoặc điện thoại tự điền), tối đa 9 số.
class PhoneNationalFormatter extends TextInputFormatter {
  @override
  TextEditingValue formatEditUpdate(TextEditingValue oldValue, TextEditingValue newValue) {
    var n = phoneNational(newValue.text);
    if (n.length > 9) n = n.substring(0, 9);
    if (n == newValue.text) return newValue;
    return TextEditingValue(text: n, selection: TextSelection.collapsed(offset: n.length));
  }
}
