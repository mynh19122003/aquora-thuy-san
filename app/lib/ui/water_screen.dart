import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../config.dart';
import '../data/api_client.dart';
import '../data/models.dart';
import '../data/water_standards.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'widgets.dart';

/// Quản lý nước: nhập 7 chỉ tiêu để đối chiếu ngưỡng, hoặc chụp ảnh nước ao / que test để AI đánh giá.
class WaterScreen extends StatefulWidget {
  const WaterScreen({super.key});

  @override
  State<WaterScreen> createState() => _WaterScreenState();
}

class _WaterScreenState extends State<WaterScreen> {
  final _values = {for (final p in waterParams) p.key: TextEditingController()};
  final _form = GlobalKey<FormState>();
  late final _name = TextEditingController(text: context.read<ProfileModel>().name);
  late final _phone = TextEditingController(text: context.read<ProfileModel>().phone);
  String _species = 'tom-the';
  String _photoSpecies = '';
  PickedImage? _image;
  bool _sending = false;

  @override
  void dispose() {
    for (final c in [..._values.values, _name, _phone]) {
      c.dispose();
    }
    super.dispose();
  }

  /// Số đo đã nhập, dạng "pH 8,9; Kiềm 95 mg/L" để gửi kèm ảnh.
  String get _paramsText => [
        for (final p in waterParams)
          if (parseNumber(_values[p.key]!.text) case final v?) '${p.label} ${formatNumber(v)} ${p.unit}'.trim(),
      ].join('; ');

  Future<void> _sendPhoto() async {
    final image = _image;
    if (image == null) {
      showSnack(context, 'Vui lòng chụp hoặc chọn ảnh nước ao / que test.');
      return;
    }
    if (!_form.currentState!.validate()) return;
    setState(() => _sending = true);
    final phone = normalizePhone(_phone.text);
    context.read<ProfileModel>().save(name: _name.text, phone: phone);
    try {
      final res = await context.read<ApiClient>().diagnoseWater(
            phone: phone,
            name: _name.text.trim(),
            species: _photoSpecies,
            params: _paramsText,
            image: image,
          );
      if (!mounted) return;
      context.read<HistoryModel>().add(HistoryKind.water, res.raw);
      setState(() => _image = null);
      Navigator.of(context).push(MaterialPageRoute(builder: (_) => WaterResultScreen(res)));
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) => DefaultTabController(
        length: 2,
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Quản lý nước ao'),
            bottom: const TabBar(tabs: [Tab(text: 'Nhập chỉ số'), Tab(text: 'Chụp ảnh nước')]),
          ),
          body: TabBarView(children: [_paramsTab(), _photoTab()]),
        ),
      );

  Widget _paramsTab() {
    final std = waterStandards[_species]!;
    return PageList(children: [
      const Text('Nên đo pH và oxy 2 lần/ngày (6 giờ sáng, 14 giờ chiều); kiềm và khí độc 2–3 lần/tuần.',
          style: TextStyle(color: AppColors.muted, fontSize: 13)),
      const SizedBox(height: 12),
      SectionCard(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          const SectionTitle('Đối tượng nuôi'),
          SpeciesPicker(
            value: _species,
            only: waterStandards.keys.toSet(),
            allowUnknown: false,
            onChanged: (s) => setState(() => _species = s),
          ),
          const SizedBox(height: 16),
          LayoutBuilder(builder: (context, c) {
            final w = c.maxWidth >= 520 ? (c.maxWidth - 24) / 3 : (c.maxWidth - 12) / 2;
            return Wrap(spacing: 12, runSpacing: 12, children: [
              for (final p in waterParams)
                SizedBox(
                  width: w,
                  child: TextField(
                    controller: _values[p.key],
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    onChanged: (_) => setState(() {}),
                    decoration: InputDecoration(
                      labelText: p.unit.isEmpty ? p.label : '${p.label} (${p.unit})',
                      helperText: 'Tối ưu ${rangeText(std[p.key]!)}',
                      border: const OutlineInputBorder(),
                      isDense: true,
                    ),
                  ),
                ),
            ]);
          }),
        ]),
      ),
      _WaterEvaluation(species: _species, values: {
        for (final p in waterParams)
          if (parseNumber(_values[p.key]!.text) case final v?) p.key: v,
      }),
    ]);
  }

  Widget _photoTab() => Form(
        key: _form,
        child: PageList(children: [
          const Text(
              'Chụp mặt nước ao lúc 9–15 giờ (đủ sáng, không ngược nắng), hoặc chụp que / lọ test cạnh bảng màu.',
              style: TextStyle(color: AppColors.muted, fontSize: 13)),
          const SizedBox(height: 12),
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              ImagePickerField(
                image: _image,
                onChanged: (img) => setState(() => _image = img),
                hint: 'Ảnh màu nước ao hoặc que test nước',
              ),
              const SizedBox(height: 16),
              const SectionTitle('Đối tượng nuôi'),
              SpeciesPicker(value: _photoSpecies, onChanged: (s) => setState(() => _photoSpecies = s)),
              if (_paramsText.isNotEmpty) ...[
                const SizedBox(height: 12),
                Notice('Gửi kèm số đo đã nhập: $_paramsText', icon: Icons.straighten),
              ],
            ]),
          ),
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Liên hệ'),
              ContactFields(name: _name, phone: _phone),
            ]),
          ),
          const Notice(
              'Màu nước chỉ cho biết tình trạng tảo, độ đục và nguy cơ — không thay được việc đo pH, oxy, khí độc. Độ tin cậy của mỗi kết quả được ghi rõ.'),
          FilledButton.icon(
            onPressed: _sending ? null : _sendPhoto,
            style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(50)),
            icon: _sending
                ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                : const Icon(Icons.water_drop_outlined),
            label: Text(_sending ? 'Đang phân tích…' : 'Đánh giá nước'),
          ),
        ]),
      );
}

class _WaterEvaluation extends StatelessWidget {
  const _WaterEvaluation({required this.species, required this.values});

  final String species;
  final Map<String, double> values;

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog!;
    final std = waterStandards[species]!;
    final rows = [
      for (final p in waterParams)
        if (values[p.key] case final v?) (param: p, value: v, j: judgeWater(v, std[p.key]!)),
    ];
    if (rows.isEmpty) {
      return const Notice('Nhập ít nhất một chỉ tiêu để được đánh giá.');
    }
    final bad = rows.where((r) => r.j.level == Level.bad).length;
    final warn = rows.where((r) => r.j.level == Level.warn).length;
    final (level, title, detail) = bad > 0
        ? (Level.bad, 'Cần xử lý ngay', '$bad chỉ tiêu vượt ngưỡng an toàn${warn > 0 ? ', $warn chỉ tiêu cần theo dõi' : ''}.')
        : warn > 0
            ? (Level.warn, 'Cần theo dõi', '$warn chỉ tiêu lệch khỏi khoảng tối ưu.')
            : (Level.ok, 'Môi trường tốt', 'Các chỉ tiêu đã nhập đều nằm trong khoảng tối ưu.');
    final fixes = [
      for (final r in rows)
        if (r.j.direction != null)
          if (waterFixes[r.param.key]?[r.j.direction] case final fix?) (param: r.param, fix: fix),
    ];
    final productIds = {for (final f in fixes) ...f.fix.productIds};
    const word = {Level.ok: 'Tốt', Level.warn: 'Theo dõi', Level.bad: 'Vượt ngưỡng'};

    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      SectionCard(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Eyebrow('Đánh giá · ${catalog.speciesName(species)}'),
          Row(children: [
            StatusDot(levelColor(level), size: 12),
            const SizedBox(width: 10),
            Text(title, style: Theme.of(context).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.w600)),
          ]),
          const SizedBox(height: 4),
          Text(detail, style: const TextStyle(color: AppColors.muted)),
          const SizedBox(height: 12),
          for (final r in rows)
            Container(
              padding: const EdgeInsets.symmetric(vertical: 8),
              decoration: const BoxDecoration(border: Border(top: BorderSide(color: AppColors.line))),
              child: Row(children: [
                Expanded(flex: 3, child: Text(r.param.label)),
                Expanded(
                  flex: 2,
                  child: Text('${formatNumber(r.value)} ${r.param.unit}'.trim(),
                      style: const TextStyle(fontWeight: FontWeight.w600)),
                ),
                Expanded(
                  flex: 3,
                  child: Row(children: [
                    StatusDot(levelColor(r.j.level)),
                    const SizedBox(width: 6),
                    Flexible(
                      child: Text(
                        '${word[r.j.level]}${r.j.direction == null ? '' : r.j.direction == 'low' ? ' (thấp)' : ' (cao)'}',
                        style: const TextStyle(fontSize: 13),
                      ),
                    ),
                  ]),
                ),
              ]),
            ),
        ]),
      ),
      if (fixes.isNotEmpty)
        SectionCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            const SectionTitle('Khuyến nghị điều chỉnh'),
            BulletList([for (final f in fixes) '${f.param.label}: ${f.fix.advice}']),
          ]),
        ),
      if (productIds.isNotEmpty) ...[
        const SectionTitle('Sản phẩm hỗ trợ'),
        for (final id in productIds)
          if (catalog.productById[id] case final p?) ProductTile(p),
      ],
      if (bad > 0) ...[
        const Notice('Chỉ tiêu vượt ngưỡng kéo dài dễ làm vật nuôi sốc và phát bệnh. Nếu thấy nổi đầu hoặc bỏ ăn, hãy gửi ảnh chẩn đoán.',
            tone: NoticeTone.bad),
        OutlinedButton.icon(
          onPressed: () => context.read<NavModel>().go(NavModel.diagnose),
          icon: const Icon(Icons.photo_camera_outlined),
          label: const Text('Gửi ảnh chẩn đoán bệnh'),
        ),
      ],
    ]);
  }
}

class WaterResultScreen extends StatelessWidget {
  const WaterResultScreen(this.response, {super.key});

  final WaterDiagnoseResponse response;

  @override
  Widget build(BuildContext context) {
    final r = response.result;
    final (level, title) = switch (r.status) {
      'ok' => (Level.ok, 'Nước ao ổn định'),
      'bad' => (Level.bad, 'Cần xử lý ngay'),
      _ => (Level.warn, 'Cần theo dõi'),
    };
    return Scaffold(
      appBar: AppBar(title: const Text('Kết quả đánh giá nước')),
      body: PageList(children: [
        SectionCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Eyebrow(r.imageType == 'que-test' ? 'Ảnh que test' : 'Ảnh màu nước'),
            Row(children: [
              StatusDot(levelColor(level), size: 12),
              const SizedBox(width: 10),
              Expanded(
                child: Text(title, style: Theme.of(context).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w600)),
              ),
            ]),
            if (r.waterColor.isNotEmpty) ...[
              const SizedBox(height: 4),
              Text('Màu nước: ${r.waterColor}', style: const TextStyle(color: AppColors.muted)),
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
          const Notice('Chưa phân tích được ảnh bằng AI. Kỹ thuật viên sẽ xem ảnh và gọi lại cho bạn.',
              tone: NoticeTone.warn),
        if (r.readings.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Giá trị đọc từ que test'),
              for (final x in r.readings)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 4),
                  child: Row(children: [
                    Expanded(child: Text(x.param)),
                    Text(x.value, style: const TextStyle(fontWeight: FontWeight.w600)),
                  ]),
                ),
            ]),
          ),
        if (r.issues.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Vấn đề phát hiện'),
              BulletList(r.issues),
            ]),
          ),
        if (r.actions.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Việc cần làm'),
              BulletList(r.actions, numbered: true),
            ]),
          ),
        if (response.products.isNotEmpty) ...[
          const SectionTitle('Sản phẩm gợi ý'),
          for (final p in response.products) ProductTile(p),
        ],
        const Notice(
          'Đánh giá qua ảnh mang tính tham khảo. Hãy đo lại pH, oxy và khí độc bằng bộ test để chắc chắn. Kỹ thuật viên sẽ gọi lại tư vấn; cần gấp gọi $hotline.',
          icon: Icons.support_agent,
        ),
      ]),
    );
  }
}
