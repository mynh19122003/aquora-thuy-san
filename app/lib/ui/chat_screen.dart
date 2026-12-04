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

/// Cuộc trò chuyện với AI chỉ giữ trong lúc app đang mở (không lưu xuống máy, không lưu trên máy chủ theo phiên).
final List<ChatMessage> _aiSession = [];
bool _aiConsent = false;

/// Mở màn nhắn chuyên gia; chưa đăng nhập thì mời đăng nhập trước.
Future<void> openExpertChat(BuildContext context) async {
  final auth = context.read<AuthModel>();
  final nav = Navigator.of(context);
  if (!auth.loggedIn) {
    final ok = await confirmPermission(
      context,
      title: 'Đăng nhập để nhắn chuyên gia',
      explanation: 'Chuyên gia cần biết ai đang hỏi để trả lời và gọi lại khi cần. '
          'Tin nhắn được lưu trong tài khoản để bạn xem lại trên máy khác.',
      confirmLabel: 'Đăng nhập',
    );
    if (!ok) return;
    await nav.push(MaterialPageRoute<void>(builder: (_) => const AuthScreen()));
    if (!auth.loggedIn) return;
  }
  await nav.push(MaterialPageRoute<void>(builder: (_) => const ExpertChatScreen()));
}

void openAiChat(BuildContext context) =>
    Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => const AiChatScreen()));

// ---------- Trò chuyện với AI ----------

class AiChatScreen extends StatefulWidget {
  const AiChatScreen({super.key});

  @override
  State<AiChatScreen> createState() => _AiChatScreenState();
}

class _AiChatScreenState extends State<AiChatScreen> {
  final _text = TextEditingController();
  final _scroll = ScrollController();
  String? _species;
  bool _sending = false;
  String? _error;

  static const _samples = [
    'Tôm nổi đầu lúc sáng sớm là sao?',
    'Nước ao xanh đậm có sao không?',
    'Cá bỏ ăn sau mưa nên làm gì?',
  ];

  @override
  void dispose() {
    _text.dispose();
    _scroll.dispose();
    super.dispose();
  }

  String _defaultSpecies() {
    final ponds = context.read<PondModel>().ponds.where((p) => !p.harvested && p.species.isNotEmpty);
    return ponds.isEmpty ? '' : ponds.first.species;
  }

  Future<void> _send([String? preset]) async {
    final text = (preset ?? _text.text).trim();
    if (text.length < 2 || _sending) return;
    if (!_aiConsent) {
      _aiConsent = await confirmAiSharing(context, 'tin nhắn, loài nuôi và vùng nuôi bạn cung cấp');
      if (!_aiConsent || !mounted) return;
    }
    final species = _species ?? _defaultSpecies();
    final history = _aiSession.length > 8 ? _aiSession.sublist(_aiSession.length - 8) : List.of(_aiSession);
    setState(() {
      _aiSession.add(ChatMessage(from: 'user', text: text, at: DateTime.now()));
      _sending = true;
      _error = null;
      _text.clear();
    });
    _toBottom();
    try {
      final a = await context
          .read<ApiClient>()
          .chatAi(message: text, history: history, species: species, region: context.read<ProfileModel>().region);
      _aiSession.add(
          ChatMessage(id: a.id, from: 'ai', text: a.answer, tips: a.tips, askExpert: a.askExpert, at: DateTime.now()));
    } on ApiException catch (e) {
      // Bỏ tin vừa gửi khỏi cuộc trò chuyện, trả lại vào ô nhập để gửi lại.
      _aiSession.removeLast();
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
      subtitle: 'Hỏi về bệnh, nước ao, cho ăn',
      trailing: _aiSession.isEmpty
          ? null
          : IconButton(
              tooltip: 'Bắt đầu cuộc trò chuyện mới',
              icon: const Icon(Icons.refresh_rounded),
              onPressed: _sending ? null : () => setState(_aiSession.clear),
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
        for (final m in _aiSession) _Bubble(message: m, aiReplyKind: 'chat'),
      ],
      empty: aiEnabled
          ? Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              const Notice('AI trả lời dựa trên thư viện bệnh và cẩm nang của chuyên gia, chỉ mang tính tham khảo. '
                  'Việc gấp hoặc cần dùng thuốc, hãy nhắn chuyên gia.'),
              const SizedBox(height: 8),
              const Text('Gợi ý câu hỏi', style: AppType.label),
              const SizedBox(height: 6),
              for (final s in _samples)
                Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: SoftButton(onPressed: () => _send(s), child: Text(s)),
                ),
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
        enabled: aiEnabled && !_sending,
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
      if (mounted) Navigator.of(context).maybePop();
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
  const _Bubble({required this.message, this.aiReplyKind});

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
