import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../state/app_state.dart';
import '../state/case_updates.dart';
import '../theme.dart';
import 'account_screens.dart';
import 'cart_screen.dart';
import 'chat_screen.dart';
import 'expert.dart';
import 'history_screen.dart';
import 'media.dart';
import 'nutrition_screen.dart';
import 'voice.dart';
import 'widgets.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  static void _open(BuildContext context, Widget screen) =>
      Navigator.of(context).push(MaterialPageRoute(builder: (_) => screen));

  @override
  Widget build(BuildContext context) {
    final history = context.watch<HistoryModel>().entries;
    final catalog = context.watch<CatalogModel>().catalog!;
    final nav = context.read<NavModel>();
    final news = context.watch<CaseUpdatesModel?>()?.count ?? 0;
    final cards = [
      PhotoFeatureCard(
        title: 'Chẩn đoán bệnh',
        description: 'Chụp ảnh tôm, cá để kiểm tra bệnh',
        asset: AppPhotos.hemorrhagicFish,
        semanticLabel: AppPhotos.hemorrhagicFishLabel,
        icon: Icons.center_focus_weak_outlined,
        onTap: () => nav.go(NavModel.diagnose),
      ),
      PhotoFeatureCard(
        title: 'Màu nước ao',
        description: 'Xem màu nước, nhận cách xử lý',
        asset: AppPhotos.pondWaterColors,
        semanticLabel: AppPhotos.pondWaterColorsLabel,
        icon: Icons.water_drop_outlined,
        onTap: () => nav.go(NavModel.water),
      ),
      PhotoFeatureCard(
        title: 'Hướng dẫn cho ăn',
        description: 'Giờ ăn, số cữ theo giai đoạn',
        asset: AppPhotos.scatteringFeed,
        semanticLabel: AppPhotos.scatteringFeedLabel,
        icon: Icons.menu_book_outlined,
        onTap: () => _open(context, const NutritionScreen(initialTab: NutritionScreen.guides)),
      ),
      PhotoFeatureCard(
        title: 'Tính lượng ăn',
        description: 'Biết mỗi ngày cần bao nhiêu kg',
        asset: AppPhotos.weighingFeed,
        semanticLabel: AppPhotos.weighingFeedLabel,
        icon: Icons.calculate_outlined,
        onTap: () => _open(context, const NutritionScreen()),
      ),
    ];
    return Scaffold(
      bottomNavigationBar: const SafeArea(
        top: false,
        child: Padding(
          padding: EdgeInsetsDirectional.fromSTEB(16, 8, 16, 8),
          child: Align(alignment: AlignmentDirectional.centerEnd, heightFactor: 1, child: AiChatButton()),
        ),
      ),
      body: SafeArea(
        bottom: false,
        child: PageList(maxWidth: 1080, padding: EdgeInsets.zero, children: [
          LayoutBuilder(builder: (context, space) {
            final wide = space.maxWidth >= Breakpoints.wide;
            final viewport = MediaQuery.sizeOf(context);
            final hasLargeRail = viewport.width >= 1200 && viewport.height >= Breakpoints.railMinHeight;
            return Column(children: [
              WaveHero(
                asset: AppPhotos.pond,
                semanticLabel: AppPhotos.pondLabel,
                height: wide ? 260 : 250,
                edgeToEdge: true,
                alignment: const Alignment(0, .20),
                child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  if (hasLargeRail)
                    const Expanded(
                        child: Padding(
                      padding: EdgeInsets.symmetric(vertical: 10),
                      child: Text('Chẩn đoán bệnh & tư vấn cho ăn', style: AppType.cardTitle),
                    ))
                  else
                    const Expanded(child: BrandBar(large: true, subtitle: 'Chẩn đoán bệnh & tư vấn cho ăn')),
                  IconButton.filledTonal(
                    tooltip: 'Tài khoản',
                    icon: const Icon(Icons.person_outline),
                    onPressed: () => nav.go(NavModel.account),
                  ),
                  if (catalog.shopEnabled) const CartButton(),
                ]),
              ),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 14),
                child: Column(children: [
                  for (var start = 0; start < cards.length; start += wide ? 4 : 2) ...[
                    if (start > 0) const SizedBox(height: AppSpace.gap),
                    IntrinsicHeight(
                        child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                      for (var i = start; i < start + (wide ? 4 : 2); i++) ...[
                        if (i > start) const SizedBox(width: AppSpace.gap),
                        Expanded(child: cards[i]),
                      ],
                    ])),
                  ],
                ]),
              ),
            ]);
          }),
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              if (news > 0)
                SectionCard(
                    tint: true,
                    padding: EdgeInsets.zero,
                    child: ListRowH(
                      title: 'Chuyên gia đã trả lời',
                      subtitle: 'Bạn có $news ca có tin mới',
                      icon: Icons.mark_chat_unread_outlined,
                      onTap: () => _open(context, const MyCasesScreen()),
                    )),
              AutoGallery(images: catalog.galleries['home'] ?? const []),
              SectionCard(
                  padding: EdgeInsets.zero,
                  child: Column(children: [
                    if (VoiceInputButton.supported)
                      ListRowH(title: 'Nói triệu chứng', icon: Icons.mic_none, onTap: nav.openDiagnoseByVoice),
                    ListRowH(
                        title: 'Ảnh của tôi',
                        icon: Icons.photo_library_outlined,
                        onTap: () => _open(context, const MyCasesScreen())),
                    const Divider(),
                    ListRowH(
                        title: 'Chuyên gia', icon: Icons.support_agent, onTap: () => ContactExpertSheet.show(context)),
                    const Divider(),
                    ListRowH(title: 'Lịch sử', icon: Icons.history, onTap: () => _open(context, const HistoryScreen())),
                    const Divider(),
                    ListRowH(
                        title: 'Hỏi AI',
                        icon: Icons.forum_outlined,
                        onTap: () => _open(context, const NutritionScreen(initialTab: NutritionScreen.ask))),
                    if (catalog.shopEnabled) ...[
                      const Divider(),
                      ListRowH(
                          title: 'Giỏ hàng',
                          icon: Icons.shopping_bag_outlined,
                          onTap: () => _open(context, const CartScreen())),
                    ],
                  ])),
              const SectionTitle('Gần đây'),
              if (history.isEmpty)
                const SectionCard(child: Text('Chưa có kết quả. Gửi ảnh hoặc đo nước ao để bắt đầu.'))
              else
                for (final entry in history.take(3)) HistoryTile(entry),
              if (catalog.shopEnabled) ...[
                const SectionTitle('Sản phẩm thường dùng'),
                for (final product in catalog.products.take(3)) ProductTile(product),
              ],
            ]),
          ),
        ]),
      ),
    );
  }
}
