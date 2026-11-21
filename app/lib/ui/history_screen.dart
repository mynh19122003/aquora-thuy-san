import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'diagnosis_result_screen.dart';
import 'water_screen.dart';
import 'widgets.dart';

/// Lịch sử chẩn đoán bệnh và đánh giá nước, lưu trên máy.
class HistoryScreen extends StatelessWidget {
  const HistoryScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final history = context.watch<HistoryModel>();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Lịch sử'),
        actions: [
          if (history.entries.isNotEmpty)
            TextButton(
              onPressed: () async {
                final ok = await showDialog<bool>(
                  context: context,
                  builder: (ctx) => AlertDialog(
                    title: const Text('Xoá lịch sử?'),
                    content: const Text('Lịch sử chỉ lưu trên máy này và sẽ bị xoá hẳn.'),
                    actions: [
                      TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Huỷ')),
                      TextButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Xoá')),
                    ],
                  ),
                );
                if (ok == true) history.clear();
              },
              child: const Text('Xoá hết'),
            ),
        ],
      ),
      body: history.entries.isEmpty
          ? const Center(child: Text('Chưa có lần chẩn đoán nào.', style: TextStyle(color: AppColors.muted)))
          : PageList(children: [
              for (final e in history.entries) HistoryTile(e),
            ]),
    );
  }
}

/// Một dòng lịch sử; dùng cả ở màn Lịch sử lẫn mục "Gần đây" của Trang chủ.
class HistoryTile extends StatelessWidget {
  const HistoryTile(this.entry, {super.key});

  final HistoryEntry entry;

  String _date(DateTime d) {
    String two(int n) => n.toString().padLeft(2, '0');
    return '${two(d.hour)}:${two(d.minute)} · ${two(d.day)}/${two(d.month)}/${d.year}';
  }

  @override
  Widget build(BuildContext context) {
    final e = entry;
    final IconData icon;
    final String title;
    final int? confidence; // null: không có gì để đánh giá (ảnh không phải nước ao)
    final Widget screen;
    if (e.kind == HistoryKind.water) {
      final res = WaterDiagnoseResponse.fromJson(e.raw);
      icon = Icons.water_drop_outlined;
      final status = switch (res.result.status) { 'ok' => 'tốt', 'bad' => 'cần xử lý', _ => 'cần theo dõi' };
      title = res.result.imageType == 'khac' ? 'Ảnh không phải nước ao' : 'Nước ao: $status';
      confidence = res.result.imageType == 'khac' ? null : res.result.confidence;
      screen = WaterResultScreen(res);
    } else {
      final res = DiagnoseResponse.fromJson(e.raw);
      icon = Icons.biotech_outlined;
      title = res.disease?.name ??
          (res.result.diseaseId == 'healthy' ? 'Chưa thấy dấu hiệu bệnh' : 'Chưa xác định được bệnh');
      confidence = res.result.confidence;
      screen = DiagnosisResultScreen(res);
    }
    return SectionCard(
      padding: EdgeInsets.zero,
      child: ListTile(
        leading: Icon(icon, color: AppColors.brand),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600)),
        subtitle: Text(confidence == null ? _date(e.createdAt) : '${_date(e.createdAt)} · Độ tin cậy $confidence%',
            style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
        trailing: const Icon(Icons.chevron_right),
        onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => screen)),
      ),
    );
  }
}
