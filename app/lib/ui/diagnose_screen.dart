import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'analyzing_screen.dart';
import 'diagnosis_result_screen.dart';
import 'history_screen.dart';
import 'media.dart';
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
  PickedImage? _image;
  String _species = '';
  bool _sending = false;

  @override
  void dispose() {
    for (final c in [_name, _phone, _description, _pond, _speciesOther, _region]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_form.currentState!.validate()) return;
    if (_image == null && _description.text.trim().length < 10) {
      showSnack(context, 'Vui lòng chụp ảnh hoặc mô tả tình trạng (ít nhất 10 ký tự).');
      return;
    }
    setState(() => _sending = true);
    final phone = normalizePhone(_phone.text);
    context.read<ProfileModel>().save(name: _name.text, phone: phone, region: _region.text);
    final shot = _image;
    try {
      final work = context.read<ApiClient>().diagnose(
            phone: phone,
            name: _name.text.trim(),
            species: _species,
            description: _description.text.trim(),
            pondInfo: _pond.text.trim(),
            region: _region.text.trim(),
            speciesOther: _species.isEmpty ? _speciesOther.text.trim() : '',
            image: shot,
          );
      // Màn chờ trả về kết quả, lỗi, hoặc null nếu người dùng bấm quay lại (huỷ).
      final outcome = await Navigator.of(context)
          .push<Object>(MaterialPageRoute(builder: (_) => AnalyzingScreen(work: work, image: shot)));
      if (!mounted) return;
      if (outcome is DiagnoseResponse) {
        context.read<HistoryModel>().add(HistoryKind.disease, outcome.raw);
        setState(() {
          _image = null;
          _description.clear();
        });
        Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiagnosisResultScreen(outcome, image: shot)));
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
    // Trang chủ bấm "Nói triệu chứng": tạo nút micro mới với autoStart để bật nghe ngay.
    final nav = context.watch<NavModel>();
    if (nav.listenOnOpen) {
      nav.listenOnOpen = false;
      _voiceNonce++;
    }
    return Scaffold(
      appBar: AppBar(
        title: const Text('Chẩn đoán bệnh'),
        actions: [
          IconButton(
            tooltip: 'Lịch sử',
            icon: const Icon(Icons.history),
            onPressed: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const HistoryScreen())),
          ),
        ],
      ),
      body: Form(
        key: _form,
        child: PageList(children: [
          AutoGallery(
            aspectRatio: 2.2, // thấp hơn để phần chụp ảnh vẫn nằm trong màn hình đầu
            images: catalog?.galleries['diagnose'] ?? const [],
            placeholders: const [
              GalleryPlaceholder(Icons.set_meal_outlined, 'Ảnh cá, tôm bệnh mẫu'),
              GalleryPlaceholder(Icons.center_focus_strong_outlined, 'Chụp gần vùng bị bệnh'),
            ],
          ),
          const Eyebrow('Gửi ảnh — nhận kết quả trong khoảng 30 giây'),
          Text('Chụp rõ vùng bị bệnh: mang, gan tuỵ, thân, vỏ hoặc phân.',
              style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.muted)),
          const SizedBox(height: 12),
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              ImagePickerField(
                image: _image,
                onChanged: (img) => setState(() => _image = img),
                hint: 'Chụp gần, đủ sáng, có thể đặt tôm/cá trên nền trắng.',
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
              Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Expanded(
                  child: TextFormField(
                    controller: _description,
                    minLines: 3,
                    maxLines: 6,
                    decoration: const InputDecoration(
                      labelText: 'Mô tả tình trạng',
                      hintText: 'Gõ hoặc bấm micro để nói. Ví dụ: tôm 35 ngày, bỏ ăn, gan nhạt màu…',
                      alignLabelWithHint: true,
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                Padding(
                  padding: const EdgeInsets.only(top: 4),
                  child: VoiceInputButton(
                      key: ValueKey(_voiceNonce), controller: _description, autoStart: _voiceNonce > 0),
                ),
              ]),
              const SizedBox(height: 12),
              TextFormField(
                controller: _pond,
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
                  style: TextStyle(color: AppColors.muted, fontSize: 13)),
              const SizedBox(height: 12),
              ContactFields(name: _name, phone: _phone, region: _region),
            ]),
          ),
          Notice(
            aiEnabled
                ? 'Kết quả do AI phân tích, mang tính tham khảo với độ chính xác mục tiêu 80–90%. Mỗi kết quả đều kèm độ tin cậy; bệnh do virus cần xét nghiệm PCR để khẳng định.'
                : 'Máy chủ đang chạy chế độ thử (chưa kết nối AI). Kết quả chỉ dựa trên từ khoá trong mô tả.',
            tone: aiEnabled ? NoticeTone.info : NoticeTone.warn,
          ),
          FilledButton.icon(
            onPressed: _sending ? null : _submit,
            style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(50)),
            icon: _sending
                ? const SizedBox(
                    width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                : const Icon(Icons.biotech_outlined),
            label: Text(_sending ? 'Đang phân tích…' : 'Chẩn đoán'),
          ),
        ]),
      ),
    );
  }
}
