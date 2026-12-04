import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'expert.dart';
import 'media.dart';
import 'widgets.dart';

class DiseaseScreen extends StatelessWidget {
  const DiseaseScreen(this.disease, {super.key});

  final Disease disease;

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog;
    final products = [
      for (final id in disease.productIds)
        if (catalog?.productById[id] case final p?) p,
    ];

    Widget section(String title, List<String> items, {bool numbered = false}) => items.isEmpty
        ? const SizedBox.shrink()
        : SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              SectionTitle(title),
              if (numbered)
                NumberedSteps(items)
              else
                for (final item in items) CheckLine(item),
            ]),
          );

    return Scaffold(
      body: SafeArea(
          bottom: false,
          child: PageList(children: [
            const BrandBar(),
            const ScreenHeader('Chi tiết bệnh', showBack: true),
            AutoGallery(
              images: disease.images,
            ),
            SectionCard(
              tint: true,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Eyebrow(disease.group),
                Text(disease.name, style: AppType.screenTitle),
                const SizedBox(height: 4),
                Text(disease.agent, style: const TextStyle(color: AppColors.muted)),
                const SizedBox(height: 12),
                Wrap(spacing: 8, runSpacing: 8, children: [
                  if (disease.severity.isNotEmpty)
                    StatusTag(disease.severity,
                        tone: switch (disease.severity) {
                          'Rất nguy hiểm' => NoticeTone.bad,
                          'Nguy hiểm' => NoticeTone.warn,
                          _ => NoticeTone.info,
                        }),
                  for (final s in disease.species) StatusTag(catalog?.speciesName(s) ?? s),
                ]),
                const SizedBox(height: 12),
                Text(disease.summary, style: const TextStyle(height: 1.45)),
              ]),
            ),
            section('Dấu hiệu nhận biết', disease.symptoms),
            section('Nguyên nhân', disease.causes),
            section('Phác đồ điều trị', disease.protocol, numbered: true),
            AdvisorNotesCard(disease.advisorNotes),
            section('Phòng bệnh', disease.prevention),
            if (products.isNotEmpty && (catalog?.shopEnabled ?? false)) ...[
              const Padding(padding: EdgeInsets.only(top: 4), child: SectionTitle('Sản phẩm điều trị')),
              for (final p in products) ProductTile(p, showDescription: true),
            ],
            const Notice(
                'Liều dùng thuốc thú y cần theo hướng dẫn của kỹ thuật viên. Gửi ảnh để được tư vấn miễn phí.'),
            OutlinedButton.icon(
              onPressed: () {
                context.read<NavModel>().go(NavModel.diagnose);
                Navigator.of(context).popUntil((r) => r.isFirst);
              },
              icon: const Icon(Icons.photo_camera_outlined),
              label: const Text('Gửi ảnh chẩn đoán'),
            ),
          ])),
      bottomNavigationBar: BottomActionBar(
          child: SizedBox(
        width: double.infinity,
        child: ContactExpertButton(topic: 'Hỏi về ${disease.name}', filled: true),
      )),
    );
  }
}
