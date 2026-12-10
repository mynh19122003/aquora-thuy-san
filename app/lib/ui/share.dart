import 'package:flutter/material.dart';
import 'package:share_plus/share_plus.dart';

import '../config.dart';
import '../data/api_client.dart';
import '../data/models.dart';
import 'widgets.dart';

/// Nội dung chia sẻ kết quả chẩn đoán (Zalo, tin nhắn…): ngắn gọn, đủ để kỹ thuật viên / người nhà nắm tình hình.
String diagnosisShareText(DiagnoseResponse res, {String speciesName = ''}) {
  final r = res.result;
  final outside = res.disease == null ? r.outsideCatalog : null;
  final heading = '$appName · Kết quả chẩn đoán${speciesName.isEmpty ? '' : ' ($speciesName)'}';
  if (outside != null) {
    return [
      heading,
      res.outsideCatalogNotice,
      'Bệnh nghi ngờ: ${outside.name}',
      if (outside.signs.isNotEmpty) 'Dấu hiệu: ${outside.signs.join(', ')}',
      if (outside.actions.isNotEmpty) 'Việc nên làm ngay:\n${outside.actions.map((a) => '- $a').join('\n')}',
      if (res.id.isNotEmpty) 'Mã ca: ${res.id}',
    ].join('\n');
  }
  final title = res.disease?.name ??
      switch (r.diseaseId) { 'healthy' => 'Chưa thấy dấu hiệu bệnh', _ => 'Chưa xác định được bệnh' };
  return [
    heading,
    'Kết quả: $title · độ tin cậy ${r.confidence}%',
    if (r.summary.isNotEmpty) 'Nhận định: ${r.summary}',
    if (r.immediateActions.isNotEmpty) 'Việc cần làm ngay:\n${r.immediateActions.map((a) => '- $a').join('\n')}',
    if (r.needsLabTest) 'Nên gửi mẫu xét nghiệm để khẳng định.',
    if (res.id.isNotEmpty) 'Mã ca: ${res.id}',
    'Kết quả AI chỉ để tham khảo, cần chuyên gia xác nhận.',
  ].join('\n');
}

/// Nội dung chia sẻ kết quả đánh giá nước ao qua ảnh.
String waterShareText(WaterDiagnoseResponse res) {
  final r = res.result;
  final status = switch (r.status) { 'ok' => 'Nước ao ổn định', 'bad' => 'Cần xử lý ngay', _ => 'Cần theo dõi' };
  return [
    '$appName · Đánh giá nước ao',
    'Kết quả: $status · độ tin cậy ${r.confidence}%',
    if (r.waterColor.isNotEmpty) 'Màu nước: ${r.waterColor}',
    if (r.summary.isNotEmpty) 'Nhận định: ${r.summary}',
    if (r.actions.isNotEmpty) 'Việc cần làm:\n${r.actions.map((a) => '- $a').join('\n')}',
    if (res.id.isNotEmpty) 'Mã ca: ${res.id}',
    'Kết quả AI chỉ để tham khảo, nên đo lại bằng bộ test.',
  ].join('\n');
}

/// Mở bảng chia sẻ của máy (Zalo, Messenger, tin nhắn…), kèm ảnh nếu có.
Future<void> shareResult(BuildContext context, String text, {PickedImage? image}) async {
  final box = context.findRenderObject() as RenderBox?;
  try {
    await SharePlus.instance.share(ShareParams(
      text: text,
      subject: '$appName · kết quả',
      files: image == null ? null : [XFile.fromData(image.bytes, mimeType: 'image/jpeg', name: 'aquora-anh.jpg')],
      // iPad cần vị trí để hiện bảng chia sẻ.
      sharePositionOrigin: box == null ? null : box.localToGlobal(Offset.zero) & box.size,
    ));
  } catch (_) {
    if (context.mounted) showSnack(context, 'Không mở được bảng chia sẻ trên máy này.');
  }
}

/// Nút chia sẻ đặt trên thanh tiêu đề.
class ShareButton extends StatelessWidget {
  const ShareButton({super.key, required this.text, this.image});

  final String text;
  final PickedImage? image;

  @override
  Widget build(BuildContext context) => Builder(
        builder: (context) => IconButton(
          tooltip: 'Chia sẻ (Zalo, tin nhắn…)',
          icon: const Icon(Icons.share_outlined),
          onPressed: () => shareResult(context, text, image: image),
        ),
      );
}
