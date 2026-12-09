import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../state/case_updates.dart';
import '../theme.dart';
import 'expert.dart';
import 'otp_screen.dart';
import 'widgets.dart';

/// Đăng nhập / đăng ký bằng số điện thoại và mật khẩu (đăng ký cần mã OTP gửi tới số). Trả về true khi thành công.
class AuthScreen extends StatefulWidget {
  const AuthScreen({super.key, this.startWithRegister = false});

  final bool startWithRegister;

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> {
  final _form = GlobalKey<FormState>();
  late bool _register = widget.startWithRegister;
  // Tạo ngay trong initState (không dùng late lười): ô Họ tên không hiện ở chế độ đăng nhập, nếu tạo lười thì
  // lần đầu chạm tới là lúc dispose() và đọc Provider lúc đó sẽ lỗi.
  late final TextEditingController _phone, _name;
  final _password = TextEditingController();
  bool _busy = false, _showPassword = false;

  @override
  void initState() {
    super.initState();
    final profile = context.read<ProfileModel>();
    _phone = TextEditingController(text: profile.phone);
    _name = TextEditingController(text: profile.name);
  }

  @override
  void dispose() {
    _phone.dispose();
    _name.dispose();
    _password.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_form.currentState!.validate()) return;
    setState(() => _busy = true);
    final auth = context.read<AuthModel>();
    final phone = normalizePhone(_phone.text);
    try {
      if (_register) {
        // Gửi mã OTP tới số điện thoại, nhập đúng mã mới tạo tài khoản.
        final otp = await context.read<ApiClient>().requestOtp(phone: phone, purpose: 'register');
        if (!mounted) return;
        final password = _password.text, name = _name.text.trim();
        final done = await Navigator.of(context).push<bool>(MaterialPageRoute(
          builder: (_) => OtpScreen(
            phone: phone,
            purpose: 'register',
            resendIn: otp.resendIn,
            demoCode: otp.demoCode,
            submit: (code) => auth.register(phone, password, otp: code, name: name),
          ),
        ));
        if (done != true) return;
      } else {
        await auth.login(phone, _password.text);
      }
      if (!mounted) return;
      // Đăng nhập bằng mật khẩu tạm (chuyên gia đặt khi quên mật khẩu): bắt buộc đổi mật khẩu mới.
      if (auth.user?.mustChangePassword ?? false) {
        final changed = await Navigator.of(context)
            .push<bool>(MaterialPageRoute(builder: (_) => const ChangePasswordScreen(forced: true)));
        if (!mounted) return;
        if (changed != true) {
          await auth.logout();
          return;
        }
      }
      if (!mounted) return;
      _signedIn(phone);
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  /// Đã đăng nhập: hồ sơ trên máy lấy số của tài khoản (tránh hiện số cũ của tài khoản khác), tên lấy từ tài khoản
  /// nếu máy chưa có hoặc vừa đổi sang tài khoản khác; rồi đóng màn này.
  void _signedIn(String phone) {
    final user = context.read<AuthModel>().user;
    final profile = context.read<ProfileModel>();
    final accountPhone = normalizePhone(user?.phone ?? phone);
    final switched = profile.phone.isNotEmpty && normalizePhone(profile.phone) != accountPhone;
    if (profile.phone.isEmpty || switched) profile.save(phone: accountPhone);
    if ((profile.name.isEmpty || switched) && (user?.name ?? '').isNotEmpty) profile.save(name: user!.name);
    Navigator.of(context).pop(true);
  }

  Future<void> _forgot() async {
    final phone = normalizePhone(_phone.text);
    final done =
        await Navigator.of(context).push<bool>(MaterialPageRoute(builder: (_) => ForgotPasswordScreen(phone: phone)));
    if (done == true && mounted) _signedIn(context.read<AuthModel>().user?.phone ?? phone);
  }

  @override
  Widget build(BuildContext context) => Scaffold(
        body: SafeArea(
            child: Form(
          key: _form,
          child: PageList(maxWidth: 520, children: [
            if (_register)
              const BrandBar()
            else
              const WaveHero(asset: AppPhotos.pond, semanticLabel: AppPhotos.pondLabel, height: 176, child: BrandBar()),
            ScreenHeader(
              _register ? 'Tạo tài khoản' : 'Đăng nhập',
              subtitle: _register ? 'Xác nhận bằng số điện thoại' : 'Chào mừng bạn quay lại',
              showBack: true,
            ),
            const SizedBox(height: 8),
            SectionCard(
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                if (_register) ...[
                  TextFormField(
                    controller: _name,
                    textCapitalization: TextCapitalization.words,
                    decoration: const InputDecoration(labelText: 'Họ tên (không bắt buộc)'),
                  ),
                  const SizedBox(height: 12),
                ],
                PhoneField(controller: _phone),
                const SizedBox(height: 12),
                TextFormField(
                  controller: _password,
                  obscureText: !_showPassword,
                  autofillHints: [_register ? AutofillHints.newPassword : AutofillHints.password],
                  decoration: InputDecoration(
                    labelText: 'Mật khẩu *',
                    helperText: _register ? 'Ít nhất 6 ký tự' : null,
                    suffixIcon: IconButton(
                      tooltip: _showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu',
                      icon: Icon(_showPassword ? Icons.visibility_off_outlined : Icons.visibility_outlined),
                      onPressed: () => setState(() => _showPassword = !_showPassword),
                    ),
                  ),
                  validator: (v) => (v ?? '').length < 6 ? 'Mật khẩu cần ít nhất 6 ký tự' : null,
                  onFieldSubmitted: (_) => _submit(),
                ),
                if (!_register)
                  Align(
                      alignment: Alignment.centerRight,
                      child: TextButton(
                        onPressed: _busy ? null : _forgot,
                        child: const Text('Quên mật khẩu?'),
                      )),
                const SizedBox(height: 12),
                PrimaryButton(
                  onPressed: _busy ? null : _submit,
                  child: Text(_busy ? 'Đang xử lý…' : (_register ? 'Đăng ký' : 'Đăng nhập')),
                ),
                if (_register)
                  const Padding(
                    padding: EdgeInsets.only(top: 8),
                    child: Text('Bấm Đăng ký, app gửi mã 6 số tới số điện thoại để xác minh.',
                        textAlign: TextAlign.center, style: AppType.caption),
                  ),
              ]),
            ),
            Center(
                child: TextButton(
              onPressed: _busy ? null : () => setState(() => _register = !_register),
              child: Text(_register ? 'Tôi đã có tài khoản' : 'Đăng ký'),
            )),
            const Notice(
              'Ảnh bạn gửi khi đã đăng nhập được lưu vào tài khoản: chỉ bạn và chuyên gia của app xem được. '
              'Ảnh gửi khi chưa đăng nhập chỉ chuyên gia xem được.',
              icon: Icons.lock_outline,
            ),
            if (_register) const LegalNote(prefix: 'Bằng việc đăng ký, bạn đồng ý với '),
          ]),
        )),
      );
}

/// Mở trang Chính sách quyền riêng tư / Điều khoản sử dụng trên trình duyệt.
Future<void> openLegal(BuildContext context, String path) async {
  final url = Uri.parse(context.read<ApiClient>().absoluteUrl(path));
  final ok = await launchUrl(url, mode: LaunchMode.externalApplication).catchError((_) => false);
  if (!ok && context.mounted) showSnack(context, 'Không mở được trình duyệt. Địa chỉ: $url');
}

const privacyPath = '/chinh-sach-rieng-tu.html', termsPath = '/dieu-khoan.html';

/// Dòng "Bằng việc …, bạn đồng ý với Điều khoản sử dụng và Chính sách quyền riêng tư", hai cụm cuối bấm được.
class LegalNote extends StatelessWidget {
  const LegalNote({super.key, required this.prefix});

  final String prefix;

  @override
  Widget build(BuildContext context) {
    const link = TextStyle(color: AppColors.brand, fontWeight: FontWeight.w600, decoration: TextDecoration.underline);
    Widget a(String text, String path) => InkWell(
          onTap: () => openLegal(context, path),
          child: Padding(padding: const EdgeInsets.symmetric(vertical: 6), child: Text(text, style: link)),
        );
    return DefaultTextStyle.merge(
      style: AppType.caption,
      child: Wrap(crossAxisAlignment: WrapCrossAlignment.center, children: [
        Text(prefix),
        a('Điều khoản sử dụng', termsPath),
        const Text(' và '),
        a('Chính sách quyền riêng tư', privacyPath),
        const Text('.'),
      ]),
    );
  }
}

/// Đổi mật khẩu. [forced]: vừa đăng nhập bằng mật khẩu tạm, phải đổi mới dùng tiếp (quay lại = đăng xuất).
class ChangePasswordScreen extends StatefulWidget {
  const ChangePasswordScreen({super.key, this.forced = false});

  final bool forced;

  @override
  State<ChangePasswordScreen> createState() => _ChangePasswordScreenState();
}

class _ChangePasswordScreenState extends State<ChangePasswordScreen> {
  final _form = GlobalKey<FormState>();
  final _current = TextEditingController(), _next = TextEditingController(), _again = TextEditingController();
  bool _busy = false, _show = false;

  @override
  void dispose() {
    for (final c in [_current, _next, _again]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_form.currentState!.validate()) return;
    setState(() => _busy = true);
    try {
      await context.read<AuthModel>().changePassword(_current.text, _next.text);
      if (!mounted) return;
      showSnack(context, 'Đã đổi mật khẩu');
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
      appBar: AppBar(title: const Text('Đổi mật khẩu')),
      body: Form(
        key: _form,
        child: PageList(maxWidth: 520, children: [
          if (widget.forced)
            const Notice(
              'Bạn đang dùng mật khẩu tạm do chuyên gia đặt. Hãy đặt mật khẩu mới của riêng bạn để tiếp tục.',
              tone: NoticeTone.warn,
              icon: Icons.key_outlined,
            ),
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              TextFormField(
                key: const Key('pw-current'),
                controller: _current,
                obscureText: !_show,
                autofillHints: const [AutofillHints.password],
                decoration: deco(widget.forced ? 'Mật khẩu tạm *' : 'Mật khẩu hiện tại *'),
                validator: (v) => (v ?? '').isEmpty ? 'Nhập mật khẩu hiện tại' : null,
              ),
              const SizedBox(height: 12),
              TextFormField(
                key: const Key('pw-new'),
                controller: _next,
                obscureText: !_show,
                autofillHints: const [AutofillHints.newPassword],
                decoration: deco('Mật khẩu mới *', helper: 'Ít nhất 6 ký tự'),
                validator: (v) => (v ?? '').length < 6 ? 'Mật khẩu cần ít nhất 6 ký tự' : null,
              ),
              const SizedBox(height: 12),
              TextFormField(
                key: const Key('pw-again'),
                controller: _again,
                obscureText: !_show,
                decoration: deco('Nhập lại mật khẩu mới *'),
                validator: (v) => v != _next.text ? 'Hai lần nhập không khớp' : null,
                onFieldSubmitted: (_) => _submit(),
              ),
              const SizedBox(height: 18),
              PrimaryButton(onPressed: _busy ? null : _submit, child: Text(_busy ? 'Đang lưu…' : 'Đổi mật khẩu')),
            ]),
          ),
          const Text('Đổi xong, các máy khác đang đăng nhập tài khoản này sẽ bị đăng xuất.', style: AppType.body),
        ]),
      ),
    );
  }
}

/// Hộp thoại xoá tài khoản: giải thích hậu quả, cần nhập mật khẩu. Trả true khi đã xoá.
class DeleteAccountDialog extends StatefulWidget {
  const DeleteAccountDialog({super.key});

  static Future<bool?> show(BuildContext context) =>
      showDialog<bool>(context: context, builder: (_) => const DeleteAccountDialog());

  @override
  State<DeleteAccountDialog> createState() => _DeleteAccountDialogState();
}

class _DeleteAccountDialogState extends State<DeleteAccountDialog> {
  final _password = TextEditingController();
  bool _busy = false;
  String? _error;

  @override
  void dispose() {
    _password.dispose();
    super.dispose();
  }

  Future<void> _delete() async {
    if (_password.text.isEmpty) {
      setState(() => _error = 'Nhập mật khẩu để xác nhận');
      return;
    }
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      await context.read<AuthModel>().deleteAccount(_password.text);
      if (mounted) Navigator.of(context).pop(true);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
        constraints: const BoxConstraints(maxWidth: 520),
        title: const Row(children: [
          IconTile(Icons.delete_outline, foreground: AppColors.danger, background: AppColors.dangerSoft),
          SizedBox(width: 10),
          Expanded(child: Text('Xoá tài khoản?', style: AppType.cardTitle)),
        ]),
        content: SingleChildScrollView(
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Text(
              'Tài khoản, các ca và ảnh đã gửi khi đăng nhập cùng dữ liệu đã đồng bộ sẽ bị xoá và không khôi phục được. '
              'Thao tác này cũng xoá ao nuôi, nhật ký, lịch sử, thông tin liên hệ và ca chờ gửi trên điện thoại này.',
              style: TextStyle(height: 1.45),
            ),
            const SizedBox(height: 14),
            TextField(
              key: const Key('delete-password'),
              controller: _password,
              obscureText: true,
              autofillHints: const [AutofillHints.password],
              decoration: InputDecoration(labelText: 'Mật khẩu', errorText: _error, errorMaxLines: 3),
              onSubmitted: (_) => _delete(),
            ),
          ]),
        ),
        actions: [
          SoftButton(onPressed: _busy ? null : () => Navigator.pop(context, false), child: const Text('Huỷ')),
          DangerButton(
            onPressed: _busy ? null : _delete,
            child: Text(_busy ? 'Đang xoá…' : 'Xoá tài khoản'),
          ),
        ],
      );
}

/// "Ảnh của tôi": các ca đã gửi khi đăng nhập, kết quả AI và kết quả xét nghiệm của chuyên gia.
class MyCasesScreen extends StatefulWidget {
  const MyCasesScreen({super.key});

  @override
  State<MyCasesScreen> createState() => _MyCasesScreenState();
}

class _MyCasesScreenState extends State<MyCasesScreen> {
  Future<List<MyCase>>? _future;

  /// Ca có tin mới từ chuyên gia lúc mở màn này (đánh dấu "Mới"), rồi đánh dấu đã xem.
  Set<String> _newIds = const {};

  @override
  void initState() {
    super.initState();
    _newIds = context.read<CaseUpdatesModel?>()?.ids ?? const {};
    if (context.read<AuthModel>().loggedIn) _load();
  }

  void _load() {
    final api = context.read<ApiClient>();
    final auth = context.read<AuthModel>();
    final updates = context.read<CaseUpdatesModel?>();
    setState(() {
      _future = api.myCases().then((cases) {
        updates?.markSeen();
        return cases;
      }).catchError((Object e) async {
        if (e is ApiException && e.expired) await auth.expire();
        throw e;
      });
    });
  }

  Future<void> _login() async {
    final ok = await Navigator.of(context, rootNavigator: true)
        .push<bool>(MaterialPageRoute(builder: (_) => const AuthScreen()));
    if (ok == true && mounted) _load();
  }

  @override
  Widget build(BuildContext context) {
    final loggedIn = context.select<AuthModel, bool>((a) => a.loggedIn);
    return Scaffold(
      appBar: AppBar(title: const BrandBar()),
      body: !loggedIn
          ? PageList(children: [
              const ScreenHeader('Ảnh của tôi', subtitle: 'Ảnh và ca đã gửi'),
              SectionCard(
                padding: const EdgeInsets.all(22),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Icon(Icons.photo_library_outlined, size: 36, color: AppColors.brand),
                  const SizedBox(height: 12),
                  const Text('Đăng nhập để xem ảnh đã gửi',
                      style: TextStyle(fontSize: 19, fontWeight: FontWeight.w700)),
                  const SizedBox(height: 6),
                  const Text(
                    'Ảnh gửi khi đã đăng nhập được lưu vào tài khoản, kèm kết quả AI và kết quả xét nghiệm của chuyên gia.',
                    style: TextStyle(color: AppColors.muted, height: 1.5),
                  ),
                  const SizedBox(height: 16),
                  FilledButton(onPressed: _login, child: const Text('Đăng nhập / Đăng ký')),
                ]),
              ),
            ])
          : FutureBuilder<List<MyCase>>(
              future: _future,
              builder: (context, snap) {
                if (snap.connectionState != ConnectionState.done) {
                  return const Center(child: CircularProgressIndicator());
                }
                if (snap.hasError) {
                  final msg = snap.error is ApiException ? (snap.error as ApiException).message : '${snap.error}';
                  return ErrorRetry(message: msg, onRetry: _load);
                }
                final cases = snap.data ?? const [];
                return RefreshIndicator(
                  onRefresh: () async {
                    _load();
                    await _future?.catchError((_) => <MyCase>[]);
                  },
                  child: cases.isEmpty
                      ? const PageList(children: [
                          ScreenHeader('Ảnh của tôi', subtitle: 'Ảnh và ca đã gửi'),
                          Padding(
                            padding: EdgeInsets.all(32),
                            child: Text('Chưa có ảnh nào. Ảnh bạn gửi để chẩn đoán khi đã đăng nhập sẽ hiện ở đây.',
                                textAlign: TextAlign.center, style: TextStyle(color: AppColors.muted)),
                          ),
                        ])
                      : PageList(children: [
                          ScreenHeader('Ảnh của tôi', subtitle: '${cases.length} ca và yêu cầu đã gửi'),
                          for (final c in cases) _CaseCard(c, isNew: _newIds.contains(c.id)),
                        ]),
                );
              },
            ),
    );
  }
}

class _CaseCard extends StatelessWidget {
  const _CaseCard(this.c, {this.isNew = false});

  final MyCase c;

  /// Có lời nhắn / kết quả xét nghiệm mới từ lần xem trước.
  final bool isNew;

  static String _date(DateTime d) {
    String two(int n) => n.toString().padLeft(2, '0');
    return '${two(d.hour)}:${two(d.minute)} · ${two(d.day)}/${two(d.month)}/${d.year}';
  }

  @override
  Widget build(BuildContext context) {
    final api = context.read<ApiClient>();
    final lab = c.lab;
    return SectionCard(
      padding: const EdgeInsets.all(14),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(14),
            child: SizedBox(
              width: 76,
              height: 76,
              child: c.imagePath == null
                  ? ColoredBox(
                      color: AppColors.mist,
                      child: Icon(c.isRequest ? Icons.support_agent : Icons.notes, color: AppColors.brand))
                  : Image.network(
                      api.absoluteUrl(c.imagePath!),
                      headers: api.authHeaders,
                      fit: BoxFit.cover,
                      semanticLabel: 'Ảnh đã gửi',
                      errorBuilder: (_, __, ___) =>
                          const ColoredBox(color: AppColors.mist, child: Icon(Icons.broken_image_outlined)),
                    ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Wrap(spacing: 8, crossAxisAlignment: WrapCrossAlignment.center, children: [
                Text(
                    c.isRequest
                        ? 'Yêu cầu chuyên gia gọi lại'
                        : c.isWater
                            ? 'Đánh giá nước ao'
                            : 'Chẩn đoán bệnh',
                    style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.accent)),
                if (isNew)
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                    decoration: BoxDecoration(color: AppColors.bad, borderRadius: BorderRadius.circular(99)),
                    child: const Text('Mới',
                        style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: Colors.white)),
                  ),
              ]),
              const SizedBox(height: 2),
              if (c.isRequest)
                Text(c.description.isEmpty ? 'Nhờ chuyên gia gọi lại tư vấn' : c.description,
                    maxLines: 3,
                    overflow: TextOverflow.ellipsis,
                    style: AppType.body.copyWith(fontWeight: FontWeight.w600))
              else
                Text(c.aiName.isEmpty ? 'Chưa có kết quả AI' : 'AI: ${c.aiName}',
                    style: AppType.body.copyWith(fontWeight: FontWeight.w600)),
              if (c.isRequest && c.caseId.isNotEmpty)
                Text('Về ca ${c.caseId}', style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
              if (c.aiConfidence != null)
                Text('Độ tin cậy ${c.aiConfidence}%', style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
              Text('${_date(c.createdAt)} · Mã ca ${c.id}',
                  style: const TextStyle(fontSize: 12, color: AppColors.muted)),
            ]),
          ),
        ]),
        const SizedBox(height: 12),
        _StatusLine(c.status),
        if (c.reply.isNotEmpty) ...[
          const SizedBox(height: 10),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: AppColors.brandSoft, borderRadius: BorderRadius.circular(AppShape.field)),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Row(children: [
                Icon(Icons.chat_bubble_outline, size: 16, color: AppColors.brand),
                SizedBox(width: 6),
                Text('Chuyên gia nhắn', style: TextStyle(fontWeight: FontWeight.w700, color: AppColors.brand)),
              ]),
              const SizedBox(height: 4),
              Text(c.reply, style: AppType.body),
              if (c.replyAt != null)
                Text(_date(c.replyAt!), style: const TextStyle(fontSize: 12, color: AppColors.muted)),
            ]),
          ),
        ],
        const SizedBox(height: 12),
        if (c.isRequest)
          const SizedBox.shrink()
        else if (lab != null)
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: AppColors.okSoft, borderRadius: BorderRadius.circular(AppShape.field)),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Kết quả xét nghiệm: ${lab.labelName}',
                  style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.ok)),
              if (lab.method.isNotEmpty) Text('Phương pháp: ${lab.method}', style: const TextStyle(fontSize: 13)),
              if (lab.note.isNotEmpty) ...[
                const SizedBox(height: 4),
                Text(lab.note, style: AppType.body),
              ],
            ]),
          )
        else
          Wrap(spacing: 8, runSpacing: 8, crossAxisAlignment: WrapCrossAlignment.center, children: [
            const StatusTag('Chưa có kết quả xét nghiệm'),
            ContactExpertButton(caseId: c.id, topic: 'Hỏi về ca ${c.id}'),
          ]),
      ]),
    );
  }
}

/// Trạng thái xử lý của chuyên gia cho một ca / yêu cầu.
class _StatusLine extends StatelessWidget {
  const _StatusLine(this.status);

  final String status;

  @override
  Widget build(BuildContext context) {
    final (label, tone) = switch (status) {
      'da-lien-he' => ('Chuyên gia đã liên hệ', NoticeTone.ok),
      'dang-theo-doi' => ('Chuyên gia đang theo dõi', NoticeTone.warn),
      'hoan-tat' => ('Đã hoàn tất', NoticeTone.ok),
      _ => ('Đang chờ chuyên gia xem', NoticeTone.info),
    };
    return StatusTag(label, tone: tone);
  }
}
