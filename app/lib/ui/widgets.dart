import 'package:desktop_drop/desktop_drop.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:image/image.dart' as img;
import 'package:image_picker/image_picker.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../data/phone.dart';
import '../data/water_standards.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'product_screen.dart';

export '../data/phone.dart';

String vnd(num n) {
  final s = n.round().toString();
  final b = StringBuffer();
  for (var i = 0; i < s.length; i++) {
    if (i > 0 && (s.length - i) % 3 == 0) b.write('.');
    b.write(s[i]);
  }
  return '$b ₫';
}

/// Ô nhập số điện thoại có sẵn +84 ở đầu; người dùng gõ 9 số sau. Số cũ (0912…) trong controller được đổi sang phần
/// sau +84 khi hiện ô. Đọc giá trị bằng normalizePhone(controller.text) (dạng 0912…) hoặc toE164 (dạng +84…).
class PhoneField extends StatefulWidget {
  const PhoneField({
    super.key,
    required this.controller,
    this.label = 'Số điện thoại *',
    this.required = true,
    this.onSubmitted,
    this.textInputAction,
  });

  final TextEditingController controller;
  final String label;

  /// false: được để trống (vd hồ sơ), có nhập thì phải đúng.
  final bool required;
  final ValueChanged<String>? onSubmitted;
  final TextInputAction? textInputAction;

  @override
  State<PhoneField> createState() => _PhoneFieldState();
}

class _PhoneFieldState extends State<PhoneField> {
  @override
  void initState() {
    super.initState();
    final n = phoneNational(widget.controller.text);
    if (n != widget.controller.text) widget.controller.text = n;
  }

  @override
  Widget build(BuildContext context) => TextFormField(
        controller: widget.controller,
        keyboardType: TextInputType.phone,
        textInputAction: widget.textInputAction,
        autofillHints: const [AutofillHints.telephoneNumber],
        inputFormatters: [PhoneNationalFormatter()],
        decoration: InputDecoration(
          labelText: widget.label,
          hintText: '912 345 678',
          prefixIcon: const Padding(
            padding: EdgeInsets.only(left: 14, right: 8),
            child: Text('+84', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600, color: AppColors.text)),
          ),
          prefixIconConstraints: const BoxConstraints(minWidth: 0, minHeight: 0),
        ),
        validator: (v) => !widget.required && (v ?? '').trim().isEmpty ? null : validatePhone(v),
        onFieldSubmitted: widget.onSubmitted,
      );
}

void showSnack(BuildContext context, String message) =>
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));

Color levelColor(Level l) =>
    switch (l) { Level.ok => AppColors.ok, Level.warn => AppColors.warn, Level.bad => AppColors.bad };

/// Nội dung trang cuộn, giới hạn bề rộng để đọc dễ trên màn hình lớn (Windows, máy tính bảng).
class PageList extends StatelessWidget {
  const PageList(
      {super.key,
      required this.children,
      this.maxWidth = 760,
      this.padding = const EdgeInsets.fromLTRB(16, 12, 16, 32)});

  final List<Widget> children;
  final double maxWidth;
  final EdgeInsetsGeometry padding;

  @override
  Widget build(BuildContext context) => DecoratedBox(
        decoration: const BoxDecoration(gradient: AppColors.pageGradient),
        child: Align(
          alignment: Alignment.topCenter,
          child: ConstrainedBox(
            constraints: BoxConstraints(maxWidth: maxWidth),
            child: ListView(padding: padding, children: children),
          ),
        ),
      );
}

class SectionCard extends StatelessWidget {
  const SectionCard(
      {super.key, required this.child, this.padding = const EdgeInsets.all(AppSpace.cardPad), this.tint = false});

  final Widget child;
  final EdgeInsetsGeometry padding;
  final bool tint;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: AppSpace.gap),
        child: AppCard(padding: padding, tint: tint, child: child),
      );
}

/// Nhận diện chung. Bản lớn dùng ở đầu Trang chủ và màn chào mừng.
class BrandBar extends StatelessWidget {
  const BrandBar({super.key, this.large = false, this.subtitle});

  final bool large;
  final String? subtitle;

  @override
  Widget build(BuildContext context) {
    final logoSize = large ? 50.0 : 34.0;
    return Row(mainAxisSize: MainAxisSize.min, children: [
      Image.asset('assets/brand/logo.png', width: logoSize, height: logoSize, semanticLabel: 'Biểu trưng Tôm Cá Khoẻ'),
      const SizedBox(width: 12),
      Container(width: 1, height: large ? 42 : 28, color: AppColors.brandDivider),
      const SizedBox(width: 12),
      Flexible(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
          Text.rich(
            const TextSpan(children: [
              TextSpan(text: 'Tôm Cá '),
              TextSpan(text: 'Khoẻ', style: TextStyle(color: AppColors.brand)),
            ]),
            style: AppType.screenTitle.copyWith(fontSize: large ? 28 : 19),
          ),
          if (subtitle != null) ...[
            const SizedBox(height: 3),
            Text(subtitle!, style: AppType.caption),
          ],
        ]),
      ),
    ]);
  }
}

class ScreenHeader extends StatelessWidget {
  const ScreenHeader(this.title, {super.key, this.subtitle, this.onBack, this.trailing, this.showBack = false});

  final String title;
  final String? subtitle;
  final VoidCallback? onBack;
  final Widget? trailing;
  final bool showBack;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 8),
        child: Row(children: [
          if (showBack) ...[
            IconButton.filledTonal(
              onPressed: onBack ?? () => Navigator.of(context).maybePop(),
              tooltip: 'Quay lại',
              icon: const Icon(Icons.chevron_left_rounded),
              style: IconButton.styleFrom(
                minimumSize: const Size.square(AppSpace.touch),
                foregroundColor: AppColors.brand,
                backgroundColor: AppColors.brandSoft,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.tile)),
              ),
            ),
            const SizedBox(width: 10),
            Container(width: 1, height: 31, color: AppColors.brandDivider),
            const SizedBox(width: 10),
          ],
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Semantics(header: true, child: Text(title, style: AppType.screenTitle)),
              if (subtitle != null) Text(subtitle!, style: AppType.caption),
            ]),
          ),
          if (trailing != null) ...[const SizedBox(width: 8), trailing!],
        ]),
      );
}

class WaveHero extends StatelessWidget {
  const WaveHero({
    super.key,
    required this.asset,
    required this.semanticLabel,
    this.height = 142,
    this.child,
    this.edgeToEdge = false,
    this.alignment = Alignment.center,
  });

  final String asset, semanticLabel;
  final double height;
  final Widget? child;
  final bool edgeToEdge;
  final Alignment alignment;

  @override
  Widget build(BuildContext context) => ClipRRect(
        borderRadius: BorderRadius.circular(edgeToEdge ? 0 : AppShape.hero),
        child: Stack(children: [
          Positioned.fill(
            child: Image.asset(asset, fit: BoxFit.cover, alignment: alignment, semanticLabel: semanticLabel),
          ),
          if (child != null)
            Positioned.fill(
              child: DecoratedBox(
                  decoration: BoxDecoration(
                      gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [
                  AppColors.bgTop,
                  AppColors.bgTop.withValues(alpha: .96),
                  AppColors.bgTop.withValues(alpha: 0),
                ],
                stops: const [0, .40, .68],
              ))),
            ),
          Positioned(
              left: 0,
              right: 0,
              bottom: 0,
              height: edgeToEdge ? 58 : 26,
              child: const CustomPaint(painter: _HeroWave())),
          ConstrainedBox(
            constraints: BoxConstraints(minHeight: height, minWidth: double.infinity),
            child: child == null
                ? const SizedBox.shrink()
                : Padding(
                    padding: const EdgeInsets.fromLTRB(20, 20, 20, 80),
                    child: Align(alignment: Alignment.topLeft, heightFactor: 1, child: child),
                  ),
          ),
        ]),
      );
}

class _HeroWave extends CustomPainter {
  const _HeroWave();

  Path _edge(Size size, double shift) {
    final w = size.width;
    final h = size.height;
    return Path()
      ..moveTo(0, .46 * h + shift)
      ..cubicTo(.23 * w, 1.02 * h + shift, .44 * w, .13 * h + shift, .67 * w, .43 * h + shift)
      ..quadraticBezierTo(.86 * w, .67 * h + shift, w, .30 * h + shift);
  }

  @override
  void paint(Canvas canvas, Size size) {
    final fill = _edge(size, 0)
      ..lineTo(size.width, size.height)
      ..lineTo(0, size.height)
      ..close();
    canvas.drawPath(fill, Paint()..color = AppColors.bg);
    canvas.drawPath(
      _edge(size, 5),
      Paint()
        ..color = AppColors.wave
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2,
    );
  }

  @override
  bool shouldRepaint(_HeroWave oldDelegate) => false;
}

class AppCard extends StatelessWidget {
  const AppCard(
      {super.key, required this.child, this.padding = const EdgeInsets.all(AppSpace.cardPad), this.tint = false});

  final Widget child;
  final EdgeInsetsGeometry padding;
  final bool tint;

  @override
  Widget build(BuildContext context) {
    final radius = BorderRadius.circular(AppShape.card);
    return DecoratedBox(
      decoration: BoxDecoration(borderRadius: radius, boxShadow: AppShape.shadow),
      child: Material(
        color: AppColors.surface,
        clipBehavior: Clip.antiAlias,
        borderRadius: radius,
        child: Ink(
          decoration: tint ? const BoxDecoration(gradient: AppColors.cardGradient) : null,
          child: Padding(padding: padding, child: child),
        ),
      ),
    );
  }
}

class IconTile extends StatelessWidget {
  const IconTile(this.icon,
      {super.key, this.size = 42, this.foreground = AppColors.brand, this.background = AppColors.brandSoft});

  final IconData icon;
  final double size;
  final Color foreground, background;

  @override
  Widget build(BuildContext context) => Container(
        height: size,
        width: size,
        decoration: BoxDecoration(color: background, borderRadius: BorderRadius.circular(AppShape.tile)),
        alignment: Alignment.center,
        child: Icon(icon, size: size <= 32 ? 19 : 24, color: foreground),
      );
}

class PhotoFeatureCard extends StatelessWidget {
  const PhotoFeatureCard({
    super.key,
    required this.title,
    required this.description,
    required this.asset,
    required this.semanticLabel,
    required this.icon,
    required this.onTap,
    this.photoHeight = 128,
  });

  final String title, description, asset, semanticLabel;
  final IconData icon;
  final VoidCallback onTap;
  final double photoHeight;

  @override
  Widget build(BuildContext context) => AppCard(
        padding: EdgeInsets.zero,
        child: Stack(children: [
          Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            SizedBox(height: photoHeight, child: Image.asset(asset, fit: BoxFit.cover, semanticLabel: semanticLabel)),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 29, 12, 16),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(title, style: AppType.cardTitle),
                const SizedBox(height: 4),
                Text(description, style: AppType.caption),
              ]),
            ),
          ]),
          Positioned(
              top: photoHeight - 26,
              left: 12,
              child: DecoratedBox(
                decoration:
                    BoxDecoration(color: AppColors.surface, borderRadius: BorderRadius.circular(AppShape.control)),
                child: Padding(padding: const EdgeInsets.all(3), child: IconTile(icon, size: 40)),
              )),
          Positioned.fill(
              child: Material(
            color: Colors.transparent,
            child: InkWell(
              onTap: onTap,
              child: Semantics(label: title, button: true),
            ),
          )),
        ]),
      );
}

class HChoiceChip extends StatelessWidget {
  const HChoiceChip({super.key, required this.label, required this.selected, required this.onSelected, this.icon});

  final String label;
  final bool selected;
  final ValueChanged<bool>? onSelected;
  final IconData? icon;

  @override
  Widget build(BuildContext context) => ChoiceChip(
        label: Text(label),
        avatar: icon == null ? null : Icon(icon, size: 19, color: selected ? Colors.white : AppColors.brand),
        labelStyle: AppType.body.copyWith(color: selected ? Colors.white : AppColors.text, fontWeight: FontWeight.w700),
        selected: selected,
        onSelected: onSelected,
        materialTapTargetSize: MaterialTapTargetSize.padded,
        elevation: selected ? 0 : 1,
      );
}

class PrimaryButton extends StatelessWidget {
  const PrimaryButton({super.key, required this.child, required this.onPressed, this.icon});

  final Widget child;
  final Widget? icon;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) => DecoratedBox(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(AppShape.control),
          gradient: onPressed == null ? null : AppColors.buttonGradient,
          boxShadow: onPressed == null ? null : AppShape.buttonShadow,
        ),
        child: FilledButton(
          onPressed: onPressed,
          style: FilledButton.styleFrom(
            backgroundColor: Colors.transparent,
            foregroundColor: Colors.white,
            minimumSize: const Size(AppSpace.touch, AppSpace.button),
            padding: const EdgeInsets.symmetric(vertical: 11, horizontal: 12),
            textStyle: AppType.button,
          ),
          child: Row(mainAxisSize: MainAxisSize.min, mainAxisAlignment: MainAxisAlignment.center, children: [
            if (icon != null) ...[icon!, const SizedBox(width: 8)],
            Flexible(child: child),
          ]),
        ),
      );
}

class SoftButton extends StatelessWidget {
  const SoftButton({super.key, required this.child, required this.onPressed, this.icon});

  final Widget child;
  final IconData? icon;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) => FilledButton(
        onPressed: onPressed,
        style: FilledButton.styleFrom(
          backgroundColor: AppColors.brandSoft,
          foregroundColor: AppColors.brand,
          minimumSize: const Size(AppSpace.touch, AppSpace.touch),
          padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 12),
          textStyle: AppType.body.copyWith(fontWeight: FontWeight.w700),
        ),
        child: Row(mainAxisSize: MainAxisSize.min, mainAxisAlignment: MainAxisAlignment.center, children: [
          if (icon != null) ...[Icon(icon, size: 20), const SizedBox(width: 8)],
          Flexible(child: child),
        ]),
      );
}

class DangerButton extends StatelessWidget {
  const DangerButton({super.key, required this.child, required this.onPressed});

  final Widget child;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) => FilledButton(
        style: FilledButton.styleFrom(backgroundColor: AppColors.danger, foregroundColor: Colors.white),
        onPressed: onPressed,
        child: child,
      );
}

class ListRowH extends StatelessWidget {
  const ListRowH({
    super.key,
    required this.title,
    this.icon,
    this.subtitle,
    this.status,
    this.thumbnail,
    this.onTap,
  });

  final String title;
  final String? subtitle;
  final IconData? icon;
  final Widget? status, thumbnail;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) => InkWell(
        onTap: onTap,
        child: ConstrainedBox(
          constraints: const BoxConstraints(minHeight: AppSpace.touch),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 9, horizontal: 10),
            child: Row(children: [
              if (thumbnail != null || icon != null) ...[
                thumbnail ?? IconTile(icon!),
                const SizedBox(width: 10),
              ],
              Expanded(
                  child:
                      Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                Text(title, style: AppType.cardTitle),
                if (subtitle != null && subtitle!.isNotEmpty) Text(subtitle!, style: AppType.caption),
                if (status != null) ...[const SizedBox(height: 4), status!],
              ])),
              if (onTap != null) const Icon(Icons.chevron_right_rounded, color: AppColors.brand),
            ]),
          ),
        ),
      );
}

class CheckLine extends StatelessWidget {
  const CheckLine(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 5),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          const Icon(Icons.check_circle, size: 21, color: AppColors.brand),
          const SizedBox(width: 9),
          Expanded(child: Text(text, style: AppType.body)),
        ]),
      );
}

class WaterColorScale extends StatelessWidget {
  const WaterColorScale({super.key, this.selected, this.showMeaning = false});

  final int? selected;
  final bool showMeaning;

  static const _colors = <({Color color, String name, String meaning, List<String> keywords})>[
    (
      color: AppColors.waterClear,
      name: 'Trong',
      meaning: 'Thiếu thức ăn tự nhiên',
      keywords: ['trong', 'nước trong', 'trong veo', 'trong suốt'],
    ),
    (
      color: AppColors.waterPale,
      name: 'Xanh nhạt / nõn chuối',
      meaning: 'Tốt',
      keywords: ['xanh nhạt', 'xanh lá nhạt', 'nõn chuối', 'lá chuối', 'chuối non'],
    ),
    (
      color: AppColors.waterGreen,
      name: 'Xanh vừa',
      meaning: 'Có tảo ở mức vừa',
      keywords: ['xanh', 'xanh vừa', 'xanh lá vừa'],
    ),
    (
      color: AppColors.waterDeep,
      name: 'Xanh đậm',
      meaning: 'Tảo dày, cần theo dõi',
      keywords: ['xanh đậm', 'xanh lá đậm'],
    ),
    (
      color: Color(0xFFB99B4D),
      name: 'Vàng nâu',
      meaning: 'Tảo khuê, tốt',
      keywords: ['vàng nâu', 'nâu vàng', 'tảo khuê'],
    ),
    (
      color: AppColors.waterBrown,
      name: 'Xanh nâu',
      meaning: 'Cần theo dõi màu nước',
      keywords: ['xanh nâu', 'nâu xanh', 'xanh lá nâu'],
    ),
    (
      color: Color(0xFF302821),
      name: 'Đen / nâu đen',
      meaning: 'Đáy bẩn, cần xử lý',
      keywords: ['đen', 'nâu đen', 'đen nâu', 'nước đen', 'màu đen', 'đen sẫm'],
    ),
  ];

  static int? indexFor(String description) {
    final value = description.toLowerCase().replaceAll(RegExp(r'[\s,.;:!?()/–—-]+'), ' ').trim();
    final words = ' $value ';
    int? index;
    var longestMatch = 0;
    for (final (i, entry) in _colors.indexed) {
      for (final keyword in entry.keywords) {
        if (value == keyword) return i;
        // Từ đơn như “trong” có thể chỉ là giới từ trong một câu mô tả.
        if (keyword.length > longestMatch && keyword.contains(' ') && words.contains(' $keyword ')) {
          index = i;
          longestMatch = keyword.length;
        }
      }
    }
    return index;
  }

  @override
  Widget build(BuildContext context) => Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Text(showMeaning ? 'Màu nước tham khảo' : 'Màu nước tham chiếu', style: AppType.cardTitle),
        const SizedBox(height: AppSpace.gap),
        LayoutBuilder(builder: (context, constraints) {
          const gap = 8.0;
          final scale = MediaQuery.textScalerOf(context).scale(14) / 14;
          final columns = ((constraints.maxWidth + gap) / (100 * scale + gap)).floor().clamp(1, _colors.length);
          final width = (constraints.maxWidth - gap * (columns - 1)) / columns;
          return Wrap(spacing: gap, runSpacing: AppSpace.gap, children: [
            for (final (i, entry) in _colors.indexed)
              Semantics(
                container: true,
                label: showMeaning ? '${entry.name}. ${entry.meaning}.' : entry.name,
                selected: showMeaning ? null : selected == i,
                excludeSemantics: true,
                child: SizedBox(
                  width: width,
                  child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                    Container(
                      height: 24,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(
                        color: entry.color,
                        borderRadius: BorderRadius.circular(7),
                        border: selected == i
                            ? Border.all(color: AppColors.navy, width: 2)
                            : Border.all(color: AppColors.controlBorder),
                      ),
                      child: selected == i
                          ? const DecoratedBox(
                              decoration: BoxDecoration(color: AppColors.surface, shape: BoxShape.circle),
                              child: Icon(Icons.check_circle, color: AppColors.navy, size: 18),
                            )
                          : null,
                    ),
                    const SizedBox(height: 4),
                    Text(entry.name, style: AppType.label),
                    if (showMeaning) Text(entry.meaning, style: AppType.caption),
                  ]),
                ),
              ),
          ]);
        }),
      ]);
}

class Eyebrow extends StatelessWidget {
  const Eyebrow(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 6),
        child: Text(text.toUpperCase(), style: AppType.label.copyWith(letterSpacing: .4, color: AppColors.brand)),
      );
}

class SectionTitle extends StatelessWidget {
  const SectionTitle(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 8),
        child: Text(text, style: Theme.of(context).textTheme.titleMedium?.copyWith(letterSpacing: -.1)),
      );
}

class BulletList extends StatelessWidget {
  const BulletList(this.items, {super.key, this.numbered = false});

  final List<String> items;
  final bool numbered;

  @override
  Widget build(BuildContext context) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (var i = 0; i < items.length; i++)
            Padding(
              padding: const EdgeInsets.only(bottom: 6),
              child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                SizedBox(
                  width: 22,
                  child: Text(numbered ? '${i + 1}.' : '•',
                      style: const TextStyle(color: AppColors.brand, fontWeight: FontWeight.w600)),
                ),
                Expanded(child: Text(items[i], style: const TextStyle(height: 1.4))),
              ]),
            ),
        ],
      );
}

enum NoticeTone { info, ok, warn, bad }

class Notice extends StatelessWidget {
  const Notice(this.text, {super.key, this.tone = NoticeTone.info, this.icon});

  final String text;
  final NoticeTone tone;
  final IconData? icon;

  @override
  Widget build(BuildContext context) {
    final (color, soft) = switch (tone) {
      NoticeTone.info => (AppColors.brand, AppColors.brandSoft),
      NoticeTone.ok => (AppColors.ok, AppColors.okSoft),
      NoticeTone.warn => (AppColors.warn, AppColors.warnSoft),
      NoticeTone.bad => (AppColors.bad, AppColors.badSoft),
    };
    return Container(
      margin: const EdgeInsets.only(bottom: 14),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: soft, borderRadius: BorderRadius.circular(AppShape.control)),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Icon(icon ?? Icons.info_outline, size: 18, color: color),
        const SizedBox(width: 10),
        Expanded(child: Text(text, style: AppType.body)),
      ]),
    );
  }
}

/// Màu và lời diễn giải cho độ tin cậy: luôn cho người dùng biết kết quả chắc chắn tới đâu.
(Color, String) confidenceInfo(int confidence) => confidence >= 85
    ? (AppColors.ok, 'Cao — dấu hiệu đặc trưng, rõ ràng')
    : confidence >= 60
        ? (AppColors.warn, 'Trung bình — có thể nhầm, nên kiểm tra thêm')
        : (AppColors.bad, 'Thấp — cần kỹ thuật viên xác nhận');

/// Thanh độ tin cậy kèm diễn giải — yêu cầu bắt buộc: luôn cho người dùng biết kết quả chắc chắn tới đâu.
class ConfidenceMeter extends StatelessWidget {
  const ConfidenceMeter(this.confidence, {super.key});

  final int confidence;

  @override
  Widget build(BuildContext context) {
    final (color, label) = confidenceInfo(confidence);
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        const Text('Độ tin cậy', style: TextStyle(color: AppColors.muted)),
        const Spacer(),
        Text('$confidence%', style: TextStyle(fontWeight: FontWeight.w700, color: color, fontSize: 16)),
      ]),
      const SizedBox(height: 6),
      ClipRRect(
        borderRadius: BorderRadius.circular(4),
        child: LinearProgressIndicator(
            value: confidence / 100, minHeight: 8, color: color, backgroundColor: AppColors.line),
      ),
      const SizedBox(height: 6),
      Text(label, style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
    ]);
  }
}

class StatusDot extends StatelessWidget {
  const StatusDot(this.color, {super.key, this.size = 10});

  final Color color;
  final double size;

  @override
  Widget build(BuildContext context) =>
      Container(width: size, height: size, decoration: BoxDecoration(color: color, shape: BoxShape.circle));
}

class QtyStepper extends StatelessWidget {
  const QtyStepper({super.key, required this.qty, required this.onChanged});

  final int qty;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) => Container(
        decoration: BoxDecoration(border: Border.all(color: AppColors.line), borderRadius: BorderRadius.circular(12)),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          IconButton(
            icon: const Icon(Icons.remove, size: 18),
            tooltip: 'Bớt',
            onPressed: () => onChanged(qty - 1),
          ),
          Text('$qty', style: const TextStyle(fontWeight: FontWeight.w600)),
          IconButton(
            icon: const Icon(Icons.add, size: 18),
            tooltip: 'Thêm',
            onPressed: () => onChanged(qty + 1),
          ),
        ]),
      );
}

/// Sản phẩm: thương hiệu (tên miền của web), tên, quy cách, giá và nút thêm vào giỏ.
class ProductTile extends StatelessWidget {
  const ProductTile(this.product, {super.key, this.showDescription = false});

  final Product product;
  final bool showDescription;

  @override
  Widget build(BuildContext context) {
    final brand = context.select<CatalogModel, String>((m) => m.catalog?.brand ?? '');
    final cart = context.watch<CartModel>();
    final qty = cart.qtyOf(product.id);
    return SectionCard(
      padding: const EdgeInsets.all(14),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(
          child: InkWell(
            borderRadius: BorderRadius.circular(8),
            onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => ProductScreen(product))),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(brand, style: AppType.label.copyWith(color: AppColors.brand)),
              const SizedBox(height: 2),
              Text(product.name, style: AppType.cardTitle),
              const SizedBox(height: 4),
              Text('${product.unit} · ${product.dose}', style: AppType.caption),
              if (showDescription && product.description.isNotEmpty) ...[
                const SizedBox(height: 6),
                Text(product.description, style: AppType.body),
              ],
            ]),
          ),
        ),
        const SizedBox(width: 12),
        Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Text(vnd(product.price), style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.brand)),
          const SizedBox(height: 8),
          if (qty == 0)
            OutlinedButton(
              style: OutlinedButton.styleFrom(
                minimumSize: const Size(72, AppSpace.touch),
                padding: const EdgeInsets.symmetric(horizontal: 14),
                textStyle: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
              onPressed: () {
                cart.add(product.id);
                showSnack(context, 'Đã thêm ${product.name} vào giỏ');
              },
              child: const Text('Thêm'),
            )
          else
            QtyStepper(qty: qty, onChanged: (q) => cart.setQty(product.id, q)),
        ]),
      ]),
    );
  }
}

/// Danh sách loài đầy đủ dùng menu cuộn, còn danh sách giới hạn dùng chip.
class SpeciesPicker extends StatelessWidget {
  const SpeciesPicker({super.key, required this.value, required this.onChanged, this.only, this.allowUnknown = true});

  final String value;
  final ValueChanged<String> onChanged;

  /// Chỉ hiện các loài này (ví dụ loài có ngưỡng nước).
  final Set<String>? only;
  final bool allowUnknown;

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog;
    if (catalog == null) return const SizedBox.shrink();
    final ids = [
      for (final g in catalog.groups)
        for (final s in g.species)
          if (only == null || only!.contains(s)) s,
    ];
    if (only == null) {
      return DropdownButtonFormField<String>(
        initialValue: value.isNotEmpty || allowUnknown ? value : null,
        isExpanded: true,
        decoration: const InputDecoration(),
        items: [
          if (allowUnknown) const DropdownMenuItem(value: '', child: Text('Đối tượng khác')),
          if (value.isNotEmpty && !ids.contains(value))
            DropdownMenuItem(value: value, child: Text(catalog.speciesName(value), overflow: TextOverflow.ellipsis)),
          for (final id in ids)
            DropdownMenuItem(value: id, child: Text(catalog.speciesName(id), overflow: TextOverflow.ellipsis)),
        ],
        onChanged: (id) {
          if (id != null) onChanged(id);
        },
      );
    }
    return Wrap(spacing: 8, runSpacing: 8, children: [
      for (final id in ids)
        HChoiceChip(
            label: catalog.speciesName(id),
            icon: Icons.set_meal_outlined,
            selected: value == id,
            onSelected: (_) => onChanged(id)),
      // Loài chưa có trong danh sách: chọn "Đối tượng khác" rồi ghi tên.
      if (allowUnknown) HChoiceChip(label: 'Đối tượng khác', selected: value.isEmpty, onSelected: (_) => onChanged('')),
    ]);
  }
}

/// Chụp ảnh (điện thoại), chọn ảnh có sẵn (mọi nền tảng) hoặc kéo thả ảnh vào (Windows); xem trước và bỏ chọn.
class ImagePickerField extends StatefulWidget {
  const ImagePickerField({super.key, required this.image, required this.onChanged, required this.hint});

  final PickedImage? image;
  final ValueChanged<PickedImage?> onChanged;
  final String hint;

  static bool get hasCamera =>
      !kIsWeb && (defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS);

  static bool get isDesktop =>
      !kIsWeb &&
      (defaultTargetPlatform == TargetPlatform.windows ||
          defaultTargetPlatform == TargetPlatform.macOS ||
          defaultTargetPlatform == TargetPlatform.linux);

  @override
  State<ImagePickerField> createState() => _ImagePickerFieldState();
}

Uint8List? _shrinkImage(Uint8List bytes) {
  final decoded = img.decodeImage(bytes);
  if (decoded == null) return null;
  final upright = img.bakeOrientation(decoded);
  final resized = upright.width >= upright.height
      ? (upright.width > 1600 ? img.copyResize(upright, width: 1600) : upright)
      : (upright.height > 1600 ? img.copyResize(upright, height: 1600) : upright);
  return img.encodeJpg(resized, quality: 85);
}

void _showImagePickerError(BuildContext context, ImageSource source, Object error) {
  final code = error is PlatformException ? error.code : null;
  final message = switch (code) {
    'camera_access_denied' =>
      'Máy chưa cho dùng camera. Bạn có thể bật quyền Camera trong Cài đặt hoặc chọn ảnh có sẵn.',
    'camera_access_restricted' => 'Camera bị giới hạn trên thiết bị này. Bạn có thể chọn ảnh có sẵn.',
    'photo_access_denied' => 'Máy chưa cho chọn ảnh. Kiểm tra quyền Ảnh trong Cài đặt.',
    'photo_access_restricted' => 'Thiết bị này giới hạn quyền chọn ảnh.',
    _ =>
      source == ImageSource.camera ? 'Không mở được camera. Bạn có thể chọn ảnh có sẵn.' : 'Không mở được bộ chọn ảnh.',
  };
  showSnack(context, message);
}

class _ImagePickerFieldState extends State<ImagePickerField> {
  static const _imageExts = {'jpg', 'jpeg', 'png', 'webp', 'gif'};
  bool _dragging = false;

  Future<void> _use(XFile? file) async {
    if (file == null) return;
    try {
      var bytes = await file.readAsBytes();
      var name = file.name;
      // Ảnh gốc từ máy ảnh / máy tính thường 5–10 MB: thu về cạnh dài 1600 px, JPEG 85% (máy chủ nhận tối đa 4 MB).
      if (bytes.length > 1500 * 1024) {
        final small = await compute(_shrinkImage, bytes);
        if (small != null) {
          bytes = small;
          name = '${name.split('.').first}.jpg';
        }
      }
      if (!mounted) return;
      if (bytes.length > 4 * 1024 * 1024) {
        showSnack(context, 'Ảnh lớn hơn 4 MB, vui lòng chọn ảnh khác.');
        return;
      }
      widget.onChanged(PickedImage(bytes, name));
    } catch (_) {
      if (mounted) showSnack(context, 'Không đọc được ảnh này.');
    }
  }

  Future<void> _pick(ImageSource source) async {
    try {
      await _use(await ImagePicker()
          .pickImage(source: source, maxWidth: 1600, maxHeight: 1600, imageQuality: 85, requestFullMetadata: false));
    } catch (error) {
      if (mounted) _showImagePickerError(context, source, error);
    }
  }

  void _onDrop(DropDoneDetails detail) {
    setState(() => _dragging = false);
    final file = detail.files.where((f) => _imageExts.contains(f.name.split('.').last.toLowerCase())).firstOrNull;
    if (file == null) {
      showSnack(context, 'Chỉ nhận tệp ảnh JPG, PNG, WEBP.');
      return;
    }
    _use(file);
  }

  @override
  Widget build(BuildContext context) {
    final picker = _buildContent(context);
    if (!ImagePickerField.isDesktop) return picker;
    return DropTarget(
      onDragEntered: (_) => setState(() => _dragging = true),
      onDragExited: (_) => setState(() => _dragging = false),
      onDragDone: _onDrop,
      child: picker,
    );
  }

  Widget _buildContent(BuildContext context) {
    final hasCamera = ImagePickerField.hasCamera;
    final picked = widget.image;
    if (picked != null) {
      return Stack(children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(AppShape.control),
          child: Image.memory(picked.bytes,
              height: 240, width: double.infinity, fit: BoxFit.cover, semanticLabel: 'Ảnh vừa chọn'),
        ),
        Positioned(
          top: 8,
          right: 8,
          child: IconButton.filledTonal(
            tooltip: 'Bỏ ảnh',
            icon: const Icon(Icons.close),
            onPressed: () => widget.onChanged(null),
          ),
        ),
      ]);
    }
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(vertical: 22, horizontal: 16),
      decoration: BoxDecoration(
        color: _dragging ? AppColors.brandSoft : AppColors.brandSoft.withValues(alpha: 0.5),
        borderRadius: BorderRadius.circular(AppShape.control),
        border: Border.all(color: _dragging ? AppColors.brand : AppColors.line, width: _dragging ? 1.5 : 1),
      ),
      child: Column(children: [
        const Icon(Icons.add_a_photo_outlined, size: 34, color: AppColors.brand),
        const SizedBox(height: 8),
        Text(widget.hint, textAlign: TextAlign.center, style: AppType.body),
        if (ImagePickerField.isDesktop)
          const Padding(
            padding: EdgeInsets.only(top: 4),
            child: Text('hoặc kéo thả ảnh vào đây', style: AppType.caption),
          ),
        const SizedBox(height: 14),
        Wrap(spacing: 10, runSpacing: 10, alignment: WrapAlignment.center, children: [
          if (hasCamera)
            FilledButton.icon(
              onPressed: () => _pick(ImageSource.camera),
              icon: const Icon(Icons.photo_camera_outlined),
              label: const Text('Chụp ảnh'),
            ),
          OutlinedButton.icon(
            onPressed: () => _pick(ImageSource.gallery),
            icon: const Icon(Icons.photo_library_outlined),
            label: Text(hasCamera ? 'Chọn từ thư viện' : 'Chọn ảnh từ máy'),
          ),
        ]),
      ]),
    );
  }
}

/// Họ tên + số điện thoại (bắt buộc) để nhân viên chăm sóc liên hệ.
/// Chọn nhiều ảnh cho một ca (tối đa [max]): chụp từng ảnh hoặc chọn nhiều ảnh trong thư viện, kéo thả trên Windows;
/// xem trước dạng lưới nhỏ, bỏ từng ảnh. Ảnh lớn được thu về 1600 px như [ImagePickerField].
class MultiImagePickerField extends StatefulWidget {
  const MultiImagePickerField(
      {super.key, required this.images, required this.onChanged, required this.hint, this.max = 4});

  final List<PickedImage> images;
  final ValueChanged<List<PickedImage>> onChanged;
  final String hint;
  final int max;

  @override
  State<MultiImagePickerField> createState() => _MultiImagePickerFieldState();
}

class _MultiImagePickerFieldState extends State<MultiImagePickerField> {
  bool _dragging = false;

  int get _left => widget.max - widget.images.length;

  Future<PickedImage?> _load(XFile file) async {
    var bytes = await file.readAsBytes();
    var name = file.name;
    if (bytes.length > 1500 * 1024) {
      final small = await compute(_shrinkImage, bytes);
      if (small != null) {
        bytes = small;
        name = '${name.split('.').first}.jpg';
      }
    }
    return bytes.length > 4 * 1024 * 1024 ? null : PickedImage(bytes, name);
  }

  Future<void> _add(List<XFile> files) async {
    if (files.isEmpty) return;
    final take = files.take(_left).toList();
    final added = <PickedImage>[];
    var skipped = files.length - take.length;
    for (final f in take) {
      try {
        final img = await _load(f);
        img == null ? skipped++ : added.add(img);
      } catch (_) {
        skipped++;
      }
    }
    if (!mounted) return;
    if (added.isNotEmpty) widget.onChanged([...widget.images, ...added]);
    if (skipped > 0) {
      showSnack(
          context,
          files.length > take.length
              ? 'Mỗi ca gửi tối đa ${widget.max} ảnh.'
              : 'Có ảnh không đọc được hoặc lớn hơn 4 MB.');
    }
  }

  Future<void> _camera() async {
    try {
      final f = await ImagePicker().pickImage(
          source: ImageSource.camera, maxWidth: 1600, maxHeight: 1600, imageQuality: 85, requestFullMetadata: false);
      if (f != null) await _add([f]);
    } catch (error) {
      if (mounted) _showImagePickerError(context, ImageSource.camera, error);
    }
  }

  Future<void> _gallery() async {
    try {
      final files = _left > 1
          ? await ImagePicker().pickMultiImage(
              maxWidth: 1600, maxHeight: 1600, imageQuality: 85, limit: _left, requestFullMetadata: false)
          : [
              if (await ImagePicker().pickImage(
                source: ImageSource.gallery,
                maxWidth: 1600,
                maxHeight: 1600,
                imageQuality: 85,
                requestFullMetadata: false,
              )
                  case final f?)
                f
            ];
      await _add(files);
    } catch (error) {
      if (mounted) _showImagePickerError(context, ImageSource.gallery, error);
    }
  }

  @override
  Widget build(BuildContext context) {
    final content = _content(context);
    if (!ImagePickerField.isDesktop) return content;
    return DropTarget(
      onDragEntered: (_) => setState(() => _dragging = true),
      onDragExited: (_) => setState(() => _dragging = false),
      onDragDone: (d) {
        setState(() => _dragging = false);
        _add(d.files
            .where((f) => _ImagePickerFieldState._imageExts.contains(f.name.split('.').last.toLowerCase()))
            .toList());
      },
      child: content,
    );
  }

  Widget _content(BuildContext context) {
    final hasCamera = ImagePickerField.hasCamera;
    final buttons = Wrap(spacing: 10, runSpacing: 10, alignment: WrapAlignment.center, children: [
      if (hasCamera)
        FilledButton.icon(
          onPressed: _left > 0 ? _camera : null,
          icon: const Icon(Icons.photo_camera_outlined),
          label: Text(widget.images.isEmpty ? 'Chụp ảnh' : 'Chụp thêm'),
        ),
      OutlinedButton.icon(
        onPressed: _left > 0 ? _gallery : null,
        icon: const Icon(Icons.photo_library_outlined),
        label: Text(hasCamera ? 'Chọn từ thư viện' : 'Chọn ảnh từ máy'),
      ),
    ]);
    if (widget.images.isEmpty) {
      return Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 10),
        decoration: BoxDecoration(
          color: _dragging ? AppColors.brandSoft : AppColors.brandSoft.withValues(alpha: 0.5),
          borderRadius: BorderRadius.circular(AppShape.control),
          border: Border.all(color: _dragging ? AppColors.brand : AppColors.line, width: _dragging ? 1.5 : 1),
        ),
        child: Column(children: [
          const IconTile(Icons.add_a_photo_outlined),
          const SizedBox(height: 8),
          Text(widget.hint, textAlign: TextAlign.center, style: AppType.body),
          if (ImagePickerField.isDesktop)
            const Padding(
              padding: EdgeInsets.only(top: 4),
              child: Text('hoặc kéo thả ảnh vào đây', style: AppType.caption),
            ),
          const SizedBox(height: 14),
          buttons,
        ]),
      );
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final (i, img) in widget.images.indexed)
          Stack(children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(12),
              child: Image.memory(img.bytes, width: 96, height: 96, fit: BoxFit.cover, semanticLabel: 'Ảnh ${i + 1}'),
            ),
            Positioned(
              top: 2,
              right: 2,
              child: IconButton.filledTonal(
                tooltip: 'Bỏ ảnh ${i + 1}',
                icon: const Icon(Icons.close, size: 16),
                onPressed: () => widget.onChanged([...widget.images]..removeAt(i)),
              ),
            ),
          ]),
      ]),
      const SizedBox(height: 8),
      Text(
          _left > 0
              ? 'Đã chọn ${widget.images.length}/${widget.max} ảnh. Nên thêm ảnh gần vùng bệnh: mang, gan tuỵ, thân, phân.'
              : 'Đã đủ ${widget.max} ảnh.',
          style: AppType.body),
      const SizedBox(height: 10),
      if (_left > 0) buttons,
    ]);
  }
}

class ContactFields extends StatelessWidget {
  const ContactFields({super.key, required this.name, required this.phone, this.region});

  final TextEditingController name;
  final TextEditingController phone;

  /// Vùng nuôi (tỉnh, huyện). Có thì hiện thêm ô nhập.
  final TextEditingController? region;

  @override
  Widget build(BuildContext context) => Column(children: [
        PhoneField(controller: phone),
        const SizedBox(height: 12),
        TextFormField(
          controller: name,
          textCapitalization: TextCapitalization.words,
          decoration: const InputDecoration(labelText: 'Họ tên (không bắt buộc)'),
        ),
        if (region != null) ...[
          const SizedBox(height: 12),
          TextFormField(
            controller: region,
            textCapitalization: TextCapitalization.words,
            decoration: const InputDecoration(
              labelText: 'Vùng nuôi (tỉnh, huyện)',
              hintText: 'Ví dụ: Trần Đề, Sóc Trăng',
            ),
          ),
        ],
      ]);
}

class ErrorRetry extends StatelessWidget {
  const ErrorRetry({super.key, required this.message, required this.onRetry});

  final String message;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) => Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            const Icon(Icons.cloud_off_outlined, size: 40, color: AppColors.muted),
            const SizedBox(height: 12),
            Text(message, textAlign: TextAlign.center),
            const SizedBox(height: 16),
            FilledButton(onPressed: onRetry, child: const Text('Thử lại')),
          ]),
        ),
      );
}

/// Vòng tròn độ tin cậy kèm phần trăm ở giữa.
class ConfidenceRing extends StatelessWidget {
  const ConfidenceRing(this.confidence, {super.key, this.size = 88});

  final int confidence;
  final double size;

  @override
  Widget build(BuildContext context) {
    final (color, _) = confidenceInfo(confidence);
    return Semantics(
      label: 'Độ tin cậy $confidence phần trăm',
      excludeSemantics: true,
      child: SizedBox(
        width: size,
        height: size,
        child: Stack(alignment: Alignment.center, children: [
          SizedBox.expand(
            child: CircularProgressIndicator(
              value: confidence / 100,
              strokeWidth: 7,
              strokeCap: StrokeCap.round,
              color: color,
              backgroundColor: AppColors.brandSoft,
            ),
          ),
          Column(mainAxisSize: MainAxisSize.min, children: [
            Text('$confidence%', style: AppType.cardTitle.copyWith(fontSize: 19, color: AppColors.brand)),
            const Text('tin cậy', style: AppType.label),
          ]),
        ]),
      ),
    );
  }
}

/// Nhãn nhỏ dạng viên thuốc (Rất nguy hiểm, Cần theo dõi…).
class StatusTag extends StatelessWidget {
  const StatusTag(this.text, {super.key, this.tone = NoticeTone.info});
  final String text;
  final NoticeTone tone;

  @override
  Widget build(BuildContext context) => StatusPill(text, tone: tone);
}

class StatusPill extends StatelessWidget {
  const StatusPill(this.text, {super.key, this.tone});
  final String text;
  final NoticeTone? tone;

  @override
  Widget build(BuildContext context) {
    final (fg, bg) = switch (tone) {
      NoticeTone.info => (AppColors.brand, AppColors.brandSoft),
      NoticeTone.ok => (AppColors.ok, AppColors.okSoft),
      NoticeTone.warn => (AppColors.warn, AppColors.warnSoft),
      NoticeTone.bad => (AppColors.bad, AppColors.badSoft),
      null => (AppColors.muted, AppColors.brandWash),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(AppShape.pill)),
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 164),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          StatusDot(fg, size: 7),
          const SizedBox(width: 6),
          Flexible(child: Text(text, style: AppType.label.copyWith(color: fg))),
        ]),
      ),
    );
  }
}

/// Danh sách việc cần làm, mỗi dòng có ô số thứ tự.
class NumberedSteps extends StatelessWidget {
  const NumberedSteps(this.items, {super.key});

  final List<String> items;

  @override
  Widget build(BuildContext context) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (var i = 0; i < items.length; i++)
            Padding(
              padding: EdgeInsets.only(bottom: i == items.length - 1 ? 0 : 12),
              child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Container(
                  width: 24,
                  height: 24,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: AppColors.brandSoft, borderRadius: BorderRadius.circular(8)),
                  child: Text('${i + 1}',
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.brand)),
                ),
                const SizedBox(width: 12),
                Expanded(child: Text(items[i], style: AppType.body)),
              ]),
            ),
        ],
      );
}

/// Thanh hành động cố định ở đáy màn hình (nút đặt hàng, thêm vào giỏ…), giới hạn bề rộng như nội dung trang.
class BottomActionBar extends StatelessWidget {
  const BottomActionBar({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) => Material(
        color: AppColors.surface,
        child: DecoratedBox(
          decoration: const BoxDecoration(border: Border(top: BorderSide(color: AppColors.line))),
          child: SafeArea(
            child: Center(
              heightFactor: 1,
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 760),
                child: Padding(padding: const EdgeInsets.fromLTRB(16, 12, 16, 12), child: child),
              ),
            ),
          ),
        ),
      );
}

/// Kinh nghiệm điều trị do kỹ thuật viên nhập, hiện nguyên văn (không qua AI diễn đạt lại).
class AdvisorNotesCard extends StatelessWidget {
  const AdvisorNotesCard(this.notes, {super.key});

  final List<AdvisorNote> notes;

  @override
  Widget build(BuildContext context) {
    if (notes.isEmpty) return const SizedBox.shrink();
    return SectionCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const Row(children: [
          Expanded(child: SectionTitle('Kinh nghiệm từ kỹ thuật viên')),
          StatusTag('Cập nhật', tone: NoticeTone.ok),
        ]),
        for (var i = 0; i < notes.length; i++) ...[
          if (i > 0) const Padding(padding: EdgeInsets.symmetric(vertical: 12), child: Divider()),
          Text(notes[i].title, style: AppType.cardTitle),
          const SizedBox(height: 6),
          Text(notes[i].content, style: AppType.body),
          if (notes[i].author.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text('— ${notes[i].author}', style: const TextStyle(fontSize: 12, color: AppColors.muted)),
          ],
        ],
        const SizedBox(height: 10),
        const Text('Liều dùng cụ thể cần theo hướng dẫn của kỹ thuật viên khi gọi lại.', style: AppType.body),
      ]),
    );
  }
}

/// Ô "Cho phép dùng ảnh để cải thiện AI" khi gửi ảnh. Mặc định KHÔNG chọn: chỉ ảnh người nuôi đồng ý mới được
/// chuyên gia đưa vào kho dữ liệu huấn luyện AI (sau khi xét nghiệm xác nhận).
class TrainConsentTile extends StatelessWidget {
  const TrainConsentTile({super.key, required this.value, required this.onChanged});

  final bool value;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) => CheckboxListTile(
        key: const Key('train-consent'),
        value: value,
        onChanged: (v) => onChanged(v ?? false),
        contentPadding: EdgeInsets.zero,
        controlAffinity: ListTileControlAffinity.leading,
        title: const Text('Cho phép dùng ảnh để cải thiện AI', style: TextStyle(fontWeight: FontWeight.w600)),
        subtitle: const Text(
            'Sau khi chuyên gia xét nghiệm xác nhận, ảnh (không kèm tên, số điện thoại) được dùng để AI chẩn đoán '
            'đúng hơn. Không chọn thì ảnh chỉ dùng cho ca này.',
            style: TextStyle(fontSize: 12.5)),
      );
}

/// Hotline lấy từ cấu hình máy chủ (CONTACT_HOTLINE), rỗng nếu chưa cấu hình. callHotlineSuffix ghép câu "…, gọi số".
String hotlineOf(BuildContext context) => context.read<CatalogModel?>()?.catalog?.contact.hotline.trim() ?? '';
String callHotlineSuffix(BuildContext context, String lead) {
  final h = hotlineOf(context);
  return h.isEmpty ? '' : '$lead$h.';
}

/// Thanh điều hướng H dùng các đích và chỉ số do AppShell truyền vào.
class HNavigationBar extends StatelessWidget {
  const HNavigationBar({super.key, required this.destinations, required this.selectedIndex, required this.onSelect});

  final List<NavigationDestination> destinations;
  final int selectedIndex;
  final ValueChanged<int> onSelect;

  @override
  Widget build(BuildContext context) {
    const labelSize = 12.0;
    final wrapLabels = destinations.length > 5 || MediaQuery.textScalerOf(context).scale(labelSize) > labelSize;
    return Material(
      color: AppColors.surface,
      elevation: 3,
      shadowColor: AppColors.navShadow,
      child: SafeArea(
        top: false,
        minimum: const EdgeInsets.fromLTRB(4, 7, 4, 8),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          for (final (index, dest) in destinations.indexed) ...[
            Expanded(
              child: Semantics(
                button: true,
                selected: index == selectedIndex,
                child: Material(
                  borderRadius: BorderRadius.circular(AppShape.nav),
                  color: index == selectedIndex ? AppColors.brandSoft : AppColors.surface,
                  child: InkWell(
                    borderRadius: BorderRadius.circular(AppShape.nav),
                    onTap: () => onSelect(index),
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(minHeight: 58),
                      child: Padding(
                        padding: const EdgeInsets.symmetric(vertical: 5),
                        child: Column(
                            mainAxisSize: MainAxisSize.min,
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: [
                              IconTheme(
                                data: IconThemeData(
                                    size: 25, color: index == selectedIndex ? AppColors.brand : AppColors.muted),
                                child: index == selectedIndex ? dest.selectedIcon ?? dest.icon : dest.icon,
                              ),
                              const SizedBox(height: 2),
                              Text(dest.label,
                                  textAlign: TextAlign.center,
                                  maxLines: wrapLabels ? 2 : 1,
                                  softWrap: wrapLabels,
                                  style: AppType.label.copyWith(
                                      color: index == selectedIndex ? AppColors.brand : AppColors.muted,
                                      fontSize: labelSize,
                                      height: 1.14)),
                            ]),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ],
        ]),
      ),
    );
  }
}
