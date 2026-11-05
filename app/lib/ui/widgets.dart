import 'package:desktop_drop/desktop_drop.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:image/image.dart' as img;
import 'package:image_picker/image_picker.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../data/water_standards.dart';
import '../state/app_state.dart';
import '../theme.dart';

String vnd(num n) {
  final s = n.round().toString();
  final b = StringBuffer();
  for (var i = 0; i < s.length; i++) {
    if (i > 0 && (s.length - i) % 3 == 0) b.write('.');
    b.write(s[i]);
  }
  return '$b ₫';
}

final _phoneRe = RegExp(r'^(0|\+84)(3|5|7|8|9)\d{8}$');
String normalizePhone(String v) => v.replaceAll(RegExp(r'[\s.-]'), '');

String? validatePhone(String? v) {
  final p = normalizePhone(v ?? '');
  if (p.isEmpty) return 'Vui lòng nhập số điện thoại';
  if (!_phoneRe.hasMatch(p)) return 'Số điện thoại chưa đúng (ví dụ 0912 345 678)';
  return null;
}

void showSnack(BuildContext context, String message) =>
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));

Color levelColor(Level l) => switch (l) { Level.ok => AppColors.ok, Level.warn => AppColors.warn, Level.bad => AppColors.bad };

/// Nội dung trang cuộn, giới hạn bề rộng để đọc dễ trên màn hình lớn (Windows, máy tính bảng).
class PageList extends StatelessWidget {
  const PageList({super.key, required this.children, this.maxWidth = 760});

  final List<Widget> children;
  final double maxWidth;

  @override
  Widget build(BuildContext context) => Align(
        alignment: Alignment.topCenter,
        child: ConstrainedBox(
          constraints: BoxConstraints(maxWidth: maxWidth),
          child: ListView(padding: const EdgeInsets.fromLTRB(16, 12, 16, 32), children: children),
        ),
      );
}

class SectionCard extends StatelessWidget {
  const SectionCard({super.key, required this.child, this.padding = const EdgeInsets.all(16)});

  final Widget child;
  final EdgeInsets padding;

  @override
  Widget build(BuildContext context) => Container(
        margin: const EdgeInsets.only(bottom: 12),
        padding: padding,
        decoration: BoxDecoration(
          color: AppColors.surface,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: AppColors.line),
        ),
        child: child,
      );
}

class Eyebrow extends StatelessWidget {
  const Eyebrow(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 6),
        child: Text(text.toUpperCase(),
            style: const TextStyle(fontSize: 11.5, letterSpacing: 1.1, fontWeight: FontWeight.w600, color: AppColors.accent)),
      );
}

class SectionTitle extends StatelessWidget {
  const SectionTitle(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 8),
        child: Text(text, style: Theme.of(context).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
      );
}

class BulletList extends StatelessWidget {
  const BulletList(this.items, {super.key, this.numbered = false});

  final List<String> items;
  final bool numbered;

  @override
  Widget build(BuildContext context) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (var i = 0; i < items.length; i++)
            Padding(
              padding: const EdgeInsets.only(bottom: 6),
              child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                SizedBox(
                  width: 22,
                  child: Text(numbered ? '${i + 1}.' : '•',
                      style: const TextStyle(color: AppColors.brand, fontWeight: FontWeight.w600)),
                ),
                Expanded(child: Text(items[i], style: const TextStyle(height: 1.4))),
              ]),
            ),
        ],
      );
}

enum NoticeTone { info, ok, warn, bad }

class Notice extends StatelessWidget {
  const Notice(this.text, {super.key, this.tone = NoticeTone.info, this.icon});

  final String text;
  final NoticeTone tone;
  final IconData? icon;

  @override
  Widget build(BuildContext context) {
    final color = switch (tone) {
      NoticeTone.info => AppColors.brand,
      NoticeTone.ok => AppColors.ok,
      NoticeTone.warn => AppColors.warn,
      NoticeTone.bad => AppColors.bad,
    };
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.07),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: color.withValues(alpha: 0.25)),
      ),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Icon(icon ?? Icons.info_outline, size: 18, color: color),
        const SizedBox(width: 10),
        Expanded(child: Text(text, style: const TextStyle(fontSize: 13.5, height: 1.4))),
      ]),
    );
  }
}

/// Thanh độ tin cậy kèm diễn giải — yêu cầu bắt buộc: luôn cho người dùng biết kết quả chắc chắn tới đâu.
class ConfidenceMeter extends StatelessWidget {
  const ConfidenceMeter(this.confidence, {super.key});

  final int confidence;

  @override
  Widget build(BuildContext context) {
    final (color, label) = confidence >= 85
        ? (AppColors.ok, 'Cao — dấu hiệu đặc trưng, rõ ràng')
        : confidence >= 60
            ? (AppColors.warn, 'Trung bình — có thể nhầm, nên kiểm tra thêm')
            : (AppColors.bad, 'Thấp — cần kỹ thuật viên xác nhận');
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        const Text('Độ tin cậy', style: TextStyle(color: AppColors.muted)),
        const Spacer(),
        Text('$confidence%', style: TextStyle(fontWeight: FontWeight.w700, color: color, fontSize: 16)),
      ]),
      const SizedBox(height: 6),
      ClipRRect(
        borderRadius: BorderRadius.circular(4),
        child: LinearProgressIndicator(value: confidence / 100, minHeight: 8, color: color, backgroundColor: AppColors.line),
      ),
      const SizedBox(height: 6),
      Text(label, style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
    ]);
  }
}

class StatusDot extends StatelessWidget {
  const StatusDot(this.color, {super.key, this.size = 10});

  final Color color;
  final double size;

  @override
  Widget build(BuildContext context) =>
      Container(width: size, height: size, decoration: BoxDecoration(color: color, shape: BoxShape.circle));
}

class QtyStepper extends StatelessWidget {
  const QtyStepper({super.key, required this.qty, required this.onChanged});

  final int qty;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) => Container(
        decoration: BoxDecoration(border: Border.all(color: AppColors.line), borderRadius: BorderRadius.circular(8)),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          IconButton(
            visualDensity: VisualDensity.compact,
            icon: const Icon(Icons.remove, size: 18),
            tooltip: 'Bớt',
            onPressed: () => onChanged(qty - 1),
          ),
          Text('$qty', style: const TextStyle(fontWeight: FontWeight.w600)),
          IconButton(
            visualDensity: VisualDensity.compact,
            icon: const Icon(Icons.add, size: 18),
            tooltip: 'Thêm',
            onPressed: () => onChanged(qty + 1),
          ),
        ]),
      );
}

/// Sản phẩm: thương hiệu (tên miền của web), tên, quy cách, giá và nút thêm vào giỏ.
class ProductTile extends StatelessWidget {
  const ProductTile(this.product, {super.key, this.showDescription = false});

  final Product product;
  final bool showDescription;

  @override
  Widget build(BuildContext context) {
    final brand = context.select<CatalogModel, String>((m) => m.catalog?.brand ?? '');
    final cart = context.watch<CartModel>();
    final qty = cart.qtyOf(product.id);
    return SectionCard(
      padding: const EdgeInsets.all(14),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(brand, style: const TextStyle(fontSize: 11.5, color: AppColors.accent, fontWeight: FontWeight.w600)),
            const SizedBox(height: 2),
            Text(product.name, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 15)),
            const SizedBox(height: 4),
            Text('${product.unit} · ${product.dose}', style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
            if (showDescription && product.description.isNotEmpty) ...[
              const SizedBox(height: 6),
              Text(product.description, style: const TextStyle(fontSize: 13, height: 1.35)),
            ],
          ]),
        ),
        const SizedBox(width: 12),
        Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Text(vnd(product.price), style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.brand)),
          const SizedBox(height: 8),
          if (qty == 0)
            OutlinedButton(
              onPressed: () {
                cart.add(product.id);
                showSnack(context, 'Đã thêm ${product.name} vào giỏ');
              },
              child: const Text('Thêm'),
            )
          else
            QtyStepper(qty: qty, onChanged: (q) => cart.setQty(product.id, q)),
        ]),
      ]),
    );
  }
}

/// Chọn loài nuôi bằng các nút chip (dễ bấm hơn danh sách thả xuống với người nuôi).
class SpeciesPicker extends StatelessWidget {
  const SpeciesPicker({super.key, required this.value, required this.onChanged, this.only, this.allowUnknown = true});

  final String value;
  final ValueChanged<String> onChanged;

  /// Chỉ hiện các loài này (ví dụ loài có ngưỡng nước).
  final Set<String>? only;
  final bool allowUnknown;

  @override
  Widget build(BuildContext context) {
    final catalog = context.watch<CatalogModel>().catalog;
    if (catalog == null) return const SizedBox.shrink();
    final ids = [
      for (final g in catalog.groups)
        for (final s in g.species)
          if (only == null || only!.contains(s)) s,
    ];
    return Wrap(spacing: 8, runSpacing: 8, children: [
      if (allowUnknown)
        ChoiceChip(label: const Text('Chưa rõ'), selected: value.isEmpty, onSelected: (_) => onChanged('')),
      for (final id in ids)
        ChoiceChip(label: Text(catalog.speciesName(id)), selected: value == id, onSelected: (_) => onChanged(id)),
    ]);
  }
}

/// Chụp ảnh (điện thoại), chọn ảnh có sẵn (mọi nền tảng) hoặc kéo thả ảnh vào (Windows); xem trước và bỏ chọn.
class ImagePickerField extends StatefulWidget {
  const ImagePickerField({super.key, required this.image, required this.onChanged, required this.hint});

  final PickedImage? image;
  final ValueChanged<PickedImage?> onChanged;
  final String hint;

  static bool get hasCamera =>
      !kIsWeb && (defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS);

  static bool get isDesktop =>
      !kIsWeb &&
      (defaultTargetPlatform == TargetPlatform.windows ||
          defaultTargetPlatform == TargetPlatform.macOS ||
          defaultTargetPlatform == TargetPlatform.linux);

  @override
  State<ImagePickerField> createState() => _ImagePickerFieldState();
}

Uint8List? _shrinkImage(Uint8List bytes) {
  final decoded = img.decodeImage(bytes);
  if (decoded == null) return null;
  final upright = img.bakeOrientation(decoded);
  final resized = upright.width >= upright.height
      ? (upright.width > 1600 ? img.copyResize(upright, width: 1600) : upright)
      : (upright.height > 1600 ? img.copyResize(upright, height: 1600) : upright);
  return img.encodeJpg(resized, quality: 85);
}

class _ImagePickerFieldState extends State<ImagePickerField> {
  static const _imageExts = {'jpg', 'jpeg', 'png', 'webp', 'gif'};
  bool _dragging = false;

  Future<void> _use(XFile? file) async {
    if (file == null) return;
    try {
      var bytes = await file.readAsBytes();
      var name = file.name;
      // Ảnh gốc từ máy ảnh / máy tính thường 5–10 MB: thu về cạnh dài 1600 px, JPEG 85% (máy chủ nhận tối đa 4 MB).
      if (bytes.length > 1500 * 1024) {
        final small = await compute(_shrinkImage, bytes);
        if (small != null) {
          bytes = small;
          name = '${name.split('.').first}.jpg';
        }
      }
      if (!mounted) return;
      if (bytes.length > 4 * 1024 * 1024) {
        showSnack(context, 'Ảnh lớn hơn 4 MB, vui lòng chọn ảnh khác.');
        return;
      }
      widget.onChanged(PickedImage(bytes, name));
    } catch (_) {
      if (mounted) showSnack(context, 'Không đọc được ảnh này.');
    }
  }

  Future<void> _pick(ImageSource source) async {
    try {
      await _use(await ImagePicker().pickImage(source: source, maxWidth: 1600, maxHeight: 1600, imageQuality: 85));
    } catch (_) {
      if (mounted) showSnack(context, 'Không mở được ảnh. Hãy cho phép app dùng camera / thư viện ảnh.');
    }
  }

  void _onDrop(DropDoneDetails detail) {
    setState(() => _dragging = false);
    final file = detail.files.where((f) => _imageExts.contains(f.name.split('.').last.toLowerCase())).firstOrNull;
    if (file == null) {
      showSnack(context, 'Chỉ nhận tệp ảnh JPG, PNG, WEBP.');
      return;
    }
    _use(file);
  }

  @override
  Widget build(BuildContext context) {
    final picker = _buildContent(context);
    if (!ImagePickerField.isDesktop) return picker;
    return DropTarget(
      onDragEntered: (_) => setState(() => _dragging = true),
      onDragExited: (_) => setState(() => _dragging = false),
      onDragDone: _onDrop,
      child: picker,
    );
  }

  Widget _buildContent(BuildContext context) {
    final hasCamera = ImagePickerField.hasCamera;
    final picked = widget.image;
    if (picked != null) {
      return Stack(children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(10),
          child: Image.memory(picked.bytes, height: 240, width: double.infinity, fit: BoxFit.cover),
        ),
        Positioned(
          top: 8,
          right: 8,
          child: IconButton.filledTonal(
            tooltip: 'Bỏ ảnh',
            icon: const Icon(Icons.close),
            onPressed: () => widget.onChanged(null),
          ),
        ),
      ]);
    }
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(vertical: 22, horizontal: 16),
      decoration: BoxDecoration(
        color: _dragging ? AppColors.brandSoft : AppColors.brandSoft.withValues(alpha: 0.5),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: _dragging ? AppColors.brand : AppColors.line, width: _dragging ? 1.5 : 1),
      ),
      child: Column(children: [
        const Icon(Icons.add_a_photo_outlined, size: 34, color: AppColors.brand),
        const SizedBox(height: 8),
        Text(widget.hint, textAlign: TextAlign.center, style: const TextStyle(color: AppColors.muted, fontSize: 13)),
        if (ImagePickerField.isDesktop)
          const Padding(
            padding: EdgeInsets.only(top: 4),
            child: Text('hoặc kéo thả ảnh vào đây', style: TextStyle(color: AppColors.muted, fontSize: 13)),
          ),
        const SizedBox(height: 14),
        Wrap(spacing: 10, runSpacing: 10, alignment: WrapAlignment.center, children: [
          if (hasCamera)
            FilledButton.icon(
              onPressed: () => _pick(ImageSource.camera),
              icon: const Icon(Icons.photo_camera_outlined),
              label: const Text('Chụp ảnh'),
            ),
          OutlinedButton.icon(
            onPressed: () => _pick(ImageSource.gallery),
            icon: const Icon(Icons.photo_library_outlined),
            label: Text(hasCamera ? 'Chọn từ thư viện' : 'Chọn ảnh từ máy'),
          ),
        ]),
      ]),
    );
  }
}

/// Họ tên + số điện thoại (bắt buộc) để nhân viên chăm sóc liên hệ.
class ContactFields extends StatelessWidget {
  const ContactFields({super.key, required this.name, required this.phone});

  final TextEditingController name;
  final TextEditingController phone;

  @override
  Widget build(BuildContext context) => Column(children: [
        TextFormField(
          controller: phone,
          keyboardType: TextInputType.phone,
          autofillHints: const [AutofillHints.telephoneNumber],
          decoration: const InputDecoration(labelText: 'Số điện thoại *', border: OutlineInputBorder()),
          validator: validatePhone,
        ),
        const SizedBox(height: 12),
        TextFormField(
          controller: name,
          textCapitalization: TextCapitalization.words,
          decoration: const InputDecoration(labelText: 'Họ tên (không bắt buộc)', border: OutlineInputBorder()),
        ),
      ]);
}

class ErrorRetry extends StatelessWidget {
  const ErrorRetry({super.key, required this.message, required this.onRetry});

  final String message;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) => Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            const Icon(Icons.cloud_off_outlined, size: 40, color: AppColors.muted),
            const SizedBox(height: 12),
            Text(message, textAlign: TextAlign.center),
            const SizedBox(height: 16),
            FilledButton(onPressed: onRetry, child: const Text('Thử lại')),
          ]),
        ),
      );
}
