import 'package:flutter/material.dart';

import 'mau.dart';

const _grass = Color(0xFF9EC580);
const _water = Color(0xFF278881);
const _sand = Color(0xFFF4E5BA);

const pa09 = Proposal(
  slug: '09-dong-que',
  tokens: Tokens(
    bg: Color(0xFFFCF7E8),
    paper: Color(0xFFFFFCF3),
    ink: Color(0xFF263C2E),
    muted: Color(0xFF455C4B),
    primary: Color(0xFF285E47),
    onPrimary: Colors.white,
    soft: Color(0xFFE2ECD3),
    edge: Color(0xFF707F65),
    heading: beVietnam,
    body: beVietnam,
    radius: 20,
    gutter: 16,
    gap: 13,
    elevation: 0,
  ),
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

Widget _illustration({double height = 116, bool stock = false}) => ClipRRect(
      borderRadius: BorderRadius.circular(19),
      child: SizedBox(
        height: height,
        width: double.infinity,
        child: CustomPaint(painter: _FarmPainter(stock: stock)),
      ),
    );

List<Widget> _home(Design d) => [
      d.brand(),
      d.gap(10),
      _illustration(),
      d.gap(11),
      d.title('Cùng chăm ao nuôi', size: 30),
      d.gap(9),
      d.button('Chẩn đoán bằng ảnh', Icons.photo_camera_outlined, minHeight: Tokens.mainButton, onTap: d.diagnose),
      d.gap(11),
      d.toolRows(fill: d.t.paper, badge: false),
      d.gap(13),
      d.recent(dense: true),
    ];

List<Widget> _diagnosis(Design d) => [
      _illustration(height: 89, stock: true),
      d.gap(8),
      d.species(),
      d.gap(9),
      d.upload(),
      d.gap(9),
      d.symptoms(compact: true),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      _illustration(height: 84, stock: true),
      d.gap(10),
      d.assessment(meter: Meter.bar, fill: d.t.soft),
      d.gap(13),
      d.recommendations(boxed: true),
    ];

class _FarmPainter extends CustomPainter {
  const _FarmPainter({required this.stock});
  final bool stock;

  void _fish(Canvas canvas, Offset offset, double scale, Color color) {
    canvas.save();
    canvas.translate(offset.dx, offset.dy);
    canvas.scale(scale);
    final body = Path()
      ..moveTo(-66, 0)
      ..lineTo(-91, -22)
      ..quadraticBezierTo(-104, 0, -91, 23)
      ..lineTo(-66, 2)
      ..cubicTo(-39, 26, 11, 26, 34, 1)
      ..quadraticBezierTo(2, -34, -66, 0)
      ..close();
    canvas.drawPath(body, Paint()..color = color);
    canvas.drawCircle(const Offset(15, -4), 3.6, Paint()..color = const Color(0xFF263C2E));
    canvas.drawPath(
        Path()
          ..moveTo(-2, -12)
          ..quadraticBezierTo(-13, 4, -1, 13),
        Paint()
          ..color = const Color(0xAAFFF5CA)
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2.6);
    canvas.restore();
  }

  void _shrimp(Canvas canvas) {
    final path = Path()
      ..moveTo(233, 45)
      ..cubicTo(262, 30, 292, 49, 288, 72)
      ..cubicTo(286, 89, 266, 96, 245, 86)
      ..lineTo(234, 95)
      ..lineTo(237, 80)
      ..lineTo(228, 72)
      ..lineTo(247, 75)
      ..cubicTo(273, 85, 278, 60, 260, 58)
      ..quadraticBezierTo(249, 54, 232, 57)
      ..close();
    final pigment = Paint()..color = const Color(0xFFBC593E);
    canvas.drawPath(path, pigment);
    canvas.drawCircle(const Offset(244, 48), 2.8, Paint()..color = const Color(0xFF263C2E));
    pigment
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2
      ..strokeCap = StrokeCap.round;
    canvas.drawPath(
        Path()
          ..moveTo(239, 49)
          ..quadraticBezierTo(217, 28, 202, 34)
          ..moveTo(237, 53)
          ..quadraticBezierTo(213, 47, 201, 54),
        pigment);
  }

  @override
  void paint(Canvas canvas, Size size) {
    canvas.save();
    canvas.scale(size.width / 360, size.height / 120);
    canvas.drawColor(stock ? const Color(0xFFDCEADC) : _sand, BlendMode.src);
    if (stock) {
      _fish(canvas, const Offset(133, 64), 1.05, _water);
      _shrimp(canvas);
    } else {
      canvas.drawCircle(const Offset(307, 22), 14, Paint()..color = const Color(0xFFF0C16A));
      canvas.drawPath(
          Path()
            ..moveTo(0, 42)
            ..quadraticBezierTo(75, 3, 148, 40)
            ..quadraticBezierTo(230, 5, 360, 53)
            ..lineTo(360, 120)
            ..lineTo(0, 120)
            ..close(),
          Paint()..color = _grass);
      final pond = Path()
        ..moveTo(6, 120)
        ..quadraticBezierTo(31, 53, 111, 62)
        ..cubicTo(184, 71, 242, 35, 354, 80)
        ..lineTo(360, 120)
        ..close();
      canvas.drawPath(pond, Paint()..color = _water);
      canvas.drawPath(
          pond,
          Paint()
            ..color = const Color(0xFFDFD0A1)
            ..strokeWidth = 4
            ..style = PaintingStyle.stroke);
      final wheel = Paint()
        ..color = const Color(0xFF2D5948)
        ..strokeWidth = 4
        ..strokeCap = StrokeCap.round;
      canvas.drawLine(const Offset(198, 77), const Offset(224, 77), wheel);
      for (final x in [202.0, 219.0]) {
        canvas.drawCircle(Offset(x, 77), 8, Paint()..color = const Color(0xFFF2CF91));
        canvas.drawLine(Offset(x, 68), Offset(x, 86), wheel);
      }
      _fish(canvas, const Offset(117, 94), .52, const Color(0xFFE7BC6A));
      _fish(canvas, const Offset(300, 102), .43, const Color(0xFFCFE4AC));
    }
    final ripple = Paint()
      ..color = const Color(0xB4F8F6D7)
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;
    for (final (x, y) in [(27.0, 91.0), (149.0, 106.0), (229.0, 99.0), (294.0, 85.0)]) {
      canvas.drawPath(
          Path()
            ..moveTo(x, y)
            ..quadraticBezierTo(x + 12, y - 3, x + 29, y),
          ripple);
    }
    canvas.restore();
  }

  @override
  bool shouldRepaint(_FarmPainter oldDelegate) => oldDelegate.stock != stock;
}
