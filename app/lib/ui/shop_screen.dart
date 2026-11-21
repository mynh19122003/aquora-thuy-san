import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../state/app_state.dart';
import '../theme.dart';
import 'cart_screen.dart';
import 'widgets.dart';

class ShopScreen extends StatefulWidget {
  const ShopScreen({super.key});

  @override
  State<ShopScreen> createState() => _ShopScreenState();
}

class _ShopScreenState extends State<ShopScreen> {
  String? _group;
  String? _category;
  String _query = '';

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog!;
    final categories = {for (final p in catalog.products) p.category}.toList();
    final group = catalog.groups.where((g) => g.id == _group).firstOrNull;
    final groupProducts = group == null ? null : catalog.productIdsFor(group.species);

    final q = _query.toLowerCase();
    final list = catalog.products
        .where((p) => groupProducts == null || groupProducts.contains(p.id))
        .where((p) => _category == null || p.category == _category)
        .where((p) => q.isEmpty || '${p.name} ${p.category} ${p.description}'.toLowerCase().contains(q))
        .toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Cửa hàng'), actions: const [CartButton()]),
      body: PageList(children: [
        Text('Sản phẩm thương hiệu ${catalog.brand}', style: const TextStyle(color: AppColors.muted)),
        const SizedBox(height: 12),
        TextField(
          decoration: const InputDecoration(
            prefixIcon: Icon(Icons.search),
            hintText: 'Tìm sản phẩm',
            isDense: true,
          ),
          onChanged: (v) => setState(() => _query = v.trim()),
        ),
        const SizedBox(height: 12),
        Wrap(spacing: 8, runSpacing: 8, children: [
          ChoiceChip(
              label: const Text('Mọi loài'),
              selected: _group == null,
              onSelected: (_) => setState(() => _group = null)),
          for (final g in catalog.groups)
            if (g.species.isNotEmpty)
              ChoiceChip(
                  label: Text(g.name), selected: _group == g.id, onSelected: (_) => setState(() => _group = g.id)),
        ]),
        const SizedBox(height: 8),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(children: [
            for (final c in categories)
              Padding(
                padding: const EdgeInsets.only(right: 8),
                child: FilterChip(
                  label: Text(c),
                  selected: _category == c,
                  onSelected: (on) => setState(() => _category = on ? c : null),
                ),
              ),
          ]),
        ),
        const SizedBox(height: 16),
        if (list.isEmpty)
          const Notice('Không có sản phẩm phù hợp.')
        else
          for (final p in list) ProductTile(p, showDescription: true),
      ]),
    );
  }
}
