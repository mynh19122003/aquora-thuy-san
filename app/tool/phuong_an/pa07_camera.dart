import 'package:flutter/material.dart';

import 'mau.dart';

const _amber = Color(0xFFFFBB5B);
const _dark = Color(0xFF13262A);
const _crosshair = Color(0xFFF5E2BC);

const pa07 = Proposal(
  slug: '07-camera',
  tokens: Tokens(
    bg: Color(0xFFF8F8F2),
    paper: Colors.white,
    ink: Color(0xFF18292D),
    muted: Color(0xFF465A5C),
    primary: Color(0xFF904000),
    onPrimary: Colors.white,
    soft: Color(0xFFFFECD2),
    edge: Color(0xFF71858B),
    heading: beVietnam,
    body: arimo,
    radius: 18,
    gutter: 16,
    gap: 12,
    elevation: 0,
    dock: Dock.center,
  ),
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

Widget _viewfinder(Design d, {required bool cover}) => DecoratedBox(
      decoration: BoxDecoration(color: _dark, borderRadius: BorderRadius.circular(24)),
      child: Stack(children: [
        const Positioned.fill(child: CustomPaint(painter: _ViewfinderLines())),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 26, vertical: 20),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Center(child: d.badgeIcon(Icons.photo_camera_outlined, color: _dark, fill: _amber, size: 52, radius: 28)),
            d.gap(10),
            d.title(cover ? 'Chụp ảnh tôm, cá' : 'Canh vật nuôi vào giữa',
                size: cover ? 27 : 22, color: Colors.white, align: TextAlign.center),
            d.gap(7),
            d.text('Chụp gần và đủ sáng.', align: TextAlign.center, color: _crosshair),
            if (cover) ...[
              d.gap(12),
              d.button('Mở máy ảnh', Icons.center_focus_weak_rounded,
                  fill: _amber, foreground: _dark, radius: 30, minHeight: Tokens.mainButton, onTap: d.diagnose),
            ],
          ]),
        ),
      ]),
    );

List<Widget> _home(Design d) => [
      d.brand(),
      d.gap(12),
      _viewfinder(d, cover: true),
      d.gap(12),
      d.toolRows(badge: false),
      d.gap(14),
      d.recent(dense: true),
    ];

List<Widget> _diagnosis(Design d) => [
      _viewfinder(d, cover: false),
      d.gap(9),
      d.upload(card: false),
      d.gap(9),
      d.species(),
      d.gap(9),
      d.symptoms(compact: true),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      d.imageBanner('ca', 105, frame: true, alignment: const Alignment(0, .46)),
      d.gap(11),
      d.assessmentLabel(),
      d.gap(7),
      d.condition(size: 30),
      d.gap(8),
      d.reason(),
      d.gap(12),
      d.panel(d.confidence(Meter.bar), color: d.t.soft, padding: 12),
      d.gap(14),
      d.recommendations(line: true),
    ];

class _ViewfinderLines extends CustomPainter {
  const _ViewfinderLines();

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final fine = Paint()
      ..color = const Color(0x337DA4A5)
      ..strokeWidth = 1;
    for (final x in [w / 3, w * 2 / 3]) {
      canvas.drawLine(Offset(x, 15), Offset(x, h - 15), fine);
    }
    for (final y in [h / 3, h * 2 / 3]) {
      canvas.drawLine(Offset(15, y), Offset(w - 15, y), fine);
    }
    final marker = Paint()
      ..color = _amber
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;
    final path = Path()
      ..moveTo(16, 36)
      ..lineTo(16, 16)
      ..lineTo(36, 16)
      ..moveTo(w - 36, 16)
      ..lineTo(w - 16, 16)
      ..lineTo(w - 16, 36)
      ..moveTo(16, h - 36)
      ..lineTo(16, h - 16)
      ..lineTo(36, h - 16)
      ..moveTo(w - 36, h - 16)
      ..lineTo(w - 16, h - 16)
      ..lineTo(w - 16, h - 36);
    canvas.drawPath(path, marker);
  }

  @override
  bool shouldRepaint(_ViewfinderLines oldDelegate) => false;
}
