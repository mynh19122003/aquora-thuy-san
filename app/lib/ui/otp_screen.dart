import 'dart:async';
import 'dart:io' show Platform;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import 'package:smart_auth/smart_auth.dart';

import '../data/api_client.dart';
import '../state/app_state.dart';
import '../state/reminders.dart';
import '../theme.dart';
import 'expert.dart';
import 'widgets.dart';

/// Hiện số điện thoại dễ đọc: +84 912 345 678.
String prettyPhone(String p) {
  final n = phoneNational(p);
  return n.length == 9 ? '+84 ${n.substring(0, 3)} ${n.substring(3, 6)} ${n.substring(6)}' : p;
}

/// Nhập mã OTP 6 số vừa gửi tới [phone]. [submit] gửi mã lên máy chủ (đăng ký / đặt lại mật khẩu); lỗi hiện ngay
/// dưới ô nhập. Trả true khi xong, false khi người dùng bấm đổi số.
class OtpScreen extends StatefulWidget {
  const OtpScreen({
    super.key,
    required this.phone,
    required this.purpose,
    required this.submit,
    this.resendIn = 60,
    this.demoCode,
  });

  final String phone;

  /// 'register' hoặc 'reset'.
  final String purpose;
  final Future<void> Function(String code) submit;
  final int resendIn;
  final String? demoCode;

  @override
  State<OtpScreen> createState() => _OtpScreenState();
}

class _OtpScreenState extends State<OtpScreen> {
  final _code = TextEditingController();
  final _focus = FocusNode();
  String? _error;
  bool _busy = false;
  late int _wait = widget.resendIn;
  Timer? _timer;
  late String? _demoCode = widget.demoCode;
  bool _usedSms = false;

  @override
  void initState() {
    super.initState();
    _startCountdown();
    _receiveCode();
  }

  void _receiveCode() {
    final demoCode = _demoCode;
    if (demoCode == null) {
      unawaited(_listenSms());
      return;
    }
    unawaited(_showDemoNotification(demoCode));
  }

  Future<void> _showDemoNotification(String code) async {
    try {
      await context.read<DemoOtpNotifier?>()?.showDemoOtp(code);
    } on Exception {
      // Quyền hoặc dịch vụ thông báo có thể không khả dụng. Mã vẫn hiện trên màn hình.
    }
  }

  /// Android: chờ tin SMS chứa mã (SMS User Consent API của Google). Điện thoại hỏi "Cho phép Tôm Cá Khoẻ đọc tin nhắn này?",
  /// bấm Cho phép thì mã tự điền và tự gửi. Không cần quyền đọc SMS. iPhone tự gợi ý mã trên bàn phím (oneTimeCode).
  Future<void> _listenSms() async {
    if (!Platform.isAndroid) return;
    _usedSms = true;
    final r = await SmartAuth.instance.getSmsWithUserConsentApi(matcher: r'(?<!\d)\d{6}(?!\d)');
    final code = r.data?.code;
    if (!mounted || code == null || _busy || _demoCode != null) return;
    _code.text = code;
    unawaited(_confirm());
  }

  void _startCountdown() {
    _timer?.cancel();
    _timer = Timer.periodic(const Duration(seconds: 1), (t) {
      if (!mounted) return;
      setState(() => _wait = _wait > 0 ? _wait - 1 : 0);
      if (_wait == 0) t.cancel();
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    if (_usedSms) SmartAuth.instance.removeUserConsentApiListener();
    _code.dispose();
    _focus.dispose();
    super.dispose();
  }

  Future<void> _confirmDemoCode() async {
    final demoCode = _demoCode;
    if (demoCode == null || _busy) return;
    _code.text = demoCode;
    await _confirm();
  }

  Future<void> _confirm() async {
    final code = _code.text.trim();
    if (code.length != 6) {
      setState(() => _error = 'Nhập đủ 6 số');
      return;
    }
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      await widget.submit(code);
      if (mounted) Navigator.of(context).pop(true);
    } on ApiException catch (e) {
      if (!mounted) return;
      // Mã sai: xoá 6 ô và mở lại bàn phím để gõ lại ngay (lỗi vẫn hiện tới khi gõ số đầu tiên).
      _code.clear();
      setState(() => _error = e.message);
      _focus.requestFocus();
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _resend() async {
    setState(() => _busy = true);
    try {
      final otp = await context.read<ApiClient>().requestOtp(phone: widget.phone, purpose: widget.purpose);
      if (!mounted) return;
      _code.clear();
      setState(() {
        _error = null;
        _wait = otp.resendIn;
        _demoCode = otp.demoCode;
      });
      _startCountdown();
      _receiveCode();
      if (_demoCode == null) showSnack(context, 'Đã gửi mã mới tới ${prettyPhone(widget.phone)}');
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) => Scaffold(
        body: SafeArea(
            child: PageList(maxWidth: 520, children: [
          const BrandBar(),
          ScreenHeader(widget.purpose == 'reset' ? 'Lấy lại mật khẩu' : 'Nhập mã xác nhận',
              subtitle: 'Xác minh số điện thoại', showBack: true),
          const SizedBox(height: 12),
          const Center(child: IconTile(Icons.sms_outlined, size: 88)),
          const SizedBox(height: 12),
          Text.rich(
            TextSpan(children: [
              TextSpan(text: _demoCode != null ? 'Mã xác minh thử nghiệm cho ' : 'Mã 6 số đã gửi tới '),
              TextSpan(text: prettyPhone(widget.phone), style: const TextStyle(fontWeight: FontWeight.w700)),
              const TextSpan(text: '. Mã dùng được 5 phút.'),
            ]),
            style: AppType.body,
          ),
          const SizedBox(height: 16),
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              if (_demoCode case final demoCode?) ...[
                FilledButton(
                  key: const Key('demo-otp-code'),
                  onPressed: _busy ? null : _confirmDemoCode,
                  style: FilledButton.styleFrom(
                    backgroundColor: AppColors.brandSoft,
                    foregroundColor: AppColors.brand,
                    padding: const EdgeInsets.all(12),
                    minimumSize: const Size(0, AppSpace.touch),
                    shape:
                        const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(AppShape.field))),
                  ),
                  child: Column(mainAxisSize: MainAxisSize.min, children: [
                    Text(
                      'Mã OTP của bạn: $demoCode',
                      style: AppType.screenTitle,
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 4),
                    const Text('Chạm để tự điền', style: AppType.caption, textAlign: TextAlign.center),
                  ]),
                ),
                const SizedBox(height: 12),
              ],
              OtpBoxes(
                controller: _code,
                focusNode: _focus,
                error: _error,
                autofocus: _demoCode == null,
                onChanged: (v) {
                  if (_error != null) setState(() => _error = null);
                  if (v.length == 6 && !_busy) _confirm(); // đủ 6 số thì tự gửi, đỡ một lần bấm
                },
              ),
              const SizedBox(height: 16),
              PrimaryButton(onPressed: _busy ? null : _confirm, child: Text(_busy ? 'Đang kiểm tra…' : 'Xác nhận')),
              const SizedBox(height: 4),
              TextButton(
                onPressed: _busy || _wait > 0 ? null : _resend,
                child: Text(_wait > 0 ? 'Gửi lại mã sau ${_wait}s' : 'Gửi lại mã'),
              ),
            ]),
          ),
          Wrap(spacing: 4, runSpacing: 0, children: [
            TextButton.icon(
              onPressed: _busy ? null : () => Navigator.of(context).pop(false),
              icon: const Icon(Icons.edit_outlined, size: 18),
              label: const Text('Đổi số điện thoại'),
            ),
            TextButton.icon(
              onPressed: () => ContactExpertSheet.show(context,
                  topic: 'Không nhận được mã xác minh gửi tới số ${widget.phone}. Nhờ chuyên gia hỗ trợ.'),
              icon: const Icon(Icons.support_agent, size: 18),
              label: const Text('Không nhận được mã?'),
            ),
          ]),
        ])),
      );
}

/// 6 ô mã riêng. Phía trên là MỘT ô nhập trong suốt phủ cả hàng (một ô thật để dán mã, để iPhone tự gợi ý mã từ SMS
/// và Android tự điền vẫn chạy); 6 ô chỉ để hiện từng số. Chạm vào đâu cũng mở bàn phím số.
class OtpBoxes extends StatelessWidget {
  const OtpBoxes({
    super.key,
    required this.controller,
    required this.focusNode,
    this.error,
    this.onChanged,
    this.autofocus = true,
  });

  final TextEditingController controller;
  final FocusNode focusNode;
  final String? error;
  final ValueChanged<String>? onChanged;
  final bool autofocus;

  static const length = 6;

  @override
  Widget build(BuildContext context) => Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        SizedBox(
          height: 60,
          child: Stack(children: [
            ListenableBuilder(
              listenable: Listenable.merge([controller, focusNode]),
              builder: (context, _) {
                final code = controller.text;
                return Row(children: [
                  for (var i = 0; i < length; i++) ...[
                    if (i > 0) SizedBox(width: i == 3 ? 14 : 8), // tách 3 + 3 số cho dễ đọc
                    Expanded(
                        child: _box(i < code.length ? code[i] : '',
                            focusNode.hasFocus && i == code.length.clamp(0, length - 1))),
                  ],
                ]);
              },
            ),
            Positioned.fill(
              child: Semantics(
                label: 'Mã xác minh 6 số',
                child: TextField(
                  key: const Key('otp-code'),
                  controller: controller,
                  focusNode: focusNode,
                  autofocus: autofocus,
                  keyboardType: TextInputType.number,
                  textInputAction: TextInputAction.done,
                  autofillHints: const [AutofillHints.oneTimeCode],
                  inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(length)],
                  showCursor: false,
                  expands: true,
                  maxLines: null,
                  style: const TextStyle(color: Colors.transparent, fontSize: 1),
                  decoration: const InputDecoration(
                    border: InputBorder.none,
                    enabledBorder: InputBorder.none,
                    focusedBorder: InputBorder.none,
                    filled: false,
                    counterText: '',
                    contentPadding: EdgeInsets.zero,
                  ),
                  onChanged: onChanged,
                ),
              ),
            ),
          ]),
        ),
        if (error != null)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text(error!, style: const TextStyle(color: AppColors.bad, fontSize: 15, height: 1.35)),
          ),
      ]);

  Widget _box(String digit, bool current) => AnimatedContainer(
        duration: const Duration(milliseconds: 120),
        alignment: Alignment.center,
        decoration: BoxDecoration(
          color: AppColors.surface,
          borderRadius: BorderRadius.circular(AppShape.field),
          border: Border.all(
            color: error != null ? AppColors.bad : (current ? AppColors.brand : AppColors.line),
            width: current || error != null ? 2 : 1.2,
          ),
        ),
        child: Text(digit, style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w700, color: AppColors.text)),
      );
}

/// Quên mật khẩu: nhập số điện thoại và mật khẩu mới, nhận mã OTP rồi đặt lại. Trả true khi đã đăng nhập lại.
class ForgotPasswordScreen extends StatefulWidget {
  const ForgotPasswordScreen({super.key, this.phone = ''});

  final String phone;

  @override
  State<ForgotPasswordScreen> createState() => _ForgotPasswordScreenState();
}

class _ForgotPasswordScreenState extends State<ForgotPasswordScreen> {
  final _form = GlobalKey<FormState>();
  late final _phone = TextEditingController(text: widget.phone);
  final _next = TextEditingController(), _again = TextEditingController();
  bool _busy = false, _show = false;

  @override
  void dispose() {
    for (final c in [_phone, _next, _again]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _send() async {
    if (!_form.currentState!.validate()) return;
    setState(() => _busy = true);
    final phone = normalizePhone(_phone.text);
    try {
      final otp = await context.read<ApiClient>().requestOtp(phone: phone, purpose: 'reset');
      if (!mounted) return;
      final auth = context.read<AuthModel>();
      final password = _next.text;
      final done = await Navigator.of(context).push<bool>(MaterialPageRoute(
        builder: (_) => OtpScreen(
          phone: phone,
          purpose: 'reset',
          resendIn: otp.resendIn,
          demoCode: otp.demoCode,
          submit: (code) => auth.resetPassword(phone, code, password),
        ),
      ));
      if (!mounted || done != true) return;
      showSnack(context, 'Đã đặt mật khẩu mới');
      Navigator.of(context).pop(true);
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    InputDecoration deco(String label, {String? helper}) => InputDecoration(
          labelText: label,
          helperText: helper,
          suffixIcon: IconButton(
            tooltip: _show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu',
            icon: Icon(_show ? Icons.visibility_off_outlined : Icons.visibility_outlined),
            onPressed: () => setState(() => _show = !_show),
          ),
        );
    return Scaffold(
      body: SafeArea(
          child: Form(
        key: _form,
        child: PageList(maxWidth: 520, children: [
          const BrandBar(),
          const ScreenHeader('Quên mật khẩu', subtitle: 'Lấy lại bằng số điện thoại', showBack: true),
          const Text('Nhập số điện thoại của tài khoản và mật khẩu mới. App gửi mã xác minh tới số này.',
              style: TextStyle(color: AppColors.muted, height: 1.45)),
          const SizedBox(height: 12),
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              PhoneField(controller: _phone),
              const SizedBox(height: 12),
              TextFormField(
                key: const Key('reset-new'),
                controller: _next,
                obscureText: !_show,
                autofillHints: const [AutofillHints.newPassword],
                decoration: deco('Mật khẩu mới *', helper: 'Ít nhất 6 ký tự'),
                validator: (v) => (v ?? '').length < 6 ? 'Mật khẩu cần ít nhất 6 ký tự' : null,
              ),
              const SizedBox(height: 12),
              TextFormField(
                key: const Key('reset-again'),
                controller: _again,
                obscureText: !_show,
                decoration: deco('Nhập lại mật khẩu mới *'),
                validator: (v) => v != _next.text ? 'Hai lần nhập không khớp' : null,
                onFieldSubmitted: (_) => _send(),
              ),
              const SizedBox(height: 18),
              PrimaryButton(onPressed: _busy ? null : _send, child: Text(_busy ? 'Đang gửi mã…' : 'Gửi mã xác minh')),
            ]),
          ),
          const Text('Đặt xong, các máy khác đang đăng nhập tài khoản này sẽ bị đăng xuất.', style: AppType.caption),
        ]),
      )),
    );
  }
}
