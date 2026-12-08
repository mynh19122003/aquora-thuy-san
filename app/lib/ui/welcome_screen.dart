import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../theme.dart';
import 'shell.dart';
import 'widgets.dart';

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
  Widget build(BuildContext context) {
    const firstLine = 'Chụp hình xem bệnh biết ngay,';
    const secondLine = 'Giữ màu nước đẹp, chắc tay trúng mùa.';
    const hero = WaveHero(
      asset: AppPhotos.pond,
      semanticLabel: AppPhotos.pondLabel,
      height: 280,
      edgeToEdge: true,
      alignment: Alignment(0, .22),
      child: BrandBar(large: true, subtitle: 'Chẩn đoán bệnh & tư vấn cho ăn'),
    );
    final content = Padding(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        FittedBox(
          fit: BoxFit.scaleDown,
          child: Text(
            '$firstLine\n$secondLine',
            semanticsLabel: '$firstLine $secondLine',
            style: AppType.screenTitle.copyWith(fontSize: 20),
            textAlign: TextAlign.center,
            softWrap: false,
          ),
        ),
        const SizedBox(height: 8),
        const Text('Chụp ảnh để kiểm tra dấu hiệu bệnh hoặc màu nước ao.',
            style: AppType.body, textAlign: TextAlign.center),
        const SizedBox(height: 16),
        const AppCard(
            child: Column(children: [
          ListRowH(title: 'Chẩn đoán bệnh qua ảnh', icon: Icons.center_focus_weak_outlined),
          Divider(),
          ListRowH(title: 'Đọc màu nước ao', icon: Icons.water_drop_outlined),
          Divider(),
          ListRowH(title: 'Nhắc giờ cho ăn, tính lượng cám', icon: Icons.calculate_outlined),
        ])),
      ]),
    );

    return Scaffold(
      bottomNavigationBar: BottomActionBar(
          child: SizedBox(
        width: double.infinity,
        child: PrimaryButton(onPressed: onStart, child: const Text('Bắt đầu')),
      )),
      body: SafeArea(
        bottom: false,
        child: LayoutBuilder(builder: (context, constraints) {
          if (constraints.maxWidth >= Breakpoints.wide) {
            return Row(children: [
              const Expanded(child: SizedBox.expand(child: hero)),
              Expanded(child: PageList(maxWidth: 560, children: [content])),
            ]);
          }
          return PageList(padding: EdgeInsets.zero, children: [hero, content]);
        }),
      ),
    );
  }
}
