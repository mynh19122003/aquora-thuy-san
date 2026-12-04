import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../state/reminders.dart';
import '../theme.dart';
import 'permissions.dart';
import 'widgets.dart';

/// Nhắc việc: giờ cho ăn (nhiều cữ), đo nước mỗi ngày, cân mẫu mỗi tuần. Thông báo hiện trên điện thoại kể cả khi
/// không mở app.
class RemindersScreen extends StatelessWidget {
  const RemindersScreen({super.key});

  static Future<bool> _confirmNotifications(BuildContext context) => confirmPermission(
        context,
        title: 'Bật thông báo nhắc việc?',
        explanation: 'Tôm Cá Khoẻ sẽ nhắc giờ cho ăn, đo nước và cân mẫu theo lịch bạn đặt, kể cả khi app đang đóng.',
      );

  static Future<void> _toggle(
      BuildContext context, ReminderModel model, bool enabled, void Function(ReminderModel) edit) async {
    final askPermission = enabled && model.scheduler.supported && !await model.scheduler.hasPermission();
    if (!context.mounted) return;
    if (askPermission && !await _confirmNotifications(context)) return;
    if (context.mounted) model.update(edit, askPermission: askPermission);
  }

  static Future<ClockTime?> _pick(BuildContext context, ClockTime initial) async {
    final t = await showTimePicker(
      context: context,
      initialTime: TimeOfDay(hour: initial.hour, minute: initial.minute),
      helpText: 'Chọn giờ nhắc',
      builder: (context, child) =>
          MediaQuery(data: MediaQuery.of(context).copyWith(alwaysUse24HourFormat: true), child: child!),
    );
    return t == null ? null : ClockTime(t.hour, t.minute);
  }

  @override
  Widget build(BuildContext context) {
    final m = context.watch<ReminderModel>();
    return Scaffold(
      body: SafeArea(
          child: PageList(children: [
        const BrandBar(),
        const ScreenHeader('Nhắc việc', subtitle: 'Điện thoại báo đúng giờ', showBack: true),
        if (!m.scheduler.supported)
          const Notice(
              'Nhắc việc chỉ có trên điện thoại (Android, iPhone). Cài đặt ở đây sẽ dùng khi bạn mở app trên điện thoại.',
              tone: NoticeTone.warn)
        else if (m.permissionDenied && m.anyOn) ...[
          const Notice(
              'Máy chưa cho Tôm Cá Khoẻ gửi thông báo. Bật quyền trong Cài đặt → Thông báo → Tôm Cá Khoẻ, rồi quay lại và bấm Kiểm tra lại quyền thông báo.',
              tone: NoticeTone.warn,
              icon: Icons.notifications_off_outlined),
          TextButton(
            onPressed: () async {
              if (await _confirmNotifications(context) && context.mounted) await m.apply(askPermission: true);
            },
            child: const Text('Kiểm tra lại quyền thông báo'),
          ),
        ],
        const Eyebrow('Hằng ngày'),
        SectionCard(
          padding: const EdgeInsets.fromLTRB(16, 6, 16, 16),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            SwitchListTile(
              contentPadding: EdgeInsets.zero,
              secondary: const IconTile(Icons.restaurant_outlined),
              title: const Text('Nhắc giờ cho ăn', style: TextStyle(fontWeight: FontWeight.w600)),
              subtitle: Text('${m.feedTimes.length} cữ mỗi ngày'),
              value: m.feedOn,
              onChanged: (v) => _toggle(context, m, v, (x) => x.feedOn = v),
            ),
            Wrap(spacing: 8, runSpacing: 8, children: [
              for (final t in m.feedTimes)
                DecoratedBox(
                  decoration: BoxDecoration(
                    color: AppColors.brandWash,
                    borderRadius: BorderRadius.circular(AppShape.control),
                  ),
                  child: Row(mainAxisSize: MainAxisSize.min, children: [
                    TextButton(
                      child: Text(t.label),
                      onPressed: () async {
                        final n = await _pick(context, t);
                        if (n != null) m.update((x) => x.feedTimes = [...x.feedTimes.where((e) => e != t), n]);
                      },
                    ),
                    if (m.feedTimes.length > 1)
                      IconButton(
                        tooltip: 'Bỏ cữ ${t.label}',
                        icon: const Icon(Icons.close_rounded, size: 19),
                        onPressed: () => m.update((x) => x.feedTimes = [...x.feedTimes.where((e) => e != t)]),
                      ),
                  ]),
                ),
              if (m.feedTimes.length < ReminderModel.maxFeedTimes)
                ActionChip(
                  avatar: const Icon(Icons.add, size: 18),
                  label: const Text('Thêm cữ'),
                  onPressed: () async {
                    final n = await _pick(context, const ClockTime(12, 0));
                    if (n != null) m.update((x) => x.feedTimes = [...x.feedTimes, n]);
                  },
                ),
            ]),
          ]),
        ),
        SectionCard(
          padding: const EdgeInsets.fromLTRB(16, 6, 16, 6),
          child: SwitchListTile(
            contentPadding: EdgeInsets.zero,
            secondary: const IconTile(Icons.water_drop_outlined),
            title: const Text('Nhắc đo nước mỗi ngày', style: TextStyle(fontWeight: FontWeight.w600)),
            subtitle: Text('Lúc ${m.waterTime.label} · bấm để đổi giờ'),
            value: m.waterOn,
            onChanged: (v) => _toggle(context, m, v, (x) => x.waterOn = v),
          ),
        ),
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton.icon(
            onPressed: () async {
              final n = await _pick(context, m.waterTime);
              if (n != null) m.update((x) => x.waterTime = n);
            },
            icon: const Icon(Icons.schedule, size: 18),
            label: Text('Giờ đo nước: ${m.waterTime.label}'),
          ),
        ),
        const SizedBox(height: 8),
        const Eyebrow('Hằng tuần'),
        SectionCard(
          padding: const EdgeInsets.fromLTRB(16, 6, 16, 16),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            SwitchListTile(
              contentPadding: EdgeInsets.zero,
              secondary: const IconTile(Icons.scale_outlined),
              title: const Text('Nhắc cân mẫu mỗi tuần', style: TextStyle(fontWeight: FontWeight.w600)),
              subtitle: Text('${ReminderModel.weekdays[m.weighDay - 1]} lúc ${m.weighTime.label}'),
              value: m.weighOn,
              onChanged: (v) => _toggle(context, m, v, (x) => x.weighOn = v),
            ),
            Wrap(spacing: 8, runSpacing: 8, crossAxisAlignment: WrapCrossAlignment.center, children: [
              DropdownButton<int>(
                value: m.weighDay,
                items: [
                  for (var d = 1; d <= 7; d++) DropdownMenuItem(value: d, child: Text(ReminderModel.weekdays[d - 1])),
                ],
                onChanged: (d) => d == null ? null : m.update((x) => x.weighDay = d),
              ),
              TextButton.icon(
                onPressed: () async {
                  final n = await _pick(context, m.weighTime);
                  if (n != null) m.update((x) => x.weighTime = n);
                },
                icon: const Icon(Icons.schedule, size: 18),
                label: Text(m.weighTime.label),
              ),
            ]),
          ]),
        ),
        const Text('Cân mẫu định kỳ giúp app tính lại lượng ăn theo cỡ con mới.', style: AppType.body),
      ])),
    );
  }
}
