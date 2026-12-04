import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/models.dart';
import '../state/app_state.dart';
import 'diagnosis_result_screen.dart';
import 'water_screen.dart';
import 'widgets.dart';

/// Lịch sử chẩn đoán bệnh và đánh giá nước, lưu trên máy.
class HistoryScreen extends StatefulWidget {
  const HistoryScreen({super.key});

  @override
  State<HistoryScreen> createState() => _HistoryScreenState();
}

class _HistoryScreenState extends State<HistoryScreen> {
  HistoryKind? _filter;

  String _day(DateTime date) {
    final today = DateUtils.dateOnly(DateTime.now());
    final local = DateUtils.dateOnly(date.toLocal());
    if (local == today) return 'Hôm nay';
    if (local == DateTime(today.year, today.month, today.day - 1)) return 'Hôm qua';
    return MaterialLocalizations.of(context).formatShortDate(local);
  }

  Future<void> _clear(HistoryModel history) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Xoá lịch sử?'),
        content: const Text('Lịch sử chỉ lưu trên máy này và sẽ bị xoá hẳn.'),
        actions: [
          SoftButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Huỷ')),
          DangerButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Xoá')),
        ],
      ),
    );
    if (ok == true && mounted) history.clear();
  }

  @override
  Widget build(BuildContext context) {
    final history = context.watch<HistoryModel>();
    final entries = history.entries.where((entry) => _filter == null || entry.kind == _filter).toList();
    return Scaffold(
      body: SafeArea(
          child: PageList(children: [
        const BrandBar(),
        ScreenHeader('Lịch sử',
            subtitle: 'Các lần chẩn đoán và đo nước',
            showBack: true,
            trailing: history.entries.isEmpty
                ? null
                : IconButton(
                    onPressed: () => _clear(history),
                    tooltip: 'Xoá hết',
                    icon: const Icon(Icons.delete_outline),
                  )),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final (kind, title) in [(null, 'Tất cả'), (HistoryKind.disease, 'Bệnh'), (HistoryKind.water, 'Nước ao')])
            HChoiceChip(label: title, selected: _filter == kind, onSelected: (_) => setState(() => _filter = kind)),
        ]),
        const SizedBox(height: 12),
        if (entries.isEmpty)
          SectionCard(
              child: Text(history.entries.isEmpty ? 'Chưa có lần chẩn đoán nào.' : 'Chưa có kết quả thuộc nhóm này.')),
        for (final (i, entry) in entries.indexed) ...[
          if (i == 0 || _day(entry.createdAt) != _day(entries[i - 1].createdAt)) Eyebrow(_day(entry.createdAt)),
          HistoryTile(entry),
        ],
      ])),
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
      confidence = res.result.imageType == 'khac' || res.result.confidence <= 0 ? null : res.result.confidence;
      screen = WaterResultScreen(res);
    } else {
      final res = DiagnoseResponse.fromJson(e.raw);
      icon = Icons.biotech_outlined;
      title = res.disease?.name ??
          (res.result.diseaseId == 'healthy' ? 'Chưa thấy dấu hiệu bệnh' : 'Chưa xác định được bệnh');
      confidence = res.result.confidence > 0 ? res.result.confidence : null;
      screen = DiagnosisResultScreen(res);
    }
    return SectionCard(
      padding: EdgeInsets.zero,
      child: ListRowH(
        icon: icon,
        title: title,
        subtitle: _date(e.createdAt.toLocal()),
        status: confidence == null ? null : StatusPill('Độ tin cậy $confidence%'),
        onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => screen)),
      ),
    );
  }
}
