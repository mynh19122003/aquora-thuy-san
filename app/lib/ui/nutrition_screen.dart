import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/feeding.dart';
import '../data/models.dart';
import '../data/water_standards.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'ai_report.dart';
import 'expert.dart';
import 'charts.dart';
import 'media.dart';
import 'permissions.dart';
import 'reminders_screen.dart';
import 'voice.dart';
import 'widgets.dart';

/// Dinh dưỡng: tính lượng cho ăn, ao của tôi (nhật ký cho ăn, FCR), cẩm nang và hỏi AI.
class NutritionScreen extends StatelessWidget {
  const NutritionScreen({super.key, this.initialTab = 0});

  static const calc = 0, ponds = 1, guides = 2, ask = 3;

  final int initialTab;

  static const _tabs = ['Tính lượng ăn', 'Ao của tôi', 'Cẩm nang', 'Hỏi AI'];

  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, constraints) {
        const horizontalInset = AppSpace.gutter;
        const scrollLabelInset = 6.0;
        const labelStyle = AppType.label;
        final painter = TextPainter(
          textDirection: Directionality.of(context),
          textScaler: MediaQuery.textScalerOf(context),
          maxLines: 1,
        );
        final equalWidth = (constraints.maxWidth - horizontalInset * 2) / _tabs.length;
        final scrollable = _tabs.any((label) {
          painter.text = TextSpan(text: label, style: labelStyle);
          painter.layout();
          return painter.width > equalWidth;
        });
        painter.dispose();
        return DefaultTabController(
          length: _tabs.length,
          initialIndex: initialTab,
          child: Scaffold(
            appBar: AppBar(
              title: const BrandBar(),
              bottom: TabBar(
                isScrollable: scrollable,
                tabAlignment: scrollable ? TabAlignment.start : TabAlignment.fill,
                padding:
                    EdgeInsets.symmetric(horizontal: scrollable ? horizontalInset - scrollLabelInset : horizontalInset),
                labelPadding: EdgeInsets.symmetric(horizontal: scrollable ? scrollLabelInset : 0),
                labelStyle: labelStyle,
                unselectedLabelStyle: labelStyle,
                labelColor: AppColors.brand,
                unselectedLabelColor: AppColors.muted,
                tabs: [for (final label in _tabs) Tab(text: label)],
              ),
            ),
            body: const TabBarView(children: [_FeedCalcTab(), _PondsTab(), _GuidesTab(), _AskTab()]),
          ),
        );
      });
}

String _date(DateTime d) => '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';
String _time(DateTime d) => '${d.hour.toString().padLeft(2, '0')}:${d.minute.toString().padLeft(2, '0')}';
String _num(double v, [int digits = 1]) {
  final s = v.toStringAsFixed(digits).replaceAll('.', ',');
  return s.contains(',') ? s.replaceFirst(RegExp(r',?0+$'), '') : s;
}

final _numberInput = [FilteringTextInputFormatter.allow(RegExp(r'[0-9.,]'))];

/// Hai ô cạnh nhau khi đủ rộng, xếp dọc trên điện thoại nhỏ hoặc khi chữ to.
class _FieldRow extends StatelessWidget {
  const _FieldRow(this.children);

  final List<Widget> children;

  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, c) {
        if (c.maxWidth < 440) {
          return Column(children: [
            for (var i = 0; i < children.length; i++) ...[if (i > 0) const SizedBox(height: 12), children[i]],
          ]);
        }
        return Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          for (var i = 0; i < children.length; i++) ...[
            if (i > 0) const SizedBox(width: 12),
            Expanded(child: children[i])
          ],
        ]);
      });
}

Widget _numField(TextEditingController c, String label, {String? suffix, String? helper, Key? key, IconData? icon}) =>
    TextField(
      key: key,
      controller: c,
      keyboardType: const TextInputType.numberWithOptions(decimal: true),
      inputFormatters: _numberInput,
      decoration: InputDecoration(
          labelText: label,
          suffixText: icon == null ? suffix : null,
          suffixIcon: icon != null && suffix != null
              ? Padding(
                  padding: const EdgeInsetsDirectional.only(start: 4, end: 12),
                  child: Center(widthFactor: 1, child: Text(suffix, style: AppType.body)),
                )
              : null,
          suffixIconConstraints: const BoxConstraints(minHeight: AppSpace.touch),
          helperText: helper,
          helperMaxLines: 3,
          prefixIcon: icon == null ? null : Padding(padding: const EdgeInsets.all(6), child: IconTile(icon, size: 34))),
    );

// ---------- Tính lượng ăn ----------

class _FeedCalcTab extends StatefulWidget {
  const _FeedCalcTab();

  @override
  State<_FeedCalcTab> createState() => _FeedCalcTabState();
}

class _FeedCalcTabState extends State<_FeedCalcTab> with AutomaticKeepAliveClientMixin {
  final _count = TextEditingController(), _survival = TextEditingController(text: '80');
  final _weight = TextEditingController(), _temp = TextEditingController(), _oxygen = TextEditingController();
  String? _species;
  String? _pondId;
  bool _sick = false, _molting = false, _weather = false;

  @override
  bool get wantKeepAlive => true;

  @override
  void initState() {
    super.initState();
    for (final c in [_count, _survival, _weight, _temp, _oxygen]) {
      c.addListener(() => setState(() {}));
    }
  }

  @override
  void dispose() {
    for (final c in [_count, _survival, _weight, _temp, _oxygen]) {
      c.dispose();
    }
    super.dispose();
  }

  void _usePond(Pond p) => setState(() {
        _pondId = p.id;
        _species = p.species;
        _count.text = '${p.stocked}';
        _survival.text = _num(p.survival);
        _weight.text = _num(p.avgWeight, 2);
      });

  @override
  Widget build(BuildContext context) {
    super.build(context);
    final catalog = context.watch<CatalogModel>().catalog!;
    final feeding = catalog.nutrition.feeding;
    final ponds =
        context.watch<PondModel>().ponds.where((p) => !p.harvested && feeding.containsKey(p.species)).toList();
    if (feeding.isEmpty) {
      return const PageList(children: [
        Notice('Máy chủ chưa có bảng khẩu phần cho ăn. Vui lòng thử lại sau hoặc liên hệ chuyên gia.'),
      ]);
    }
    final species = feeding.containsKey(_species) ? _species! : feeding.keys.first;
    final table = feeding[species]!;
    final pond = ponds.where((p) => p.id == _pondId).firstOrNull;

    final count = parseNum(_count.text), survival = parseNum(_survival.text), weight = parseNum(_weight.text);
    final ready = count != null && count >= 1 && weight != null && weight > 0 && survival != null && survival > 0;
    final plan = ready
        ? planFeeding(table,
            count: count.round(),
            survivalPct: survival.clamp(1, 100).toDouble(),
            weightG: weight,
            conditions: FeedConditions(
              temp: parseNum(_temp.text),
              oxygen: parseNum(_oxygen.text),
              sick: _sick,
              molting: _molting,
              badWeather: _weather,
            ))
        : null;

    return PageList(children: [
      const WaveHero(asset: AppPhotos.feedPellets, semanticLabel: AppPhotos.feedPelletsLabel, height: 128),
      const ScreenHeader('Tính lượng ăn', subtitle: 'Biết mỗi ngày cần bao nhiêu kg'),
      SectionCard(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
        child: Row(children: [
          const Text('Loài nuôi', style: AppType.cardTitle),
          const SizedBox(width: AppSpace.gap),
          Expanded(
            child: DropdownButtonHideUnderline(
              child: DropdownButton<String>(
                value: species,
                isExpanded: true,
                itemHeight: null,
                style: AppType.body,
                onChanged: (value) {
                  if (value == null) return;
                  setState(() {
                    _species = value;
                    _pondId = null;
                  });
                },
                items: [
                  for (final id in feeding.keys)
                    DropdownMenuItem(
                      value: id,
                      child: ConstrainedBox(
                        constraints: const BoxConstraints(minHeight: AppSpace.touch),
                        child: Align(
                          alignment: AlignmentDirectional.centerStart,
                          child: Padding(
                            padding: const EdgeInsets.symmetric(vertical: 6),
                            child: Text(catalog.speciesName(id), textAlign: TextAlign.start),
                          ),
                        ),
                      ),
                    ),
                ],
              ),
            ),
          ),
        ]),
      ),
      SectionCard(
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          _numField(_count, 'Số con thả', suffix: 'con', key: const Key('feed-count'), icon: Icons.numbers),
          const SizedBox(height: 12),
          _numField(_weight, 'Cỡ trung bình',
              suffix: 'g/con',
              key: const Key('feed-weight'),
              icon: Icons.scale_outlined,
              helper: 'Cân mẫu 30–50 con, lấy tổng khối lượng (g) chia số con.'),
          const SizedBox(height: 12),
          _numField(_survival, 'Tỉ lệ sống', suffix: '%', icon: Icons.percent_rounded),
        ]),
      ),
      if (ponds.isNotEmpty) ...[
        const SectionTitle('Lấy số liệu từ ao của tôi'),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final p in ponds)
            ChoiceChip(label: Text(p.name), selected: p.id == _pondId, onSelected: (_) => _usePond(p)),
        ]),
        const SizedBox(height: 14),
      ],
      SectionCard(
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          const SectionTitle('Điều kiện ao hôm nay (không bắt buộc)'),
          _FieldRow([
            _numField(_temp, 'Nhiệt độ nước', suffix: '°C'),
            _numField(_oxygen, 'Oxy hoà tan', suffix: 'mg/L'),
          ]),
          const SizedBox(height: 4),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Vật nuôi đang bệnh, ăn kém'),
            value: _sick,
            onChanged: (v) => setState(() => _sick = v),
          ),
          if (table.molt)
            SwitchListTile(
              contentPadding: EdgeInsets.zero,
              title: const Text('Tôm đang lột xác đồng loạt'),
              value: _molting,
              onChanged: (v) => setState(() => _molting = v),
            ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Mưa lớn, trời âm u'),
            value: _weather,
            onChanged: (v) => setState(() => _weather = v),
          ),
        ]),
      ),
      if (plan == null)
        const Notice('Nhập số con thả và cỡ con trung bình để tính lượng thức ăn mỗi ngày.')
      else
        _PlanCard(plan: plan, table: table, pond: pond),
    ]);
  }
}

class _PlanCard extends StatelessWidget {
  const _PlanCard({required this.plan, required this.table, this.pond});

  final FeedPlan plan;
  final FeedingTable table;
  final Pond? pond;

  @override
  Widget build(BuildContext context) {
    final s = plan.stage;
    return SectionCard(
      tint: true,
      padding: const EdgeInsets.all(14),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const Eyebrow('Lượng thức ăn hôm nay'),
        if (plan.stop)
          const Notice('Ngưng cho ăn: oxy quá thấp. Bật sục khí, đo lại oxy rồi mới cho ăn.', tone: NoticeTone.bad)
        else ...[
          Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Expanded(child: _FeedMetric('Mỗi ngày', formatKg(plan.kgPerDay), valueKey: const Key('feed-result'))),
            const SizedBox(width: 8),
            Expanded(child: _FeedMetric('Tỉ lệ', '${_num(s.rate)}%')),
            const SizedBox(width: 8),
            Expanded(child: _FeedMetric('Chia', '${s.meals} cữ')),
          ]),
          const SizedBox(height: 8),
          Text('Mỗi cữ khoảng ${formatKg(plan.kgPerMeal)}', style: AppType.body),
        ],
        const SizedBox(height: 12),
        _InfoLine('Khối lượng đàn ước tính', formatKg(plan.biomassKg)),
        _InfoLine('Tỉ lệ cho ăn theo bảng', '${_num(s.rate)}% khối lượng thân/ngày'),
        if (s.feed.isNotEmpty) _InfoLine('Cỡ thức ăn', s.feed),
        if (s.protein.isNotEmpty) _InfoLine('Độ đạm', s.protein),
        if (plan.adjusts.isNotEmpty) ...[
          const SizedBox(height: 10),
          Notice(
            [
              'Đã điều chỉnh so với bảng (${formatKg(plan.baseKgPerDay)}/ngày):',
              for (final a in plan.adjusts) '• ${a.reason}${a.factor > 0 ? ': giảm ${a.percent}%' : ''}',
              if (plan.factor == minFactor && plan.adjusts.length > 1)
                '• Giảm tối đa 70% khi nhiều điều kiện xấu cùng lúc.',
            ].join('\n'),
            tone: NoticeTone.warn,
            icon: Icons.tune,
          ),
        ],
        if (table.check.isNotEmpty) ...[
          const SizedBox(height: 4),
          const Text('Kiểm tra sức ăn', style: TextStyle(fontWeight: FontWeight.w700)),
          const SizedBox(height: 4),
          Text(table.check, style: const TextStyle(height: 1.45)),
        ],
        if (table.note.isNotEmpty) ...[
          const SizedBox(height: 10),
          Text(table.note, style: const TextStyle(height: 1.45, color: AppColors.muted)),
        ],
        const SizedBox(height: 10),
        const Text('Số liệu tham khảo. Luôn điều chỉnh theo sức ăn thực tế và hướng dẫn trên bao thức ăn.',
            style: AppType.caption),
        if (pond != null && !plan.stop) ...[
          const SizedBox(height: 14),
          FilledButton.icon(
            onPressed: () {
              context.read<PondModel>().addFeed(pond!.id, double.parse(plan.kgPerDay.toStringAsFixed(2)));
              showSnack(context, 'Đã ghi ${formatKg(plan.kgPerDay)} vào nhật ký ${pond!.name}');
            },
            icon: const Icon(Icons.edit_note, size: 20),
            label: Text('Ghi vào nhật ký ${pond!.name}'),
          ),
        ],
      ]),
    );
  }
}

class _FeedMetric extends StatelessWidget {
  const _FeedMetric(this.label, this.value, {this.valueKey});
  final String label, value;
  final Key? valueKey;

  @override
  Widget build(BuildContext context) => DecoratedBox(
        decoration: BoxDecoration(color: AppColors.brandSoft, borderRadius: BorderRadius.circular(AppShape.tile)),
        child: Padding(
            padding: const EdgeInsets.all(8),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(label, style: AppType.label),
              const SizedBox(height: 4),
              Text(value, key: valueKey, style: AppType.cardTitle.copyWith(color: AppColors.brand)),
            ])),
      );
}

class _InfoLine extends StatelessWidget {
  const _InfoLine(this.label, this.value);

  final String label, value;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 3),
        child: Text.rich(TextSpan(children: [
          TextSpan(text: '$label: ', style: const TextStyle(color: AppColors.muted)),
          TextSpan(text: value, style: const TextStyle(fontWeight: FontWeight.w600)),
        ])),
      );
}

// ---------- Ao của tôi ----------

class _PondsTab extends StatelessWidget {
  const _PondsTab();

  @override
  Widget build(BuildContext context) {
    final ponds = context.watch<PondModel>().ponds;
    final catalog = context.watch<CatalogModel>().catalog!;
    // Màn thử riêng lẻ có thể không có AuthModel: coi như chưa đăng nhập.
    final loggedIn = context.watch<AuthModel?>()?.loggedIn ?? false;
    return PageList(children: [
      ScreenHeader('Ao của tôi', subtitle: '${ponds.where((pond) => !pond.harvested).length} ao đang nuôi'),
      Text(
          'Ghi lượng thức ăn mỗi ngày để biết tổng thức ăn đã dùng và hệ số thức ăn (FCR). '
          '${loggedIn ? 'Dữ liệu được lưu vào tài khoản, đổi máy không mất.' : 'Dữ liệu lưu trên máy này; đăng nhập để lưu vào tài khoản, đổi máy không mất.'}',
          style: const TextStyle(color: AppColors.muted, height: 1.45)),
      const SizedBox(height: 12),
      Wrap(spacing: 10, runSpacing: 10, children: [
        FilledButton.icon(
          onPressed: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const PondFormScreen())),
          icon: const Icon(Icons.add, size: 20),
          label: const Text('Thêm ao'),
        ),
        OutlinedButton.icon(
          onPressed: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const RemindersScreen())),
          icon: const Icon(Icons.notifications_active_outlined, size: 20),
          label: const Text('Nhắc việc'),
        ),
      ]),
      const SizedBox(height: 14),
      if (ponds.isEmpty)
        const SectionCard(
          child: Text('Chưa có ao nào. Bấm "Thêm ao" để bắt đầu ghi nhật ký cho ăn.',
              style: TextStyle(color: AppColors.muted, height: 1.45)),
        ),
      // Ao đang nuôi trước, các vụ đã thu hoạch xếp sau dưới tiêu đề riêng.
      for (final (i, p) in [...ponds.where((p) => !p.harvested), ...ponds.where((p) => p.harvested)].indexed) ...[
        if (p.harvested && i == ponds.where((x) => !x.harvested).length)
          const Padding(padding: EdgeInsets.only(top: 10, bottom: 4), child: SectionTitle('Vụ đã thu hoạch')),
        SectionCard(
          padding: EdgeInsets.zero,
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            const SizedBox(
                height: 105,
                child: Image(
                  image: AssetImage(AppPhotos.pond),
                  fit: BoxFit.cover,
                  semanticLabel: 'Ảnh minh hoạ ao nuôi',
                )),
            ListTile(
              contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              title: Text(p.name, style: const TextStyle(fontWeight: FontWeight.w700)),
              subtitle: Text(
                [
                  catalog.speciesName(p.species),
                  p.harvested
                      ? 'Thu ${_date(p.harvestedAt ?? p.updatedAt)}, ${formatKg(p.harvestKg!)}'
                      : 'Ngày nuôi ${p.daysOfCulture()}',
                  if (p.profit != null) '${p.profit! >= 0 ? 'Lãi' : 'Lỗ'} ${formatVnd(p.profit!.abs())}',
                  'Đã cho ăn ${formatKg(p.totalFeedKg)}',
                  if (p.fcr != null) 'FCR ${_num(p.fcr!, 2)}',
                ].join(' · '),
              ),
              trailing: const Icon(Icons.chevron_right, color: AppColors.muted),
              onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => PondScreen(pondId: p.id))),
            ),
          ]),
        ),
      ],
    ]);
  }
}

/// Thêm hoặc sửa ao.
class PondFormScreen extends StatefulWidget {
  const PondFormScreen({super.key, this.pond, this.template});

  final Pond? pond;

  /// Vụ mới: lấy tên ao, loài từ vụ trước (ao mới, nhật ký trống).
  final Pond? template;

  @override
  State<PondFormScreen> createState() => _PondFormScreenState();
}

class _PondFormScreenState extends State<PondFormScreen> {
  final _form = GlobalKey<FormState>();
  late final _name = TextEditingController(text: widget.pond?.name ?? widget.template?.name ?? '');
  late final _stocked = TextEditingController(text: widget.pond == null ? '' : '${widget.pond!.stocked}');
  late final _initial = TextEditingController(
      text: widget.pond == null || widget.pond!.initialWeight == 0 ? '' : _num(widget.pond!.initialWeight, 3));
  late final _density =
      TextEditingController(text: widget.pond?.density == null ? '' : '${widget.pond!.density}'.replaceAll('.', ','));
  late final _survival = TextEditingController(text: widget.pond == null ? '90' : _num(widget.pond!.survival));
  late String _species = widget.pond?.species ?? widget.template?.species ?? '';
  late DateTime _stockedAt = widget.pond?.stockedAt ?? DateTime.now();

  @override
  void dispose() {
    for (final c in [_name, _stocked, _initial, _survival, _density]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _pickDate() async {
    final now = DateTime.now();
    final d = await showDatePicker(
      context: context,
      initialDate: _stockedAt.isAfter(now) ? now : _stockedAt,
      firstDate: DateTime(now.year - 3),
      lastDate: now,
    );
    if (d != null) setState(() => _stockedAt = d);
  }

  void _save() {
    if (!_form.currentState!.validate()) return;
    if (_species.isEmpty) {
      showSnack(context, 'Chọn loài nuôi');
      return;
    }
    final ponds = context.read<PondModel>();
    final stocked = parseNum(_stocked.text)!.round();
    final density = parseNum(_density.text);
    final initial = parseNum(_initial.text) ?? 0;
    final survival = (parseNum(_survival.text) ?? 100).clamp(1, 100).toDouble();
    final old = widget.pond;
    if (old == null) {
      ponds.add(Pond(
        id: ponds.newId(),
        name: _name.text.trim(),
        species: _species,
        stocked: stocked,
        stockedAt: _stockedAt,
        density: density,
        initialWeight: initial,
        survival: survival,
      ));
    } else {
      ponds.update(old.id, (p) {
        // Chưa cân mẫu lần nào thì cỡ con hiện tại đi theo cỡ lúc thả.
        if (p.weighedAt == null) p.avgWeight = initial;
        p
          ..name = _name.text.trim()
          ..species = _species
          ..stocked = stocked
          ..stockedAt = _stockedAt
          ..density = density
          ..initialWeight = initial
          ..survival = survival;
      });
    }
    Navigator.pop(context);
  }

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog!;
    final speciesIds = {
      for (final group in catalog.groups) ...group.species,
      if (_species.isNotEmpty) _species,
    };

    String? positive(String? v) {
      final n = parseNum(v ?? '');
      return n == null || n < 1 ? 'Nhập số lớn hơn 0' : null;
    }

    return Scaffold(
      appBar: AppBar(
          title: Text(widget.pond != null
              ? 'Sửa ao'
              : widget.template != null
                  ? 'Vụ mới'
                  : 'Thêm ao')),
      body: Form(
        key: _form,
        child: PageList(children: [
          TextFormField(
            controller: _name,
            maxLength: 40,
            textCapitalization: TextCapitalization.sentences,
            decoration: const InputDecoration(labelText: 'Tên ao *', hintText: 'Ví dụ: Ao số 1'),
            validator: (v) => (v ?? '').trim().isEmpty ? 'Nhập tên ao' : null,
          ),
          const SizedBox(height: 8),
          DropdownButtonFormField<String>(
            initialValue: _species.isEmpty ? null : _species,
            isExpanded: true,
            decoration: const InputDecoration(labelText: 'Loài nuôi *'),
            items: [
              for (final id in speciesIds)
                DropdownMenuItem(value: id, child: Text(catalog.speciesName(id), overflow: TextOverflow.ellipsis)),
            ],
            onChanged: (id) => setState(() => _species = id ?? ''),
          ),
          const SizedBox(height: 16),
          _FieldRow([
            TextFormField(
              controller: _stocked,
              keyboardType: TextInputType.number,
              inputFormatters: _numberInput,
              decoration: const InputDecoration(labelText: 'Số con thả *', suffixText: 'con'),
              validator: positive,
            ),
            TextFormField(
              controller: _survival,
              keyboardType: TextInputType.number,
              inputFormatters: _numberInput,
              decoration: const InputDecoration(labelText: 'Tỉ lệ sống ước tính', suffixText: '%'),
            ),
          ]),
          const SizedBox(height: 12),
          TextFormField(
            controller: _density,
            keyboardType: const TextInputType.numberWithOptions(decimal: true),
            inputFormatters: _numberInput,
            decoration: const InputDecoration(labelText: 'Mật độ thả (không bắt buộc)', suffixText: 'con/m²'),
            validator: (v) {
              if (v == null || v.trim().isEmpty) return null;
              final n = parseNum(v);
              return n == null || n <= 0 || n > 1000000 ? 'Nhập mật độ lớn hơn 0 và tối đa 1.000.000' : null;
            },
          ),
          const SizedBox(height: 12),
          TextFormField(
            controller: _initial,
            keyboardType: const TextInputType.numberWithOptions(decimal: true),
            inputFormatters: _numberInput,
            decoration: const InputDecoration(
                labelText: 'Cỡ con lúc thả (không bắt buộc)',
                suffixText: 'g/con',
                helperText: 'Ví dụ tôm post 12: khoảng 0,01 g/con'),
          ),
          const SizedBox(height: 12),
          OutlinedButton.icon(
            onPressed: _pickDate,
            icon: const Icon(Icons.event, size: 20),
            label: Text('Ngày thả: ${_date(_stockedAt)}'),
          ),
          const SizedBox(height: 20),
          FilledButton(onPressed: _save, child: const Text('Lưu')),
        ]),
      ),
    );
  }
}

/// Chi tiết một ao: số liệu, gợi ý lượng ăn, ghi thức ăn, cân mẫu, thu hoạch, nhật ký.
class PondScreen extends StatelessWidget {
  const PondScreen({super.key, required this.pondId});

  final String pondId;

  Future<void> _addFeed(BuildContext context, Pond p, double? suggestKg) async {
    final r = await showDialog<List<String>>(
      context: context,
      builder: (_) => _FieldsDialog(title: 'Ghi thức ăn hôm nay', fields: [
        _F('Lượng thức ăn', suffix: 'kg', initial: suggestKg == null ? '' : _num(suggestKg, 2), required: true),
        const _F('Ghi chú (cữ sáng, loại thức ăn…)', number: false),
      ]),
    );
    if (r == null || !context.mounted) return;
    context.read<PondModel>().addFeed(p.id, parseNum(r[0])!, note: r[1]);
  }

  Future<void> _weigh(BuildContext context, Pond p) async {
    final r = await showDialog<List<String>>(
      context: context,
      builder: (_) => _FieldsDialog(title: 'Cân mẫu', fields: [
        _F('Cỡ con trung bình', suffix: 'g/con', initial: p.avgWeight > 0 ? _num(p.avgWeight, 2) : '', required: true),
        _F('Tỉ lệ sống ước tính', suffix: '%', initial: _num(p.survival), required: true),
      ]),
    );
    if (r == null || !context.mounted) return;
    context.read<PondModel>().weigh(p.id, parseNum(r[0])!, parseNum(r[1])!);
  }

  Future<void> _harvest(BuildContext context, Pond p) async {
    final r = await showDialog<List<String>>(
      context: context,
      builder: (_) => _FieldsDialog(title: 'Thu hoạch', fields: [
        _F('Sản lượng thu được', suffix: 'kg', initial: p.harvestKg == null ? '' : _num(p.harvestKg!), required: true),
        _F('Cỡ lúc thu (không bắt buộc)', suffix: 'con/kg', initial: p.harvestSize == null ? '' : _num(p.harvestSize!)),
        _F('Giá bán (không bắt buộc)',
            suffix: 'đ/kg', initial: p.salePrice == null ? '' : p.salePrice!.round().toString()),
      ]),
    );
    if (r == null || !context.mounted) return;
    context.read<PondModel>().update(p.id, (x) {
      x.harvestKg = parseNum(r[0]);
      x.harvestSize = parseNum(r[1]);
      x.salePrice = parseNum(r[2]);
      x.harvestedAt ??= DateTime.now();
    });
  }

  Future<void> _addCost(BuildContext context, Pond p) async {
    final r = await showDialog<(String, double, String)>(context: context, builder: (_) => const _CostDialog());
    if (r == null || !context.mounted) return;
    context.read<PondModel>().addCost(p.id, r.$1, r.$2, note: r.$3);
  }

  /// Vụ mới trên cùng ao: tạo ao mới cùng tên, loài; vụ vừa xong giữ lại để xem, so sánh.
  Future<void> _newSeason(BuildContext context, Pond p) async {
    final before = context.read<PondModel>().ponds.length;
    await Navigator.of(context).push(MaterialPageRoute(builder: (_) => PondFormScreen(template: p)));
    // Đã tạo vụ mới thì quay về danh sách ao (vụ mới nằm đầu danh sách).
    if (context.mounted &&
        ModalRoute.of(context)?.isCurrent == true &&
        context.read<PondModel>().ponds.length > before) {
      Navigator.of(context).pop();
    }
  }

  Future<void> _delete(BuildContext context, Pond p) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text('Xoá ${p.name}?'),
        content: const Text('Nhật ký cho ăn của ao này cũng bị xoá, không khôi phục được.'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Huỷ')),
          TextButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Xoá')),
        ],
      ),
    );
    if (ok == true && context.mounted) {
      Navigator.pop(context);
      context.read<PondModel>().remove(p.id);
    }
  }

  @override
  Widget build(BuildContext context) {
    final p = context.watch<PondModel>().byId(pondId);
    if (p == null) return const Scaffold(body: SizedBox.shrink());
    final catalog = context.watch<CatalogModel>().catalog!;
    final table = catalog.nutrition.feeding[p.species];
    final plan = table != null && p.avgWeight > 0 && !p.harvested
        ? planFeeding(table, count: p.stocked, survivalPct: p.survival, weightG: p.avgWeight)
        : null;
    final today = p.fedOn(DateTime.now());

    return Scaffold(
      body: SafeArea(
          child: PageList(children: [
        const BrandBar(),
        ScreenHeader(p.name,
            subtitle: catalog.speciesName(p.species),
            showBack: true,
            trailing: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                IconButton(
                    tooltip: 'Sửa ao',
                    icon: const Icon(Icons.edit_outlined),
                    onPressed: () =>
                        Navigator.of(context).push(MaterialPageRoute(builder: (_) => PondFormScreen(pond: p)))),
                IconButton(
                    tooltip: 'Xoá ao', icon: const Icon(Icons.delete_outline), onPressed: () => _delete(context, p)),
              ],
            )),
        SectionCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(catalog.speciesName(p.species), style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
            const SizedBox(height: 8),
            _InfoLine(p.harvested ? 'Đã nuôi' : 'Ngày nuôi', '${p.daysOfCulture()} ngày (thả ${_date(p.stockedAt)})'),
            _InfoLine('Số con thả', '${p.stocked} con · tỉ lệ sống ${_num(p.survival)}%'),
            _InfoLine(
                'Cỡ con',
                p.avgWeight > 0
                    ? '${_num(p.avgWeight, 2)} g/con${p.weighedAt != null ? ' (cân ${_date(p.weighedAt!)})' : ''}'
                    : 'chưa cân mẫu'),
            if (p.avgWeight > 0) _InfoLine('Khối lượng đàn ước tính', formatKg(p.biomassNowKg)),
            _InfoLine('Tổng thức ăn đã dùng', formatKg(p.totalFeedKg)),
            if (p.water.firstOrNull case final w?)
              _InfoLine(
                'Nước đo ${_date(w.date)}',
                w.values.entries
                    .map((e) =>
                        '${waterParams.where((x) => x.key == e.key).firstOrNull?.label ?? e.key} ${_num(e.value, 2)}')
                    .join(', '),
              ),
            if (p.harvested) _InfoLine('Sản lượng thu hoạch', formatKg(p.harvestKg!)),
            _InfoLine(
                p.harvested ? 'FCR thực tế' : 'FCR ước tính', p.fcr == null ? 'chưa đủ số liệu' : _num(p.fcr!, 2)),
          ]),
        ),
        if (plan != null)
          Notice(
            'Gợi ý theo bảng: ${formatKg(plan.kgPerDay)}/ngày, chia ${plan.stage.meals} cữ (${plan.stage.feed}). '
            'Hôm nay đã ghi ${formatKg(today)}. Điều chỉnh theo nhiệt độ, oxy ở mục "Tính lượng ăn".',
            icon: Icons.restaurant_outlined,
          )
        else if (!p.harvested && table != null)
          const Notice('Cân mẫu để app gợi ý lượng thức ăn mỗi ngày.', icon: Icons.scale_outlined),
        Wrap(spacing: 10, runSpacing: 10, children: [
          if (!p.harvested)
            FilledButton.icon(
              onPressed: () => _addFeed(context, p, plan?.kgPerMeal),
              icon: const Icon(Icons.add, size: 20),
              label: const Text('Ghi thức ăn'),
            ),
          if (!p.harvested)
            OutlinedButton.icon(
              onPressed: () => _weigh(context, p),
              icon: const Icon(Icons.scale_outlined, size: 20),
              label: const Text('Cân mẫu'),
            ),
          OutlinedButton.icon(
            onPressed: () => _harvest(context, p),
            icon: const Icon(Icons.inventory_2_outlined, size: 20),
            label: Text(p.harvested ? 'Sửa thu hoạch' : 'Thu hoạch'),
          ),
          if (p.harvested)
            FilledButton.icon(
              onPressed: () => _newSeason(context, p),
              icon: const Icon(Icons.restart_alt, size: 20),
              label: const Text('Bắt đầu vụ mới'),
            ),
        ]),
        if (p.harvested) ...[
          const SizedBox(height: 18),
          _SeasonSummary(pond: p),
        ],
        const SizedBox(height: 18),
        _CostSection(pond: p, onAdd: () => _addCost(context, p)),
        const SizedBox(height: 18),
        _PondCharts(pond: p),
        const SizedBox(height: 18),
        const SectionTitle('Nhật ký cho ăn'),
        if (p.feeds.isEmpty)
          const Text('Chưa ghi lần nào.', style: TextStyle(color: AppColors.muted))
        else
          SectionCard(
            padding: EdgeInsets.zero,
            child: Column(children: [
              for (final (i, f) in p.feeds.take(100).indexed) ...[
                if (i > 0) const Divider(height: 1),
                ListTile(
                  dense: true,
                  title: Text(formatKg(f.kg), style: const TextStyle(fontWeight: FontWeight.w600)),
                  subtitle: Text([
                    '${_date(f.date)} ${_time(f.date)}',
                    if (f.note.isNotEmpty) f.note,
                  ].join(' · ')),
                  trailing: IconButton(
                    tooltip: 'Xoá dòng này',
                    icon: const Icon(Icons.close, size: 18),
                    onPressed: () => context.read<PondModel>().removeFeed(p.id, f),
                  ),
                ),
              ],
            ]),
          ),
      ])),
    );
  }
}

/// Tổng kết vụ đã thu hoạch: sản lượng, cỡ, tỉ lệ sống thực, FCR, chi phí, giá thành, doanh thu, lãi lỗ.
class _SeasonSummary extends StatelessWidget {
  const _SeasonSummary({required this.pond});

  final Pond pond;

  @override
  Widget build(BuildContext context) {
    final p = pond;
    return SectionCard(
      key: const Key('season-summary'),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const Text('Tổng kết vụ', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
        const SizedBox(height: 8),
        _InfoLine('Thời gian nuôi', '${p.daysOfCulture()} ngày'),
        _InfoLine('Sản lượng', formatKg(p.harvestKg!)),
        if (p.harvestSize != null) _InfoLine('Cỡ lúc thu', '${_num(p.harvestSize!)} con/kg'),
        if (p.actualSurvival != null) _InfoLine('Tỉ lệ sống thực tế', '${_num(p.actualSurvival!)}%'),
        _InfoLine('FCR', p.fcr == null ? 'chưa đủ số liệu' : _num(p.fcr!, 2)),
        _InfoLine('Tổng chi phí', p.totalCost > 0 ? formatVnd(p.totalCost) : 'chưa ghi'),
        if (p.costPerKg != null) _InfoLine('Giá thành', '${formatVnd(p.costPerKg!)}/kg'),
        if (p.revenue != null) _InfoLine('Doanh thu', formatVnd(p.revenue!)),
        if (p.profit != null)
          Padding(
            padding: const EdgeInsets.only(top: 6),
            child: Text(
              '${p.profit! >= 0 ? 'Lãi' : 'Lỗ'}: ${formatVnd(p.profit!.abs())}',
              style: TextStyle(
                  fontSize: 17, fontWeight: FontWeight.w700, color: p.profit! >= 0 ? AppColors.ok : AppColors.bad),
            ),
          )
        else if (p.salePrice == null)
          const Text('Nhập giá bán ở "Sửa thu hoạch" để tính doanh thu, lãi lỗ.',
              style: TextStyle(color: AppColors.muted, fontSize: 13)),
      ]),
    );
  }
}

/// Chi phí của ao: tổng theo loại, danh sách các khoản, ghi thêm / xoá.
class _CostSection extends StatelessWidget {
  const _CostSection({required this.pond, required this.onAdd});

  final Pond pond;
  final VoidCallback onAdd;

  @override
  Widget build(BuildContext context) {
    final p = pond;
    final byKind = <String, double>{};
    for (final c in p.costs) {
      byKind[c.kind] = (byKind[c.kind] ?? 0) + c.amount;
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        const Expanded(child: SectionTitle('Chi phí')),
        TextButton.icon(onPressed: onAdd, icon: const Icon(Icons.add, size: 18), label: const Text('Ghi chi phí')),
      ]),
      if (p.costs.isEmpty)
        const Text('Chưa ghi khoản chi nào. Ghi tiền thức ăn, thuốc, con giống, điện… để biết giá thành và lãi lỗ.',
            style: TextStyle(color: AppColors.muted, height: 1.45))
      else
        SectionCard(
          padding: EdgeInsets.zero,
          child: Column(children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                _InfoLine('Tổng chi phí', formatVnd(p.totalCost)),
                for (final e in byKind.entries) _InfoLine(costKinds[e.key] ?? e.key, formatVnd(e.value)),
                if (!p.harvested && p.biomassNowKg > 0)
                  _InfoLine('Chi phí trên mỗi kg hiện có (ước tính)', formatVnd(p.totalCost / p.biomassNowKg)),
              ]),
            ),
            for (final c in p.costs.take(100)) ...[
              const Divider(height: 1),
              ListTile(
                dense: true,
                title: Text(formatVnd(c.amount), style: const TextStyle(fontWeight: FontWeight.w600)),
                subtitle: Text([c.kindLabel, _date(c.date), if (c.note.isNotEmpty) c.note].join(' · ')),
                trailing: IconButton(
                  tooltip: 'Xoá khoản này',
                  icon: const Icon(Icons.close, size: 18),
                  onPressed: () => context.read<PondModel>().removeCost(p.id, c),
                ),
              ),
            ],
          ]),
        ),
    ]);
  }
}

/// Hộp thoại ghi một khoản chi: loại, số tiền, ghi chú. Trả (loại, số tiền, ghi chú).
class _CostDialog extends StatefulWidget {
  const _CostDialog();

  @override
  State<_CostDialog> createState() => _CostDialogState();
}

class _CostDialogState extends State<_CostDialog> {
  final _form = GlobalKey<FormState>();
  final _amount = TextEditingController(), _note = TextEditingController();
  String _kind = 'feed';

  @override
  void dispose() {
    _amount.dispose();
    _note.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
        title: const Text('Ghi chi phí'),
        content: Form(
          key: _form,
          child: SingleChildScrollView(
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              DropdownButtonFormField<String>(
                initialValue: _kind,
                isExpanded: true, // màn hẹp, chữ to: tên loại tự cắt thay vì tràn
                decoration: const InputDecoration(labelText: 'Loại'),
                items: [
                  for (final e in costKinds.entries)
                    DropdownMenuItem(value: e.key, child: Text(e.value, overflow: TextOverflow.ellipsis)),
                ],
                onChanged: (v) => setState(() => _kind = v ?? 'other'),
              ),
              const SizedBox(height: 12),
              TextFormField(
                key: const Key('cost-amount'),
                controller: _amount,
                autofocus: true,
                keyboardType: TextInputType.number,
                inputFormatters: _numberInput,
                decoration: const InputDecoration(labelText: 'Số tiền', suffixText: 'đ', helperText: 'Ví dụ 2.500.000'),
                validator: (v) {
                  final n = parseNum(v ?? '');
                  return n == null || n <= 0 ? 'Nhập số tiền' : null;
                },
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _note,
                decoration:
                    const InputDecoration(labelText: 'Ghi chú (không bắt buộc)', hintText: '10 bao thức ăn số 2'),
              ),
            ]),
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Huỷ')),
          TextButton(
            onPressed: () {
              if (_form.currentState!.validate()) {
                Navigator.pop(context, (_kind, parseNum(_amount.text)!, _note.text.trim()));
              }
            },
            child: const Text('Lưu'),
          ),
        ],
      );
}

class _F {
  const _F(this.label, {this.suffix, this.initial = '', this.required = false, this.number = true});

  final String label;
  final String? suffix;
  final String initial;
  final bool required, number;
}

/// Hộp thoại nhập vài ô. Tự giữ và giải phóng các ô nhập (đóng hộp thoại vẫn còn hiệu ứng dùng chúng).
class _FieldsDialog extends StatefulWidget {
  const _FieldsDialog({required this.title, required this.fields});

  final String title;
  final List<_F> fields;

  @override
  State<_FieldsDialog> createState() => _FieldsDialogState();
}

class _FieldsDialogState extends State<_FieldsDialog> {
  final _form = GlobalKey<FormState>();
  late final _c = [for (final f in widget.fields) TextEditingController(text: f.initial)];

  @override
  void dispose() {
    for (final c in _c) {
      c.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
        title: Text(widget.title),
        content: Form(
          key: _form,
          child: SingleChildScrollView(
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              for (final (i, f) in widget.fields.indexed) ...[
                if (i > 0) const SizedBox(height: 12),
                TextFormField(
                  controller: _c[i],
                  autofocus: i == 0,
                  keyboardType: f.number ? const TextInputType.numberWithOptions(decimal: true) : TextInputType.text,
                  inputFormatters: f.number ? _numberInput : null,
                  decoration: InputDecoration(labelText: f.label, suffixText: f.suffix),
                  validator: (v) {
                    if (!f.number) return null;
                    final n = parseNum(v ?? '');
                    if (n == null) return f.required ? 'Nhập số' : null;
                    return n <= 0 ? 'Nhập số lớn hơn 0' : null;
                  },
                ),
              ],
            ]),
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Huỷ')),
          TextButton(
            onPressed: () {
              if (_form.currentState!.validate()) Navigator.pop(context, [for (final c in _c) c.text.trim()]);
            },
            child: const Text('Lưu'),
          ),
        ],
      );
}

// ---------- Cẩm nang ----------

class _GuidesTab extends StatefulWidget {
  const _GuidesTab();

  @override
  State<_GuidesTab> createState() => _GuidesTabState();
}

const _feedingPhases = ['Mới thả', 'Đang lớn', 'Sắp thu'];

class _GuidesTabState extends State<_GuidesTab> with AutomaticKeepAliveClientMixin {
  String? _species; // null = chưa chọn: lấy loài của ao đang nuôi, không có thì tôm thẻ.
  int _phase = 1;

  @override
  bool get wantKeepAlive => true;

  @override
  Widget build(BuildContext context) {
    super.build(context);
    final catalog = context.watch<CatalogModel>().catalog!;
    final nutrition = catalog.nutrition;
    final speciesIds = {...nutrition.feeding.keys, for (final guide in nutrition.guides) ...guide.species};
    final pondSpecies = context
        .watch<PondModel>()
        .ponds
        .where((p) => !p.harvested && nutrition.feeding.containsKey(p.species))
        .map((p) => p.species)
        .firstOrNull;
    final String? species = speciesIds.contains(_species)
        ? _species
        : pondSpecies ??
            (nutrition.feeding.containsKey('tom-the') ? 'tom-the' : nutrition.feeding.keys.firstOrNull) ??
            speciesIds.firstOrNull;
    final tableSpecies = species;
    final table = nutrition.feeding[tableSpecies];
    final guides = nutrition.guides.where((guide) => species == null || guide.appliesTo(species));

    return PageList(children: [
      const WaveHero(asset: AppPhotos.farmerFeeding, semanticLabel: AppPhotos.farmerFeedingLabel, height: 154),
      const ScreenHeader('Hướng dẫn cho ăn', subtitle: 'Theo loài và cỡ vật nuôi'),
      const SectionTitle('Giai đoạn'),
      Wrap(spacing: 8, runSpacing: 4, children: [
        for (final (phase, label) in _feedingPhases.indexed)
          HChoiceChip(label: label, selected: phase == _phase, onSelected: (_) => setState(() => _phase = phase)),
      ]),
      const SizedBox(height: 8),
      if (speciesIds.isNotEmpty) const SectionTitle('Loài'),
      if (speciesIds.isNotEmpty)
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(children: [
            for (final (i, id) in speciesIds.indexed) ...[
              if (i > 0) const SizedBox(width: 8),
              HChoiceChip(
                  label: catalog.speciesName(id),
                  selected: species == id,
                  onSelected: (_) => setState(() => _species = id)),
            ],
          ]),
        ),
      const SizedBox(height: AppSpace.gap),
      if (table != null && tableSpecies != null)
        _PhaseFeedingGuide(name: catalog.speciesName(tableSpecies), table: table, phase: _phase)
      else
        const Notice('Chưa có bảng khẩu phần cho loài này.'),
      const SectionTitle('Bài đọc thêm'),
      if (guides.isEmpty) const Text('Chưa có bài nào. Chuyên gia đang biên soạn.', style: AppType.body),
      for (final guide in guides)
        SectionCard(
          padding: EdgeInsets.zero,
          child: ListRowH(
            icon: Icons.menu_book_outlined,
            title: guide.title,
            subtitle: guide.summary,
            onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => GuideScreen(guide: guide))),
          ),
        ),
    ]);
  }
}

String _feedingSize(FeedingTable table, int index) {
  final upper = table.stages[index].upTo;
  if (index == 0) return upper >= 9999 ? 'Mọi cỡ' : 'Đến ${_num(upper)} g/con';
  final lower = _num(table.stages[index - 1].upTo);
  return upper >= 9999 ? 'Trên $lower g/con' : 'Trên $lower đến ${_num(upper)} g/con';
}

class _PhaseFeedingGuide extends StatelessWidget {
  const _PhaseFeedingGuide({required this.name, required this.table, required this.phase});

  final String name;
  final FeedingTable table;
  final int phase;

  @override
  Widget build(BuildContext context) {
    // Danh mục phân mức theo cân nặng, không có mốc ngày nuôi.
    final index = ((table.stages.length - 1) * phase / 2).round();
    final stage = table.stages[index];
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      SectionCard(
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          const IconTile(Icons.restaurant_outlined),
          const SizedBox(width: AppSpace.gap),
          Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            SectionTitle('Bảng khẩu phần: $name'),
            Text('${_feedingPhases[phase]} · ${_feedingSize(table, index)}', style: AppType.body),
            const SizedBox(height: 6),
            Text('Mỗi ngày ${_num(stage.rate)}% khối lượng đàn.', style: AppType.body),
          ])),
        ]),
      ),
      Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(
            child: _GuideMetric(
                Icons.thermostat_outlined, 'Ăn mạnh', '${_num(table.tempMin)}–${_num(table.tempMax)}\u00A0°C')),
        const SizedBox(width: 8),
        Expanded(child: _GuideMetric(Icons.restaurant_outlined, 'Số cữ', '${stage.meals} cữ/ngày')),
        const SizedBox(width: 8),
        Expanded(child: _GuideMetric(Icons.grain_rounded, 'Loại cám', stage.feed.isEmpty ? 'Chưa có' : stage.feed)),
      ]),
      SectionCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const SectionTitle('Hôm nay nên làm'),
        if (table.check.isNotEmpty) CheckLine(table.check),
        if (table.note.isNotEmpty) CheckLine(table.note),
        if (stage.protein.isNotEmpty) CheckLine('Chọn thức ăn có độ đạm ${stage.protein}.'),
        if (table.check.isEmpty && table.note.isEmpty && stage.protein.isEmpty)
          const Text('Chưa có lưu ý cho mức khẩu phần này.', style: AppType.body),
      ])),
      if (table.stages.length > 1)
        ExpansionTile(
          title: const Text('Xem tất cả mức khẩu phần'),
          children: [_FeedingTableCard(table: table)],
        ),
    ]);
  }
}

class _GuideMetric extends StatelessWidget {
  const _GuideMetric(this.icon, this.label, this.value);

  final IconData icon;
  final String label, value;

  @override
  Widget build(BuildContext context) => SectionCard(
        padding: const EdgeInsets.all(9),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          IconTile(icon, size: 32),
          const SizedBox(height: 6),
          Text(label, style: AppType.label),
          Text(value, style: AppType.body),
        ]),
      );
}

class _FeedingTableCard extends StatelessWidget {
  const _FeedingTableCard({required this.table});
  final FeedingTable table;

  @override
  Widget build(BuildContext context) => SectionCard(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          for (final (i, s) in table.stages.indexed) ...[
            if (i > 0) const Divider(height: 14),
            Text(
              _feedingSize(table, i),
              style: const TextStyle(fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 2),
            Text([
              '${_num(s.rate)}%/ngày',
              '${s.meals} cữ',
              if (s.feed.isNotEmpty) s.feed,
              if (s.protein.isNotEmpty) 'đạm ${s.protein}',
            ].join(' · ')),
          ],
          if (table.note.isNotEmpty) ...[
            const SizedBox(height: 10),
            Text(table.note, style: AppType.body),
          ],
        ]),
      );
}

class GuideScreen extends StatelessWidget {
  const GuideScreen({super.key, required this.guide});

  final NutritionGuide guide;

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog!;
    return Scaffold(
      appBar: AppBar(title: const Text('Cẩm nang dinh dưỡng')),
      body: PageList(children: [
        Text(guide.title, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, height: 1.3)),
        const SizedBox(height: 6),
        Text(
            guide.species.isEmpty
                ? 'Dùng cho mọi loài'
                : 'Dành cho: ${guide.species.map(catalog.speciesName).join(', ')}',
            style: const TextStyle(fontSize: 13, color: AppColors.muted)),
        const SizedBox(height: 14),
        if (guide.images.isNotEmpty) AutoGallery(images: guide.images),
        if (guide.summary.isNotEmpty) ...[
          Text(guide.summary, style: AppType.body),
          const SizedBox(height: 14),
        ],
        SectionCard(child: BulletList(guide.points)),
        const ContactExpertButton(topic: 'Hỏi về dinh dưỡng, cách cho ăn'),
      ]),
    );
  }
}

// ---------- Hỏi AI ----------

class _QA {
  _QA(this.question, this.species);

  final String question, species;
  NutritionAnswer? answer;
  String? error;
}

class _AskTab extends StatefulWidget {
  const _AskTab();

  @override
  State<_AskTab> createState() => _AskTabState();
}

class _AskTabState extends State<_AskTab> with AutomaticKeepAliveClientMixin {
  final _q = TextEditingController();
  final List<_QA> _history = [];

  /// Thẻ trả lời mới nhất: tự cuộn tới sau khi gửi (trên điện thoại thẻ nằm dưới khung nhìn).
  final _latest = GlobalKey();
  String _species = '';
  bool _sending = false;

  static const _samples = [
    'Tôm 30 ngày tuổi cho ăn mấy cữ một ngày?',
    'Trời mưa nên giảm thức ăn bao nhiêu?',
    'Cách trộn vitamin C vào thức ăn?',
    'Cá bỏ ăn sau khi thay nước thì làm sao?',
  ];

  @override
  bool get wantKeepAlive => true;

  @override
  void dispose() {
    _q.dispose();
    super.dispose();
  }

  Future<void> _send() async {
    final text = _q.text.trim();
    if (text.length < 5) {
      showSnack(context, 'Nhập câu hỏi rõ hơn một chút');
      return;
    }
    if (!await confirmAiSharing(context, 'câu hỏi, loài nuôi và vùng nuôi bạn cung cấp') || !mounted) return;
    final qa = _QA(text, _species);
    setState(() {
      _history.insert(0, qa);
      _sending = true;
      _q.clear();
    });
    FocusScope.of(context).unfocus();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final c = _latest.currentContext;
      if (c != null && c.mounted) {
        Scrollable.ensureVisible(c, duration: const Duration(milliseconds: 350), curve: Curves.easeOut);
      }
    });
    await _ask(qa);
  }

  /// Gửi câu hỏi (lần đầu hoặc bấm "Thử lại" khi lỗi mạng). Kết quả ghi vào chính thẻ đó.
  Future<void> _ask(_QA qa) async {
    setState(() {
      _sending = true;
      qa.error = null;
    });
    try {
      qa.answer = await context
          .read<ApiClient>()
          .askNutrition(question: qa.question, species: qa.species, region: context.read<ProfileModel>().region);
    } on ApiException catch (e) {
      qa.error = e.message;
    }
    if (mounted) setState(() => _sending = false);
  }

  @override
  Widget build(BuildContext context) {
    super.build(context);
    final aiEnabled = context.select<CatalogModel, bool>((m) => m.catalog?.aiEnabled ?? false);
    if (!aiEnabled) {
      return const PageList(children: [
        ScreenHeader('Hỏi AI', subtitle: 'Về cho ăn, chăm ao'),
        Notice('Chức năng hỏi AI chưa bật trên máy chủ. Bạn có thể đọc Cẩm nang hoặc hỏi trực tiếp chuyên gia.'),
        ContactExpertButton(topic: 'Hỏi về dinh dưỡng, cách cho ăn', filled: true),
      ]);
    }
    return PageList(children: [
      const ScreenHeader('Hỏi AI', subtitle: 'Về cho ăn, chăm ao'),
      const SectionTitle('Loài nuôi'),
      SpeciesPicker(value: _species, onChanged: (v) => setState(() => _species = v)),
      const SizedBox(height: 14),
      TextField(
        key: const Key('ask-input'),
        controller: _q,
        minLines: 2,
        maxLines: 5,
        maxLength: 500,
        textInputAction: TextInputAction.newline,
        decoration: InputDecoration(
          labelText: 'Câu hỏi về thức ăn, cách cho ăn',
          hintText: VoiceInputButton.supported ? 'Gõ hoặc bấm micro để nói' : 'Nhập câu hỏi',
          suffixIcon: VoiceInputButton.supported
              ? Padding(padding: const EdgeInsets.all(6), child: VoiceInputButton(controller: _q))
              : null,
        ),
      ),
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final s in _samples) ActionChip(label: Text(s), onPressed: () => _q.text = s),
      ]),
      const SizedBox(height: 14),
      PrimaryButton(
        key: const Key('ask-send'),
        onPressed: _sending ? null : _send,
        icon: _sending
            ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
            : const Icon(Icons.send, size: 18),
        child: Text(_sending ? 'AI đang trả lời…' : 'Hỏi AI'),
      ),
      const SizedBox(height: 6),
      const Text('AI trả lời dựa trên cẩm nang của chuyên gia, chỉ mang tính tham khảo.', style: AppType.caption),
      const SizedBox(height: 16),
      for (final (i, qa) in _history.indexed)
        _AnswerCard(qa, key: i == 0 ? _latest : ObjectKey(qa), onRetry: _sending ? null : () => _ask(qa)),
    ]);
  }
}

class _AnswerCard extends StatelessWidget {
  const _AnswerCard(this.qa, {super.key, this.onRetry});

  final _QA qa;

  /// Null khi đang gửi câu khác (tránh gửi chồng).
  final VoidCallback? onRetry;

  @override
  Widget build(BuildContext context) {
    final a = qa.answer;
    return SectionCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(qa.question, style: const TextStyle(fontWeight: FontWeight.w700, height: 1.4)),
        const SizedBox(height: 10),
        if (qa.error != null) ...[
          Notice(qa.error!, tone: NoticeTone.bad),
          OutlinedButton.icon(
            onPressed: onRetry,
            icon: const Icon(Icons.refresh, size: 18),
            label: const Text('Thử lại'),
          ),
        ] else if (a == null)
          const LinearProgressIndicator()
        else ...[
          Text(a.answer, style: const TextStyle(height: 1.5)),
          if (a.tips.isNotEmpty) ...[const SizedBox(height: 10), BulletList(a.tips)],
          if (a.askExpert) ...[
            const SizedBox(height: 12),
            const Notice('Nên hỏi thêm chuyên gia để được hướng dẫn cụ thể.', tone: NoticeTone.warn),
            ContactExpertButton(topic: qa.question),
          ],
          ReportAiButton(kind: 'nutrition', resultId: a.id),
        ],
      ]),
    );
  }
}

/// Biểu đồ của ao: lượng ăn 14 ngày, tăng trưởng qua các lần cân mẫu, chỉ số nước (tô vùng tối ưu theo loài).
class _PondCharts extends StatefulWidget {
  const _PondCharts({required this.pond});

  final Pond pond;

  @override
  State<_PondCharts> createState() => _PondChartsState();
}

class _PondChartsState extends State<_PondCharts> {
  String _view = 'feed';
  String? _param;

  @override
  Widget build(BuildContext context) {
    final p = widget.pond;
    final measured = [
      for (final w in waterParams)
        if (p.water.any((x) => x.values.containsKey(w.key))) w
    ];
    final param = measured.where((w) => w.key == _param).firstOrNull ?? measured.firstOrNull;
    final std = waterStandards[p.species];
    Widget chart;
    String hint;
    switch (_view) {
      case 'growth':
        chart = TrendChart(points: [for (final w in p.weights) (w.date, w.weight)], unit: 'g/con');
        hint = p.weights.isEmpty
            ? 'Bấm "Cân mẫu" để ghi cỡ con; mỗi lần cân là một điểm trên biểu đồ.'
            : 'Cỡ con trung bình (g/con) qua các lần cân mẫu.';
      case 'water':
        final range = param == null ? null : std?[param.key];
        chart = param == null
            ? const TrendChart(points: [], unit: '')
            : TrendChart(
                points: [
                  for (final w in p.water)
                    if (w.values[param.key] case final v?) (w.date, v)
                ],
                unit: param.unit,
                band: range == null ? null : (range[0], range[1]),
              );
        hint = measured.isEmpty
            ? 'Đo nước ở màn Nước ao rồi bấm "Lưu vào ao" để theo dõi theo ngày.'
            : 'Nền xanh là khoảng tối ưu cho ${context.read<CatalogModel>().catalog?.speciesName(p.species) ?? 'loài này'}.';
      default:
        chart = DailyBars(valueOn: p.fedOn, today: DateTime.now());
        hint = 'Lượng thức ăn đã ghi mỗi ngày (14 ngày gần nhất).';
    }
    return SectionCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const SectionTitle('Biểu đồ'),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final (k, label) in [('feed', 'Lượng ăn'), ('growth', 'Tăng trưởng'), ('water', 'Chỉ số nước')])
            ChoiceChip(label: Text(label), selected: _view == k, onSelected: (_) => setState(() => _view = k)),
        ]),
        if (_view == 'water' && measured.length > 1) ...[
          const SizedBox(height: 10),
          Wrap(spacing: 6, runSpacing: 6, children: [
            for (final w in measured)
              ChoiceChip(
                visualDensity: VisualDensity.compact,
                label: Text(w.label),
                selected: w.key == param?.key,
                onSelected: (_) => setState(() => _param = w.key),
              ),
          ]),
        ],
        const SizedBox(height: 14),
        chart,
        const SizedBox(height: 8),
        Text(hint, style: AppType.body),
      ]),
    );
  }
}
