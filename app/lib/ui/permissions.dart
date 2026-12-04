import 'package:flutter/material.dart';

import '../theme.dart';
import 'widgets.dart';

Future<bool> confirmPermission(
  BuildContext context, {
  required String title,
  required String explanation,
  String confirmLabel = 'Tiếp tục',
}) async =>
    await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        scrollable: true,
        title: Row(children: [
          const IconTile(Icons.lock_outline),
          const SizedBox(width: 10),
          Expanded(child: Text(title, style: AppType.cardTitle))
        ]),
        content: Text(explanation),
        actions: [
          SoftButton(
            onPressed: () => Navigator.of(dialogContext).pop(false),
            child: const Text('Để sau'),
          ),
          PrimaryButton(
            onPressed: () => Navigator.of(dialogContext).pop(true),
            child: Text(confirmLabel),
          ),
        ],
      ),
    ) ??
    false;

Future<bool> confirmAiSharing(BuildContext context, String data) => confirmPermission(
      context,
      title: 'Gửi dữ liệu cho AI?',
      explanation: 'Tôm Cá Khoẻ sẽ gửi $data tới Google Gemini hoặc Anthropic Claude để phân tích.\n\n'
          'Hãy bỏ tên, số điện thoại và địa chỉ khỏi ảnh hoặc nội dung bạn nhập.',
      confirmLabel: 'Đồng ý gửi',
    );
