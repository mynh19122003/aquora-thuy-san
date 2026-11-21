import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../config.dart';
import '../theme.dart';
import 'shell.dart';

const _welcomedKey = 'welcomed';

/// Gốc của app: lần mở đầu tiên hiện màn Chào mừng, các lần sau vào thẳng Trang chủ.
class AppRoot extends StatefulWidget {
  const AppRoot({super.key, required this.prefs});

  final SharedPreferences prefs;

  @override
  State<AppRoot> createState() => _AppRootState();
}

class _AppRootState extends State<AppRoot> {
  late bool _welcomed = widget.prefs.getBool(_welcomedKey) ?? false;

  void _start() {
    widget.prefs.setBool(_welcomedKey, true);
    setState(() => _welcomed = true);
  }

  @override
  Widget build(BuildContext context) => _welcomed ? const AppShell() : WelcomeScreen(onStart: _start);
}

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key, required this.onStart});

  final VoidCallback onStart;

  @override
  Widget build(BuildContext context) => Scaffold(
        body: LayoutBuilder(builder: (context, c) {
          // Màn rộng hoặc xoay ngang: ảnh bên trái, nội dung bên phải. Điện thoại dọc: ảnh trên, nội dung dưới.
          final sideBySide = c.maxWidth >= 720 || c.maxWidth > c.maxHeight * 1.1;
          const art = _Art();
          final content = _Content(onStart: onStart);
          if (sideBySide) {
            return Row(children: [
              const Expanded(child: art),
              Expanded(child: SafeArea(child: Center(child: SingleChildScrollView(child: content)))),
            ]);
          }
          return Column(children: [
            SizedBox(height: (c.maxHeight * 0.45).clamp(200.0, 460.0), child: art),
            Expanded(
              child: SafeArea(
                top: false,
                child: LayoutBuilder(
                  builder: (context, box) => SingleChildScrollView(
                    child: ConstrainedBox(
                      constraints: BoxConstraints(minHeight: box.maxHeight),
                      child: IntrinsicHeight(child: _Content(onStart: onStart, pinToBottom: true)),
                    ),
                  ),
                ),
              ),
            ),
          ]);
        }),
      );
}

class _Content extends StatelessWidget {
  const _Content({required this.onStart, this.pinToBottom = false});

  final VoidCallback onStart;

  /// Đẩy nút xuống sát đáy khi nội dung nằm dưới ảnh (điện thoại dọc).
  final bool pinToBottom;

  @override
  Widget build(BuildContext context) => Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 480),
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24, 28, 24, 28),
            child: Column(
                mainAxisSize: pinToBottom ? MainAxisSize.max : MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('TRỢ LÝ CHO NGƯỜI NUÔI THUỶ SẢN',
                      style: TextStyle(
                          fontSize: 11, letterSpacing: .7, fontWeight: FontWeight.w700, color: AppColors.accent)),
                  const SizedBox(height: 12),
                  const Text('Phát hiện bệnh sớm,\ngiữ ao nuôi ổn định',
                      style: TextStyle(fontSize: 28, fontWeight: FontWeight.w700, height: 1.18, letterSpacing: -.5)),
                  const SizedBox(height: 14),
                  const Text(
                    'Chụp ảnh để AI nhận diện bệnh, đánh giá nước ao, nhận phác đồ điều trị và tư vấn từ chuyên gia.',
                    style: TextStyle(fontSize: 14.5, color: AppColors.muted, height: 1.5),
                  ),
                  if (pinToBottom) const Spacer() else const SizedBox(height: 28),
                  const SizedBox(height: 20),
                  SizedBox(
                      width: double.infinity, child: FilledButton(onPressed: onStart, child: const Text('Bắt đầu'))),
                ]),
          ),
        ),
      );
}

/// Minh hoạ mặt nước và mặt trời của bản thiết kế, vẽ bằng code để co giãn theo mọi kích thước.
class _Art extends StatelessWidget {
  const _Art();

  @override
  Widget build(BuildContext context) => Stack(fit: StackFit.expand, children: [
        const ExcludeSemantics(child: CustomPaint(painter: _ArtPainter())),
        SafeArea(
          bottom: false,
          child: Align(
            alignment: Alignment.topLeft,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(20, 14, 0, 0),
              child: Container(
                padding: const EdgeInsets.fromLTRB(8, 7, 14, 7),
                decoration: BoxDecoration(color: const Color(0xE0FFFFFF), borderRadius: BorderRadius.circular(22)),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  Container(
                    width: 28,
                    height: 28,
                    decoration: const BoxDecoration(color: AppColors.brand, shape: BoxShape.circle),
                    child: const Icon(Icons.water_drop, size: 16, color: Colors.white),
                  ),
                  const SizedBox(width: 10),
                  const Text(appName, style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, letterSpacing: .3)),
                ]),
              ),
            ),
          ),
        ),
      ]);
}

class _ArtPainter extends CustomPainter {
  const _ArtPainter();

  @override
  void paint(Canvas canvas, Size size) {
    // Khung gốc 400x300, phủ kín vùng vẽ (cover) và căn giữa.
    final scale = size.width / 400 > size.height / 300 ? size.width / 400 : size.height / 300;
    canvas.save();
    canvas.clipRect(Offset.zero & size);
    canvas.translate((size.width - 400 * scale) / 2, (size.height - 300 * scale) / 2);
    canvas.scale(scale);

    final fill = Paint();
    canvas.drawRect(const Rect.fromLTWH(0, 0, 400, 300), fill..color = const Color(0xFFEDF1F0));
    canvas.drawCircle(const Offset(300, 96), 46, fill..color = const Color(0xFFF0E6D5));

    Path wave(double y0, double c1, double y1, double c2, double y2, double c3, double y3) => Path()
      ..moveTo(0, y0)
      ..cubicTo(60, c1, 110, y1, 180, c2)
      ..cubicTo(250, y2, 320, c3, 400, y3)
      ..lineTo(400, 300)
      ..lineTo(0, 300)
      ..close();
    canvas.drawPath(wave(170, 150, 186, 168, 150, 140, 160), fill..color = const Color(0xFFDCE5E3));
    canvas.drawPath(wave(206, 186, 222, 204, 186, 180, 198), fill..color = const Color(0xFFC9D6D4));
    canvas.drawPath(wave(244, 226, 258, 242, 226, 222, 236), fill..color = const Color(0xFFB3C4C2));

    final reed = Paint()
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..strokeWidth = 3
      ..color = const Color(0xFF8FA5A3);
    for (final p in [
      Path()
        ..moveTo(58, 172)
        ..cubicTo(56, 140, 60, 118, 66, 100),
      Path()
        ..moveTo(70, 174)
        ..cubicTo(72, 146, 78, 128, 88, 114),
      Path()
        ..moveTo(46, 176)
        ..cubicTo(40, 152, 36, 136, 30, 124),
    ]) {
      canvas.drawPath(p, reed);
    }

    final glint = Paint()
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..strokeWidth = 2.5
      ..color = const Color(0xB3FFFFFF);
    canvas.drawLine(const Offset(150, 226), const Offset(190, 226), glint);
    canvas.drawLine(const Offset(250, 214), const Offset(278, 214), glint);
    canvas.drawLine(const Offset(300, 262), const Offset(336, 262), glint);
    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
