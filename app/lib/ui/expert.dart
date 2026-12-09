import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'account_screens.dart';
import 'chat_screen.dart';
import 'widgets.dart';

/// Nút "Liên hệ chuyên gia" — có ở mọi màn kết quả để người nuôi được tư vấn chuyên sâu.
class ContactExpertButton extends StatelessWidget {
  const ContactExpertButton({super.key, this.caseId = '', this.topic = '', this.filled = false});

  /// Mã ca (nếu có) để chuyên gia mở đúng ca.
  final String caseId;

  /// Nội dung gợi sẵn trong yêu cầu, ví dụ tên bệnh AI nghi ngờ.
  final String topic;
  final bool filled;

  @override
  Widget build(BuildContext context) {
    void open() => ContactExpertSheet.show(context, caseId: caseId, topic: topic);
    const label = Text('Liên hệ chuyên gia');
    const icon = Icon(Icons.support_agent, size: 20);
    return filled
        ? PrimaryButton(onPressed: open, icon: icon, child: label)
        : OutlinedButton.icon(onPressed: open, icon: icon, label: label);
  }
}

class ContactExpertSheet extends StatefulWidget {
  const ContactExpertSheet({
    super.key,
    required this.caseId,
    required this.topic,
    required this.onExpertChat,
    required this.onAiChat,
  });

  final String caseId, topic;
  final VoidCallback onExpertChat, onAiChat;

  static Future<void> show(BuildContext context, {String caseId = '', String topic = ''}) => showModalBottomSheet<void>(
        context: context,
        useRootNavigator: true,
        isScrollControlled: true,
        useSafeArea: true,
        showDragHandle: true,
        backgroundColor: AppColors.bg,
        builder: (sheetContext) => ContactExpertSheet(
          caseId: caseId,
          topic: topic,
          onExpertChat: () => openExpertChat(
            sheetContext,
            pageContext: context,
            beforeOpen: () => Navigator.of(sheetContext).pop(),
          ),
          onAiChat: () {
            Navigator.of(sheetContext).pop();
            if (context.mounted) openAiChat(context);
          },
        ),
      );

  @override
  State<ContactExpertSheet> createState() => _ContactExpertSheetState();
}

class _ContactExpertSheetState extends State<ContactExpertSheet> {
  final _form = GlobalKey<FormState>();
  late final TextEditingController _phone, _message;
  bool _sending = false, _sent = false;
  String? _sendError;

  @override
  void initState() {
    super.initState();
    _phone = TextEditingController(text: context.read<AuthModel>().user?.phone ?? context.read<ProfileModel>().phone);
    _message = TextEditingController(text: widget.topic);
  }

  @override
  void dispose() {
    _phone.dispose();
    _message.dispose();
    super.dispose();
  }

  Future<void> _send() async {
    if (!_form.currentState!.validate()) return;
    setState(() {
      _sending = true;
      _sendError = null;
    });
    final phone = normalizePhone(_phone.text);
    try {
      await context.read<ApiClient>().contactExpert(
            phone: phone,
            name: context.read<AuthModel>().user?.name ?? context.read<ProfileModel>().name,
            message: _message.text.trim(),
            caseId: widget.caseId,
            region: context.read<ProfileModel>().region,
          );
      if (!mounted) return;
      context.read<ProfileModel>().save(phone: phone);
      setState(() => _sent = true);
    } on ApiException catch (e) {
      if (mounted) setState(() => _sendError = e.message);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  Future<void> _open(Uri uri) async {
    final ok = await launchUrl(uri, mode: LaunchMode.externalApplication).catchError((_) => false);
    if (!ok && mounted) showSnack(context, 'Không mở được trên máy này. Số liên hệ: ${uri.path}');
  }

  @override
  Widget build(BuildContext context) {
    final contact = context.select<CatalogModel, ContactInfo>((m) => m.catalog?.contact ?? const ContactInfo());
    String digits(String s) => s.replaceAll(RegExp(r'[^0-9+]'), '');
    return Padding(
      padding: EdgeInsets.fromLTRB(20, 0, 20, 20 + MediaQuery.viewInsetsOf(context).bottom),
      child: SingleChildScrollView(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 560),
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, children: [
              const BrandBar(),
              const ScreenHeader('Liên hệ chuyên gia', subtitle: 'Kỹ thuật viên thuỷ sản'),
              const Text('Tư vấn chăm ao, hướng dẫn liều dùng và cách gửi mẫu xét nghiệm.', style: AppType.body),
              if (widget.caseId.isNotEmpty) ...[
                const SizedBox(height: 10),
                Text('Mã ca: ${widget.caseId}', style: const TextStyle(fontWeight: FontWeight.w600)),
              ],
              const SizedBox(height: 14),
              SectionCard(
                padding: EdgeInsets.zero,
                tint: true,
                child: Column(children: [
                  ListRowH(
                    key: const Key('open-expert-chat'),
                    icon: Icons.forum_outlined,
                    title: 'Nhắn tin với chuyên gia',
                    subtitle: 'Trò chuyện ngay trong app, xem lại khi chuyên gia trả lời',
                    onTap: widget.onExpertChat,
                  ),
                  const Divider(height: 1),
                  ListRowH(
                    key: const Key('open-ai-chat'),
                    icon: Icons.auto_awesome_outlined,
                    title: 'Trò chuyện với AI',
                    subtitle: 'Hỏi nhanh về bệnh, nước ao, cho ăn',
                    onTap: widget.onAiChat,
                  ),
                ]),
              ),
              if (contact.hotline.isNotEmpty)
                SectionCard(
                  padding: EdgeInsets.zero,
                  tint: true,
                  child: ListRowH(
                    icon: Icons.call_outlined,
                    title: 'Gọi ${contact.hotline}',
                    subtitle: 'Đường dây kỹ thuật',
                    onTap: () => _open(Uri(scheme: 'tel', path: digits(contact.hotline))),
                  ),
                ),
              if (contact.zalo.isNotEmpty)
                SectionCard(
                  padding: EdgeInsets.zero,
                  child: ListRowH(
                    icon: Icons.chat_outlined,
                    title: 'Nhắn Zalo ${contact.zalo}',
                    subtitle: 'Gửi thêm ảnh, video cho chuyên gia',
                    onTap: () => _open(Uri.parse('https://zalo.me/${digits(contact.zalo)}')),
                  ),
                ),
              SectionCard(
                child: _sent
                    ? const Row(children: [
                        Icon(Icons.check_circle, color: AppColors.ok),
                        SizedBox(width: 10),
                        Expanded(child: Text('Đã gửi yêu cầu. Chuyên gia sẽ gọi lại cho bạn sớm.')),
                      ])
                    : Form(
                        key: _form,
                        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                          const SectionTitle('Yêu cầu chuyên gia gọi lại'),
                          PhoneField(controller: _phone),
                          const SizedBox(height: 12),
                          TextFormField(
                            controller: _message,
                            minLines: 2,
                            maxLines: 4,
                            decoration:
                                const InputDecoration(labelText: 'Nội dung tư vấn', helperText: 'Không bắt buộc'),
                          ),
                          const SizedBox(height: 14),
                          if (_sendError case final error?) ...[
                            Semantics(
                              liveRegion: true,
                              child: Text(
                                error,
                                key: const Key('contact-send-error'),
                                style: const TextStyle(color: AppColors.bad),
                              ),
                            ),
                            const SizedBox(height: 12),
                          ],
                          PrimaryButton(
                            onPressed: _sending ? null : _send,
                            child: Text(_sending ? 'Đang gửi…' : 'Gửi yêu cầu'),
                          ),
                        ]),
                      ),
              ),
            ]),
          ),
        ),
      ),
    );
  }
}

/// Thẻ "Nên gửi mẫu xét nghiệm": hiện khi AI không xác định được hoặc độ tin cậy thấp.
/// Người nuôi ghi MÃ CA lên mẫu để chuyên gia nhập kết quả xét nghiệm vào đúng ca (và đưa ảnh vào kho dữ liệu AI).
class LabSampleCard extends StatelessWidget {
  const LabSampleCard(
      {super.key, required this.caseId, required this.confidence, this.isWater = false, this.unknown = false});

  final String caseId;
  final int confidence;
  final bool isWater, unknown;

  /// Có nên gợi ý gửi mẫu không: AI không xác định được, hoặc độ tin cậy không vượt ngưỡng.
  static bool needed({required int confidence, required int threshold, bool unknown = false}) =>
      unknown || confidence <= threshold;

  @override
  Widget build(BuildContext context) {
    final contact = context.select<CatalogModel, ContactInfo>((m) => m.catalog?.contact ?? const ContactInfo());
    final loggedIn = context.select<AuthModel, bool>((a) => a.loggedIn);
    final what = isWater ? 'mẫu nước ao' : 'mẫu tôm, cá';
    return Container(
      margin: const EdgeInsets.only(bottom: 14),
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(color: AppColors.warnSoft, borderRadius: BorderRadius.circular(AppShape.card)),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const Row(children: [
          Icon(Icons.science_outlined, color: AppColors.warn),
          SizedBox(width: 10),
          Expanded(child: Text('Nên gửi mẫu xét nghiệm', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700))),
        ]),
        const SizedBox(height: 8),
        Text(
          unknown
              ? 'AI chưa xác định được nguyên nhân. Gửi $what để chuyên gia xét nghiệm và cho kết quả chính xác.'
              : 'AI chưa đủ chắc chắn (độ tin cậy $confidence%). Gửi $what để chuyên gia xét nghiệm và cho kết quả chính xác.',
          style: AppType.body,
        ),
        if (caseId.isNotEmpty) ...[
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.fromLTRB(14, 10, 6, 10),
            decoration: BoxDecoration(color: AppColors.surface, borderRadius: BorderRadius.circular(AppShape.field)),
            child: Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Text('Mã ca (ghi lên túi mẫu)', style: TextStyle(fontSize: 12, color: AppColors.muted)),
                  SelectableText(caseId,
                      style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, letterSpacing: 1.2)),
                ]),
              ),
              IconButton(
                tooltip: 'Sao chép mã ca',
                icon: const Icon(Icons.copy, size: 20),
                onPressed: () {
                  Clipboard.setData(ClipboardData(text: caseId));
                  showSnack(context, 'Đã sao chép mã ca $caseId');
                },
              ),
            ]),
          ),
        ],
        const SizedBox(height: 12),
        NumberedSteps([
          if (caseId.isNotEmpty) 'Ghi mã ca lên túi đựng mẫu.',
          contact.labAddress.isNotEmpty
              ? 'Gửi mẫu tới: ${contact.labAddress}'
              : 'Bấm "Liên hệ chuyên gia" để nhận hướng dẫn lấy mẫu và địa chỉ gửi.',
          loggedIn
              ? 'Kết quả xét nghiệm sẽ hiện trong mục "Ảnh của tôi" và chuyên gia sẽ gọi báo.'
              : 'Chuyên gia sẽ gọi báo kết quả. Lần sau đăng nhập trước khi gửi ảnh để xem kết quả ngay trong app.',
        ]),
        if (contact.labNote.isNotEmpty) ...[
          const SizedBox(height: 8),
          Text(contact.labNote, style: AppType.body),
        ],
        const SizedBox(height: 14),
        Wrap(spacing: 10, runSpacing: 10, children: [
          ContactExpertButton(caseId: caseId, topic: 'Gửi mẫu xét nghiệm cho ca $caseId'),
          if (!loggedIn)
            TextButton(
              onPressed: () => Navigator.of(context, rootNavigator: true)
                  .push(MaterialPageRoute(builder: (_) => const AuthScreen())),
              child: const Text('Đăng nhập / Đăng ký'),
            ),
        ]),
      ]),
    );
  }
}
