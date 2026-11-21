import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'widgets.dart';

/// Màn chờ trong lúc máy chủ phân tích. Khi xong tự đóng và trả về [DiagnoseResponse];
/// nếu lỗi thì trả về [ApiException]; người dùng bấm quay lại thì trả về null (huỷ).
class AnalyzingScreen extends StatefulWidget {
  const AnalyzingScreen({super.key, required this.work, this.image});

  final Future<DiagnoseResponse> work;
  final PickedImage? image;

  @override
  State<AnalyzingScreen> createState() => _AnalyzingScreenState();
}

class _AnalyzingScreenState extends State<AnalyzingScreen> with SingleTickerProviderStateMixin {
  late final AnimationController _scan = AnimationController(vsync: this, duration: const Duration(milliseconds: 2200))
    ..repeat(reverse: true);

  @override
  void initState() {
    super.initState();
    widget.work.then<void>(
      (res) {
        if (mounted) Navigator.of(context).pop<Object>(res);
      },
      onError: (Object e) {
        if (mounted) Navigator.of(context).pop<Object>(e);
      },
    );
  }

  @override
  void dispose() {
    _scan.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final diseaseCount = context.select<CatalogModel, int>((m) => m.catalog?.diseases.length ?? 0);
    return Scaffold(
      appBar: AppBar(title: const Text('Đang phân tích')),
      body: PageList(children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(24),
          child: AspectRatio(
            aspectRatio: 4 / 3,
            child: Stack(fit: StackFit.expand, children: [
              if (widget.image != null)
                Image.memory(widget.image!.bytes, fit: BoxFit.cover, semanticLabel: 'Ảnh vừa chụp')
              else
                const ColoredBox(
                  color: AppColors.mist,
                  child: Icon(Icons.biotech_outlined, size: 56, color: AppColors.brand),
                ),
              AnimatedBuilder(
                animation: _scan,
                builder: (context, _) => Align(
                  alignment: Alignment(0, -1 + 2 * _scan.value),
                  child: Container(
                    height: 3,
                    decoration: const BoxDecoration(
                      color: Colors.white,
                      boxShadow: [BoxShadow(color: Color(0x99FFFFFF), blurRadius: 18, spreadRadius: 6)],
                    ),
                  ),
                ),
              ),
            ]),
          ),
        ),
        const SizedBox(height: 18),
        const Text('AI đang phân tích', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, letterSpacing: -.3)),
        const SizedBox(height: 10),
        Row(children: [
          for (var i = 0; i < 3; i++) ...[
            if (i > 0) const SizedBox(width: 6),
            Expanded(
              child: Container(
                height: 4,
                decoration: BoxDecoration(
                  color: i < 2 ? AppColors.brand : const Color(0xFFE2DFD8),
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
            ),
          ],
        ]),
        const SizedBox(height: 8),
        const Text('Thường mất khoảng 30 giây. Giữ màn hình này mở để nhận kết quả.',
            style: TextStyle(fontSize: 12, color: AppColors.muted, height: 1.4)),
        const SizedBox(height: 18),
        SectionCard(
          padding: EdgeInsets.zero,
          child: Column(children: [
            const _CheckRow('Đã gửi ảnh và mô tả', _CheckState.done),
            const Divider(),
            _CheckRow(
                diseaseCount > 0 ? 'Đối chiếu với $diseaseCount bệnh trong thư viện' : 'Đối chiếu với thư viện bệnh',
                _CheckState.current),
            const Divider(),
            const _CheckRow('Gợi ý phác đồ và sản phẩm', _CheckState.todo),
          ]),
        ),
      ]),
    );
  }
}

enum _CheckState { done, current, todo }

class _CheckRow extends StatelessWidget {
  const _CheckRow(this.label, this.state);

  final String label;
  final _CheckState state;

  @override
  Widget build(BuildContext context) {
    final todo = state == _CheckState.todo;
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      child: Row(children: [
        Container(
          width: 22,
          height: 22,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: state == _CheckState.done ? AppColors.brand : Colors.transparent,
            border: state == _CheckState.done ? null : Border.all(color: todo ? const Color(0xFFD6D3CC) : AppColors.brand, width: 2),
          ),
          child: switch (state) {
            _CheckState.done => const Icon(Icons.check, size: 13, color: Colors.white),
            _CheckState.current =>
              const SizedBox(width: 10, height: 10, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.brand)),
            _CheckState.todo => null,
          },
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Text(label,
              style: TextStyle(
                  fontSize: 14,
                  fontWeight: state == _CheckState.current ? FontWeight.w600 : FontWeight.w400,
                  color: todo ? AppColors.muted : null)),
        ),
      ]),
    );
  }
}
