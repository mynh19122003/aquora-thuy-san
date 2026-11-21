import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'expert.dart';
import 'widgets.dart';

/// Đăng nhập / đăng ký bằng số điện thoại và mật khẩu. Trả về true khi thành công.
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
        await auth.register(phone, _password.text, name: _name.text.trim());
      } else {
        await auth.login(phone, _password.text);
      }
      if (!mounted) return;
      final profile = context.read<ProfileModel>();
      if (profile.phone.isEmpty) profile.save(phone: phone);
      if (profile.name.isEmpty && (auth.user?.name ?? '').isNotEmpty) profile.save(name: auth.user!.name);
      Navigator.of(context).pop(true);
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) => Scaffold(
        appBar: AppBar(title: Text(_register ? 'Đăng ký tài khoản' : 'Đăng nhập')),
        body: Form(
          key: _form,
          child: PageList(maxWidth: 520, children: [
            SegmentedButton<bool>(
              segments: const [
                ButtonSegment(value: false, label: Text('Đăng nhập')),
                ButtonSegment(value: true, label: Text('Đăng ký')),
              ],
              selected: {_register},
              showSelectedIcon: false,
              onSelectionChanged: (v) => setState(() => _register = v.first),
            ),
            const SizedBox(height: 18),
            SectionCard(
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                TextFormField(
                  controller: _phone,
                  keyboardType: TextInputType.phone,
                  autofillHints: const [AutofillHints.telephoneNumber],
                  decoration: const InputDecoration(labelText: 'Số điện thoại *'),
                  validator: validatePhone,
                ),
                if (_register) ...[
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: _name,
                    textCapitalization: TextCapitalization.words,
                    decoration: const InputDecoration(labelText: 'Họ tên (không bắt buộc)'),
                  ),
                ],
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
                const SizedBox(height: 18),
                FilledButton(
                  onPressed: _busy ? null : _submit,
                  child: Text(_busy ? 'Đang xử lý…' : (_register ? 'Đăng ký' : 'Đăng nhập')),
                ),
              ]),
            ),
            const Notice(
              'Ảnh bạn gửi khi đã đăng nhập được lưu vào tài khoản: chỉ bạn và chuyên gia Aquora xem được. '
              'Ảnh gửi khi chưa đăng nhập chỉ chuyên gia xem được.',
              icon: Icons.lock_outline,
            ),
            if (!_register)
              const Text('Quên mật khẩu? Bấm "Liên hệ chuyên gia" ở màn Tài khoản để được hỗ trợ đặt lại.',
                  style: TextStyle(fontSize: 12.5, color: AppColors.muted)),
          ]),
        ),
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

  @override
  void initState() {
    super.initState();
    if (context.read<AuthModel>().loggedIn) _load();
  }

  void _load() {
    final api = context.read<ApiClient>();
    final auth = context.read<AuthModel>();
    setState(() {
      _future = api.myCases().catchError((Object e) async {
        if (e is ApiException && e.message.contains('hết hạn')) await auth.expire();
        throw e;
      });
    });
  }

  Future<void> _login() async {
    final ok = await Navigator.of(context).push<bool>(MaterialPageRoute(builder: (_) => const AuthScreen()));
    if (ok == true && mounted) _load();
  }

  @override
  Widget build(BuildContext context) {
    final loggedIn = context.select<AuthModel, bool>((a) => a.loggedIn);
    return Scaffold(
      appBar: AppBar(title: const Text('Ảnh của tôi')),
      body: !loggedIn
          ? PageList(children: [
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
                      ? ListView(children: const [
                          Padding(
                            padding: EdgeInsets.all(32),
                            child: Text('Chưa có ảnh nào. Ảnh bạn gửi để chẩn đoán khi đã đăng nhập sẽ hiện ở đây.',
                                textAlign: TextAlign.center, style: TextStyle(color: AppColors.muted)),
                          ),
                        ])
                      : PageList(children: [for (final c in cases) _CaseCard(c)]),
                );
              },
            ),
    );
  }
}

class _CaseCard extends StatelessWidget {
  const _CaseCard(this.c);

  final MyCase c;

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
                  ? const ColoredBox(color: AppColors.mist, child: Icon(Icons.notes, color: AppColors.brand))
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
              Text(c.isWater ? 'Đánh giá nước ao' : 'Chẩn đoán bệnh',
                  style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.accent)),
              const SizedBox(height: 2),
              Text(c.aiName.isEmpty ? 'Chưa có kết quả AI' : 'AI: ${c.aiName}',
                  style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600)),
              if (c.aiConfidence != null)
                Text('Độ tin cậy ${c.aiConfidence}%', style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
              Text('${_date(c.createdAt)} · Mã ca ${c.id}', style: const TextStyle(fontSize: 12, color: AppColors.muted)),
            ]),
          ),
        ]),
        const SizedBox(height: 12),
        if (lab != null)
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
                Text(lab.note, style: const TextStyle(fontSize: 13.5, height: 1.45)),
              ],
            ]),
          )
        else
          Row(children: [
            const Expanded(child: Align(alignment: Alignment.centerLeft, child: StatusTag('Chưa có kết quả xét nghiệm'))),
            ContactExpertButton(caseId: c.id, topic: 'Hỏi về ca ${c.id}'),
          ]),
      ]),
    );
  }
}
