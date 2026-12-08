import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/feeding.dart';
import '../data/models.dart';
import '../data/water_standards.dart';
import '../state/app_state.dart';
import '../state/pending.dart';
import '../theme.dart';
import 'analyzing_screen.dart';
import 'diagnosis_result_screen.dart';
import 'history_screen.dart';
import 'media.dart';
import 'permissions.dart';
import 'voice.dart';
import 'widgets.dart';

class DiagnoseScreen extends StatefulWidget {
  const DiagnoseScreen({super.key});

  @override
  State<DiagnoseScreen> createState() => _DiagnoseScreenState();
}

class _DiagnoseScreenState extends State<DiagnoseScreen> {
  final _form = GlobalKey<FormState>();
  late final _name = TextEditingController(text: context.read<ProfileModel>().name);
  late final _phone = TextEditingController(text: context.read<ProfileModel>().phone);
  final _description = TextEditingController();
  final _pond = TextEditingController();
  final _speciesOther = TextEditingController();
  int _voiceNonce = 0;
  late final _region = TextEditingController(text: context.read<ProfileModel>().region);
  List<PickedImage> _images = [];
  String _species = '';
  String? _pondId;
  bool _sending = false, _trainConsent = false;

  @override
  void dispose() {
    for (final c in [_name, _phone, _description, _pond, _speciesOther, _region]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_form.currentState!.validate()) return;
    if (_images.isEmpty && _description.text.trim().length < 10) {
      showSnack(context, 'Vui lòng chụp ảnh hoặc mô tả tình trạng (ít nhất 10 ký tự).');
      return;
    }
    if (!await confirmAiSharing(context, 'ảnh và thông tin về tình trạng ao nuôi bạn cung cấp') || !mounted) return;
    setState(() => _sending = true);
    final phone = normalizePhone(_phone.text);
    context.read<ProfileModel>().save(name: _name.text, phone: phone, region: _region.text);
    final shots = [..._images];
    final shot = shots.firstOrNull;
    // Mã yêu cầu: nếu phải gửi lại từ hàng chờ, máy chủ nhận ra ca đã xử lý và không tạo ca trùng.
    final fields = {
      'clientRef': 'c${DateTime.now().microsecondsSinceEpoch.toRadixString(36)}${phone.substring(phone.length - 3)}',
      'phone': phone,
      'name': _name.text.trim(),
      'species': _species,
      'description': _description.text.trim(),
      'pondInfo': _pond.text.trim(),
      'region': _region.text.trim(),
      'speciesOther': _species.isEmpty ? _speciesOther.text.trim() : '',
      'trainConsent': _trainConsent ? '1' : '0',
    };
    try {
      final work = context.read<ApiClient>().diagnose(
            phone: phone,
            name: fields['name']!,
            species: _species,
            description: fields['description']!,
            pondInfo: fields['pondInfo']!,
            region: fields['region']!,
            speciesOther: fields['speciesOther']!,
            images: shots,
            trainConsent: _trainConsent,
            clientRef: fields['clientRef']!,
          );
      // Màn chờ trả về kết quả, lỗi, hoặc null nếu người dùng bấm quay lại (huỷ).
      final outcome = await Navigator.of(context)
          .push<Object>(MaterialPageRoute(builder: (_) => AnalyzingScreen(work: work, image: shot)));
      if (!mounted) return;
      if (outcome is DiagnoseResponse) {
        context.read<HistoryModel>().add(HistoryKind.disease, outcome.raw);
        setState(() {
          _images = [];
          _description.clear();
        });
        Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiagnosisResultScreen(outcome, image: shot)));
      } else if (outcome is ApiException && outcome.network) {
        // Mất mạng ở ao: lưu ca lại, có mạng app tự gửi và đưa kết quả vào Lịch sử.
        await context.read<PendingModel>().enqueue(fields, shots);
        if (!mounted) return;
        setState(() {
          _images = [];
          _description.clear();
        });
        showSnack(context, 'Chưa có mạng. Đã lưu ca này, app sẽ tự gửi khi có mạng và báo kết quả trong Lịch sử.');
      } else if (outcome is ApiException) {
        showSnack(context, outcome.message);
      }
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog;
    final aiEnabled = catalog?.aiEnabled ?? false;
    final gallery = catalog?.galleries['diagnose'] ?? const <MediaImage>[];
    // Trang chủ bấm "Nói triệu chứng": tạo nút micro mới với autoStart để bật nghe ngay.
    final nav = context.watch<NavModel>();
    if (nav.listenOnOpen) {
      nav.listenOnOpen = false;
      _voiceNonce++;
    }
    return Scaffold(
      body: SafeArea(
        bottom: false,
        child: Form(
          key: _form,
          child: PageList(children: [
            const BrandBar(),
            ScreenHeader('Chẩn đoán bệnh',
                subtitle: 'Chụp ảnh hoặc mô tả dấu hiệu',
                trailing: IconButton(
                  tooltip: 'Lịch sử',
                  icon: const Icon(Icons.history),
                  onPressed: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const HistoryScreen())),
                )),
            const _PendingBanner(),
            if (gallery.isNotEmpty)
              AutoGallery(aspectRatio: 2.6, images: gallery)
            else ...[
              const WaveHero(asset: AppPhotos.sickShrimp, semanticLabel: AppPhotos.sickShrimpLabel, height: 122),
              const Padding(
                padding: EdgeInsets.only(top: 4),
                child: Text(
                  AppPhotos.sickShrimpCredit,
                  style: AppType.caption,
                  textAlign: TextAlign.right,
                ),
              ),
            ],
            const SizedBox(height: AppSpace.gap),
            SectionCard(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                MultiImagePickerField(
                  images: _images,
                  onChanged: (imgs) => setState(() => _images = imgs),
                  hint: ImagePickerField.hasCamera
                      ? 'Chụp 1–4 ảnh: toàn thân, mang, gan tuỵ hoặc phân. Chụp gần, đủ sáng, có thể đặt trên nền trắng.'
                      : 'Chọn 1–4 ảnh rõ nét, đủ sáng: toàn thân, mang, gan tuỵ hoặc phân.',
                ),
                _PondPicker(
                  selected: _pondId,
                  onSelected: (pond, summary) => setState(() {
                    _pondId = pond?.id;
                    if (pond != null) {
                      _species = pond.species;
                      _pond.text = summary;
                    } else {
                      _pond.clear();
                    }
                  }),
                ),
                const SizedBox(height: 16),
                const SectionTitle('Đối tượng nuôi'),
                SpeciesPicker(value: _species, onChanged: (s) => setState(() => _species = s)),
                if (_species.isEmpty) ...[
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: _speciesOther,
                    textCapitalization: TextCapitalization.sentences,
                    decoration: const InputDecoration(
                      labelText: 'Tên đối tượng nuôi',
                      hintText: 'Ví dụ: lươn, ba ba, cá lóc…',
                    ),
                  ),
                ],
                const SizedBox(height: 16),
                const SectionTitle('Dấu hiệu thấy được'),
                ValueListenableBuilder<TextEditingValue>(
                  valueListenable: _description,
                  builder: (context, value, _) {
                    final lines = value.text.split('\n');
                    return Wrap(spacing: 8, runSpacing: 6, children: [
                      for (final symptom in const ['Đốm trắng', 'Đỏ thân', 'Bỏ ăn', 'Dạt bờ'])
                        HChoiceChip(
                            label: symptom,
                            selected: lines.contains(symptom),
                            onSelected: (selected) {
                              if (selected) {
                                lines.add(symptom);
                              } else {
                                lines.remove(symptom);
                              }
                              _description.text = lines.where((line) => line.isNotEmpty).join('\n');
                              _description.selection = TextSelection.collapsed(offset: _description.text.length);
                            }),
                    ]);
                  },
                ),
                const SizedBox(height: 8),
                Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Expanded(
                    child: TextFormField(
                      controller: _description,
                      minLines: 3,
                      maxLines: 6,
                      decoration: InputDecoration(
                        labelText: 'Mô tả tình trạng',
                        hintText: VoiceInputButton.supported
                            ? 'Gõ hoặc bấm micro để nói. Ví dụ: tôm 35 ngày, bỏ ăn, gan nhạt màu…'
                            : 'Ví dụ: tôm 35 ngày, bỏ ăn, gan nhạt màu…',
                        alignLabelWithHint: true,
                      ),
                    ),
                  ),
                  if (VoiceInputButton.supported) ...[
                    const SizedBox(width: 8),
                    Padding(
                      padding: const EdgeInsets.only(top: 4),
                      child: VoiceInputButton(
                          key: ValueKey(_voiceNonce), controller: _description, autoStart: _voiceNonce > 0),
                    ),
                  ],
                ]),
                const SizedBox(height: 12),
                TextFormField(
                  controller: _pond,
                  minLines: 1,
                  maxLines: 4,
                  decoration: const InputDecoration(
                    labelText: 'Thông tin ao (không bắt buộc)',
                    hintText: 'Diện tích, mật độ, ngày tuổi, pH, độ mặn…',
                  ),
                ),
              ]),
            ),
            SectionCard(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                const SectionTitle('Liên hệ'),
                const Text('Kỹ thuật viên sẽ gọi lại để xác nhận kết quả và tư vấn điều trị miễn phí.',
                    style: AppType.body),
                const SizedBox(height: 12),
                ContactFields(name: _name, phone: _phone, region: _region),
              ]),
            ),
            if (_images.isNotEmpty)
              TrainConsentTile(value: _trainConsent, onChanged: (v) => setState(() => _trainConsent = v)),
            Notice(
              aiEnabled
                  ? 'Kết quả do AI phân tích, mang tính tham khảo với độ chính xác mục tiêu 80–90%. Mỗi kết quả đều kèm độ tin cậy; bệnh do virus cần xét nghiệm PCR để khẳng định.'
                  : 'Máy chủ đang chạy chế độ thử (chưa kết nối AI). Kết quả chỉ dựa trên từ khoá trong mô tả.',
              tone: aiEnabled ? NoticeTone.info : NoticeTone.warn,
            ),
          ]),
        ),
      ),
      bottomNavigationBar: BottomActionBar(
          child: SizedBox(
        width: double.infinity,
        child: PrimaryButton(
          onPressed: _sending ? null : _submit,
          icon: _sending
              ? const SizedBox.square(dimension: 20, child: CircularProgressIndicator(strokeWidth: 2))
              : const Icon(Icons.biotech_outlined),
          child: Text(_sending ? 'Đang phân tích…' : 'Chẩn đoán'),
        ),
      )),
    );
  }
}

/// Chọn ao trong "Ao của tôi" để tự điền loài và thông tin ao (ngày nuôi, mật độ, cỡ con, lượng ăn, nước đo gần nhất).
class _PondPicker extends StatelessWidget {
  const _PondPicker({required this.selected, required this.onSelected});

  final String? selected;
  final void Function(Pond? pond, String summary) onSelected;

  @override
  Widget build(BuildContext context) {
    final ponds = context.watch<PondModel?>()?.ponds.where((p) => !p.harvested).toList() ?? const [];
    if (ponds.isEmpty) return const SizedBox.shrink();
    final catalog = context.watch<CatalogModel>().catalog;
    final labels = {for (final p in waterParams) p.key: p.label};
    return Padding(
      padding: const EdgeInsets.only(top: 16),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const SectionTitle('Ao đang nuôi (không bắt buộc)'),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final p in ponds)
            ChoiceChip(
              label: Text(p.name),
              selected: selected == p.id,
              onSelected: (on) => onSelected(
                on ? p : null,
                on ? pondSummary(p, catalog?.speciesName(p.species) ?? p.species, labels) : '',
              ),
            ),
        ]),
        const SizedBox(height: 4),
        const Text('Thông tin ao, lượng ăn và chỉ số nước gần nhất được gửi kèm để chẩn đoán chính xác hơn.',
            style: AppType.caption),
      ]),
    );
  }
}

/// Báo ca đang chờ gửi (mất mạng) và ca vừa gửi được từ hàng chờ.
class _PendingBanner extends StatelessWidget {
  const _PendingBanner();

  @override
  Widget build(BuildContext context) {
    final pending = context.watch<PendingModel?>();
    if (pending == null) return const SizedBox.shrink();
    final waiting = pending.items.where((c) => c.error == null && c.hasAiConsent).length;
    final needsConsent = pending.items.where((c) => c.error == null && !c.hasAiConsent);
    final failed = pending.items.where((c) => c.error != null).toList();
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      if (pending.sentUnseen > 0)
        SectionCard(
          child: Row(children: [
            const Icon(Icons.check_circle, color: AppColors.ok),
            const SizedBox(width: 10),
            Expanded(child: Text('Đã gửi ${pending.sentUnseen} ca đang chờ. Kết quả có trong Lịch sử.')),
            TextButton(
              onPressed: () {
                pending.markSeen();
                Navigator.of(context).push(MaterialPageRoute(builder: (_) => const HistoryScreen()));
              },
              child: const Text('Xem'),
            ),
          ]),
        ),
      if (waiting > 0)
        SectionCard(
          tint: true,
          child: Row(children: [
            const Icon(Icons.cloud_upload_outlined, color: AppColors.warn),
            const SizedBox(width: 10),
            Expanded(child: Text('$waiting ca đang chờ gửi (chưa có mạng). App tự gửi khi có mạng.')),
            TextButton(
              onPressed: pending.sending ? null : pending.trySend,
              child: Text(pending.sending ? 'Đang gửi…' : 'Gửi ngay'),
            ),
          ]),
        ),
      for (final c in needsConsent)
        SectionCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Ca "${c.title}" đang chờ bạn đồng ý gửi cho AI.', maxLines: 3, overflow: TextOverflow.ellipsis),
            Wrap(children: [
              TextButton(onPressed: () => pending.remove(c), child: const Text('Xoá')),
              TextButton(
                onPressed: pending.sending
                    ? null
                    : () async {
                        if (await confirmAiSharing(context, 'ảnh và thông tin ao nuôi của ca đang chờ') &&
                            context.mounted) {
                          await pending.approveAiSharing(c);
                        }
                      },
                child: const Text('Xác nhận gửi'),
              ),
            ]),
          ]),
        ),
      for (final c in failed)
        SectionCard(
          child: Row(children: [
            const Icon(Icons.error_outline, color: AppColors.bad),
            const SizedBox(width: 10),
            Expanded(
                child:
                    Text('Không gửi được ca "${c.title}": ${c.error}', maxLines: 3, overflow: TextOverflow.ellipsis)),
            TextButton(onPressed: () => pending.remove(c), child: const Text('Xoá')),
          ]),
        ),
    ]);
  }
}
