import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../theme.dart';

String _d(DateTime x) => '${x.day.toString().padLeft(2, '0')}/${x.month.toString().padLeft(2, '0')}';
String _n(double v) {
  final s = v.abs() >= 100 ? v.toStringAsFixed(0) : v.toStringAsFixed(v.abs() >= 10 ? 1 : 2);
  return (s.contains('.') ? s.replaceFirst(RegExp(r'\.?0+$'), '') : s).replaceAll('.', ',');
}

/// Biểu đồ đường theo thời gian (tăng trưởng, chỉ số nước). [band]: khoảng tối ưu tô nền xanh (cận dưới / trên có thể
/// không có). Vẽ bằng CustomPainter, không cần thư viện ngoài.
class TrendChart extends StatelessWidget {
  const TrendChart({super.key, required this.points, required this.unit, this.band, this.height = 180});

  final List<(DateTime, double)> points;
  final String unit;
  final (double?, double?)? band;
  final double height;

  @override
  Widget build(BuildContext context) {
    final pts = [...points]..sort((a, b) => a.$1.compareTo(b.$1));
    if (pts.isEmpty) return const _Empty();
    final last = pts.last;
    return Semantics(
      label: 'Biểu đồ ${pts.length} lần đo, từ ${_d(pts.first.$1)} đến ${_d(last.$1)}, '
          'lần gần nhất ${_n(last.$2)} $unit',
      child: ExcludeSemantics(
        child: SizedBox(
          height: height,
          width: double.infinity,
          child: CustomPaint(painter: _TrendPainter(pts, band, DefaultTextStyle.of(context).style)),
        ),
      ),
    );
  }
}

class _TrendPainter extends CustomPainter {
  _TrendPainter(this.pts, this.band, this.text);

  final List<(DateTime, double)> pts;
  final (double?, double?)? band;
  final TextStyle text;

  @override
  void paint(Canvas canvas, Size size) {
    const left = 44.0, bottom = 22.0, top = 8.0, right = 8.0;
    final w = size.width - left - right, h = size.height - top - bottom;
    var lo = pts.map((p) => p.$2).reduce(math.min), hi = pts.map((p) => p.$2).reduce(math.max);
    if (band?.$1 != null) lo = math.min(lo, band!.$1!);
    if (band?.$2 != null) hi = math.max(hi, band!.$2!);
    if (hi - lo < 1e-9) {
      hi += 1;
      lo -= 1;
    }
    final pad = (hi - lo) * 0.1;
    lo -= pad;
    hi += pad;
    final t0 = pts.first.$1.millisecondsSinceEpoch.toDouble(), t1 = pts.last.$1.millisecondsSinceEpoch.toDouble();
    double x(DateTime t) => left + (t1 == t0 ? w / 2 : (t.millisecondsSinceEpoch - t0) / (t1 - t0) * w);
    double y(double v) => top + (1 - (v - lo) / (hi - lo)) * h;

    if (band != null) {
      final yTop = y(band!.$2 ?? hi), yBot = y(band!.$1 ?? lo);
      canvas.drawRect(Rect.fromLTRB(left, yTop, left + w, yBot), Paint()..color = AppColors.okSoft);
    }
    final grid = Paint()
      ..color = AppColors.line
      ..strokeWidth = 1;
    canvas.drawLine(Offset(left, top + h), Offset(left + w, top + h), grid);
    _label(canvas, _n(hi - pad), const Offset(0, top - 6), left - 6);
    _label(canvas, _n(lo + pad), Offset(0, top + h - 14), left - 6);
    _label(canvas, _d(pts.first.$1), Offset(left, top + h + 4), 60, align: TextAlign.left);
    if (pts.length > 1) _label(canvas, _d(pts.last.$1), Offset(left + w - 60, top + h + 4), 60);

    final line = Paint()
      ..color = AppColors.brand
      ..strokeWidth = 2.2
      ..style = PaintingStyle.stroke;
    final path = Path()..moveTo(x(pts.first.$1), y(pts.first.$2));
    for (final p in pts.skip(1)) {
      path.lineTo(x(p.$1), y(p.$2));
    }
    canvas.drawPath(path, line);
    final dot = Paint()..color = AppColors.brand;
    for (final p in pts) {
      canvas.drawCircle(Offset(x(p.$1), y(p.$2)), 3.2, dot);
    }
  }

  void _label(Canvas canvas, String s, Offset at, double width, {TextAlign align = TextAlign.right}) {
    final tp = TextPainter(
      text: TextSpan(text: s, style: text.copyWith(fontSize: 11, color: AppColors.muted)),
      textAlign: align,
      textDirection: TextDirection.ltr,
      maxLines: 1,
    )..layout(minWidth: width, maxWidth: width);
    tp.paint(canvas, at);
  }

  @override
  bool shouldRepaint(_TrendPainter old) => old.pts != pts || old.band != band;
}

/// Biểu đồ cột theo ngày (lượng thức ăn): [days] ngày gần nhất tính tới [today], ngày không ghi là cột trống.
class DailyBars extends StatelessWidget {
  const DailyBars({super.key, required this.valueOn, required this.today, this.days = 14, this.unit = 'kg'});

  final double Function(DateTime day) valueOn;
  final DateTime today;
  final int days;
  final String unit;

  @override
  Widget build(BuildContext context) {
    final start = DateTime(today.year, today.month, today.day).subtract(Duration(days: days - 1));
    final values = [
      for (var i = 0; i < days; i++) (start.add(Duration(days: i)), valueOn(start.add(Duration(days: i))))
    ];
    final max = values.map((v) => v.$2).fold(0.0, math.max);
    if (max <= 0) return const _Empty();
    final total = values.fold(0.0, (s, v) => s + v.$2);
    return Semantics(
      label: '$days ngày gần nhất: tổng ${_n(total)} $unit, nhiều nhất ${_n(max)} $unit một ngày',
      child: ExcludeSemantics(
        child: SizedBox(
          height: 170,
          child: Column(children: [
            Expanded(
              child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
                for (final (day, v) in values)
                  Expanded(
                    child: Tooltip(
                      message: '${_d(day)}: ${_n(v)} $unit',
                      child: Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 2),
                        child: FractionallySizedBox(
                          heightFactor: v <= 0 ? 0.02 : math.max(0.04, v / max),
                          alignment: Alignment.bottomCenter,
                          child: DecoratedBox(
                            decoration: BoxDecoration(
                              color: v <= 0 ? AppColors.line : AppColors.brand,
                              borderRadius: BorderRadius.circular(3),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
              ]),
            ),
            const SizedBox(height: 6),
            // Màn hẹp, chữ to: đoạn giữa tự xuống dòng thay vì tràn ra ngoài.
            Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(_d(values.first.$1), style: const TextStyle(fontSize: 11, color: AppColors.muted)),
              Expanded(
                child: Text('Cao nhất ${_n(max)} $unit/ngày',
                    textAlign: TextAlign.center, style: const TextStyle(fontSize: 11, color: AppColors.muted)),
              ),
              Text(_d(values.last.$1), style: const TextStyle(fontSize: 11, color: AppColors.muted)),
            ]),
          ]),
        ),
      ),
    );
  }
}

class _Empty extends StatelessWidget {
  const _Empty();

  @override
  Widget build(BuildContext context) => const Padding(
        padding: EdgeInsets.symmetric(vertical: 24),
        child: Center(child: Text('Chưa có số liệu.', style: TextStyle(color: AppColors.muted))),
      );
}
