import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'ai_report.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'cart_screen.dart';
import 'disease_screen.dart';
import 'expert.dart';
import 'share.dart';
import 'widgets.dart';

/// Kết quả chẩn đoán bệnh. [image] chỉ có khi vừa chụp; mở lại từ lịch sử thì không có ảnh.
class DiagnosisResultScreen extends StatelessWidget {
  const DiagnosisResultScreen(this.response, {super.key, this.image});

  final DiagnoseResponse response;
  final PickedImage? image;

  static NoticeTone _severityTone(String s) => switch (s) {
        'Rất nguy hiểm' => NoticeTone.bad,
        'Nguy hiểm' => NoticeTone.warn,
        _ => NoticeTone.info,
      };

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog;
    final r = response.result;
    final disease = response.disease;
    final phone = context.select<ProfileModel, String>((p) => p.phone);
    final title = disease?.name ??
        switch (r.diseaseId) { 'healthy' => 'Chưa thấy dấu hiệu bệnh', _ => 'Chưa xác định được bệnh' };
    final (_, confidenceLabel) = confidenceInfo(r.confidence);
    // Cửa hàng tắt (mặc định): không hiện thuốc kèm giá và nút mua.
    final shop = catalog?.shopEnabled ?? false;
    final products = shop ? response.products : const <Product>[];
    final total = products.fold<int>(0, (sum, p) => sum + p.price);
    final unknown = disease == null && r.diseaseId != 'healthy';
    final needsLab =
        LabSampleCard.needed(confidence: r.confidence, threshold: catalog?.labThreshold ?? 60, unknown: unknown);
    final topic = disease != null ? 'Ca nghi ${disease.name} (${r.confidence}%)' : 'Ca chưa xác định được bệnh';

    return Scaffold(
      appBar: AppBar(title: const Text('Kết quả chẩn đoán'), actions: [
        ReportAiButton(kind: 'diagnosis', resultId: response.id, iconOnly: true),
        ShareButton(
          text: diagnosisShareText(response, speciesName: r.species),
          image: image,
        ),
      ]),
      body: PageList(children: [
        if (image != null)
          Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(AppShape.card),
              child: AspectRatio(
                aspectRatio: 16 / 10,
                child: Image.memory(image!.bytes, fit: BoxFit.cover, semanticLabel: 'Ảnh đã gửi chẩn đoán'),
              ),
            ),
          ),
        SectionCard(
          padding: const EdgeInsets.all(20),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(crossAxisAlignment: CrossAxisAlignment.center, children: [
              ConfidenceRing(r.confidence),
              const SizedBox(width: 16),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Eyebrow(r.species.isEmpty ? 'Kết quả' : r.species),
                  Text(title,
                      style:
                          const TextStyle(fontSize: 18, fontWeight: FontWeight.w700, height: 1.3, letterSpacing: -.2)),
                  if (disease != null && disease.agent.isNotEmpty) ...[
                    const SizedBox(height: 2),
                    Text(disease.agent, style: const TextStyle(fontSize: 13, color: AppColors.muted)),
                  ],
                  if (disease != null && disease.severity.isNotEmpty) ...[
                    const SizedBox(height: 8),
                    StatusTag(disease.severity, tone: _severityTone(disease.severity)),
                  ],
                ]),
              ),
            ]),
            const SizedBox(height: 14),
            Text('Độ tin cậy: $confidenceLabel',
                style: const TextStyle(fontSize: 12.5, color: AppColors.muted, height: 1.4)),
            if (r.summary.isNotEmpty) ...[
              const SizedBox(height: 12),
              Text(r.summary, style: const TextStyle(fontSize: 14.5, height: 1.5)),
            ],
          ]),
        ),
        if (needsLab) LabSampleCard(caseId: response.id, confidence: r.confidence, unknown: unknown),
        if (r.demo || r.aiError)
          Notice(
            r.aiError
                ? 'AI đang quá tải nên kết quả chỉ dựa trên mô tả. Kỹ thuật viên sẽ xem ảnh và gọi lại cho bạn.'
                : 'Kết quả chế độ thử, chưa phân tích ảnh bằng AI.',
            tone: NoticeTone.warn,
          ),
        if (r.needsLabTest)
          const Notice(
            'Nên lấy mẫu xét nghiệm PCR để khẳng định chắc chắn trước khi xử lý diện rộng.',
            tone: NoticeTone.warn,
            icon: Icons.science_outlined,
          ),
        SectionCard(
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Container(
              width: 44,
              height: 44,
              alignment: Alignment.center,
              decoration: const BoxDecoration(color: AppColors.sand, shape: BoxShape.circle),
              child: const Icon(Icons.support_agent, color: AppColors.accent),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Text('Kỹ thuật viên sẽ gọi lại', style: TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700)),
                const SizedBox(height: 2),
                Text(
                  'Để xác nhận kết quả và hướng dẫn liều dùng${phone.isEmpty ? '' : ' qua số $phone'}. Kết quả AI chỉ mang tính tham khảo.${callHotlineSuffix(context, ' Cần gấp, gọi ')}',
                  style: const TextStyle(fontSize: 13, color: AppColors.muted, height: 1.45),
                ),
              ]),
            ),
          ]),
        ),
        if (r.immediateActions.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Việc cần làm ngay'),
              NumberedSteps(r.immediateActions),
            ]),
          ),
        if (r.observedSigns.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Dấu hiệu AI nhận thấy'),
              BulletList(r.observedSigns),
            ]),
          ),
        if (disease != null)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Phác đồ điều trị'),
              NumberedSteps(disease.protocol),
              const SizedBox(height: 4),
              Align(
                alignment: Alignment.centerLeft,
                child: TextButton.icon(
                  onPressed: () =>
                      Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiseaseScreen(disease))),
                  icon: const Icon(Icons.arrow_forward, size: 18),
                  label: const Text('Xem chi tiết bệnh'),
                ),
              ),
            ]),
          ),
        if (disease != null) AdvisorNotesCard(disease.advisorNotes),
        if (r.differentials.isNotEmpty && catalog != null)
          SectionCard(
            padding: EdgeInsets.zero,
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Padding(padding: EdgeInsets.fromLTRB(18, 18, 18, 4), child: SectionTitle('Có thể nhầm với')),
              for (final d in r.differentials)
                if (catalog.diseaseById[d.diseaseId] case final other?)
                  ListTile(
                    contentPadding: const EdgeInsets.symmetric(horizontal: 18),
                    title: Text(other.name, style: const TextStyle(fontWeight: FontWeight.w600)),
                    trailing: StatusTag('${d.probability}%'),
                    onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiseaseScreen(other))),
                  ),
              const SizedBox(height: 8),
            ]),
          ),
        if (products.isNotEmpty) ...[
          const Padding(padding: EdgeInsets.only(top: 4), child: SectionTitle('Thuốc theo phác đồ')),
          for (final p in products) ProductTile(p),
        ],
        if (r.photoTips.isNotEmpty) Notice('Mẹo chụp ảnh: ${r.photoTips}', icon: Icons.photo_camera_outlined),
      ]),
      // Mọi trường hợp đều có nút Liên hệ chuyên gia; khi cửa hàng bật thì thêm nút mua cả phác đồ.
      bottomNavigationBar: BottomActionBar(
        child: Row(children: [
          Expanded(child: ContactExpertButton(caseId: response.id, topic: topic, filled: products.isEmpty)),
          if (products.isNotEmpty) ...[
            const SizedBox(width: 10),
            Expanded(
              child: FilledButton(
                onPressed: () {
                  final cart = context.read<CartModel>();
                  for (final p in products) {
                    if (cart.qtyOf(p.id) == 0) cart.add(p.id);
                  }
                  Navigator.of(context).push(MaterialPageRoute(builder: (_) => const CartScreen()));
                },
                child: Text('Thêm phác đồ · ${vnd(total)}', maxLines: 1, overflow: TextOverflow.ellipsis),
              ),
            ),
          ],
        ]),
      ),
    );
  }
}
