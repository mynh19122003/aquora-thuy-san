import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../config.dart';
import '../data/api_client.dart';
import '../state/app_state.dart';
import '../state/case_updates.dart';
import '../theme.dart';
import 'account_screens.dart';
import 'cart_screen.dart';
import 'expert.dart';
import 'history_screen.dart';
import 'reminders_screen.dart';
import 'widgets.dart';

/// Tài khoản: thông tin liên hệ lưu trên máy, lối tắt tới lịch sử, giỏ hàng và cài đặt hiển thị.
class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key, this.inAccountTab = false});

  final bool inAccountTab;

  Future<void> _edit(BuildContext context) async {
    final profile = context.read<ProfileModel>();
    final result = await showDialog<({String name, String phone, String address, String region})>(
      context: context,
      builder: (_) => _EditProfileDialog(
          name: profile.name, phone: profile.phone, address: profile.address, region: profile.region),
    );
    if (result != null) {
      profile.save(
          name: result.name, phone: normalizePhone(result.phone), address: result.address, region: result.region);
    }
  }

  @override
  Widget build(BuildContext context) {
    final profile = context.watch<ProfileModel>();
    final historyCount = context.select<HistoryModel, int>((h) => h.entries.length);
    final cartCount = context.select<CartModel, int>((c) => c.count);
    final settings = context.watch<SettingsModel>();
    final auth = context.watch<AuthModel>();
    final catalog = context.watch<CatalogModel>().catalog;
    final shop = catalog?.shopEnabled ?? false;
    final hotline = catalog?.contact.hotline ?? '';
    final name = profile.name.trim().isNotEmpty ? profile.name.trim() : (auth.user?.name ?? '').trim();
    final phone = profile.phone.isNotEmpty ? profile.phone : auth.user?.phone ?? '';
    final contact = [if (phone.isNotEmpty) phone, if (profile.region.isNotEmpty) profile.region].join(' · ');

    return Scaffold(
      body: SafeArea(
          child: PageList(children: [
        const BrandBar(),
        ScreenHeader(
          'Tài khoản',
          showBack: true,
          onBack: inAccountTab ? () => context.read<NavModel>().go(NavModel.home) : null,
        ),
        SectionCard(
            tint: true,
            child: Row(children: [
              Container(
                width: 60,
                height: 60,
                alignment: Alignment.center,
                decoration: const BoxDecoration(color: AppColors.brandSoft, shape: BoxShape.circle),
                child: Text(name.isEmpty ? 'A' : name.characters.first.toUpperCase(),
                    style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppColors.accent)),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(name.isEmpty ? 'Chưa nhập tên' : name, style: AppType.cardTitle),
                  const SizedBox(height: 2),
                  Text(contact.isEmpty ? 'Chưa có số điện thoại' : contact, style: AppType.caption),
                ]),
              ),
              const SizedBox(width: 8),
              SoftButton(onPressed: () => _edit(context), child: const Text('Sửa')),
            ])),
        if (auth.user?.mustChangePassword ?? false)
          Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: FilledButton.icon(
              onPressed: () => Navigator.of(context, rootNavigator: true)
                  .push(MaterialPageRoute(builder: (_) => const ChangePasswordScreen(forced: true))),
              icon: const Icon(Icons.key_outlined, size: 18),
              label: const Text('Đặt mật khẩu mới (đang dùng mật khẩu tạm)'),
            ),
          ),
        // Tài khoản: để lưu và xem lại ảnh đã gửi cùng kết quả xét nghiệm.
        SectionCard(
          padding: EdgeInsets.zero,
          child: auth.loggedIn
              ? Column(children: [
                  const _SyncRow(),
                  const Divider(),
                  SwitchListTile(
                    title: const Text('Trí nhớ cá nhân của AI'),
                    subtitle: const Text('Dùng ao, ca chẩn đoán và các lượt chat gần đây khi trả lời'),
                    value: auth.user!.chatMemory,
                    onChanged: auth.savingChatMemory || auth.user!.mustChangePassword
                        ? null
                        : (value) async {
                            try {
                              await auth.setChatMemory(value);
                            } on ApiException catch (e) {
                              if (context.mounted) showSnack(context, e.message);
                            }
                          },
                  ),
                  const Divider(),
                  _NavRow(
                    icon: Icons.photo_library_outlined,
                    title: 'Ảnh của tôi',
                    subtitle: switch (context.watch<CaseUpdatesModel?>()?.count ?? 0) {
                      0 => 'Ảnh đã gửi và kết quả xét nghiệm',
                      final n => '$n ca có tin mới từ chuyên gia',
                    },
                    onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const MyCasesScreen())),
                  ),
                  const Divider(),
                  _NavRow(
                    icon: Icons.key_outlined,
                    title: 'Đổi mật khẩu',
                    onTap: () => Navigator.of(context, rootNavigator: true)
                        .push(MaterialPageRoute(builder: (_) => const ChangePasswordScreen())),
                  ),
                  const Divider(),
                  _NavRow(
                    icon: Icons.logout,
                    title: 'Đăng xuất',
                    subtitle: 'Tài khoản ${auth.user!.phone}',
                    trailing: const SizedBox.shrink(),
                    onTap: () async {
                      final ok = await showDialog<bool>(
                        context: context,
                        builder: (ctx) => AlertDialog(
                          title: const Text('Đăng xuất?'),
                          content: const Text('Ảnh đã gửi vẫn được lưu trong tài khoản, đăng nhập lại để xem.'),
                          actions: [
                            TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Huỷ')),
                            TextButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Đăng xuất')),
                          ],
                        ),
                      );
                      if (ok == true) await auth.logout();
                    },
                  ),
                  const Divider(),
                  _NavRow(
                    icon: Icons.delete_outline,
                    title: 'Xoá tài khoản',
                    subtitle: 'Xoá tài khoản cùng các ca và ảnh đã gửi',
                    trailing: const SizedBox.shrink(),
                    onTap: () async {
                      final deleted = await DeleteAccountDialog.show(context);
                      if (deleted == true && context.mounted) showSnack(context, 'Đã xoá tài khoản');
                    },
                  ),
                ])
              : _NavRow(
                  icon: Icons.account_circle_outlined,
                  title: 'Đăng nhập / Đăng ký',
                  subtitle: 'Lưu và xem lại ảnh đã gửi cùng kết quả xét nghiệm',
                  onTap: () => Navigator.of(context, rootNavigator: true)
                      .push(MaterialPageRoute(builder: (_) => const AuthScreen())),
                ),
        ),
        SectionCard(
          padding: EdgeInsets.zero,
          child: Column(children: [
            _NavRow(
              icon: Icons.history,
              title: 'Lịch sử chẩn đoán & đo nước',
              trailing: historyCount > 0 ? StatusTag('$historyCount') : null,
              onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const HistoryScreen())),
            ),
            const Divider(),
            _NavRow(
              icon: Icons.notifications_active_outlined,
              title: 'Nhắc việc',
              subtitle: 'Giờ cho ăn, đo nước, cân mẫu',
              onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const RemindersScreen())),
            ),
            if (shop) ...[
              const Divider(),
              _NavRow(
                icon: Icons.shopping_bag_outlined,
                title: 'Giỏ hàng',
                trailing: cartCount > 0 ? StatusTag('$cartCount') : null,
                onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const CartScreen())),
              ),
              const Divider(),
              _NavRow(
                icon: Icons.place_outlined,
                title: 'Sổ địa chỉ giao hàng',
                subtitle: profile.address.trim().isEmpty ? 'Chưa có địa chỉ' : profile.address.trim(),
                onTap: () => _edit(context),
              ),
            ],
          ]),
        ),
        SectionCard(
          padding: EdgeInsets.zero,
          child: SwitchListTile(
            contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
            secondary: const _IconBox(
                child: Text('Aa', style: TextStyle(fontWeight: FontWeight.w700, color: AppColors.brand))),
            title: const Text('Chữ to, dễ đọc', style: AppType.body),
            value: settings.largeText,
            onChanged: settings.setLargeText,
          ),
        ),
        SectionCard(
          padding: EdgeInsets.zero,
          child: _NavRow(
            icon: Icons.support_agent,
            title: 'Liên hệ chuyên gia',
            subtitle: hotline.isNotEmpty ? 'Hotline $hotline' : 'Gọi điện, Zalo hoặc yêu cầu gọi lại',
            onTap: () => ContactExpertSheet.show(context),
          ),
        ),
        SectionCard(
          padding: EdgeInsets.zero,
          child: Column(children: [
            _NavRow(
              icon: Icons.privacy_tip_outlined,
              title: 'Chính sách quyền riêng tư',
              trailing: const Icon(Icons.open_in_new, size: 18, color: AppColors.muted),
              onTap: () => openLegal(context, privacyPath),
            ),
            const Divider(),
            _NavRow(
              icon: Icons.description_outlined,
              title: 'Điều khoản sử dụng',
              trailing: const Icon(Icons.open_in_new, size: 18, color: AppColors.muted),
              onTap: () => openLegal(context, termsPath),
            ),
            const Divider(),
            _NavRow(
              icon: Icons.article_outlined,
              title: 'Giấy phép',
              onTap: () => showLicensePage(context: context, applicationName: appName),
            ),
          ]),
        ),
        const SizedBox(height: 4),
        const Center(
          child: Text('$appName · thông tin lưu trên máy này', style: TextStyle(fontSize: 12, color: AppColors.muted)),
        ),
      ])),
    );
  }
}

/// Trạng thái đồng bộ ao, nhật ký, lịch sử với tài khoản; bấm để đồng bộ ngay.
class _SyncRow extends StatelessWidget {
  const _SyncRow();

  @override
  Widget build(BuildContext context) {
    final sync = context.watch<SyncModel?>();
    if (sync == null) return const SizedBox.shrink();
    String two(int n) => n.toString().padLeft(2, '0');
    final at = sync.lastSyncedAt;
    final subtitle = sync.syncing
        ? 'Đang đồng bộ…'
        : sync.error != null
            ? 'Chưa đồng bộ được: ${sync.error}'
            : at == null
                ? 'Ao, nhật ký cho ăn, lịch sử lưu vào tài khoản'
                : 'Đã lưu vào tài khoản lúc ${two(at.hour)}:${two(at.minute)} ${two(at.day)}/${two(at.month)}';
    return _NavRow(
      icon: sync.error != null ? Icons.cloud_off_outlined : Icons.cloud_done_outlined,
      title: 'Đồng bộ dữ liệu',
      subtitle: subtitle,
      trailing: sync.syncing
          ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2))
          : const Icon(Icons.sync, color: AppColors.muted),
      onTap: sync.syncing ? () {} : sync.syncNow,
    );
  }
}

class _IconBox extends StatelessWidget {
  const _IconBox({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) => Container(
        width: 36,
        height: 36,
        alignment: Alignment.center,
        decoration: BoxDecoration(color: AppColors.mist, borderRadius: BorderRadius.circular(12)),
        child: child,
      );
}

class _NavRow extends StatelessWidget {
  const _NavRow({required this.icon, required this.title, required this.onTap, this.subtitle, this.trailing});

  final IconData icon;
  final String title;
  final String? subtitle;
  final Widget? trailing;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => ListTile(
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
        leading: IconTile(icon),
        title: Text(title, style: AppType.cardTitle),
        subtitle: subtitle == null ? null : Text(subtitle!, style: AppType.caption),
        trailing: trailing ?? const Icon(Icons.chevron_right, color: AppColors.muted),
        onTap: onTap,
      );
}

/// Hộp thoại sửa thông tin. Tự giữ và tự giải phóng các ô nhập: nếu giải phóng ngay khi hộp thoại vừa đóng thì
/// hiệu ứng đóng vẫn còn dùng chúng và báo lỗi "used after being disposed".
class _EditProfileDialog extends StatefulWidget {
  const _EditProfileDialog({required this.name, required this.phone, required this.address, required this.region});

  final String name, phone, address, region;

  @override
  State<_EditProfileDialog> createState() => _EditProfileDialogState();
}

class _EditProfileDialogState extends State<_EditProfileDialog> {
  final _form = GlobalKey<FormState>();
  late final _name = TextEditingController(text: widget.name);
  late final _phone = TextEditingController(text: widget.phone);
  late final _address = TextEditingController(text: widget.address);
  late final _region = TextEditingController(text: widget.region);

  @override
  void dispose() {
    _name.dispose();
    _phone.dispose();
    _address.dispose();
    _region.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
        title: const Text('Thông tin của bạn'),
        content: Form(
          key: _form,
          child: SingleChildScrollView(
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              TextFormField(
                controller: _name,
                textCapitalization: TextCapitalization.words,
                decoration: const InputDecoration(labelText: 'Họ tên'),
              ),
              const SizedBox(height: 12),
              PhoneField(controller: _phone, label: 'Số điện thoại', required: false),
              const SizedBox(height: 12),
              TextFormField(
                controller: _region,
                textCapitalization: TextCapitalization.words,
                decoration: const InputDecoration(labelText: 'Vùng nuôi (tỉnh, huyện)'),
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _address,
                minLines: 2,
                maxLines: 3,
                decoration: const InputDecoration(labelText: 'Địa chỉ giao hàng'),
              ),
            ]),
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Huỷ')),
          TextButton(
            onPressed: () {
              if (_form.currentState!.validate()) {
                Navigator.pop(
                    context, (name: _name.text, phone: _phone.text, address: _address.text, region: _region.text));
              }
            },
            child: const Text('Lưu'),
          ),
        ],
      );
}
