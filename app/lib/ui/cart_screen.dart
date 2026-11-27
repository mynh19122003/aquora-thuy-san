import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'order_done_screen.dart';
import 'widgets.dart';

class CartScreen extends StatefulWidget {
  const CartScreen({super.key});

  @override
  State<CartScreen> createState() => _CartScreenState();
}

class _CartScreenState extends State<CartScreen> {
  final _form = GlobalKey<FormState>();
  late final _name = TextEditingController(text: context.read<ProfileModel>().name);
  late final _phone = TextEditingController(text: context.read<ProfileModel>().phone);
  late final _address = TextEditingController(text: context.read<ProfileModel>().address);
  final _note = TextEditingController();
  bool _sending = false;

  @override
  void dispose() {
    for (final c in [_name, _phone, _address, _note]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _order() async {
    if (!_form.currentState!.validate()) return;
    final cart = context.read<CartModel>();
    final phone = normalizePhone(_phone.text);
    context.read<ProfileModel>().save(name: _name.text, phone: phone, address: _address.text);
    setState(() => _sending = true);
    try {
      final order = await context.read<ApiClient>().placeOrder(
            name: _name.text.trim(),
            phone: phone,
            address: _address.text.trim(),
            note: _note.text.trim(),
            items: Map.of(cart.items),
          );
      if (!mounted) return;
      cart.clear();
      _note.clear();
      Navigator.of(context).pushReplacement(MaterialPageRoute(builder: (_) => OrderDoneScreen(order)));
    } on ApiException catch (e) {
      if (mounted) showSnack(context, e.message);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog!;
    final cart = context.watch<CartModel>();
    // Màn giỏ hàng được tạo từ lúc mở app; điền thông tin vừa nhập ở màn chẩn đoán nếu ô còn trống.
    final profile = context.watch<ProfileModel>();
    for (final (c, v) in [(_name, profile.name), (_phone, profile.phone), (_address, profile.address)]) {
      if (c.text.isEmpty && v.isNotEmpty) c.text = v;
    }
    final lines = [
      for (final e in cart.items.entries)
        if (catalog.productById[e.key] case final p?) (product: p, qty: e.value),
    ];
    final subtotal = lines.fold<int>(0, (s, l) => s + l.product.price * l.qty);
    final shipping = subtotal >= CartModel.freeShipFrom ? 0 : CartModel.shippingFee;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Giỏ hàng'),
        actions: [
          if (lines.isNotEmpty) TextButton(onPressed: cart.clear, child: const Text('Xoá hết')),
        ],
      ),
      body: lines.isEmpty
          ? Center(
              child: Column(mainAxisSize: MainAxisSize.min, children: [
                const Icon(Icons.shopping_bag_outlined, size: 44, color: AppColors.muted),
                const SizedBox(height: 12),
                const Text('Giỏ hàng đang trống'),
                const SizedBox(height: 16),
                FilledButton(
                  onPressed: () {
                    Navigator.of(context).popUntil((r) => r.isFirst);
                    context.read<NavModel>().go(NavModel.shop);
                  },
                  child: const Text('Xem sản phẩm'),
                ),
              ]),
            )
          : Form(
              key: _form,
              child: PageList(children: [
                for (final l in lines)
                  SectionCard(
                    padding: const EdgeInsets.all(12),
                    child: Row(children: [
                      Expanded(
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(catalog.brand, style: const TextStyle(fontSize: 11.5, color: AppColors.accent)),
                          Text(l.product.name, style: const TextStyle(fontWeight: FontWeight.w600)),
                          Text('${l.product.unit} · ${vnd(l.product.price)}',
                              style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
                        ]),
                      ),
                      QtyStepper(qty: l.qty, onChanged: (q) => cart.setQty(l.product.id, q)),
                    ]),
                  ),
                SectionCard(
                  child: Column(children: [
                    _row('Tạm tính', vnd(subtotal)),
                    _row('Phí giao hàng', shipping == 0 ? 'Miễn phí' : vnd(shipping)),
                    if (shipping > 0)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 6),
                        child: Align(
                          alignment: Alignment.centerLeft,
                          child: Text('Miễn phí giao hàng cho đơn từ ${vnd(CartModel.freeShipFrom)}',
                              style: const TextStyle(fontSize: 12, color: AppColors.muted)),
                        ),
                      ),
                    const Divider(color: AppColors.line),
                    _row('Tổng cộng', vnd(subtotal + shipping), bold: true),
                  ]),
                ),
                SectionCard(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    const SectionTitle('Thông tin giao hàng'),
                    TextFormField(
                      controller: _name,
                      textCapitalization: TextCapitalization.words,
                      decoration: const InputDecoration(labelText: 'Họ tên *'),
                      validator: (v) => (v ?? '').trim().isEmpty ? 'Vui lòng nhập họ tên' : null,
                    ),
                    const SizedBox(height: 12),
                    TextFormField(
                      controller: _phone,
                      keyboardType: TextInputType.phone,
                      decoration: const InputDecoration(labelText: 'Số điện thoại *'),
                      validator: validatePhone,
                    ),
                    const SizedBox(height: 12),
                    TextFormField(
                      controller: _address,
                      minLines: 2,
                      maxLines: 3,
                      decoration: const InputDecoration(labelText: 'Địa chỉ giao hàng *'),
                      validator: (v) => (v ?? '').trim().length < 6 ? 'Vui lòng nhập địa chỉ' : null,
                    ),
                    const SizedBox(height: 12),
                    TextFormField(
                      controller: _note,
                      decoration: const InputDecoration(labelText: 'Ghi chú'),
                    ),
                  ]),
                ),
                const Notice('Thanh toán khi nhận hàng. Nhân viên sẽ gọi xác nhận trước khi giao.'),
                FilledButton(
                  onPressed: _sending ? null : _order,
                  style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(50)),
                  child: Text(_sending ? 'Đang gửi…' : 'Đặt hàng · ${vnd(subtotal + shipping)}'),
                ),
                const SizedBox(height: 8),
                if (hotlineOf(context).isNotEmpty)
                  Center(
                    child: Text('Cần tư vấn: ${hotlineOf(context)}',
                        style: const TextStyle(color: AppColors.muted, fontSize: 12.5)),
                  ),
              ]),
            ),
    );
  }

  Widget _row(String label, String value, {bool bold = false}) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Row(children: [
          Expanded(child: Text(label, style: TextStyle(fontWeight: bold ? FontWeight.w700 : FontWeight.normal))),
          const SizedBox(width: 12),
          // Không bọc Flexible: số tiền giữ độ rộng tự nhiên và nằm sát lề phải, nhãn bên trái tự co lại khi hẹp.
          Text(value,
              style: TextStyle(
                  fontWeight: bold ? FontWeight.w700 : FontWeight.w500, color: bold ? AppColors.brand : null)),
        ]),
      );
}

/// Biểu tượng túi hàng kèm số lượng; mở màn Giỏ hàng.
class CartButton extends StatelessWidget {
  const CartButton({super.key});

  @override
  Widget build(BuildContext context) {
    final count = context.select<CartModel, int>((c) => c.count);
    return IconButton(
      tooltip: 'Giỏ hàng',
      onPressed: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const CartScreen())),
      icon: Badge(
        isLabelVisible: count > 0,
        label: Text('$count'),
        child: const Icon(Icons.shopping_bag_outlined),
      ),
    );
  }
}
