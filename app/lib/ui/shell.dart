import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../state/app_state.dart';
import '../theme.dart';
import 'chat_screen.dart';
import 'diagnose_screen.dart';
import 'home_screen.dart';
import 'library_screen.dart';
import 'shop_screen.dart';
import 'water_screen.dart';
import 'widgets.dart';

class _Dest {
  const _Dest(this.label, this.icon, this.selectedIcon);

  final String label;
  final IconData icon, selectedIcon;
}

const _dests = [
  _Dest('Trang chủ', Icons.home_outlined, Icons.home),
  _Dest('Nước ao', Icons.water_drop_outlined, Icons.water_drop),
  _Dest('Chẩn đoán', Icons.center_focus_weak_outlined, Icons.center_focus_strong),
  _Dest('Thư viện', Icons.menu_book_outlined, Icons.menu_book),
  _Dest('Cửa hàng', Icons.storefront_outlined, Icons.storefront),
];

/// Khung app: thanh điều hướng dưới trên điện thoại, thanh bên trái trên màn hình rộng (Windows, máy tính bảng).
class AppShell extends StatelessWidget {
  const AppShell({super.key});

  static const _pages = [HomeScreen(), WaterScreen(), DiagnoseScreen(), LibraryScreen(), ShopScreen()];

  @override
  Widget build(BuildContext context) {
    final nav = context.watch<NavModel>();
    final catalog = context.watch<CatalogModel>();
    // Cửa hàng tắt (mặc định): bỏ tab cuối. Đang ở tab Cửa hàng thì về Trang chủ.
    final count = (catalog.catalog?.shopEnabled ?? false) ? _dests.length : _dests.length - 1;
    final index = nav.index < count ? nav.index : NavModel.home;

    Widget body;
    if (catalog.catalog != null) {
      body = IndexedStack(index: index, children: _pages.sublist(0, count));
      // Không tải được bản mới: vẫn dùng dữ liệu đã lưu trên máy, báo nhẹ ở đầu màn hình.
      if (catalog.offline && catalog.error != null) {
        body = Column(children: [
          _OfflineBar(onRetry: catalog.load, loading: catalog.loading),
          // Dải báo đã chừa chỗ thanh trạng thái; nội dung bên dưới không chừa lần nữa (tránh khoảng trống thừa).
          Expanded(child: MediaQuery.removePadding(context: context, removeTop: true, child: body)),
        ]);
      }
    } else if (catalog.error != null && !catalog.loading) {
      body = ErrorRetry(message: catalog.error!, onRetry: catalog.load);
    } else {
      body = const Center(child: CircularProgressIndicator());
    }

    Widget icon(int i, {bool selected = false}) => Icon(selected ? _dests[i].selectedIcon : _dests[i].icon);

    final chat = catalog.catalog != null && index != NavModel.diagnose ? const AiChatButton() : null;
    return LayoutBuilder(builder: (context, constraints) {
      // Thanh bên cần đủ chiều cao cho 5 mục: điện thoại nằm ngang (cao ~390px) rộng đủ nhưng không đủ cao,
      // nên vẫn dùng thanh điều hướng dưới.
      if (constraints.maxWidth >= Breakpoints.wide && constraints.maxHeight >= Breakpoints.railMinHeight) {
        return Scaffold(
          floatingActionButton: chat,
          body: Row(children: [
            NavigationRail(
              selectedIndex: index,
              onDestinationSelected: nav.go,
              extended: constraints.maxWidth >= 1200,
              labelType: constraints.maxWidth >= 1200 ? NavigationRailLabelType.none : NavigationRailLabelType.all,
              backgroundColor: AppColors.surface,
              leading: Padding(
                padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
                child: constraints.maxWidth >= 1200
                    ? const BrandBar()
                    : Image.asset(
                        'assets/brand/logo.png',
                        width: 38,
                        height: 38,
                        semanticLabel: 'Biểu trưng Tôm Cá Khoẻ',
                      ),
              ),
              destinations: [
                for (var i = 0; i < count; i++)
                  NavigationRailDestination(
                      icon: icon(i), selectedIcon: icon(i, selected: true), label: Text(_dests[i].label)),
              ],
            ),
            const VerticalDivider(width: 1, color: AppColors.line),
            Expanded(child: body),
          ]),
        );
      }
      return Scaffold(
        body: body,
        floatingActionButton: chat,
        bottomNavigationBar: HNavigationBar(
          selectedIndex: index,
          onSelect: nav.go,
          destinations: [
            for (var i = 0; i < count; i++)
              NavigationDestination(icon: icon(i), selectedIcon: icon(i, selected: true), label: _dests[i].label),
          ],
        ),
      );
    });
  }
}

class _OfflineBar extends StatelessWidget {
  const _OfflineBar({required this.onRetry, required this.loading});

  final VoidCallback onRetry;
  final bool loading;

  @override
  Widget build(BuildContext context) => Material(
        color: AppColors.brandWash,
        child: SafeArea(
          bottom: false,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(16, 4, 8, 4),
            child: Row(children: [
              const Icon(Icons.cloud_off_outlined, size: 18, color: AppColors.warn),
              const SizedBox(width: 10),
              const Expanded(
                child: Text('Chưa kết nối được máy chủ, đang dùng dữ liệu đã lưu trên máy.', style: AppType.body),
              ),
              TextButton(onPressed: loading ? null : onRetry, child: Text(loading ? 'Đang thử…' : 'Thử lại')),
            ]),
          ),
        ),
      );
}
