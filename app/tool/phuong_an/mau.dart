import 'dart:ui' as ui;

import 'package:flutter/material.dart';

typedef BuildSections = List<Widget> Function(Design d);
typedef BuildHeader = Widget Function(Design d);
typedef ToolLink = ({String label, IconData icon, String? photo});

const waterTool = (label: 'Chẩn đoán màu nước', icon: Icons.water_drop_outlined, photo: 'nuoc');
const feedTool = (label: 'Hướng dẫn cho ăn', icon: Icons.menu_book_outlined, photo: 'an');
const calcTool = (label: 'Tính lượng ăn', icon: Icons.calculate_outlined, photo: null);
const diseaseTool = (label: 'Chẩn đoán bệnh', icon: Icons.center_focus_weak_rounded, photo: 'ca');
const otherTools = <ToolLink>[waterTool, feedTool, calcTool];

enum PreviewScreen { home, diagnosis, result }

enum Dock { bar, float, center, line }

enum Meter { bar, ring }

const beVietnam = 'Be Vietnam Pro';
const lexend = 'Lexend';
const arimo = 'Arimo';

class Tokens {
  const Tokens({
    required this.bg,
    required this.paper,
    required this.ink,
    required this.muted,
    required this.primary,
    required this.onPrimary,
    required this.soft,
    required this.edge,
    required this.heading,
    required this.body,
    required this.radius,
    required this.gutter,
    required this.gap,
    required this.elevation,
    this.titleSize = 32,
    this.dock = Dock.bar,
    this.dark = false,
  });

  final Color bg, paper, ink, muted, primary, onPrimary, soft, edge;
  final String heading, body;
  final double radius, gutter, gap, elevation, titleSize;
  final Dock dock;
  final bool dark;

  static const touch = 48.0;
  static const mainButton = 52.0;
  static const bodySize = 16.0;
  static const caption = 14.0;
  static const motion = Duration(milliseconds: 180);
}

class Proposal {
  const Proposal({
    required this.slug,
    required this.tokens,
    required this.home,
    required this.diagnosis,
    required this.result,
    this.hero,
  });

  final String slug;
  final Tokens tokens;
  final BuildSections home, diagnosis, result;
  final BuildHeader? hero;
}

class ProposalApp extends StatefulWidget {
  const ProposalApp({super.key, required this.proposal, required this.view, required this.photos});
  final Proposal proposal;
  final PreviewScreen view;
  final Map<String, ui.Image> photos;

  @override
  State<ProposalApp> createState() => _ProposalAppState();
}

class _ProposalAppState extends State<ProposalApp> {
  late PreviewScreen _view = widget.view;
  bool _water = false;
  String _species = 'Tôm';
  bool _hasImage = false;
  final _symptoms = <String>{'Giảm ăn'};

  void _navigate(PreviewScreen view) => setState(() {
        _view = view;
        _water = false;
      });

  void _openWater() => setState(() {
        _view = PreviewScreen.diagnosis;
        _water = true;
      });

  void _selectMode(bool water) => setState(() => _water = water);

  void _selectSpecies(String name) => setState(() {
        if (_species != name) _symptoms.clear();
        _species = name;
      });

  void _chooseImage() => setState(() => _hasImage = true);

  void _toggleSymptom(String symptom, bool selected) => setState(() {
        if (selected) {
          _symptoms.add(symptom);
        } else {
          _symptoms.remove(symptom);
        }
      });

  @override
  Widget build(BuildContext context) {
    final theme = widget.proposal.tokens;
    final scheme = ColorScheme.fromSeed(
      seedColor: theme.primary,
      brightness: theme.dark ? Brightness.dark : Brightness.light,
      primary: theme.primary,
      onPrimary: theme.onPrimary,
      surface: theme.paper,
      onSurface: theme.ink,
      onSurfaceVariant: theme.muted,
      secondaryContainer: theme.soft,
      onSecondaryContainer: theme.ink,
      outline: theme.edge,
    );
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        fontFamily: theme.body,
        colorScheme: scheme,
        scaffoldBackgroundColor: theme.bg,
        visualDensity: VisualDensity.standard,
        focusColor: theme.primary.withValues(alpha: .18),
      ),
      home: Builder(builder: (context) {
        final d = Design._(theme, widget.photos, this, context);
        final isHome = _view == PreviewScreen.home;
        final isDiagnosis = _view == PreviewScreen.diagnosis;
        final sections = switch (_view) {
          PreviewScreen.home => widget.proposal.home(d),
          PreviewScreen.diagnosis => _water ? [d.waterTools()] : widget.proposal.diagnosis(d),
          PreviewScreen.result => widget.proposal.result(d),
        };
        return Scaffold(
          body: SafeArea(
            bottom: false,
            child: Column(children: [
              if (!isHome) ...[
                d.topBar(isDiagnosis ? (_water ? 'Nước ao' : 'Chẩn đoán bệnh') : 'Kết quả chẩn đoán'),
                if (isDiagnosis) d.segments(),
              ],
              Expanded(
                child: CustomScrollView(
                  key: PageStorageKey((_view, _water)),
                  slivers: [
                    if (isHome && widget.proposal.hero != null) SliverToBoxAdapter(child: widget.proposal.hero!(d)),
                    SliverPadding(
                      padding: EdgeInsets.fromLTRB(theme.gutter, isHome ? 8 : 4, theme.gutter, 16),
                      sliver: SliverList.list(children: [
                        ...sections,
                        if (isHome) ...[d.gap(), d.extraLinks()],
                      ]),
                    ),
                  ],
                ),
              ),
              if (!isHome)
                Material(
                  color: theme.bg,
                  child: Padding(
                    padding: EdgeInsets.fromLTRB(theme.gutter, 7, theme.gutter, 7),
                    child: SizedBox(
                      width: double.infinity,
                      child: isDiagnosis
                          ? _water
                              ? d.button('Gửi ảnh nước', Icons.send_outlined,
                                  minHeight: Tokens.mainButton, onTap: d.sampleNotice)
                              : d.button('Gửi để chẩn đoán', Icons.send_outlined,
                                  id: 'send',
                                  minHeight: Tokens.mainButton,
                                  onTap: () => _navigate(PreviewScreen.result))
                          : d.button('Gọi chuyên gia', Icons.call_outlined,
                              id: 'expert', minHeight: Tokens.mainButton, onTap: d.sampleNotice),
                    ),
                  ),
                ),
            ]),
          ),
          bottomNavigationBar: d.navigation(isHome ? 0 : 1),
        );
      }),
    );
  }
}

class Design {
  Design._(this.t, this.photos, this._state, this.context);

  final Tokens t;
  final Map<String, ui.Image> photos;
  final _ProposalAppState _state;
  final BuildContext context;

  VoidCallback get diagnose => () => _state._navigate(PreviewScreen.diagnosis);
  VoidCallback get results => () => _state._navigate(PreviewScreen.result);

  void sampleNotice() {
    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Xem bố cục trong bản dựng thử.')));
  }

  VoidCallback action(ToolLink link) => switch (link.label) {
        'Chẩn đoán bệnh' => diagnose,
        'Chẩn đoán màu nước' => _state._openWater,
        _ => sampleNotice,
      };

  Text text(
    String content, {
    double size = Tokens.bodySize,
    bool heavy = false,
    bool display = false,
    Color? color,
    TextAlign? align,
    double height = 1.32,
  }) {
    final family = display ? t.heading : t.body;
    return Text(
      content,
      textAlign: align,
      style: TextStyle(
        fontFamily: family == beVietnam && heavy ? 'Be Vietnam Pro Bold' : family,
        fontVariations: family == beVietnam ? null : [ui.FontVariation('wght', heavy ? 700 : 400)],
        fontWeight: heavy ? FontWeight.w700 : FontWeight.w400,
        fontSize: size,
        color: color ?? t.ink,
        height: height,
        letterSpacing: display && size > 25 ? -.65 : null,
      ),
    );
  }

  Widget title(String content, {double? size, Color? color, TextAlign? align}) => Semantics(
        header: true,
        child: text(content,
            size: size ?? t.titleSize, heavy: true, display: true, color: color, height: 1.12, align: align),
      );

  Widget caption(String content, {Color? color}) => text(content, size: Tokens.caption, color: color ?? t.muted);

  Widget gap([double? height]) => SizedBox(height: height ?? t.gap);

  Widget icon(IconData icon, {Color? color, double size = 24}) => Icon(icon, size: size, color: color ?? t.primary);

  Widget brand({Color? color, double scale = 1, bool withName = true}) =>
      Row(mainAxisSize: MainAxisSize.min, children: [
        Container(
          width: 36 * scale,
          height: 36 * scale,
          padding: const EdgeInsets.all(3),
          decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(11)),
          child: Image.asset('assets/brand/logo.png', excludeFromSemantics: true),
        ),
        if (withName) ...[
          const SizedBox(width: 9),
          Flexible(child: text('Tôm Cá Khoẻ', size: 18 * scale, heavy: true, display: true, color: color)),
        ],
      ]);

  Widget photo(String name, {Alignment alignment = Alignment.center}) => RawImage(
        image: photos[name]!,
        fit: BoxFit.cover,
        alignment: alignment,
        width: double.infinity,
        height: double.infinity,
      );

  Widget imageBanner(String name, double height,
          {bool frame = false, double? radius, Alignment alignment = Alignment.center}) =>
      ClipRRect(
        borderRadius: BorderRadius.circular(radius ?? t.radius),
        child: SizedBox(
          height: height,
          width: double.infinity,
          child: Stack(fit: StackFit.expand, children: [
            photo(name, alignment: alignment),
            if (frame)
              Center(
                child: DecoratedBox(
                  decoration: BoxDecoration(color: const Color(0xB300171B), borderRadius: BorderRadius.circular(16)),
                  child: const Padding(
                    padding: EdgeInsets.all(7),
                    child: Icon(Icons.crop_free_rounded, color: Colors.white, size: 38),
                  ),
                ),
              ),
          ]),
        ),
      );

  Widget panel(
    Widget child, {
    Color? color,
    double? radius,
    double padding = 14,
    double? elevation,
    bool outlined = false,
    VoidCallback? onTap,
    String? label,
  }) {
    final shape = RoundedRectangleBorder(
      borderRadius: BorderRadius.circular(radius ?? t.radius),
      side: outlined ? BorderSide(color: t.edge) : BorderSide.none,
    );
    final content = Padding(padding: EdgeInsets.all(padding), child: child);
    return Material(
      color: color ?? t.paper,
      shape: shape,
      clipBehavior: Clip.antiAlias,
      elevation: elevation ?? t.elevation,
      shadowColor: const Color(0x40162838),
      child: onTap == null
          ? content
          : Semantics(
              button: true,
              child: InkWell(
                key: label == null ? null : ValueKey('touch-$label'),
                onTap: onTap,
                child: ConstrainedBox(constraints: const BoxConstraints(minHeight: Tokens.touch), child: content),
              ),
            ),
    );
  }

  Widget frost(
    Widget child, {
    Color? color,
    double? radius,
    double padding = 16,
    double alpha = .84,
  }) =>
      ClipRRect(
        borderRadius: BorderRadius.circular(radius ?? t.radius),
        child: BackdropFilter(
          filter: ui.ImageFilter.blur(sigmaX: 13, sigmaY: 13),
          child: ColoredBox(
            color: color ?? Colors.white.withValues(alpha: alpha),
            child: Padding(padding: EdgeInsets.all(padding), child: child),
          ),
        ),
      );

  Widget badgeIcon(IconData glyph, {Color? color, Color? fill, double size = 42, double radius = 13}) => Container(
        width: size,
        height: size,
        decoration: BoxDecoration(color: fill ?? t.soft, borderRadius: BorderRadius.circular(radius)),
        alignment: Alignment.center,
        child: icon(glyph, color: color),
      );

  Widget button(
    String label,
    IconData glyph, {
    required VoidCallback onTap,
    String? id,
    bool secondary = false,
    Color? fill,
    Color? foreground,
    Color? outline,
    double? radius,
    double minHeight = Tokens.touch,
  }) =>
      FilledButton(
        key: ValueKey('touch-${id ?? label}'),
        onPressed: onTap,
        style: FilledButton.styleFrom(
          backgroundColor: fill ?? (secondary ? t.soft : t.primary),
          foregroundColor: foreground ?? (secondary ? t.ink : t.onPrimary),
          minimumSize: Size(Tokens.touch, minHeight),
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(radius ?? t.radius.clamp(6, 26))),
          side: outline == null ? null : BorderSide(color: outline),
          animationDuration: MediaQuery.disableAnimationsOf(context) ? Duration.zero : Tokens.motion,
        ),
        child: Row(mainAxisSize: MainAxisSize.min, mainAxisAlignment: MainAxisAlignment.center, children: [
          Icon(glyph, size: 19, color: foreground ?? (secondary ? t.ink : t.onPrimary)),
          const SizedBox(width: 7),
          Flexible(
            child: text(label,
                heavy: true, color: foreground ?? (secondary ? t.ink : t.onPrimary), align: TextAlign.center),
          ),
        ]),
      );

  Widget iconButton(String label, IconData glyph, VoidCallback onTap) => IconButton(
        key: ValueKey('touch-$label'),
        tooltip: label,
        onPressed: onTap,
        icon: icon(glyph, color: t.ink),
        constraints: const BoxConstraints(minWidth: Tokens.touch, minHeight: Tokens.touch),
      );

  Widget topBar(String label) => Padding(
        padding: EdgeInsets.symmetric(horizontal: t.gutter - 8, vertical: 3),
        child: Row(children: [
          iconButton('Quay lại', Icons.arrow_back_rounded, () {
            _state._navigate(_state._view == PreviewScreen.result ? PreviewScreen.diagnosis : PreviewScreen.home);
          }),
          const SizedBox(width: 8),
          Expanded(child: title(label, size: 22)),
          if (_state._view == PreviewScreen.diagnosis) iconButton('Lịch sử', Icons.history_rounded, results),
        ]),
      );

  Widget navigation(int selected) {
    final floating = t.dock == Dock.float || t.dock == Dock.center;
    return SafeArea(
      top: false,
      minimum: EdgeInsets.fromLTRB(floating ? 12 : 0, 3, floating ? 12 : 0, 8),
      child: Material(
        color: t.paper,
        elevation: floating ? 3 : 0,
        shadowColor: const Color(0x3811213A),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(floating ? 25 : 0),
          side: t.dock == Dock.line ? BorderSide(color: t.edge) : BorderSide.none,
        ),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            for (final (index, name, glyph) in const [
              (0, 'Trang chủ', Icons.home_outlined),
              (1, 'Chẩn đoán', Icons.center_focus_weak_rounded),
              (2, 'Dinh dưỡng', Icons.eco_outlined),
              (3, 'Tài khoản', Icons.person_outline_rounded),
            ])
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 4),
                  child: Semantics(
                    selected: selected == index,
                    button: true,
                    child: InkWell(
                      key: ValueKey('touch-nav-$index'),
                      onTap: switch (index) {
                        0 => () => _state._navigate(PreviewScreen.home),
                        1 => diagnose,
                        _ => sampleNotice,
                      },
                      borderRadius: BorderRadius.circular(16),
                      child: ConstrainedBox(
                        constraints: const BoxConstraints(minHeight: Tokens.touch),
                        child: Column(mainAxisSize: MainAxisSize.min, children: [
                          Container(
                            height: 27,
                            width: t.dock == Dock.line ? 36 : 54,
                            alignment: Alignment.center,
                            decoration: BoxDecoration(
                              border: t.dock == Dock.line && selected == index
                                  ? Border(top: BorderSide(width: 2, color: t.primary))
                                  : null,
                              borderRadius: t.dock == Dock.line ? null : BorderRadius.circular(30),
                              color: t.dock == Dock.center && index == 1
                                  ? t.primary
                                  : selected == index && t.dock != Dock.line
                                      ? t.soft
                                      : Colors.transparent,
                            ),
                            child: Icon(
                              glyph,
                              size: 22,
                              color: t.dock == Dock.center && index == 1
                                  ? t.onPrimary
                                  : selected == index
                                      ? t.primary
                                      : t.muted,
                            ),
                          ),
                          const SizedBox(height: 2),
                          text(name,
                              size: Tokens.caption, heavy: index == selected, align: TextAlign.center, height: 1.11),
                        ]),
                      ),
                    ),
                  ),
                ),
              ),
          ]),
        ),
      ),
    );
  }

  Widget segments() => Padding(
        padding: EdgeInsets.fromLTRB(t.gutter, 2, t.gutter, 8),
        child: Row(children: [
          for (final (water, label, glyph) in const [
            (false, 'Bệnh tôm cá', Icons.center_focus_weak_rounded),
            (true, 'Nước ao', Icons.water_drop_outlined),
          ]) ...[
            if (water) const SizedBox(width: 8),
            Expanded(
              child: Semantics(
                selected: _state._water == water,
                child: button(
                  label,
                  glyph,
                  secondary: _state._water != water,
                  onTap: () => _state._selectMode(water),
                ),
              ),
            ),
          ],
        ]),
      );

  Widget waterTools() => Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        imageBanner('nuoc', 128),
        gap(),
        title('Kiểm tra nước ao', size: 25),
        gap(8),
        linkRow(waterTool),
        gap(8),
        panel(text('Nhập chỉ số'), onTap: sampleNotice, label: 'Nhập chỉ số'),
      ]);

  Widget linkRow(ToolLink link, {bool ruled = false, Color? fill, bool badge = true}) => panel(
        Row(children: [
          badge ? badgeIcon(link.icon, size: 35) : icon(link.icon),
          const SizedBox(width: 11),
          Expanded(child: text(link.label, heavy: true)),
          icon(Icons.arrow_outward_rounded, size: 18),
        ]),
        color: fill ?? (ruled ? t.bg : t.paper),
        outlined: ruled,
        padding: ruled ? 9 : 10,
        onTap: action(link),
        label: link.label,
      );

  Widget toolRows({bool ruled = false, Color? fill, bool badge = true, double spacing = 8}) => Column(children: [
        for (final (index, link) in otherTools.indexed) ...[
          if (index > 0) gap(spacing),
          linkRow(link, ruled: ruled, fill: fill, badge: badge),
        ],
      ]);

  Widget toolTile(ToolLink link, {Color? fill, double? height, bool withPhoto = false}) => panel(
        ConstrainedBox(
          constraints: BoxConstraints(minHeight: height ?? 74),
          child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                if (withPhoto)
                  (link.photo == null
                      ? Container(
                          height: 39,
                          width: double.infinity,
                          alignment: Alignment.center,
                          decoration: BoxDecoration(color: t.soft, borderRadius: BorderRadius.circular(9)),
                          child: icon(link.icon, size: 28),
                        )
                      : imageBanner(link.photo!, 39, radius: 9))
                else
                  icon(link.icon, size: 23),
                gap(6),
                text(link.label, heavy: true, height: 1.14),
              ]),
        ),
        color: fill,
        padding: 10,
        label: 'tile-${link.label}',
        onTap: action(link),
      );

  // Dữ liệu mẫu dùng chung để so sánh cách trình bày. Không gửi ca hoặc gọi API.
  static const _condition = 'Nghi bệnh đốm trắng';
  static const _speciesName = 'Tôm thẻ chân trắng';
  static const _confidence = .86;
  static const _reason = 'Ảnh cho thấy tôm có đốm trắng và giảm ăn. Cần kiểm tra thêm để xác nhận.';
  static const _nextActions = [
    'Đo pH và oxy trong ao.',
    'Chụp rõ thân và vỏ tôm.',
    'Trao đổi với kỹ thuật viên.',
  ];

  Widget recent({bool dense = false, bool ruled = false}) =>
      Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        title('Kết quả gần đây', size: 20),
        gap(8),
        panel(
          Row(children: [
            if (!dense) ...[badgeIcon(Icons.history_rounded, size: 36), const SizedBox(width: 11)],
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                text(_condition, heavy: true, height: 1.2),
                caption(_speciesName),
              ]),
            ),
            const SizedBox(width: 8),
            icon(Icons.chevron_right_rounded, size: 20),
          ]),
          color: ruled ? t.bg : t.paper,
          outlined: ruled,
          onTap: results,
          padding: dense ? 9 : 11,
          label: 'recent',
        ),
      ]);

  Widget extraLinks() => Wrap(spacing: 8, runSpacing: 8, children: [
        button('Thư viện bệnh', Icons.menu_book_outlined, secondary: true, onTap: sampleNotice),
        button('Lịch sử', Icons.history_rounded, secondary: true, onTap: results),
        button('Liên hệ chuyên gia', Icons.support_agent_rounded, secondary: true, onTap: sampleNotice),
      ]);

  Widget species({bool card = false, String? step}) {
    final content = Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      heading('Đối tượng nuôi', Icons.set_meal_outlined, step: step),
      gap(6),
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final name in ['Tôm', 'Cá', 'Ốc', 'Ếch'])
          Semantics(
            selected: _state._species == name,
            child: ConstrainedBox(
              constraints: const BoxConstraints(minWidth: 63),
              child: FilledButton(
                key: ValueKey('touch-species-$name'),
                onPressed: () => _state._selectSpecies(name),
                style: FilledButton.styleFrom(
                  minimumSize: const Size(Tokens.touch, Tokens.touch),
                  padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
                  backgroundColor: _state._species == name ? t.primary : t.soft,
                  foregroundColor: _state._species == name ? t.onPrimary : t.ink,
                  animationDuration: Duration.zero,
                ),
                child: text(name, heavy: true, color: _state._species == name ? t.onPrimary : t.ink),
              ),
            ),
          ),
      ]),
    ]);
    return card ? panel(content, padding: 12) : content;
  }

  Widget heading(String titleText, IconData glyph, {String? step}) => Row(children: [
        if (step != null) text(step, size: 17, heavy: true, color: t.primary) else icon(glyph, size: 22),
        const SizedBox(width: 9),
        Expanded(child: title(titleText, size: 19)),
      ]);

  Widget upload({bool card = true, String? step, bool darkFrame = false, bool outlinedGallery = false}) {
    return _UploadLayout(
      d: this,
      card: card,
      step: step,
      darkFrame: darkFrame,
      outlinedGallery: outlinedGallery,
      choose: _state._chooseImage,
      hasImage: _state._hasImage,
    );
  }

  Widget symptoms({bool card = true, String? step, bool compact = false}) {
    final symptoms = _state._species == 'Tôm'
        ? ['Giảm ăn', 'Có đốm trắng', 'Bơi yếu']
        : ['Giảm ăn', 'Bơi bất thường', 'Mang nhạt màu'];
    final content = Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      heading('Mô tả triệu chứng', Icons.fact_check_outlined, step: step),
      if (!compact) ...[gap(3), caption('Có thể bỏ qua nếu đã thêm ảnh.')],
      gap(6),
      for (final symptom in symptoms)
        Padding(
          padding: const EdgeInsets.only(bottom: 8),
          child: Material(
            color: t.bg,
            borderRadius: BorderRadius.circular(t.radius.clamp(6, 14)),
            child: CheckboxListTile(
              key: ValueKey('touch-symptom-$symptom'),
              contentPadding: const EdgeInsets.symmetric(horizontal: 7),
              controlAffinity: ListTileControlAffinity.leading,
              visualDensity: VisualDensity.standard,
              value: _state._symptoms.contains(symptom),
              onChanged: (value) => _state._toggleSymptom(symptom, value == true),
              title: text(symptom),
            ),
          ),
        ),
      TextFormField(
        maxLines: 2,
        style: TextStyle(fontFamily: t.body, fontSize: 16, color: t.ink),
        decoration: InputDecoration(
          labelText: 'Mô tả thêm',
          alignLabelWithHint: true,
          labelStyle: TextStyle(color: t.muted),
          enabledBorder: OutlineInputBorder(borderSide: BorderSide(color: t.edge)),
          focusedBorder: OutlineInputBorder(borderSide: BorderSide(color: t.primary, width: 2)),
        ),
      ),
    ]);
    return card ? panel(content, padding: 12) : content;
  }

  Widget contactFields() => panel(
        Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          heading('Thông tin ao và liên hệ', Icons.support_agent_rounded),
          gap(8),
          for (final (label, keyboard) in [
            ('Ao đang nuôi', TextInputType.text),
            ('Số điện thoại', TextInputType.phone),
          ]) ...[
            TextFormField(
              keyboardType: keyboard,
              style: TextStyle(fontFamily: t.body, fontSize: Tokens.bodySize, color: t.ink),
              decoration: InputDecoration(
                labelText: label,
                labelStyle: TextStyle(color: t.muted),
                enabledBorder: OutlineInputBorder(borderSide: BorderSide(color: t.edge)),
                focusedBorder: OutlineInputBorder(borderSide: BorderSide(color: t.primary, width: 2)),
              ),
            ),
            gap(8),
          ],
        ]),
      );

  Widget assessmentLabel() => heading('Nhận định của AI', Icons.auto_awesome_outlined);

  Widget condition({Color? color, double? size, TextAlign? align}) =>
      title(_condition, color: color ?? t.primary, size: size ?? t.titleSize, align: align);

  Widget reason({Color? color, TextAlign? align}) => text(_reason, color: color, align: align, height: 1.40);

  Widget confidence(Meter meter, {bool centered = false}) {
    final percentage = '${(_confidence * 100).round()}%';
    const meaning = 'Độ tin cậy cao';
    if (meter == Meter.bar) {
      return Semantics(
        label: '$meaning, $percentage',
        excludeSemantics: true,
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Row(children: [
            Expanded(child: text(meaning, heavy: true)),
            text(percentage, size: 23, heavy: true, display: true, color: t.primary),
          ]),
          gap(7),
          ClipRRect(
            borderRadius: BorderRadius.circular(20),
            child: LinearProgressIndicator(value: _confidence, minHeight: 8, color: t.primary, backgroundColor: t.soft),
          ),
        ]),
      );
    }
    final circle = SizedBox.square(
      dimension: centered ? 108 : 79,
      child: Stack(fit: StackFit.expand, alignment: Alignment.center, children: [
        Padding(
          padding: const EdgeInsets.all(4),
          child:
              CircularProgressIndicator(value: _confidence, strokeWidth: 6, color: t.primary, backgroundColor: t.soft),
        ),
        Center(child: text(percentage, size: centered ? 31 : 23, heavy: true, display: true, color: t.primary)),
      ]),
    );
    return Semantics(
      label: '$meaning, $percentage',
      excludeSemantics: true,
      child: centered
          ? Column(children: [circle, gap(8), text(meaning, heavy: true, align: TextAlign.center)])
          : Row(children: [circle, const SizedBox(width: 12), Expanded(child: text(meaning, heavy: true))]),
    );
  }

  Widget assessment(
      {Meter meter = Meter.ring, bool card = true, Color? fill, bool centered = false, bool withReason = true}) {
    final content =
        Column(crossAxisAlignment: centered ? CrossAxisAlignment.center : CrossAxisAlignment.stretch, children: [
      assessmentLabel(),
      gap(10),
      condition(align: centered ? TextAlign.center : null),
      gap(12),
      confidence(meter, centered: centered),
      if (withReason) ...[gap(12), reason(align: centered ? TextAlign.center : null)],
    ]);
    return card ? panel(content, color: fill, padding: 16) : content;
  }

  Widget recommendations({bool boxed = false, bool individual = false, bool line = false}) {
    final rows = [
      assessmentHeading('Việc nên làm'),
      gap(8),
      for (final (index, instruction) in _nextActions.indexed) ...[
        if (index > 0) gap(8),
        Builder(builder: (_) {
          final number = text('${index + 1}', size: 16, heavy: true, color: t.primary);
          final row = Row(children: [
            if (line)
              SizedBox(width: 30, child: number)
            else
              Container(
                width: 32,
                height: 32,
                alignment: Alignment.center,
                decoration: BoxDecoration(color: t.soft, borderRadius: BorderRadius.circular(12)),
                child: number,
              ),
            const SizedBox(width: 10),
            Expanded(child: text(instruction)),
          ]);
          return individual ? panel(row, padding: 9) : row;
        }),
      ],
    ];
    final content = Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: rows);
    return boxed ? panel(content, padding: 14) : content;
  }

  Widget assessmentHeading(String label) => title(label, size: 21);
}

class _UploadLayout extends StatelessWidget {
  const _UploadLayout({
    required this.d,
    required this.card,
    required this.step,
    required this.darkFrame,
    required this.outlinedGallery,
    required this.choose,
    required this.hasImage,
  });

  final Design d;
  final bool card, darkFrame, outlinedGallery, hasImage;
  final String? step;
  final VoidCallback choose;

  @override
  Widget build(BuildContext context) {
    final camera =
        d.button('Chụp ảnh', Icons.photo_camera_outlined, onTap: choose, id: 'camera', minHeight: Tokens.mainButton);
    final gallery = d.button(
      'Chọn ảnh',
      Icons.image_outlined,
      secondary: true,
      onTap: choose,
      id: 'gallery',
      fill: outlinedGallery ? d.t.paper : null,
      outline: outlinedGallery ? d.t.edge : null,
    );
    final buttons = Row(children: [Expanded(child: camera), const SizedBox(width: 8), Expanded(child: gallery)]);
    final content = Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      d.heading('Tải ảnh tôm, cá', Icons.image_outlined, step: step),
      d.gap(3),
      d.caption(hasImage ? 'Đã thêm một ảnh.' : 'Chụp gần, đủ sáng. Tối đa 4 ảnh.'),
      if (darkFrame) ...[
        d.gap(8),
        d.imageBanner('ca', 94, frame: true, radius: 16, alignment: const Alignment(0, .35)),
      ],
      d.gap(8),
      buttons,
    ]);
    return card ? d.panel(content, padding: 12) : content;
  }
}
