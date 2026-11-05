import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../config.dart';
import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'disease_screen.dart';
import 'history_screen.dart';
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
  PickedImage? _image;
  String _species = '';
  bool _sending = false;

  @override
  void dispose() {
    for (final c in [_name, _phone, _description, _pond]) {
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
    context.read<ProfileModel>().save(name: _name.text, phone: phone);
    try {
      final res = await context.read<ApiClient>().diagnose(
            phone: phone,
            name: _name.text.trim(),
            species: _species,
            description: _description.text.trim(),
            pondInfo: _pond.text.trim(),
            image: _image,
          );
      if (!mounted) return;
      context.read<HistoryModel>().add(HistoryKind.disease, res.raw);
      setState(() {
        _image = null;
        _description.clear();
      });
      Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiagnosisResultScreen(res)));
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final aiEnabled = context.select<CatalogModel, bool>((m) => m.catalog?.aiEnabled ?? false);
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
              const SizedBox(height: 16),
              TextFormField(
                controller: _description,
                minLines: 3,
                maxLines: 6,
                decoration: const InputDecoration(
                  labelText: 'Mô tả tình trạng',
                  hintText: 'Ví dụ: tôm 35 ngày, bỏ ăn, gan nhạt màu, chết rải rác ở đáy ao…',
                  border: OutlineInputBorder(),
                  alignLabelWithHint: true,
                ),
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _pond,
                decoration: const InputDecoration(
                  labelText: 'Thông tin ao (không bắt buộc)',
                  hintText: 'Diện tích, mật độ, ngày tuổi, pH, độ mặn…',
                  border: OutlineInputBorder(),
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
              ContactFields(name: _name, phone: _phone),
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
                ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                : const Icon(Icons.biotech_outlined),
            label: Text(_sending ? 'Đang phân tích…' : 'Chẩn đoán'),
          ),
        ]),
      ),
    );
  }
}

class DiagnosisResultScreen extends StatelessWidget {
  const DiagnosisResultScreen(this.response, {super.key});

  final DiagnoseResponse response;

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog;
    final r = response.result;
    final disease = response.disease;
    final phone = context.select<ProfileModel, String>((p) => p.phone);
    final title = disease?.name ??
        switch (r.diseaseId) { 'healthy' => 'Chưa thấy dấu hiệu bệnh', _ => 'Chưa xác định được bệnh' };

    return Scaffold(
      appBar: AppBar(title: const Text('Kết quả chẩn đoán')),
      body: PageList(children: [
        SectionCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Eyebrow(r.species.isEmpty ? 'Kết quả' : r.species),
            Text(title, style: Theme.of(context).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w600)),
            if (disease != null && disease.agent.isNotEmpty) ...[
              const SizedBox(height: 4),
              Text(disease.agent, style: const TextStyle(color: AppColors.muted)),
            ],
            const SizedBox(height: 16),
            ConfidenceMeter(r.confidence),
            if (r.summary.isNotEmpty) ...[
              const SizedBox(height: 14),
              Text(r.summary, style: const TextStyle(height: 1.45)),
            ],
          ]),
        ),
        if (r.demo || r.aiError)
          Notice(
            r.aiError
                ? 'AI đang quá tải nên kết quả chỉ dựa trên mô tả. Kỹ thuật viên sẽ xem ảnh và gọi lại cho bạn.'
                : 'Kết quả chế độ thử, chưa phân tích ảnh bằng AI.',
            tone: NoticeTone.warn,
          ),
        if (r.needsLabTest)
          const Notice(
            'Nên lấy mẫu xét nghiệm PCR để khẳng định chắc chắn trước khi xử lý diện rộng.',
            tone: NoticeTone.warn,
            icon: Icons.science_outlined,
          ),
        if (r.immediateActions.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Việc cần làm ngay'),
              BulletList(r.immediateActions),
            ]),
          ),
        if (r.observedSigns.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Dấu hiệu AI nhận thấy'),
              BulletList(r.observedSigns),
            ]),
          ),
        if (disease != null)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Phác đồ điều trị'),
              BulletList(disease.protocol, numbered: true),
              Align(
                alignment: Alignment.centerLeft,
                child: TextButton.icon(
                  onPressed: () =>
                      Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiseaseScreen(disease))),
                  icon: const Icon(Icons.arrow_forward, size: 18),
                  label: const Text('Xem chi tiết bệnh'),
                ),
              ),
            ]),
          ),
        if (response.products.isNotEmpty) ...[
          const Padding(padding: EdgeInsets.only(top: 4), child: SectionTitle('Thuốc và sản phẩm đi kèm')),
          for (final p in response.products) ProductTile(p),
        ],
        if (r.differentials.isNotEmpty && catalog != null)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Có thể nhầm với'),
              for (final d in r.differentials)
                if (catalog.diseaseById[d.diseaseId] case final other?)
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    dense: true,
                    title: Text(other.name),
                    trailing: Text('${d.probability}%', style: const TextStyle(color: AppColors.muted)),
                    onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiseaseScreen(other))),
                  ),
            ]),
          ),
        if (r.photoTips.isNotEmpty) Notice('Mẹo chụp ảnh: ${r.photoTips}', icon: Icons.photo_camera_outlined),
        Notice(
          'Kết quả mang tính tham khảo. Kỹ thuật viên sẽ gọi lại${phone.isEmpty ? '' : ' số $phone'} để xác nhận và hướng dẫn liều dùng. Cần gấp, gọi $hotline.',
          icon: Icons.support_agent,
        ),
      ]),
    );
  }
}
