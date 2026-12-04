import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'disease_screen.dart';
import 'media.dart';
import 'widgets.dart';

/// Thư viện bệnh chia theo nhóm lớn: Cá (nước ngọt, nước mặn), Tôm, Ốc, Ếch.
class LibraryScreen extends StatefulWidget {
  const LibraryScreen({super.key});

  @override
  State<LibraryScreen> createState() => _LibraryScreenState();
}

class _LibraryScreenState extends State<LibraryScreen> {
  String? _group; // null = tất cả
  String? _subgroup;
  String _query = '';

  void _selectGroup(String? id) => setState(() {
        _group = id;
        _subgroup = null;
      });

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog!;
    final group = catalog.groups.where((g) => g.id == _group).firstOrNull;
    final sub = group?.subgroups.where((s) => s.id == _subgroup).firstOrNull;
    final speciesIds = sub?.species ?? group?.species;

    final q = _query.toLowerCase();
    final list = (speciesIds == null ? catalog.diseases : catalog.diseasesFor(speciesIds))
        .where((d) => q.isEmpty || '${d.name} ${d.agent} ${d.symptoms.join(' ')}'.toLowerCase().contains(q))
        .toList();

    return Scaffold(
      body: SafeArea(
          child: PageList(children: [
        const BrandBar(),
        const ScreenHeader('Thư viện bệnh', subtitle: 'Dấu hiệu và cách xử lý'),
        TextField(
          decoration: const InputDecoration(
            prefixIcon: Icon(Icons.search),
            hintText: 'Tìm theo tên bệnh hoặc dấu hiệu',
            isDense: true,
          ),
          onChanged: (v) => setState(() => _query = v.trim()),
        ),
        const SizedBox(height: 12),
        Wrap(spacing: 8, runSpacing: 8, children: [
          HChoiceChip(
            label: 'Tất cả',
            selected: _group == null,
            onSelected: (_) => _selectGroup(null),
          ),
          for (final g in catalog.groups)
            HChoiceChip(label: g.name, selected: _group == g.id, onSelected: (_) => _selectGroup(g.id)),
        ]),
        if (group != null && group.subgroups.length > 1) ...[
          const SizedBox(height: 8),
          Wrap(spacing: 8, runSpacing: 8, children: [
            for (final s in group.subgroups)
              FilterChip(
                label: Text(s.name),
                selected: _subgroup == s.id,
                onSelected: (on) => setState(() => _subgroup = on ? s.id : null),
              ),
          ]),
        ],
        const SizedBox(height: 16),
        if (list.isEmpty)
          Notice(
            // Nhóm đã có loài nhưng chưa có bài bệnh nào (ví dụ ốc, ếch): nói rõ đang biên soạn, không báo "không tìm thấy".
            speciesIds != null && q.isEmpty
                ? 'Nội dung bệnh cho nhóm "${sub?.name ?? group?.name}" đang được kỹ sư biên soạn. Bạn vẫn có thể gửi ảnh để được tư vấn trực tiếp.'
                : 'Không tìm thấy bệnh phù hợp.',
          )
        else
          for (final d in list) _DiseaseTile(d, catalog),
      ])),
    );
  }
}

class _DiseaseTile extends StatelessWidget {
  const _DiseaseTile(this.disease, this.catalog);

  final Disease disease;
  final Catalog catalog;

  @override
  Widget build(BuildContext context) => SectionCard(
        padding: EdgeInsets.zero,
        child: ListRowH(
          title: disease.name,
          subtitle: [
            if (disease.symptoms.isNotEmpty)
              disease.symptoms.first
            else if (disease.summary.isNotEmpty)
              disease.summary,
            [disease.group, ...disease.species.map(catalog.speciesName)].where((part) => part.isNotEmpty).join(' · '),
          ].where((part) => part.isNotEmpty).join('\n'),
          icon: Icons.image_outlined,
          thumbnail: disease.images.isEmpty
              ? null
              : ClipRRect(
                  borderRadius: BorderRadius.circular(AppShape.tile),
                  child: SizedBox.square(dimension: 54, child: NetImage(disease.images.first)),
                ),
          status: disease.severity.isEmpty
              ? null
              : StatusPill(disease.severity,
                  tone: switch (disease.severity) {
                    'Rất nguy hiểm' => NoticeTone.bad,
                    'Nguy hiểm' => NoticeTone.warn,
                    _ => NoticeTone.info,
                  }),
          onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiseaseScreen(disease))),
        ),
      );
}
