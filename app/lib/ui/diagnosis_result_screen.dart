import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'ai_report.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'cart_screen.dart';
import 'chat_screen.dart';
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
    final outside = disease == null ? r.outsideCatalog : null;
    final phone = context.select<ProfileModel, String>((p) => p.phone);
    final title = disease?.name ??
        outside?.name ??
        switch (r.diseaseId) { 'healthy' => 'Chưa thấy dấu hiệu bệnh', _ => 'Chưa xác định được bệnh' };
    final (_, confidenceLabel) = confidenceInfo(r.confidence);
    // Cửa hàng tắt (mặc định): không hiện thuốc kèm giá và nút mua.
    final shop = catalog?.shopEnabled ?? false;
    final products = shop && outside == null ? response.products : const <Product>[];
    final total = products.fold<int>(0, (sum, p) => sum + p.price);
    final unknown = disease == null && r.diseaseId != 'healthy';
    final needsLab =
        LabSampleCard.needed(confidence: r.confidence, threshold: catalog?.labThreshold ?? 60, unknown: unknown);
    final topic = outside != null
        ? 'Ca nghi ${outside.name} (nhận định AI ngoài thư viện)'
        : disease != null
            ? 'Ca nghi ${disease.name} (${r.confidence}%)'
            : 'Ca chưa xác định được bệnh';

    return Scaffold(
      body: SafeArea(
          bottom: false,
          child: PageList(children: [
            const BrandBar(),
            ScreenHeader(unknown && outside == null ? 'Chưa đủ dữ kiện' : 'Kết quả chẩn đoán',
                subtitle: unknown && outside == null
                    ? 'AI chưa xác định được bệnh'
                    : (r.species.isNotEmpty ? r.species : null),
                showBack: true,
                trailing: Row(mainAxisSize: MainAxisSize.min, children: [
                  ReportAiButton(kind: 'diagnosis', resultId: response.id, iconOnly: true),
                  ShareButton(text: diagnosisShareText(response, speciesName: r.species), image: image),
                ])),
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
              tint: true,
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                Row(children: [
                  IconTile(unknown && outside == null ? Icons.image_search_outlined : Icons.auto_awesome_outlined),
                  const SizedBox(width: 10),
                  const Expanded(child: Text('Nhận định của AI', style: AppType.cardTitle)),
                ]),
                const SizedBox(height: 10),
                Row(children: [
                  Expanded(
                      child: Text(title, style: AppType.screenTitle.copyWith(color: AppColors.brand, fontSize: 22))),
                  if (!unknown) ...[const SizedBox(width: 8), ConfidenceRing(r.confidence)],
                ]),
                if (disease != null && disease.severity.isNotEmpty) ...[
                  const SizedBox(height: 8),
                  Align(
                      alignment: Alignment.centerLeft,
                      child: StatusPill(disease.severity, tone: _severityTone(disease.severity))),
                ],
                if (!unknown) ...[
                  const SizedBox(height: 8),
                  Text('Độ tin cậy: $confidenceLabel', style: AppType.caption),
                ],
                if (outside != null) ...[
                  const SizedBox(height: 8),
                  Notice(response.outsideCatalogNotice, tone: NoticeTone.warn),
                  if (outside.agent.isNotEmpty) ...[
                    const SizedBox(height: 8),
                    Text('Tác nhân nghi ngờ: ${outside.agent}', style: AppType.body),
                  ],
                  if (outside.signs.isNotEmpty) ...[
                    const SizedBox(height: 12),
                    const SectionTitle('Dấu hiệu ghi nhận'),
                    BulletList(outside.signs),
                  ],
                  if (outside.actions.isNotEmpty) ...[
                    const SizedBox(height: 12),
                    const SectionTitle('Việc nên làm ngay'),
                    NumberedSteps(outside.actions),
                  ],
                ],
                if (outside == null && r.summary.isNotEmpty) ...[
                  const SizedBox(height: 8),
                  Text(r.summary, style: AppType.body),
                ],
                if (unknown && outside == null && r.summary.isEmpty)
                  const Text('Thử chụp rõ hơn hoặc liên hệ kỹ thuật viên để được hỗ trợ.', style: AppType.body),
              ]),
            ),
            OutlinedButton.icon(
              key: const Key('diagnosis-ai-chat'),
              icon: const Icon(Icons.chat_bubble_outline),
              onPressed: () => openAiChat(
                context,
                diagnosis: (
                  species: r.species,
                  disease: outside == null ? title : 'Nghi ${outside.name} (ngoài thư viện)',
                  confidence: outside?.confidence ?? r.confidence,
                ),
              ),
              label: const Text('Hỏi tiếp AI về ca này'),
            ),
            if (unknown && outside == null)
              SectionCard(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                const SectionTitle('Thử lại cho rõ hơn'),
                if (r.photoTips.isNotEmpty) CheckLine(r.photoTips),
                SoftButton(
                    icon: Icons.photo_camera_outlined,
                    onPressed: () {
                      Navigator.of(context).maybePop();
                    },
                    child: const Text('Quay lại chẩn đoán')),
              ])),
            if (outside == null && r.immediateActions.isNotEmpty)
              SectionCard(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const SectionTitle('Việc cần làm ngay'),
                  NumberedSteps(r.immediateActions),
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
                    const Text('Kỹ thuật viên sẽ gọi lại', style: AppType.cardTitle),
                    const SizedBox(height: 2),
                    Text(
                      'Để xác nhận kết quả và hướng dẫn liều dùng${phone.isEmpty ? '' : ' qua số $phone'}. Kết quả AI chỉ mang tính tham khảo.${callHotlineSuffix(context, ' Cần gấp, gọi ')}',
                      style: AppType.body,
                    ),
                  ]),
                ),
              ]),
            ),
            if (outside == null && r.observedSigns.isNotEmpty)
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
                        onTap: () =>
                            Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiseaseScreen(other))),
                      ),
                  const SizedBox(height: 8),
                ]),
              ),
            if (products.isNotEmpty) ...[
              const Padding(padding: EdgeInsets.only(top: 4), child: SectionTitle('Thuốc theo phác đồ')),
              for (final p in products) ProductTile(p),
            ],
            if (!unknown && r.photoTips.isNotEmpty)
              Notice('Mẹo chụp ảnh: ${r.photoTips}', icon: Icons.photo_camera_outlined),
          ])),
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
