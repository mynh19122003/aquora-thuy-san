import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import 'widgets.dart';

class ReportAiButton extends StatefulWidget {
  const ReportAiButton({super.key, required this.kind, required this.resultId, this.iconOnly = false});

  final String kind, resultId;
  final bool iconOnly;

  @override
  State<ReportAiButton> createState() => _ReportAiButtonState();
}

class _ReportAiButtonState extends State<ReportAiButton> {
  static const _label = 'Báo cáo nội dung AI';
  static const _reasons = {
    'unsafe': 'Gợi ý có thể gây hại',
    'offensive': 'Nội dung phản cảm',
    'incorrect': 'Thông tin sai hoặc gây hiểu lầm',
    'other': 'Lý do khác',
  };
  bool _busy = false, _reported = false;

  Future<void> _report() async {
    if (_busy || _reported) return;
    setState(() => _busy = true);
    try {
      final reason = await showDialog<String>(
        context: context,
        builder: (context) => SimpleDialog(
          title: const Text(_label),
          children: [
            const Padding(
              padding: EdgeInsets.fromLTRB(24, 0, 24, 8),
              child: Text('Chọn lý do để gửi báo cáo cho đội ngũ Tôm Cá Khoẻ.'),
            ),
            for (final entry in _reasons.entries)
              SimpleDialogOption(
                onPressed: () => Navigator.of(context).pop(entry.key),
                child: Text(entry.value),
              ),
            SimpleDialogOption(onPressed: () => Navigator.of(context).pop(), child: const Text('Huỷ')),
          ],
        ),
      );
      if (reason == null || !mounted) return;
      await context.read<ApiClient>().reportAiResult(kind: widget.kind, resultId: widget.resultId, reason: reason);
      if (!mounted) return;
      setState(() => _reported = true);
      showSnack(context, 'Đã gửi báo cáo. Cảm ơn bạn.');
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (widget.resultId.isEmpty) return const SizedBox.shrink();
    final label = _reported ? 'Đã báo cáo nội dung AI' : _label;
    final onPressed = _busy || _reported ? null : _report;
    const icon = Icon(Icons.flag_outlined);
    return widget.iconOnly
        ? IconButton(onPressed: onPressed, tooltip: label, icon: icon)
        : TextButton.icon(onPressed: onPressed, icon: icon, label: Text(label));
  }
}
