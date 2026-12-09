import 'dart:async';

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'account_screens.dart';
import 'ai_report.dart';
import 'permissions.dart';
import 'widgets.dart';

/// Mở màn nhắn chuyên gia; chưa đăng nhập thì mời đăng nhập trước.
Future<void> openExpertChat(BuildContext context, {BuildContext? pageContext, VoidCallback? beforeOpen}) async {
  final auth = context.read<AuthModel>();
  final source = pageContext ?? context;
  if (!auth.loggedIn) {
    final ok = await confirmPermission(
      context,
      title: 'Đăng nhập để nhắn chuyên gia',
      explanation: 'Chuyên gia cần biết ai đang hỏi để trả lời và gọi lại khi cần. '
          'Tin nhắn được lưu trong tài khoản để bạn xem lại trên máy khác.',
      confirmLabel: 'Đăng nhập',
    );
    if (!ok || !context.mounted) return;
    await Navigator.of(context, rootNavigator: true).push(MaterialPageRoute<void>(builder: (_) => const AuthScreen()));
    if (!auth.loggedIn) return;
  }
  if (!context.mounted || !source.mounted) return;
  final nav = Navigator.of(source);
  beforeOpen?.call();
  await nav.push(MaterialPageRoute<void>(builder: (_) => const ExpertChatScreen()));
}

void openAiChat(BuildContext context, {ChatCaseContext? diagnosis}) =>
    Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => AiChatScreen(diagnosis: diagnosis)));

class AiChatButton extends StatelessWidget {
  const AiChatButton({super.key});

  @override
  Widget build(BuildContext context) => SizedBox.square(
        dimension: 72,
        child: FloatingActionButton(
          key: const Key('floating-ai-chat'),
          heroTag: null,
          shape: const CircleBorder(),
          onPressed: () => openAiChat(context),
          child: const Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.chat_bubble_outline),
              Padding(
                padding: EdgeInsets.symmetric(horizontal: 8),
                child: FittedBox(fit: BoxFit.scaleDown, child: Text('Hỏi AI')),
              ),
            ],
          ),
        ),
      );
}

// ---------- Trò chuyện với AI ----------

class AiChatScreen extends StatelessWidget {
  const AiChatScreen({super.key, this.diagnosis});

  final ChatCaseContext? diagnosis;

  @override
  Widget build(BuildContext context) {
    final owner = context.select<AuthModel, String?>((auth) => auth.user?.id);
    return _AiConversation(key: ValueKey(owner), diagnosis: diagnosis, owner: owner);
  }
}

class _AiConversation extends StatefulWidget {
  const _AiConversation({super.key, this.diagnosis, required this.owner});

  final ChatCaseContext? diagnosis;
  final String? owner;

  @override
  State<_AiConversation> createState() => _AiChatScreenState();
}

class _AiChatScreenState extends State<_AiConversation> {
  final _text = TextEditingController();
  final _scroll = ScrollController();
  String? _species;
  final List<ChatMessage> _messages = [];
  bool _sending = false, _askingConsent = false;
  late bool _consent;
  String? _error;

  static const _samples = [
    'Tôm nổi đầu lúc sáng sớm là sao?',
    'Nước ao xanh đậm có sao không?',
    'Cá bỏ ăn sau mưa nên làm gì?',
  ];

  @override
  void initState() {
    super.initState();
    _consent = context.read<AuthModel>().chatConsent;
    if (!_consent) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted && (context.read<CatalogModel>().catalog?.aiEnabled ?? false)) _requestConsent();
      });
    }
  }

  Future<void> _requestConsent() async {
    if (_askingConsent || _consent) return;
    _askingConsent = true;
    final auth = context.read<AuthModel>();
    final agreed = await confirmPermission(
      context,
      title: 'Cho phép lưu cuộc trò chuyện?',
      explanation: 'Cuộc trò chuyện được lưu để cải thiện câu trả lời. Chuyên gia có thể xem. '
          'Nội dung cần thiết được gửi tới dịch vụ AI để trả lời. '
          'Bạn có thể tắt trí nhớ cá nhân trong Tài khoản. Hãy bỏ thông tin liên hệ khỏi nội dung nhập.',
      confirmLabel: 'Đồng ý',
    );
    _askingConsent = false;
    if (!agreed || !mounted || auth.user?.id != widget.owner) return;
    await auth.acceptChatConsent();
    if (mounted) setState(() => _consent = true);
  }

  @override
  void dispose() {
    _text.dispose();
    _scroll.dispose();
    super.dispose();
  }

  String _defaultSpecies() {
    if (widget.diagnosis case final diagnosis?) {
      final species = context.read<CatalogModel>().catalog?.species ?? const <String, String>{};
      if (species.containsKey(diagnosis.species)) return diagnosis.species;
      for (final item in species.entries) {
        if (item.value.toLowerCase() == diagnosis.species.trim().toLowerCase()) return item.key;
      }
      return '';
    }
    if (!context.read<AuthModel>().canUseGuestPonds) return '';
    final ponds = context.read<PondModel>().ponds.where((p) => !p.harvested && p.species.isNotEmpty);
    return ponds.isEmpty ? '' : ponds.first.species;
  }

  Future<void> _send([String? preset]) async {
    final text = (preset ?? _text.text).trim();
    if (text.length < 2 || _sending || !_consent) return;
    final api = context.read<ApiClient>();
    final token = api.token;
    final auth = context.read<AuthModel>();
    final species = _species ?? _defaultSpecies();
    final history = _messages.length > 8 ? _messages.sublist(_messages.length - 8) : List.of(_messages);
    setState(() {
      _messages.add(ChatMessage(from: 'user', text: text, at: DateTime.now()));
      _sending = true;
      _error = null;
      _text.clear();
    });
    _toBottom();
    try {
      final a = await api.chatAi(
        message: text,
        history: history,
        species: species,
        region: context.read<ProfileModel>().region,
        diagnosis: widget.diagnosis,
      );
      if (!mounted || auth.user?.id != widget.owner) return;
      _messages.add(
        ChatMessage(
          id: a.id,
          from: 'ai',
          text: a.answer,
          tips: a.tips,
          askExpert: a.askExpert,
          at: DateTime.now(),
          feedbackToken: a.feedbackToken,
        ),
      );
    } on ApiException catch (e) {
      if (!mounted || auth.user?.id != widget.owner) return;
      if (e.expired && token == api.token) {
        await auth.expire();
        if (mounted) showSnack(context, e.message);
        return;
      }
      // Bỏ tin vừa gửi khỏi cuộc trò chuyện, trả lại vào ô nhập để gửi lại.
      _messages.removeLast();
      _text.text = text;
      _error = e.message;
    }
    if (!mounted) return;
    setState(() => _sending = false);
    _toBottom();
  }

  void _toBottom() => WidgetsBinding.instance.addPostFrameCallback((_) {
        if (_scroll.hasClients) {
          _scroll.animateTo(0, duration: const Duration(milliseconds: 250), curve: Curves.easeOut);
        }
      });

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog;
    final aiEnabled = catalog?.aiEnabled ?? false;
    final species = _species ?? _defaultSpecies();
    return _ChatScaffold(
      title: 'Trò chuyện với AI',
      scroll: _scroll,
      subtitle: switch (context.watch<AuthModel>().user) {
        final user? when user.chatMemory && !user.mustChangePassword => 'AI nhớ ao và các lần chẩn đoán của bạn',
        _ => 'Hỏi về bệnh, nước ao, cho ăn',
      },
      trailing: _messages.isEmpty
          ? null
          : IconButton(
              tooltip: 'Bắt đầu cuộc trò chuyện mới',
              icon: const Icon(Icons.refresh_rounded),
              onPressed: _sending ? null : () => setState(_messages.clear),
            ),
      top: catalog == null
          ? null
          : Row(children: [
              const Text('Loài nuôi', style: AppType.label),
              const SizedBox(width: 10),
              Expanded(
                child: DropdownButton<String>(
                  key: const Key('chat-species'),
                  isExpanded: true,
                  value: catalog.species.containsKey(species) ? species : '',
                  items: [
                    const DropdownMenuItem(value: '', child: Text('Chưa chọn')),
                    for (final e in catalog.species.entries) DropdownMenuItem(value: e.key, child: Text(e.value)),
                  ],
                  onChanged: (v) => setState(() => _species = v ?? ''),
                ),
              ),
            ]),
      messages: [
        for (final m in _messages) _Bubble(key: ObjectKey(m), message: m, aiReplyKind: 'chat'),
      ],
      empty: aiEnabled
          ? Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              if (widget.diagnosis case final diagnosis?)
                Notice('Ca chẩn đoán: ${diagnosis.disease} · Độ tin cậy ${diagnosis.confidence}%'),
              const Notice('AI trả lời dựa trên thư viện bệnh và cẩm nang của chuyên gia, chỉ mang tính tham khảo. '
                  'Việc gấp hoặc cần dùng thuốc, hãy nhắn chuyên gia.'),
              const SizedBox(height: 8),
              if (_consent) ...[
                const Text('Gợi ý câu hỏi', style: AppType.label),
                const SizedBox(height: 6),
                for (final s in _samples)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: SoftButton(onPressed: () => _send(s), child: Text(s)),
                  ),
              ] else
                SoftButton(onPressed: _requestConsent, child: const Text('Xem và đồng ý lưu cuộc trò chuyện')),
            ])
          : const Notice('Chức năng AI chưa bật trên máy chủ. Bạn có thể nhắn chuyên gia.'),
      typing: _sending ? 'AI đang trả lời…' : null,
      error: _error,
      footerAction: TextButton.icon(
        onPressed: () => openExpertChat(context),
        icon: const Icon(Icons.support_agent, size: 20),
        label: const Text('Nhắn chuyên gia'),
      ),
      composer: _Composer(
        controller: _text,
        enabled: aiEnabled && !_sending && _consent,
        hint: 'Nhập câu hỏi cho AI',
        onSend: _send,
      ),
    );
  }
}

// ---------- Nhắn tin với chuyên gia ----------

class ExpertChatScreen extends StatefulWidget {
  const ExpertChatScreen({super.key, this.pollEvery = const Duration(seconds: 8)});

  /// Khoảng thời gian tự tải tin mới khi đang mở màn này.
  final Duration pollEvery;

  @override
  State<ExpertChatScreen> createState() => _ExpertChatScreenState();
}

class _ExpertChatScreenState extends State<ExpertChatScreen> {
  final _text = TextEditingController();
  final _scroll = ScrollController();
  List<ChatMessage> _messages = const [];
  bool _loading = true, _sending = false;
  String? _error;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _load();
    _timer = Timer.periodic(widget.pollEvery, (_) => _load(quiet: true));
  }

  @override
  void dispose() {
    _timer?.cancel();
    _text.dispose();
    _scroll.dispose();
    super.dispose();
  }

  Future<void> _handle(ApiException e, {bool quiet = false}) async {
    if (e.expired) {
      await context.read<AuthModel>().expire();
      if (mounted && ModalRoute.of(context)?.isCurrent == true) Navigator.of(context).maybePop();
      return;
    }
    if (!quiet && mounted) setState(() => _error = e.message);
  }

  Future<void> _load({bool quiet = false}) async {
    try {
      final list = await context.read<ApiClient>().expertChat();
      if (!mounted) return;
      final grew = list.length != _messages.length;
      setState(() {
        _messages = list;
        _loading = false;
        if (!quiet) _error = null;
      });
      if (grew) _toBottom();
    } on ApiException catch (e) {
      if (mounted) setState(() => _loading = false);
      await _handle(e, quiet: quiet);
    }
  }

  Future<void> _send([String? preset]) async {
    final text = (preset ?? _text.text).trim();
    if (text.isEmpty || _sending) return;
    setState(() {
      _sending = true;
      _error = null;
    });
    try {
      final list = await context.read<ApiClient>().sendExpertChat(text);
      _text.clear();
      if (mounted) setState(() => _messages = list);
      _toBottom();
    } on ApiException catch (e) {
      await _handle(e);
    }
    if (mounted) setState(() => _sending = false);
  }

  void _toBottom() => WidgetsBinding.instance.addPostFrameCallback((_) {
        if (_scroll.hasClients) {
          _scroll.animateTo(0, duration: const Duration(milliseconds: 250), curve: Curves.easeOut);
        }
      });

  @override
  Widget build(BuildContext context) {
    final contact = context.select<CatalogModel, ContactInfo>((m) => m.catalog?.contact ?? const ContactInfo());
    return _ChatScaffold(
      title: 'Nhắn chuyên gia',
      scroll: _scroll,
      subtitle: 'Kỹ thuật viên thuỷ sản trả lời trong giờ làm việc',
      messages: [for (final m in _messages) _Bubble(message: m)],
      empty: _loading
          ? const Center(child: Padding(padding: EdgeInsets.all(24), child: CircularProgressIndicator()))
          : Notice(
              'Mô tả tình trạng ao: loài nuôi, ngày nuôi, dấu hiệu, số đo nước nếu có. Chuyên gia sẽ trả lời tại đây'
              '${contact.hotline.isNotEmpty ? '. Việc gấp, gọi ${contact.hotline}' : ''}.',
            ),
      typing: _sending ? 'Đang gửi…' : null,
      error: _error,
      footerAction: TextButton.icon(
        onPressed: () => openAiChat(context),
        icon: const Icon(Icons.auto_awesome_outlined, size: 20),
        label: const Text('Hỏi nhanh AI'),
      ),
      composer: _Composer(controller: _text, enabled: !_sending, hint: 'Nhắn cho chuyên gia', onSend: _send),
    );
  }
}

// ---------- Thành phần chung ----------

class _ChatScaffold extends StatelessWidget {
  const _ChatScaffold({
    required this.title,
    required this.subtitle,
    required this.messages,
    required this.empty,
    required this.composer,
    required this.scroll,
    this.top,
    this.trailing,
    this.typing,
    this.error,
    this.footerAction,
  });

  final String title, subtitle;
  final List<Widget> messages;
  final Widget empty, composer;
  final ScrollController scroll;
  final Widget? top, trailing, footerAction;
  final String? typing, error;

  @override
  Widget build(BuildContext context) {
    final items = <Widget>[
      if (messages.isEmpty) empty,
      ...messages,
      if (typing != null)
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(children: [
            const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2)),
            const SizedBox(width: 10),
            Text(typing!, style: AppType.caption),
          ]),
        ),
      if (error != null) Notice(error!, tone: NoticeTone.warn),
    ];
    return Scaffold(
      body: DecoratedBox(
        decoration: const BoxDecoration(gradient: AppColors.pageGradient),
        child: SafeArea(
          child: Align(
            alignment: Alignment.topCenter,
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 760),
              child: Column(children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                    const Align(alignment: Alignment.centerLeft, child: BrandBar()),
                    ScreenHeader(title, subtitle: subtitle, showBack: true, trailing: trailing),
                    if (top != null) top!,
                  ]),
                ),
                Expanded(
                  // Danh sách đảo ngược: tin mới nhất ở đáy, bàn phím mở lên không che tin cuối.
                  child: ListView(
                    controller: scroll,
                    reverse: true,
                    padding: const EdgeInsets.fromLTRB(16, 8, 16, 8),
                    children: items.reversed.toList(),
                  ),
                ),
                if (footerAction != null)
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 8),
                    child: Align(alignment: Alignment.centerRight, child: footerAction),
                  ),
                composer,
              ]),
            ),
          ),
        ),
      ),
    );
  }
}

class _Composer extends StatelessWidget {
  const _Composer({required this.controller, required this.enabled, required this.hint, required this.onSend});

  final TextEditingController controller;
  final bool enabled;
  final String hint;
  final Future<void> Function([String?]) onSend;

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.fromLTRB(12, 8, 8, 10),
        decoration: const BoxDecoration(
          color: AppColors.surface,
          boxShadow: [BoxShadow(color: Color(0x140E505A), blurRadius: 20, offset: Offset(0, -4))],
        ),
        child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Expanded(
            child: TextField(
              key: const Key('chat-input'),
              controller: controller,
              enabled: enabled,
              minLines: 1,
              maxLines: 5,
              maxLength: 1000,
              textCapitalization: TextCapitalization.sentences,
              decoration: InputDecoration(hintText: hint, counterText: ''),
              onSubmitted: enabled ? (_) => onSend() : null,
            ),
          ),
          const SizedBox(width: 8),
          IconButton.filled(
            key: const Key('chat-send'),
            tooltip: 'Gửi',
            onPressed: enabled ? () => onSend() : null,
            style: IconButton.styleFrom(
              minimumSize: const Size.square(AppSpace.touch),
              backgroundColor: AppColors.brand,
              foregroundColor: Colors.white,
            ),
            icon: const Icon(Icons.send_rounded),
          ),
        ]),
      );
}

class _Bubble extends StatelessWidget {
  const _Bubble({super.key, required this.message, this.aiReplyKind});

  final ChatMessage message;

  /// Loại báo cáo nội dung AI ('chat'); có giá trị thì tin của AI có nút báo cáo.
  final String? aiReplyKind;

  String _time(DateTime t) => '${t.hour.toString().padLeft(2, '0')}:${t.minute.toString().padLeft(2, '0')}'
      ' ${t.day.toString().padLeft(2, '0')}/${t.month.toString().padLeft(2, '0')}';

  @override
  Widget build(BuildContext context) {
    final mine = message.mine;
    final who = switch (message.from) {
      'ai' => 'Trợ lý AI',
      'staff' => message.by.isEmpty ? 'Chuyên gia' : message.by,
      _ => null,
    };
    final meta = [if (who != null) who, if (message.at != null) _time(message.at!)].join(' · ');
    return Align(
      alignment: mine ? Alignment.centerRight : Alignment.centerLeft,
      child: ConstrainedBox(
        constraints: BoxConstraints(maxWidth: MediaQuery.sizeOf(context).width.clamp(0, 760) * .82),
        child: Container(
          margin: const EdgeInsets.symmetric(vertical: 5),
          padding: const EdgeInsets.fromLTRB(14, 10, 14, 8),
          decoration: BoxDecoration(
            color: mine ? AppColors.brand : AppColors.surface,
            borderRadius: BorderRadius.only(
              topLeft: const Radius.circular(18),
              topRight: const Radius.circular(18),
              bottomLeft: Radius.circular(mine ? 18 : 6),
              bottomRight: Radius.circular(mine ? 6 : 18),
            ),
            boxShadow: mine ? null : AppShape.shadow,
          ),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            SelectableText(message.text, style: AppType.body.copyWith(color: mine ? Colors.white : AppColors.text)),
            for (final t in message.tips) ...[
              const SizedBox(height: 6),
              Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Padding(
                  padding: EdgeInsets.only(top: 2),
                  child: Icon(Icons.check_circle, size: 18, color: AppColors.brand),
                ),
                const SizedBox(width: 8),
                Expanded(child: Text(t, style: AppType.body)),
              ]),
            ],
            if (message.askExpert) ...[
              const SizedBox(height: 8),
              SoftButton(
                onPressed: () => openExpertChat(context),
                icon: Icons.support_agent,
                child: const Text('Hỏi thêm chuyên gia'),
              ),
            ],
            if (aiReplyKind == 'chat' && message.from == 'ai' && message.id.isNotEmpty) _ChatFeedback(reply: message),
            const SizedBox(height: 4),
            Row(mainAxisSize: MainAxisSize.min, children: [
              Flexible(
                child: Text(meta,
                    style:
                        AppType.caption.copyWith(color: mine ? Colors.white.withValues(alpha: .85) : AppColors.muted)),
              ),
              if (aiReplyKind != null && message.from == 'ai' && message.id.isNotEmpty)
                ReportAiButton(kind: aiReplyKind!, resultId: message.id, iconOnly: true),
            ]),
          ]),
        ),
      ),
    );
  }
}

class _ChatFeedback extends StatefulWidget {
  const _ChatFeedback({required this.reply});

  final ChatMessage reply;

  @override
  State<_ChatFeedback> createState() => _ChatFeedbackState();
}

class _ChatFeedbackState extends State<_ChatFeedback> {
  String? _selected;
  bool _saving = false;

  Future<void> _rate(String vote) async {
    if (_saving) return;
    setState(() => _saving = true);
    try {
      final details = vote == 'down'
          ? await showDialog<({String reason, String note})>(
              context: context,
              builder: (_) => const _ChatFeedbackDialog(),
            )
          : null;
      if (!mounted || (vote == 'down' && details == null)) return;
      await context.read<ApiClient>().rateChat(widget.reply, vote: vote, reason: details?.reason, note: details?.note);
      if (mounted) setState(() => _selected = vote);
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) => Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          IconButton(
            tooltip: 'Câu trả lời hữu ích',
            isSelected: _selected == 'up',
            icon: const Icon(Icons.thumb_up_outlined),
            selectedIcon: const Icon(Icons.thumb_up),
            onPressed: _saving ? null : () => _rate('up'),
          ),
          IconButton(
            tooltip: 'Câu trả lời chưa hữu ích',
            isSelected: _selected == 'down',
            icon: const Icon(Icons.thumb_down_outlined),
            selectedIcon: const Icon(Icons.thumb_down),
            onPressed: _saving ? null : () => _rate('down'),
          ),
        ],
      );
}

class _ChatFeedbackDialog extends StatefulWidget {
  const _ChatFeedbackDialog();

  @override
  State<_ChatFeedbackDialog> createState() => _ChatFeedbackDialogState();
}

class _ChatFeedbackDialogState extends State<_ChatFeedbackDialog> {
  static const _reasons = {'incorrect': 'Sai', 'unclear': 'Chưa rõ', 'not_applicable': 'Không áp dụng được'};
  final _note = TextEditingController();
  String? _reason;

  @override
  void dispose() {
    _note.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
        title: const Text('Góp ý câu trả lời'),
        scrollable: true,
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            DropdownButton<String>(
              isExpanded: true,
              hint: const Text('Chọn lý do'),
              value: _reason,
              items: [
                for (final item in _reasons.entries) DropdownMenuItem(value: item.key, child: Text(item.value)),
              ],
              onChanged: (value) => setState(() => _reason = value),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _note,
              maxLength: 500,
              maxLines: 3,
              decoration: const InputDecoration(labelText: 'Ghi thêm (không bắt buộc)'),
            ),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Hủy')),
          FilledButton(
            onPressed:
                _reason == null ? null : () => Navigator.pop(context, (reason: _reason!, note: _note.text.trim())),
            child: const Text('Gửi đánh giá'),
          ),
        ],
      );
}
