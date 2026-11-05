import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'disease_screen.dart';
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
      appBar: AppBar(title: const Text('Thư viện bệnh')),
      body: PageList(children: [
        TextField(
          decoration: const InputDecoration(
            prefixIcon: Icon(Icons.search),
            hintText: 'Tìm theo tên bệnh hoặc dấu hiệu',
            border: OutlineInputBorder(),
            isDense: true,
          ),
          onChanged: (v) => setState(() => _query = v.trim()),
        ),
        const SizedBox(height: 12),
        Wrap(spacing: 8, runSpacing: 8, children: [
          ChoiceChip(
            label: const Text('Tất cả'),
            selected: _group == null,
            onSelected: (_) => _selectGroup(null),
          ),
          for (final g in catalog.groups)
            ChoiceChip(label: Text(g.name), selected: _group == g.id, onSelected: (_) => _selectGroup(g.id)),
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
            speciesIds != null && speciesIds.isEmpty
                ? 'Nội dung bệnh cho nhóm "${sub?.name ?? group?.name}" đang được kỹ sư biên soạn. Bạn vẫn có thể gửi ảnh để được tư vấn trực tiếp.'
                : 'Không tìm thấy bệnh phù hợp.',
          )
        else
          for (final d in list) _DiseaseTile(d, catalog),
      ]),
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
        child: ListTile(
          contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
          title: Text(disease.name, style: const TextStyle(fontWeight: FontWeight.w600)),
          subtitle: Padding(
            padding: const EdgeInsets.only(top: 4),
            child: Text(
              '${disease.group} · ${disease.species.map(catalog.speciesName).join(', ')}',
              style: const TextStyle(color: AppColors.muted, fontSize: 12.5),
            ),
          ),
          trailing: const Icon(Icons.chevron_right),
          onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiseaseScreen(disease))),
        ),
      );
}
