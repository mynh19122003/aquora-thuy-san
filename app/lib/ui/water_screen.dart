import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../data/water_standards.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'ai_report.dart';
import 'expert.dart';
import 'media.dart';
import 'permissions.dart';
import 'share.dart';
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
  late final _region = TextEditingController(text: context.read<ProfileModel>().region);
  String _species = 'tom-the';
  String _photoSpecies = '';
  PickedImage? _image;
  bool _sending = false, _trainConsent = false;

  @override
  void dispose() {
    for (final c in [..._values.values, _name, _phone, _region]) {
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
    if (!await confirmAiSharing(context, 'ảnh nước ao và các chỉ số bạn nhập') || !mounted) return;
    setState(() => _sending = true);
    final phone = normalizePhone(_phone.text);
    context.read<ProfileModel>().save(name: _name.text, phone: phone, region: _region.text);
    try {
      final res = await context.read<ApiClient>().diagnoseWater(
            region: _region.text.trim(),
            phone: phone,
            name: _name.text.trim(),
            species: _photoSpecies,
            params: _paramsText,
            image: image,
            trainConsent: _trainConsent,
          );
      if (!mounted) return;
      context.read<HistoryModel>().add(HistoryKind.water, res.raw);
      setState(() => _image = null);
      Navigator.of(context).push(MaterialPageRoute(builder: (_) => WaterResultScreen(res, image: image)));
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final titleStyle = Theme.of(context).textTheme.titleSmall!;
    final lineHeight = MediaQuery.textScalerOf(context).scale(titleStyle.fontSize!) * (titleStyle.height ?? 1.24);
    final tabHeight = math.max(AppSpace.touch, 2 * lineHeight + 4);
    return DefaultTabController(
      length: 2,
      child: Scaffold(
        appBar: AppBar(
          title: const BrandBar(),
          bottom: TabBar(
            labelPadding: const EdgeInsets.symmetric(horizontal: 6),
            tabs: [
              Tab(height: tabHeight, child: const Text('Nhập chỉ số', textAlign: TextAlign.center, maxLines: 2)),
              Tab(
                height: tabHeight,
                child: Text(
                  ImagePickerField.hasCamera ? 'Chụp ảnh nước' : 'Ảnh nước ao',
                  textAlign: TextAlign.center,
                  maxLines: 2,
                ),
              ),
            ],
          ),
        ),
        body: TabBarView(children: [_paramsTab(), _photoTab()]),
      ),
    );
  }

  Widget _paramsTab() {
    final std = waterStandards[_species]!;
    return PageList(children: [
      const ScreenHeader('Đo nước ao', subtitle: 'Chụp màu nước hoặc nhập chỉ số'),
      _waterGallery(),
      SectionCard(
          tint: true,
          padding: EdgeInsets.zero,
          child: Builder(
              builder: (tabContext) => ListRowH(
                    title: 'Ảnh màu nước',
                    icon: Icons.water_drop_outlined,
                    subtitle: 'Dùng ảnh mặt nước hoặc que thử',
                    onTap: () => DefaultTabController.of(tabContext).animateTo(1),
                  ))),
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
                      // Nhãn dài (Oxy hoà tan (mg/L)) tự co lại cho vừa ô thay vì bị cắt bằng dấu "…".
                      label: FittedBox(
                        fit: BoxFit.scaleDown,
                        alignment: Alignment.centerLeft,
                        // Ô nhập dùng tên ngắn "Oxy" để cùng cỡ chữ với các ô bên cạnh; kết quả vẫn ghi đủ "Oxy hoà tan".
                        child: Text(() {
                          final label = p.key == 'do' ? 'Oxy' : p.label;
                          return p.unit.isEmpty ? label : '$label (${p.unit})';
                        }()),
                      ),
                      // Khoảng trắng không ngắt + ký tự nối từ (U+2060) để "120 – 180" không bị tách sau dấu gạch.
                      helperText: 'Tối ưu ${rangeText(std[p.key]!).replaceAll(' – ', '\u00A0–\u2060\u00A0')}',
                      helperMaxLines: 2,
                      // Gõ nhầm (vd. "3,53,5") thì báo ngay, không âm thầm bỏ qua chỉ số đó khi đánh giá.
                      errorText: _values[p.key]!.text.trim().isNotEmpty && parseNumber(_values[p.key]!.text) == null
                          ? 'Số không hợp lệ'
                          : null,
                      isDense: true,
                    ),
                  ),
                ),
            ]);
          }),
        ]),
      ),
      const CheckLine('Nên đo pH và oxy vào buổi sáng và buổi chiều.'),
      _WaterEvaluation(species: _species, values: {
        for (final p in waterParams)
          if (parseNumber(_values[p.key]!.text) case final v?) p.key: v,
      }),
      _SaveToPond(values: {
        for (final p in waterParams)
          if (parseNumber(_values[p.key]!.text) case final v?) p.key: v,
      }),
    ]);
  }

  Widget _waterGallery() {
    final images = context.watch<CatalogModel>().catalog?.galleries['water'] ?? const [];
    if (images.isEmpty) {
      return const Padding(
        padding: EdgeInsets.only(bottom: AppSpace.gap),
        child: WaveHero(asset: AppPhotos.pondWater, semanticLabel: AppPhotos.pondWaterLabel, height: 108),
      );
    }
    return AutoGallery(images: images, bottomSpacing: AppSpace.gap);
  }

  Widget _photoTab() => Form(
        key: _form,
        child: PageList(children: [
          const ScreenHeader('Ảnh màu nước', subtitle: 'Chụp nước ao hoặc que thử'),
          _waterGallery(),
          const _WaterColorReference(),
          const SizedBox(height: 8),
          const Text(
              'Chụp mặt nước ao lúc 9–15 giờ (đủ sáng, không ngược nắng), hoặc chụp que / lọ test cạnh bảng màu.',
              style: AppType.body),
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
              ContactFields(name: _name, phone: _phone, region: _region),
            ]),
          ),
          if (_image != null)
            TrainConsentTile(value: _trainConsent, onChanged: (v) => setState(() => _trainConsent = v)),
          const Notice(
              'Màu nước chỉ cho biết tình trạng tảo, độ đục và nguy cơ — không thay được việc đo pH, oxy, khí độc. Độ tin cậy của mỗi kết quả được ghi rõ.'),
          PrimaryButton(
            onPressed: _sending ? null : _sendPhoto,
            icon: _sending
                ? const SizedBox(
                    width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                : const Icon(Icons.water_drop_outlined),
            child: Text(_sending ? 'Đang phân tích…' : 'Đánh giá nước'),
          ),
        ]),
      );
}

class _WaterColorReference extends StatelessWidget {
  const _WaterColorReference();

  @override
  Widget build(BuildContext context) => const SectionCard(child: WaterColorScale(showMeaning: true));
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
        ? (
            Level.bad,
            'Cần xử lý ngay',
            '$bad chỉ tiêu vượt ngưỡng an toàn${warn > 0 ? ', $warn chỉ tiêu cần theo dõi' : ''}.'
          )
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
            Expanded(child: Text(title, style: AppType.screenTitle)),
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
      if (productIds.isNotEmpty && catalog.shopEnabled) ...[
        const SectionTitle('Sản phẩm hỗ trợ'),
        for (final id in productIds)
          if (catalog.productById[id] case final p?) ProductTile(p),
      ],
      if (bad > 0) ...[
        const Notice(
            'Chỉ tiêu vượt ngưỡng kéo dài dễ làm vật nuôi sốc và phát bệnh. Nếu thấy nổi đầu hoặc bỏ ăn, hãy gửi ảnh chẩn đoán.',
            tone: NoticeTone.bad),
        OutlinedButton.icon(
          onPressed: () => context.read<NavModel>().go(NavModel.diagnose),
          icon: const Icon(Icons.photo_camera_outlined),
          label: const Text('Gửi ảnh chẩn đoán bệnh'),
        ),
      ],
      const SizedBox(height: 10),
      ContactExpertButton(topic: 'Tư vấn nước ao (${catalog.speciesName(species)}): $title'),
    ]);
  }
}

class WaterResultScreen extends StatelessWidget {
  const WaterResultScreen(this.response, {super.key, this.image});

  final WaterDiagnoseResponse response;
  final PickedImage? image;

  @override
  Widget build(BuildContext context) {
    final r = response.result;
    if (r.imageType == 'khac') return _NotWaterResult(summary: r.summary, caseId: response.id);
    final catalog = context.watch<CatalogModel>().catalog;
    final shop = catalog?.shopEnabled ?? false;
    final needsLab = LabSampleCard.needed(confidence: r.confidence, threshold: catalog?.labThreshold ?? 60);
    final (level, title) = switch (r.status) {
      'ok' => (Level.ok, 'Nước ao ổn định'),
      'bad' => (Level.bad, 'Cần xử lý ngay'),
      _ => (Level.warn, 'Cần theo dõi'),
    };
    return Scaffold(
      body: SafeArea(
          child: PageList(children: [
        const BrandBar(),
        ScreenHeader('Màu nước ao',
            subtitle: 'Kết quả đánh giá qua ảnh',
            showBack: true,
            trailing: Row(mainAxisSize: MainAxisSize.min, children: [
              ReportAiButton(kind: 'water', resultId: response.id, iconOnly: true),
              ShareButton(text: waterShareText(response)),
            ])),
        if (image != null) ...[
          ClipRRect(
              borderRadius: BorderRadius.circular(AppShape.hero),
              child: SizedBox(
                height: 108,
                child: Image.memory(image!.bytes, fit: BoxFit.cover, semanticLabel: 'Ảnh nước người nuôi gửi'),
              )),
          const SizedBox(height: 12),
        ],
        SectionCard(
            tint: true,
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              const Eyebrow('Kết quả màu nước'),
              Align(
                  alignment: Alignment.centerLeft,
                  child: StatusPill(title,
                      tone: switch (level) {
                        Level.ok => NoticeTone.ok,
                        Level.warn => NoticeTone.warn,
                        Level.bad => NoticeTone.bad,
                      })),
              const SizedBox(height: 8),
              if (r.waterColor.isNotEmpty) Text('Màu nước: ${r.waterColor}', style: AppType.screenTitle),
              if (r.summary.isNotEmpty) ...[const SizedBox(height: 8), Text(r.summary, style: AppType.body)],
              const SizedBox(height: 8),
              ConfidenceMeter(r.confidence),
              if (r.imageType != 'que-test' && r.waterColor.isNotEmpty) ...[
                const SizedBox(height: 12),
                WaterColorScale(selected: WaterColorScale.indexFor(r.waterColor)),
              ],
            ])),
        if (needsLab) LabSampleCard(caseId: response.id, confidence: r.confidence, isWater: true),
        if (r.demo || r.aiError)
          const Notice('Chưa phân tích được ảnh bằng AI. Kỹ thuật viên sẽ xem ảnh và gọi lại cho bạn.',
              tone: NoticeTone.warn),
        if (r.readings.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Chỉ số đọc được từ ảnh'),
              for (final x in r.readings)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 4),
                  child: ListRowH(title: x.param, subtitle: x.value, icon: Icons.water_drop_outlined),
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
              for (final action in r.actions) CheckLine(action),
            ]),
          ),
        if (response.products.isNotEmpty && shop) ...[
          const SectionTitle('Sản phẩm gợi ý'),
          for (final p in response.products) ProductTile(p),
        ],
        Notice(
          'Đánh giá qua ảnh mang tính tham khảo. Hãy đo lại pH, oxy và khí độc bằng bộ test để chắc chắn. '
          'Kỹ thuật viên sẽ gọi lại tư vấn.${callHotlineSuffix(context, ' Cần gấp gọi ')}',
          icon: Icons.support_agent,
        ),
      ])),
    );
  }
}

/// Ảnh không phải mặt nước ao hay que test: không có gì để đánh giá nên không hiện độ tin cậy, sản phẩm hay việc cần làm.
class _NotWaterResult extends StatelessWidget {
  const _NotWaterResult({required this.summary, required this.caseId});

  final String summary, caseId;

  @override
  Widget build(BuildContext context) => Scaffold(
        appBar: AppBar(title: const Text('Kết quả đánh giá nước'), actions: [
          ReportAiButton(kind: 'water', resultId: caseId, iconOnly: true),
        ]),
        body: PageList(children: [
          SectionCard(
            padding: const EdgeInsets.all(22),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Container(
                width: 52,
                height: 52,
                decoration: const BoxDecoration(color: AppColors.sand, shape: BoxShape.circle),
                child: const Icon(Icons.image_not_supported_outlined, color: AppColors.accent),
              ),
              const SizedBox(height: 14),
              const Text('Chưa đánh giá được ảnh này',
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.w700, height: 1.3, letterSpacing: -.2)),
              const SizedBox(height: 8),
              const Text('Ảnh này không phải ảnh mặt nước ao hoặc que test nước.', style: AppType.body),
              if (summary.isNotEmpty) ...[
                const SizedBox(height: 10),
                Text(summary, style: AppType.body),
              ],
            ]),
          ),
          const Notice(
            'Chụp mặt nước ao lúc 9–15 giờ (đủ sáng, không ngược nắng), hoặc chụp que / lọ test cạnh bảng màu. '
            'Nếu tôm, cá có dấu hiệu bệnh, hãy dùng mục Chẩn đoán.',
            icon: Icons.photo_camera_outlined,
          ),
          FilledButton(onPressed: () => Navigator.of(context).pop(), child: const Text('Chụp lại')),
          const SizedBox(height: 10),
          ContactExpertButton(caseId: caseId, topic: 'Cần hướng dẫn chụp / lấy mẫu nước ao'),
        ]),
      );
}

/// Lưu chỉ số vừa nhập vào nhật ký nước của một ao trong "Ao của tôi" (để theo dõi và gửi kèm khi chẩn đoán).
class _SaveToPond extends StatefulWidget {
  const _SaveToPond({required this.values});

  final Map<String, double> values;

  @override
  State<_SaveToPond> createState() => _SaveToPondState();
}

class _SaveToPondState extends State<_SaveToPond> {
  String? _pondId;

  @override
  Widget build(BuildContext context) {
    final model = context.watch<PondModel?>();
    final ponds = model?.ponds.where((p) => !p.harvested).toList() ?? const [];
    if (model == null || ponds.isEmpty || widget.values.isEmpty) return const SizedBox.shrink();
    final id = ponds.any((p) => p.id == _pondId) ? _pondId! : ponds.first.id;
    return SectionCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const SectionTitle('Lưu vào nhật ký nước của ao'),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final p in ponds)
            ChoiceChip(label: Text(p.name), selected: p.id == id, onSelected: (_) => setState(() => _pondId = p.id)),
        ]),
        const SizedBox(height: 12),
        OutlinedButton.icon(
          onPressed: () {
            model.addWater(id, widget.values);
            showSnack(
                context, 'Đã lưu ${widget.values.length} chỉ tiêu vào ${ponds.firstWhere((p) => p.id == id).name}');
          },
          icon: const Icon(Icons.save_alt, size: 18),
          label: const Text('Lưu vào ao'),
        ),
      ]),
    );
  }
}
