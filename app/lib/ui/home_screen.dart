import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../state/app_state.dart';
import '../state/case_updates.dart';
import '../theme.dart';
import 'account_screens.dart';
import 'cart_screen.dart';
import 'expert.dart';
import 'history_screen.dart';
import 'media.dart';
import 'nutrition_screen.dart';
import 'profile_screen.dart';
import 'voice.dart';
import 'widgets.dart';

/// Trang chủ: lối vào nhanh tới các tính năng, kết quả gần đây và sản phẩm hay dùng.
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  static String _greeting() {
    final h = DateTime.now().hour;
    if (h < 11) return 'Chào buổi sáng';
    if (h < 14) return 'Chào buổi trưa';
    if (h < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
  }

  @override
  Widget build(BuildContext context) {
    final profile = context.watch<ProfileModel>();
    final history = context.watch<HistoryModel>().entries;
    final catalog = context.watch<CatalogModel>().catalog!;
    final nav = context.read<NavModel>();
    final name = profile.name.trim();
    final shop = catalog.shopEnabled;
    // Màn thử riêng lẻ có thể không có CaseUpdatesModel.
    final news = context.watch<CaseUpdatesModel?>()?.count ?? 0;

    return Scaffold(
      body: SafeArea(
        child: PageList(children: [
          _Header(greeting: _greeting(), name: name, showCart: shop),
          const SizedBox(height: 16),
          if (news > 0) ...[
            _ExpertNews(count: news, onOpen: () => _push(context, const MyCasesScreen())),
            const SizedBox(height: 14),
          ],
          AutoGallery(
            images: catalog.galleries['home'] ?? const [],
          ),
          _DiagnoseCard(onCapture: () => nav.go(NavModel.diagnose), onVoice: nav.openDiagnoseByVoice),
          _NutritionCard(
            onCalc: () => _push(context, const NutritionScreen()),
            onAsk: () => _push(context, const NutritionScreen(initialTab: NutritionScreen.ask)),
          ),
          const SizedBox(height: 4),
          const _SectionHead('Tính năng'),
          _FeatureGrid(items: [
            _Feature('Chẩn đoán', Icons.center_focus_strong_outlined, () => nav.go(NavModel.diagnose)),
            _Feature('Nước ao', Icons.water_drop_outlined, () => nav.go(NavModel.water)),
            _Feature('Dinh dưỡng', Icons.restaurant_outlined, () => _push(context, const NutritionScreen())),
            _Feature('Thư viện bệnh', Icons.menu_book_outlined, () => nav.go(NavModel.library)),
            _Feature('Lịch sử', Icons.history, () => _push(context, const HistoryScreen())),
            _Feature('Ảnh của tôi', Icons.photo_library_outlined, () => _push(context, const MyCasesScreen()),
                badge: news),
            _Feature('Chuyên gia', Icons.support_agent, () => ContactExpertSheet.show(context)),
            // Cửa hàng, giỏ hàng chỉ hiện khi máy chủ bật (khách chưa đăng ký kinh doanh).
            if (shop) _Feature('Cửa hàng', Icons.storefront_outlined, () => nav.go(NavModel.shop)),
            if (shop) _Feature('Giỏ hàng', Icons.shopping_bag_outlined, () => _push(context, const CartScreen())),
          ]),
          const SizedBox(height: 8),
          _SectionHead('Gần đây',
              action: history.isEmpty ? null : 'Tất cả', onAction: () => _push(context, const HistoryScreen())),
          if (history.isEmpty)
            const SectionCard(
              child: Text('Chưa có lần chẩn đoán nào. Chụp ảnh tôm, cá bị bệnh hoặc nhập chỉ số nước ao để bắt đầu.',
                  style: TextStyle(color: AppColors.muted, height: 1.45)),
            )
          else
            for (final e in history.take(3)) HistoryTile(e),
          if (shop) ...[
            const SizedBox(height: 8),
            _SectionHead('Sản phẩm thường dùng', action: 'Cửa hàng', onAction: () => nav.go(NavModel.shop)),
            for (final p in catalog.products.take(3)) ProductTile(p),
          ],
        ]),
      ),
    );
  }

  static void _push(BuildContext context, Widget screen) =>
      Navigator.of(context).push(MaterialPageRoute(builder: (_) => screen));
}

class _Header extends StatelessWidget {
  const _Header({required this.greeting, required this.name, this.showCart = false});

  final String greeting, name;
  final bool showCart;

  @override
  Widget build(BuildContext context) {
    final initial = name.isEmpty ? 'A' : name.characters.first.toUpperCase();
    return Row(children: [
      Semantics(
        button: true,
        label: 'Tài khoản',
        child: InkWell(
          customBorder: const CircleBorder(),
          onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const ProfileScreen())),
          child: Container(
            width: 44,
            height: 44,
            alignment: Alignment.center,
            decoration: const BoxDecoration(color: AppColors.sand, shape: BoxShape.circle),
            child: Text(initial,
                style: const TextStyle(color: AppColors.accent, fontWeight: FontWeight.w700, fontSize: 16)),
          ),
        ),
      ),
      const SizedBox(width: 12),
      Expanded(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(greeting, style: const TextStyle(fontSize: 12, color: AppColors.muted)),
          Text(name.isEmpty ? 'Người nuôi' : name,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
        ]),
      ),
      if (showCart) const CartButton(),
    ]);
  }
}

class _DiagnoseCard extends StatelessWidget {
  const _DiagnoseCard({required this.onCapture, required this.onVoice});

  final VoidCallback onCapture, onVoice;

  @override
  Widget build(BuildContext context) => SectionCard(
        padding: const EdgeInsets.all(20),
        child: Row(children: [
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Eyebrow('Chẩn đoán bằng ảnh'),
              const Text('Tôm, cá có dấu hiệu lạ?',
                  style: TextStyle(fontSize: 19, fontWeight: FontWeight.w700, height: 1.3, letterSpacing: -.2)),
              const SizedBox(height: 6),
              const Text('AI trả kết quả ngay, kỹ thuật viên gọi lại để xác nhận',
                  style: TextStyle(fontSize: 13, color: AppColors.muted, height: 1.45)),
              const SizedBox(height: 16),
              Wrap(spacing: 8, runSpacing: 8, children: [
                FilledButton.icon(
                  onPressed: onCapture,
                  icon: Icon(
                    ImagePickerField.hasCamera ? Icons.photo_camera_outlined : Icons.photo_library_outlined,
                    size: 18,
                  ),
                  label: Text(ImagePickerField.hasCamera ? 'Chụp ảnh' : 'Chọn ảnh từ máy'),
                  style: FilledButton.styleFrom(
                    minimumSize: const Size(0, 40),
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    textStyle: const TextStyle(fontFamily: appFontFamily, fontSize: 13.5, fontWeight: FontWeight.w600),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  ),
                ),
                if (VoiceInputButton.supported)
                  OutlinedButton.icon(
                    onPressed: onVoice,
                    icon: const Icon(Icons.mic_none_rounded, size: 18),
                    label: const Text('Nói triệu chứng'),
                    style: OutlinedButton.styleFrom(
                      minimumSize: const Size(0, 40),
                      padding: const EdgeInsets.symmetric(horizontal: 14),
                      textStyle:
                          const TextStyle(fontFamily: appFontFamily, fontSize: 13.5, fontWeight: FontWeight.w600),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
              ]),
            ]),
          ),
          const SizedBox(width: 12),
          Container(
            width: 72,
            height: 72,
            decoration: BoxDecoration(color: AppColors.mist, borderRadius: BorderRadius.circular(AppShape.card)),
            child: const Icon(Icons.biotech_outlined, size: 34, color: AppColors.brand),
          ),
        ]),
      );
}

/// Lối vào nhanh phần Dinh dưỡng: tính lượng ăn hôm nay, hỏi AI.
class _NutritionCard extends StatelessWidget {
  const _NutritionCard({required this.onCalc, required this.onAsk});

  final VoidCallback onCalc, onAsk;

  @override
  Widget build(BuildContext context) => SectionCard(
        padding: const EdgeInsets.all(20),
        child: Row(children: [
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Eyebrow('Dinh dưỡng'),
              const Text('Hôm nay cho ăn bao nhiêu?',
                  style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700, height: 1.3)),
              const SizedBox(height: 6),
              const Text('Tính lượng thức ăn theo cỡ con, ghi nhật ký ao, hỏi AI về cách cho ăn',
                  style: TextStyle(fontSize: 13, color: AppColors.muted, height: 1.45)),
              const SizedBox(height: 14),
              Wrap(spacing: 8, runSpacing: 8, children: [
                FilledButton.tonalIcon(
                  onPressed: onCalc,
                  icon: const Icon(Icons.calculate_outlined, size: 18),
                  label: const Text('Tính lượng ăn'),
                  style: FilledButton.styleFrom(
                    minimumSize: const Size(0, 40),
                    padding: const EdgeInsets.symmetric(horizontal: 14),
                    textStyle: const TextStyle(fontFamily: appFontFamily, fontSize: 13.5, fontWeight: FontWeight.w600),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  ),
                ),
                OutlinedButton.icon(
                  onPressed: onAsk,
                  icon: const Icon(Icons.forum_outlined, size: 18),
                  label: const Text('Hỏi AI'),
                  style: OutlinedButton.styleFrom(
                    minimumSize: const Size(0, 40),
                    padding: const EdgeInsets.symmetric(horizontal: 14),
                    textStyle: const TextStyle(fontFamily: appFontFamily, fontSize: 13.5, fontWeight: FontWeight.w600),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  ),
                ),
              ]),
            ]),
          ),
          const SizedBox(width: 12),
          Container(
            width: 72,
            height: 72,
            decoration: BoxDecoration(color: AppColors.sand, borderRadius: BorderRadius.circular(AppShape.card)),
            child: const Icon(Icons.restaurant_outlined, size: 32, color: AppColors.accent),
          ),
        ]),
      );
}

class _SectionHead extends StatelessWidget {
  const _SectionHead(this.title, {this.action, this.onAction});

  final String title;
  final String? action;
  final VoidCallback? onAction;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(top: 6, bottom: 8),
        child: Row(crossAxisAlignment: CrossAxisAlignment.center, children: [
          Expanded(
            child: Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, letterSpacing: -.1)),
          ),
          if (action != null)
            TextButton(
              onPressed: onAction,
              style: TextButton.styleFrom(
                  minimumSize: const Size(44, 36), padding: const EdgeInsets.symmetric(horizontal: 8)),
              child: Text(action!, style: const TextStyle(fontSize: 13)),
            ),
        ]),
      );
}

class _Feature {
  const _Feature(this.label, this.icon, this.onTap, {this.badge = 0});

  final String label;
  final IconData icon;
  final VoidCallback onTap;

  /// Số tin mới hiện ở góc biểu tượng (0 = không hiện).
  final int badge;
}

/// Thẻ báo chuyên gia vừa trả lời (lời nhắn, kết quả xét nghiệm).
class _ExpertNews extends StatelessWidget {
  const _ExpertNews({required this.count, required this.onOpen});

  final int count;
  final VoidCallback onOpen;

  @override
  Widget build(BuildContext context) => Material(
        color: AppColors.okSoft,
        borderRadius: BorderRadius.circular(AppShape.card),
        child: InkWell(
          borderRadius: BorderRadius.circular(AppShape.card),
          onTap: onOpen,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(16, 14, 10, 14),
            child: Row(children: [
              const Icon(Icons.mark_chat_unread_outlined, color: AppColors.ok),
              const SizedBox(width: 12),
              Expanded(
                child: Text(
                  count == 1 ? 'Chuyên gia vừa trả lời ca của bạn' : 'Chuyên gia vừa trả lời $count ca của bạn',
                  style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.ok),
                ),
              ),
              TextButton(onPressed: onOpen, child: const Text('Xem')),
            ]),
          ),
        ),
      );
}

/// Lưới tính năng: 3 cột trên điện thoại, 6 cột khi màn rộng.
class _FeatureGrid extends StatelessWidget {
  const _FeatureGrid({required this.items});

  final List<_Feature> items;

  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, c) {
        final cols = c.maxWidth >= 560 ? 6 : 3;
        const gap = 10.0;
        final w = (c.maxWidth - gap * (cols - 1)) / cols;
        return Wrap(spacing: gap, runSpacing: gap, children: [
          for (final f in items)
            SizedBox(
              width: w,
              child: DecoratedBox(
                decoration:
                    BoxDecoration(borderRadius: BorderRadius.circular(AppShape.card), boxShadow: AppShape.shadow),
                child: Material(
                  color: AppColors.surface,
                  borderRadius: BorderRadius.circular(AppShape.card),
                  clipBehavior: Clip.antiAlias,
                  child: InkWell(
                    onTap: f.onTap,
                    child: Padding(
                      padding: const EdgeInsets.fromLTRB(6, 16, 6, 14),
                      child: Column(children: [
                        Container(
                          width: 44,
                          height: 44,
                          decoration: BoxDecoration(color: AppColors.mist, borderRadius: BorderRadius.circular(14)),
                          child: Badge(
                            isLabelVisible: f.badge > 0,
                            label: Text('${f.badge}'),
                            backgroundColor: AppColors.bad,
                            child: Icon(f.icon, size: 22, color: AppColors.brand),
                          ),
                        ),
                        const SizedBox(height: 10),
                        Text(f.label,
                            textAlign: TextAlign.center,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600)),
                      ]),
                    ),
                  ),
                ),
              ),
            ),
        ]);
      });
}
