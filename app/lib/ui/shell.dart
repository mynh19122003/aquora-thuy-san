import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../config.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'cart_screen.dart';
import 'diagnose_screen.dart';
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
  _Dest('Chẩn đoán', Icons.center_focus_weak_outlined, Icons.center_focus_strong),
  _Dest('Nước ao', Icons.water_drop_outlined, Icons.water_drop),
  _Dest('Thư viện', Icons.menu_book_outlined, Icons.menu_book),
  _Dest('Cửa hàng', Icons.storefront_outlined, Icons.storefront),
  _Dest('Giỏ hàng', Icons.shopping_bag_outlined, Icons.shopping_bag),
];

/// Khung app: thanh điều hướng dưới trên điện thoại, thanh bên trái trên màn hình rộng (Windows, máy tính bảng).
class AppShell extends StatelessWidget {
  const AppShell({super.key});

  static const _pages = [DiagnoseScreen(), WaterScreen(), LibraryScreen(), ShopScreen(), CartScreen()];

  @override
  Widget build(BuildContext context) {
    final nav = context.watch<NavModel>();
    final catalog = context.watch<CatalogModel>();
    final cartCount = context.select<CartModel, int>((c) => c.count);

    final Widget body;
    if (catalog.catalog != null) {
      body = IndexedStack(index: nav.index, children: _pages);
    } else if (catalog.error != null && !catalog.loading) {
      body = ErrorRetry(message: catalog.error!, onRetry: catalog.load);
    } else {
      body = const Center(child: CircularProgressIndicator());
    }

    Widget icon(int i, {bool selected = false}) {
      final ic = Icon(selected ? _dests[i].selectedIcon : _dests[i].icon);
      if (i != NavModel.cart) return ic;
      return Badge(isLabelVisible: cartCount > 0, label: Text('$cartCount'), child: ic);
    }

    return LayoutBuilder(builder: (context, constraints) {
      if (constraints.maxWidth >= 840) {
        return Scaffold(
          body: Row(children: [
            NavigationRail(
              selectedIndex: nav.index,
              onDestinationSelected: nav.go,
              labelType: NavigationRailLabelType.all,
              backgroundColor: AppColors.surface,
              leading: const Padding(
                padding: EdgeInsets.symmetric(vertical: 16),
                child: Text(appName,
                    style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18, color: AppColors.brand, letterSpacing: .5)),
              ),
              destinations: [
                for (var i = 0; i < _dests.length; i++)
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
        bottomNavigationBar: NavigationBar(
          selectedIndex: nav.index,
          onDestinationSelected: nav.go,
          backgroundColor: AppColors.surface,
          destinations: [
            for (var i = 0; i < _dests.length; i++)
              NavigationDestination(icon: icon(i), selectedIcon: icon(i, selected: true), label: _dests[i].label),
          ],
        ),
      );
    });
  }
}
