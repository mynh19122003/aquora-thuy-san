import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../state/app_state.dart';
import '../theme.dart';
import 'widgets.dart';

/// Màn "Đặt hàng thành công", dựng từ đơn hàng máy chủ vừa trả về (mã đơn, giờ đặt, sản phẩm, phí giao, tổng).
class OrderDoneScreen extends StatelessWidget {
  const OrderDoneScreen(this.order, {super.key});

  final Map<String, dynamic> order;

  static String _time(String? iso) {
    final d = DateTime.tryParse(iso ?? '')?.toLocal();
    if (d == null) return '';
    String two(int n) => n.toString().padLeft(2, '0');
    return '${two(d.hour)}:${two(d.minute)} · ${two(d.day)}/${two(d.month)}/${d.year}';
  }

  @override
  Widget build(BuildContext context) {
    final items = (order['items'] as List?) ?? const [];
    final count = items.fold<int>(0, (sum, e) => sum + (((e as Map)['qty'] as num?)?.toInt() ?? 1));
    final subtotal = (order['subtotal'] as num?) ?? 0;
    final shipping = (order['shipping'] as num?) ?? 0;
    final total = (order['total'] as num?) ?? subtotal + shipping;
    final phone = '${order['phone'] ?? ''}';

    void home() {
      Navigator.of(context).popUntil((r) => r.isFirst);
      context.read<NavModel>().go(NavModel.home);
    }

    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) home();
      },
      child: Scaffold(
        appBar: AppBar(
          automaticallyImplyLeading: false,
          leading: IconButton(tooltip: 'Đóng', icon: const Icon(Icons.close), onPressed: home),
        ),
        body: PageList(children: [
          const SizedBox(height: 8),
          Column(children: [
            Container(
              width: 72,
              height: 72,
              decoration: const BoxDecoration(color: AppColors.okSoft, shape: BoxShape.circle),
              child: const Icon(Icons.check, size: 36, color: AppColors.ok),
            ),
            const SizedBox(height: 14),
            const Text('Đặt hàng thành công',
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, letterSpacing: -.3)),
            const SizedBox(height: 8),
            Text(
              phone.isEmpty
                  ? 'Nhân viên sẽ gọi điện để xác nhận đơn và thời gian giao hàng.'
                  : 'Nhân viên sẽ gọi số $phone để xác nhận đơn và thời gian giao hàng.',
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 14, color: AppColors.muted, height: 1.5),
            ),
          ]),
          const SizedBox(height: 18),
          SectionCard(
            padding: const EdgeInsets.all(18),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(children: [
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    const Text('Mã đơn', style: TextStyle(fontSize: 12, color: AppColors.muted)),
                    const SizedBox(height: 2),
                    SelectableText('${order['id'] ?? ''}',
                        style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
                  ]),
                ),
                const Flexible(child: StatusTag('Chờ xác nhận')),
              ]),
              const SizedBox(height: 18),
              _Step('Đã đặt hàng', _time(order['createdAt'] as String?), state: _StepState.done, last: false),
              const _Step('Nhân viên gọi xác nhận', 'Đơn được xử lý trong giờ làm việc',
                  state: _StepState.current, last: false),
              const _Step('Đang giao', '', state: _StepState.todo, last: false),
              const _Step('Đã nhận hàng', '', state: _StepState.todo, last: true),
            ]),
          ),
          SectionCard(
            padding: const EdgeInsets.all(18),
            child: Column(children: [
              _line('$count sản phẩm', vnd(subtotal)),
              const SizedBox(height: 10),
              _line('Giao hàng', shipping == 0 ? 'Miễn phí' : vnd(shipping)),
              const Padding(padding: EdgeInsets.symmetric(vertical: 12), child: Divider()),
              _line('Thanh toán khi nhận', vnd(total), bold: true),
            ]),
          ),
        ]),
        bottomNavigationBar: BottomActionBar(
          child: Row(children: [
            Expanded(
              child: OutlinedButton(
                onPressed: () => showDialog<void>(
                  context: context,
                  builder: (ctx) => AlertDialog(
                    title: const Text('Liên hệ'),
                    content: SelectableText('Cần hỗ trợ về đơn ${order['id'] ?? ''}'
                        '${hotlineOf(context).isEmpty ? ', bấm "Liên hệ chuyên gia" ở mục Tài khoản.' : ', gọi ${hotlineOf(context)}.'}'),
                    actions: [TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Đóng'))],
                  ),
                ),
                child: const Text('Liên hệ'),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(child: FilledButton(onPressed: home, child: const Text('Về trang chủ'))),
          ]),
        ),
      ),
    );
  }

  static Widget _line(String label, String value, {bool bold = false}) => Row(children: [
        Expanded(
          child: Text(label,
              style: TextStyle(
                  fontSize: 14,
                  fontWeight: bold ? FontWeight.w700 : FontWeight.w400,
                  color: bold ? null : AppColors.muted)),
        ),
        const SizedBox(width: 12),
        Flexible(
            child: Text(value,
                textAlign: TextAlign.end,
                style: TextStyle(fontSize: 16, fontWeight: bold ? FontWeight.w700 : FontWeight.w500))),
      ]);
}

enum _StepState { done, current, todo }

class _Step extends StatelessWidget {
  const _Step(this.title, this.subtitle, {required this.state, required this.last});

  final String title, subtitle;
  final _StepState state;
  final bool last;

  @override
  Widget build(BuildContext context) {
    final todo = state == _StepState.todo;
    return IntrinsicHeight(
      child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        SizedBox(
          width: 22,
          child: Column(children: [
            Container(
              width: 22,
              height: 22,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: state == _StepState.done ? AppColors.brand : Colors.transparent,
                border: state == _StepState.done
                    ? null
                    : Border.all(color: todo ? const Color(0xFFD6D3CC) : AppColors.brand, width: 2),
              ),
              child: switch (state) {
                _StepState.done => const Icon(Icons.check, size: 13, color: Colors.white),
                _StepState.current => Container(
                    width: 8,
                    height: 8,
                    decoration: const BoxDecoration(color: AppColors.brand, shape: BoxShape.circle)),
                _StepState.todo => null,
              },
            ),
            if (!last) Expanded(child: Container(width: 2, color: AppColors.line)),
          ]),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Padding(
            padding: EdgeInsets.only(bottom: last ? 0 : 16),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(title,
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: todo ? AppColors.muted : null)),
              if (subtitle.isNotEmpty) Text(subtitle, style: const TextStyle(fontSize: 12, color: AppColors.muted)),
            ]),
          ),
        ),
      ]),
    );
  }
}
