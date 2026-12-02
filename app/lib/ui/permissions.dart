import 'package:flutter/material.dart';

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
        title: Text(title),
        content: Text(explanation),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(dialogContext).pop(false),
            child: const Text('Để sau'),
          ),
          FilledButton(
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
