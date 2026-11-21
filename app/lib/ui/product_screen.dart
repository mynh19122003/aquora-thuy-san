import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/models.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'cart_screen.dart';
import 'disease_screen.dart';
import 'widgets.dart';

/// Chi tiết một sản phẩm: giá, liều dùng, công dụng, bệnh dùng trong phác đồ, sản phẩm mua kèm.
/// Chỉ hiện thông tin có trong danh mục sản phẩm của máy chủ, không tự thêm số đăng ký hay thời gian ngưng thuốc.
class ProductScreen extends StatefulWidget {
  const ProductScreen(this.product, {super.key});

  final Product product;

  @override
  State<ProductScreen> createState() => _ProductScreenState();
}

class _ProductScreenState extends State<ProductScreen> {
  int _qty = 1;

  @override
  Widget build(BuildContext context) {
    final p = widget.product;
    final catalog = context.watch<CatalogModel>().catalog;
    final brand = catalog?.brand ?? '';
    final diseases = [
      if (catalog != null)
        for (final d in catalog.diseases)
          if (d.productIds.contains(p.id)) d,
    ];
    final alsoBuy = [
      if (catalog != null)
        for (final o in catalog.products)
          if (o.id != p.id && o.category == p.category) o,
    ].take(2).toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Chi tiết sản phẩm'), actions: const [CartButton()]),
      body: PageList(children: [
        SectionCard(
          padding: const EdgeInsets.all(20),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Eyebrow(brand.isEmpty ? p.category : '$brand · ${p.category}'),
            Text(p.name, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, height: 1.25, letterSpacing: -.3)),
            const SizedBox(height: 10),
            Wrap(crossAxisAlignment: WrapCrossAlignment.end, spacing: 8, children: [
              Text(vnd(p.price), style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w700)),
              Text('/ ${p.unit}', style: const TextStyle(fontSize: 13, color: AppColors.muted)),
            ]),
          ]),
        ),
        IntrinsicHeight(
          child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Expanded(child: _Fact('Liều dùng', p.dose.isEmpty ? 'Theo hướng dẫn' : p.dose)),
            const SizedBox(width: 10),
            Expanded(child: _Fact('Quy cách', p.unit)),
          ]),
        ),
        const SizedBox(height: 14),
        if (p.description.isNotEmpty)
          SectionCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const SectionTitle('Công dụng'),
              Text(p.description, style: const TextStyle(fontSize: 14.5, height: 1.55)),
            ]),
          ),
        if (diseases.isNotEmpty)
          SectionCard(
            padding: EdgeInsets.zero,
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Padding(padding: EdgeInsets.fromLTRB(18, 18, 18, 4), child: SectionTitle('Dùng trong phác đồ')),
              for (final d in diseases)
                ListTile(
                  contentPadding: const EdgeInsets.symmetric(horizontal: 18),
                  title: Text(d.name, style: const TextStyle(fontWeight: FontWeight.w600)),
                  trailing: const Icon(Icons.chevron_right),
                  onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => DiseaseScreen(d))),
                ),
              const SizedBox(height: 8),
            ]),
          ),
        const Notice('Liều dùng có thể thay đổi theo tình trạng ao. Hỏi kỹ thuật viên trước khi dùng.',
            tone: NoticeTone.warn),
        if (alsoBuy.isNotEmpty) ...[
          const Padding(padding: EdgeInsets.only(top: 4), child: SectionTitle('Thường mua kèm')),
          for (final o in alsoBuy) ProductTile(o),
        ],
      ]),
      bottomNavigationBar: BottomActionBar(
        child: Row(children: [
          QtyStepper(qty: _qty, onChanged: (q) => setState(() => _qty = q.clamp(1, 999))),
          const SizedBox(width: 12),
          Expanded(
            child: FilledButton(
              onPressed: () {
                context.read<CartModel>().add(p.id, _qty);
                showSnack(context, 'Đã thêm $_qty × ${p.name} vào giỏ');
              },
              child: Text('Thêm vào giỏ · ${vnd(p.price * _qty)}', maxLines: 1, overflow: TextOverflow.ellipsis),
            ),
          ),
        ]),
      ),
    );
  }
}

class _Fact extends StatelessWidget {
  const _Fact(this.label, this.value);

  final String label, value;

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(color: AppColors.mist, borderRadius: BorderRadius.circular(16)),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(label, style: const TextStyle(fontSize: 12, color: AppColors.muted)),
          const SizedBox(height: 4),
          Text(value, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600, height: 1.4)),
        ]),
      );
}
