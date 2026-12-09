import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../state/app_state.dart';
import '../theme.dart';
import 'chat_screen.dart';
import 'diagnose_screen.dart';
import 'home_screen.dart';
import 'library_screen.dart';
import 'profile_screen.dart';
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
  _Dest('Tài khoản', Icons.person_outline, Icons.person),
  _Dest('Cửa hàng', Icons.storefront_outlined, Icons.storefront),
];

/// Khung app: thanh điều hướng dưới trên điện thoại, thanh bên trái trên màn hình rộng (Windows, máy tính bảng).
class AppShell extends StatefulWidget {
  const AppShell({super.key});

  @override
  State<AppShell> createState() => _AppShellState();
}

class _AppShellState extends State<AppShell> {
  static const _pages = [
    HomeScreen(),
    WaterScreen(),
    DiagnoseScreen(),
    LibraryScreen(),
    ProfileScreen(inAccountTab: true),
    ShopScreen(),
  ];

  final _navigators = List.generate(_pages.length, (_) => GlobalKey<NavigatorState>());
  NavModel? _nav;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final nav = Provider.of<NavModel>(context);
    if (_nav == nav) return;
    _nav?.removeListener(_onNavigation);
    _nav = nav..addListener(_onNavigation);
  }

  void _onNavigation() {
    final nav = _nav!;
    if (nav.showRoot) _navigators[nav.index].currentState?.popUntil((route) => route.isFirst);
  }

  @override
  void dispose() {
    _nav?.removeListener(_onNavigation);
    super.dispose();
  }

  Widget _tab(int tab, {required bool active}) {
    final navigator = _navigators[tab];
    final page = _pages[tab];
    return TickerMode(
      enabled: active,
      child: ExcludeFocus(
        excluding: !active,
        child: NotificationListener<NavigationNotification>(
          // NavigatorPopHandler báo lại khả năng quay lui qua route gốc, chỉ theo tab hiện hành.
          onNotification: (_) => true,
          child: NavigatorPopHandler<Object?>(
            enabled: active,
            onPopWithResult: (result) {
              if (active) navigator.currentState?.maybePop(result);
            },
            child: Navigator(
              key: navigator,
              onGenerateRoute: (settings) => MaterialPageRoute<void>(
                settings: settings,
                builder: (_) => tab == NavModel.home || tab == NavModel.diagnose
                    ? page
                    : Scaffold(body: page, floatingActionButton: const AiChatButton()),
              ),
            ),
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final nav = _nav!;
    final catalog = context.watch<CatalogModel>();
    // Cửa hàng tắt (mặc định): bỏ tab cuối. Đang ở tab Cửa hàng thì về Trang chủ.
    final count = (catalog.catalog?.shopEnabled ?? false) ? _dests.length : _dests.length - 1;
    final index = nav.index < count ? nav.index : NavModel.home;

    void select(int tab) => nav.go(tab, showRoot: tab == index);

    Widget body;
    if (catalog.catalog != null) {
      // Không tải được bản mới: vẫn dùng dữ liệu đã lưu trên máy, báo nhẹ ở đầu màn hình.
      final showOffline = catalog.offline && catalog.error != null;
      body = Column(children: [
        if (showOffline) _OfflineBar(onRetry: catalog.load, loading: catalog.loading),
        Expanded(
          child: Builder(
            builder: (context) => MediaQuery.removePadding(
              context: context,
              removeTop: showOffline,
              child: IndexedStack(
                index: index,
                sizing: StackFit.expand,
                children: [for (var i = 0; i < count; i++) _tab(i, active: i == index)],
              ),
            ),
          ),
        ),
      ]);
    } else if (catalog.error != null && !catalog.loading) {
      body = ErrorRetry(message: catalog.error!, onRetry: catalog.load);
    } else {
      body = const Center(child: CircularProgressIndicator());
    }

    Widget icon(int i, {bool selected = false}) => Icon(selected ? _dests[i].selectedIcon : _dests[i].icon);

    return LayoutBuilder(builder: (context, constraints) {
      // Điện thoại nằm ngang dùng thanh dưới khi chiều cao không đủ cho thanh bên.
      final useRail = constraints.maxWidth >= Breakpoints.wide && constraints.maxHeight >= Breakpoints.railMinHeight;
      final extended = constraints.maxWidth >= 1200;
      return Scaffold(
        body: Row(children: [
          if (useRail) ...[
            NavigationRail(
              selectedIndex: index,
              onDestinationSelected: select,
              extended: extended,
              scrollable: true,
              labelType: extended ? NavigationRailLabelType.none : NavigationRailLabelType.all,
              backgroundColor: AppColors.surface,
              leading: Padding(
                padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
                child: extended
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
          ],
          Expanded(child: body),
        ]),
        bottomNavigationBar: useRail
            ? null
            : HNavigationBar(
                selectedIndex: index,
                onSelect: select,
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
