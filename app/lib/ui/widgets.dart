import 'package:desktop_drop/desktop_drop.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:image/image.dart' as img;
import 'package:image_picker/image_picker.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../data/phone.dart';
import '../data/water_standards.dart';
import '../state/app_state.dart';
import '../theme.dart';
import 'product_screen.dart';

export '../data/phone.dart';

String vnd(num n) {
  final s = n.round().toString();
  final b = StringBuffer();
  for (var i = 0; i < s.length; i++) {
    if (i > 0 && (s.length - i) % 3 == 0) b.write('.');
    b.write(s[i]);
  }
  return '$b ₫';
}

/// Ô nhập số điện thoại có sẵn +84 ở đầu; người dùng gõ 9 số sau. Số cũ (0912…) trong controller được đổi sang phần
/// sau +84 khi hiện ô. Đọc giá trị bằng normalizePhone(controller.text) (dạng 0912…) hoặc toE164 (dạng +84…).
class PhoneField extends StatefulWidget {
  const PhoneField({
    super.key,
    required this.controller,
    this.label = 'Số điện thoại *',
    this.required = true,
    this.onSubmitted,
    this.textInputAction,
  });

  final TextEditingController controller;
  final String label;

  /// false: được để trống (vd hồ sơ), có nhập thì phải đúng.
  final bool required;
  final ValueChanged<String>? onSubmitted;
  final TextInputAction? textInputAction;

  @override
  State<PhoneField> createState() => _PhoneFieldState();
}

class _PhoneFieldState extends State<PhoneField> {
  @override
  void initState() {
    super.initState();
    final n = phoneNational(widget.controller.text);
    if (n != widget.controller.text) widget.controller.text = n;
  }

  @override
  Widget build(BuildContext context) => TextFormField(
        controller: widget.controller,
        keyboardType: TextInputType.phone,
        textInputAction: widget.textInputAction,
        autofillHints: const [AutofillHints.telephoneNumber],
        inputFormatters: [PhoneNationalFormatter()],
        decoration: InputDecoration(
          labelText: widget.label,
          hintText: '912 345 678',
          prefixIcon: const Padding(
            padding: EdgeInsets.only(left: 14, right: 8),
            child: Text('+84', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600, color: AppColors.text)),
          ),
          prefixIconConstraints: const BoxConstraints(minWidth: 0, minHeight: 0),
        ),
        validator: (v) => !widget.required && (v ?? '').trim().isEmpty ? null : validatePhone(v),
        onFieldSubmitted: widget.onSubmitted,
      );
}

void showSnack(BuildContext context, String message) =>
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));

Color levelColor(Level l) =>
    switch (l) { Level.ok => AppColors.ok, Level.warn => AppColors.warn, Level.bad => AppColors.bad };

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
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 14),
        child: DecoratedBox(
          decoration: BoxDecoration(borderRadius: BorderRadius.circular(AppShape.card), boxShadow: AppShape.shadow),
          child: Material(
            color: AppColors.surface,
            clipBehavior: Clip.antiAlias,
            borderRadius: BorderRadius.circular(AppShape.card),
            child: Padding(padding: padding, child: child),
          ),
        ),
      );
}

class Eyebrow extends StatelessWidget {
  const Eyebrow(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 6),
        child: Text(text.toUpperCase(),
            style:
                const TextStyle(fontSize: 11, letterSpacing: .7, fontWeight: FontWeight.w700, color: AppColors.accent)),
      );
}

class SectionTitle extends StatelessWidget {
  const SectionTitle(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 8),
        child: Text(text,
            style: Theme.of(context)
                .textTheme
                .titleMedium
                ?.copyWith(fontSize: 16, fontWeight: FontWeight.w700, letterSpacing: -.1)),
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
    final (color, soft) = switch (tone) {
      NoticeTone.info => (AppColors.brand, AppColors.brandSoft),
      NoticeTone.ok => (AppColors.ok, AppColors.okSoft),
      NoticeTone.warn => (AppColors.warn, AppColors.warnSoft),
      NoticeTone.bad => (AppColors.bad, AppColors.badSoft),
    };
    return Container(
      margin: const EdgeInsets.only(bottom: 14),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: soft, borderRadius: BorderRadius.circular(AppShape.control)),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Icon(icon ?? Icons.info_outline, size: 18, color: color),
        const SizedBox(width: 10),
        Expanded(child: Text(text, style: const TextStyle(fontSize: 13.5, height: 1.4))),
      ]),
    );
  }
}

/// Màu và lời diễn giải cho độ tin cậy: luôn cho người dùng biết kết quả chắc chắn tới đâu.
(Color, String) confidenceInfo(int confidence) => confidence >= 85
    ? (AppColors.ok, 'Cao — dấu hiệu đặc trưng, rõ ràng')
    : confidence >= 60
        ? (AppColors.warn, 'Trung bình — có thể nhầm, nên kiểm tra thêm')
        : (AppColors.bad, 'Thấp — cần kỹ thuật viên xác nhận');

/// Thanh độ tin cậy kèm diễn giải — yêu cầu bắt buộc: luôn cho người dùng biết kết quả chắc chắn tới đâu.
class ConfidenceMeter extends StatelessWidget {
  const ConfidenceMeter(this.confidence, {super.key});

  final int confidence;

  @override
  Widget build(BuildContext context) {
    final (color, label) = confidenceInfo(confidence);
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        const Text('Độ tin cậy', style: TextStyle(color: AppColors.muted)),
        const Spacer(),
        Text('$confidence%', style: TextStyle(fontWeight: FontWeight.w700, color: color, fontSize: 16)),
      ]),
      const SizedBox(height: 6),
      ClipRRect(
        borderRadius: BorderRadius.circular(4),
        child: LinearProgressIndicator(
            value: confidence / 100, minHeight: 8, color: color, backgroundColor: AppColors.line),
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
        decoration: BoxDecoration(border: Border.all(color: AppColors.line), borderRadius: BorderRadius.circular(12)),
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
          child: InkWell(
            borderRadius: BorderRadius.circular(8),
            onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => ProductScreen(product))),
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
        ),
        const SizedBox(width: 12),
        Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Text(vnd(product.price), style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.brand)),
          const SizedBox(height: 8),
          if (qty == 0)
            OutlinedButton(
              style: OutlinedButton.styleFrom(
                minimumSize: const Size(72, 40),
                padding: const EdgeInsets.symmetric(horizontal: 14),
                textStyle: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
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
      for (final id in ids)
        ChoiceChip(label: Text(catalog.speciesName(id)), selected: value == id, onSelected: (_) => onChanged(id)),
      // Loài chưa có trong danh sách (lươn, ba ba…): chọn "Đối tượng khác" rồi ghi tên.
      if (allowUnknown)
        ChoiceChip(label: const Text('Đối tượng khác'), selected: value.isEmpty, onSelected: (_) => onChanged('')),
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

void _showImagePickerError(BuildContext context, ImageSource source, Object error) {
  final code = error is PlatformException ? error.code : null;
  final message = switch (code) {
    'camera_access_denied' =>
      'Máy chưa cho dùng camera. Bạn có thể bật quyền Camera trong Cài đặt hoặc chọn ảnh có sẵn.',
    'camera_access_restricted' => 'Camera bị giới hạn trên thiết bị này. Bạn có thể chọn ảnh có sẵn.',
    'photo_access_denied' => 'Máy chưa cho chọn ảnh. Kiểm tra quyền Ảnh trong Cài đặt.',
    'photo_access_restricted' => 'Thiết bị này giới hạn quyền chọn ảnh.',
    _ =>
      source == ImageSource.camera ? 'Không mở được camera. Bạn có thể chọn ảnh có sẵn.' : 'Không mở được bộ chọn ảnh.',
  };
  showSnack(context, message);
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
      await _use(await ImagePicker()
          .pickImage(source: source, maxWidth: 1600, maxHeight: 1600, imageQuality: 85, requestFullMetadata: false));
    } catch (error) {
      if (mounted) _showImagePickerError(context, source, error);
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
          borderRadius: BorderRadius.circular(AppShape.control),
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
        borderRadius: BorderRadius.circular(AppShape.control),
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
/// Chọn nhiều ảnh cho một ca (tối đa [max]): chụp từng ảnh hoặc chọn nhiều ảnh trong thư viện, kéo thả trên Windows;
/// xem trước dạng lưới nhỏ, bỏ từng ảnh. Ảnh lớn được thu về 1600 px như [ImagePickerField].
class MultiImagePickerField extends StatefulWidget {
  const MultiImagePickerField(
      {super.key, required this.images, required this.onChanged, required this.hint, this.max = 4});

  final List<PickedImage> images;
  final ValueChanged<List<PickedImage>> onChanged;
  final String hint;
  final int max;

  @override
  State<MultiImagePickerField> createState() => _MultiImagePickerFieldState();
}

class _MultiImagePickerFieldState extends State<MultiImagePickerField> {
  bool _dragging = false;

  int get _left => widget.max - widget.images.length;

  Future<PickedImage?> _load(XFile file) async {
    var bytes = await file.readAsBytes();
    var name = file.name;
    if (bytes.length > 1500 * 1024) {
      final small = await compute(_shrinkImage, bytes);
      if (small != null) {
        bytes = small;
        name = '${name.split('.').first}.jpg';
      }
    }
    return bytes.length > 4 * 1024 * 1024 ? null : PickedImage(bytes, name);
  }

  Future<void> _add(List<XFile> files) async {
    if (files.isEmpty) return;
    final take = files.take(_left).toList();
    final added = <PickedImage>[];
    var skipped = files.length - take.length;
    for (final f in take) {
      try {
        final img = await _load(f);
        img == null ? skipped++ : added.add(img);
      } catch (_) {
        skipped++;
      }
    }
    if (!mounted) return;
    if (added.isNotEmpty) widget.onChanged([...widget.images, ...added]);
    if (skipped > 0) {
      showSnack(
          context,
          files.length > take.length
              ? 'Mỗi ca gửi tối đa ${widget.max} ảnh.'
              : 'Có ảnh không đọc được hoặc lớn hơn 4 MB.');
    }
  }

  Future<void> _camera() async {
    try {
      final f = await ImagePicker().pickImage(
          source: ImageSource.camera, maxWidth: 1600, maxHeight: 1600, imageQuality: 85, requestFullMetadata: false);
      if (f != null) await _add([f]);
    } catch (error) {
      if (mounted) _showImagePickerError(context, ImageSource.camera, error);
    }
  }

  Future<void> _gallery() async {
    try {
      final files = _left > 1
          ? await ImagePicker().pickMultiImage(
              maxWidth: 1600, maxHeight: 1600, imageQuality: 85, limit: _left, requestFullMetadata: false)
          : [
              if (await ImagePicker().pickImage(
                source: ImageSource.gallery,
                maxWidth: 1600,
                maxHeight: 1600,
                imageQuality: 85,
                requestFullMetadata: false,
              )
                  case final f?)
                f
            ];
      await _add(files);
    } catch (error) {
      if (mounted) _showImagePickerError(context, ImageSource.gallery, error);
    }
  }

  @override
  Widget build(BuildContext context) {
    final content = _content(context);
    if (!ImagePickerField.isDesktop) return content;
    return DropTarget(
      onDragEntered: (_) => setState(() => _dragging = true),
      onDragExited: (_) => setState(() => _dragging = false),
      onDragDone: (d) {
        setState(() => _dragging = false);
        _add(d.files
            .where((f) => _ImagePickerFieldState._imageExts.contains(f.name.split('.').last.toLowerCase()))
            .toList());
      },
      child: content,
    );
  }

  Widget _content(BuildContext context) {
    final hasCamera = ImagePickerField.hasCamera;
    final buttons = Wrap(spacing: 10, runSpacing: 10, alignment: WrapAlignment.center, children: [
      if (hasCamera)
        FilledButton.icon(
          onPressed: _left > 0 ? _camera : null,
          icon: const Icon(Icons.photo_camera_outlined),
          label: Text(widget.images.isEmpty ? 'Chụp ảnh' : 'Chụp thêm'),
        ),
      OutlinedButton.icon(
        onPressed: _left > 0 ? _gallery : null,
        icon: const Icon(Icons.photo_library_outlined),
        label: Text(hasCamera ? 'Chọn từ thư viện' : 'Chọn ảnh từ máy'),
      ),
    ]);
    if (widget.images.isEmpty) {
      return Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(vertical: 22, horizontal: 16),
        decoration: BoxDecoration(
          color: _dragging ? AppColors.brandSoft : AppColors.brandSoft.withValues(alpha: 0.5),
          borderRadius: BorderRadius.circular(AppShape.control),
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
          buttons,
        ]),
      );
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final (i, img) in widget.images.indexed)
          Stack(children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(12),
              child: Image.memory(img.bytes, width: 96, height: 96, fit: BoxFit.cover, semanticLabel: 'Ảnh ${i + 1}'),
            ),
            Positioned(
              top: 2,
              right: 2,
              child: IconButton.filledTonal(
                visualDensity: VisualDensity.compact,
                tooltip: 'Bỏ ảnh ${i + 1}',
                icon: const Icon(Icons.close, size: 16),
                onPressed: () => widget.onChanged([...widget.images]..removeAt(i)),
              ),
            ),
          ]),
      ]),
      const SizedBox(height: 8),
      Text(
          _left > 0
              ? 'Đã chọn ${widget.images.length}/${widget.max} ảnh. Nên thêm ảnh gần vùng bệnh: mang, gan tuỵ, thân, phân.'
              : 'Đã đủ ${widget.max} ảnh.',
          style: const TextStyle(fontSize: 12.5, color: AppColors.muted)),
      const SizedBox(height: 10),
      if (_left > 0) buttons,
    ]);
  }
}

class ContactFields extends StatelessWidget {
  const ContactFields({super.key, required this.name, required this.phone, this.region});

  final TextEditingController name;
  final TextEditingController phone;

  /// Vùng nuôi (tỉnh, huyện). Có thì hiện thêm ô nhập.
  final TextEditingController? region;

  @override
  Widget build(BuildContext context) => Column(children: [
        PhoneField(controller: phone),
        const SizedBox(height: 12),
        TextFormField(
          controller: name,
          textCapitalization: TextCapitalization.words,
          decoration: const InputDecoration(labelText: 'Họ tên (không bắt buộc)'),
        ),
        if (region != null) ...[
          const SizedBox(height: 12),
          TextFormField(
            controller: region,
            textCapitalization: TextCapitalization.words,
            decoration: const InputDecoration(
              labelText: 'Vùng nuôi (tỉnh, huyện)',
              hintText: 'Ví dụ: Trần Đề, Sóc Trăng',
            ),
          ),
        ],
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

/// Vòng tròn độ tin cậy kèm phần trăm ở giữa.
class ConfidenceRing extends StatelessWidget {
  const ConfidenceRing(this.confidence, {super.key, this.size = 88});

  final int confidence;
  final double size;

  @override
  Widget build(BuildContext context) {
    final (color, _) = confidenceInfo(confidence);
    return Semantics(
      label: 'Độ tin cậy $confidence phần trăm',
      excludeSemantics: true,
      child: SizedBox(
        width: size,
        height: size,
        child: Stack(alignment: Alignment.center, children: [
          SizedBox.expand(
            child: CircularProgressIndicator(
              value: confidence / 100,
              strokeWidth: 7,
              strokeCap: StrokeCap.round,
              color: color,
              backgroundColor: const Color(0xFFECEAE4),
            ),
          ),
          Column(mainAxisSize: MainAxisSize.min, children: [
            Text('$confidence%', style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w700)),
            const Text('tin cậy', style: TextStyle(fontSize: 9.5, color: AppColors.muted)),
          ]),
        ]),
      ),
    );
  }
}

/// Nhãn nhỏ dạng viên thuốc (Rất nguy hiểm, Cần theo dõi…).
class StatusTag extends StatelessWidget {
  const StatusTag(this.text, {super.key, this.tone = NoticeTone.info});

  final String text;
  final NoticeTone tone;

  @override
  Widget build(BuildContext context) {
    final (fg, bg) = switch (tone) {
      NoticeTone.info => (AppColors.brand, AppColors.brandSoft),
      NoticeTone.ok => (AppColors.ok, AppColors.okSoft),
      NoticeTone.warn => (AppColors.warn, AppColors.warnSoft),
      NoticeTone.bad => (AppColors.bad, AppColors.badSoft),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(20)),
      child: Text(text, style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w700, color: fg)),
    );
  }
}

/// Danh sách việc cần làm, mỗi dòng có ô số thứ tự.
class NumberedSteps extends StatelessWidget {
  const NumberedSteps(this.items, {super.key});

  final List<String> items;

  @override
  Widget build(BuildContext context) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (var i = 0; i < items.length; i++)
            Padding(
              padding: EdgeInsets.only(bottom: i == items.length - 1 ? 0 : 12),
              child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Container(
                  width: 24,
                  height: 24,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: AppColors.brandSoft, borderRadius: BorderRadius.circular(8)),
                  child: Text('${i + 1}',
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.brand)),
                ),
                const SizedBox(width: 12),
                Expanded(child: Text(items[i], style: const TextStyle(fontSize: 14.5, height: 1.5))),
              ]),
            ),
        ],
      );
}

/// Thanh hành động cố định ở đáy màn hình (nút đặt hàng, thêm vào giỏ…), giới hạn bề rộng như nội dung trang.
class BottomActionBar extends StatelessWidget {
  const BottomActionBar({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) => Material(
        color: AppColors.surface,
        child: DecoratedBox(
          decoration: const BoxDecoration(border: Border(top: BorderSide(color: AppColors.line))),
          child: SafeArea(
            child: Center(
              heightFactor: 1,
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 760),
                child: Padding(padding: const EdgeInsets.fromLTRB(16, 12, 16, 12), child: child),
              ),
            ),
          ),
        ),
      );
}

/// Kinh nghiệm điều trị do kỹ thuật viên nhập, hiện nguyên văn (không qua AI diễn đạt lại).
class AdvisorNotesCard extends StatelessWidget {
  const AdvisorNotesCard(this.notes, {super.key});

  final List<AdvisorNote> notes;

  @override
  Widget build(BuildContext context) {
    if (notes.isEmpty) return const SizedBox.shrink();
    return SectionCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const Row(children: [
          Expanded(child: SectionTitle('Kinh nghiệm từ kỹ thuật viên')),
          StatusTag('Cập nhật', tone: NoticeTone.ok),
        ]),
        for (var i = 0; i < notes.length; i++) ...[
          if (i > 0) const Padding(padding: EdgeInsets.symmetric(vertical: 12), child: Divider()),
          Text(notes[i].title, style: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700, height: 1.35)),
          const SizedBox(height: 6),
          Text(notes[i].content, style: const TextStyle(fontSize: 14.5, height: 1.55)),
          if (notes[i].author.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text('— ${notes[i].author}', style: const TextStyle(fontSize: 12, color: AppColors.muted)),
          ],
        ],
        const SizedBox(height: 10),
        const Text('Liều dùng cụ thể cần theo hướng dẫn của kỹ thuật viên khi gọi lại.',
            style: TextStyle(fontSize: 12, color: AppColors.muted, height: 1.4)),
      ]),
    );
  }
}

/// Ô "Cho phép dùng ảnh để cải thiện AI" khi gửi ảnh. Mặc định KHÔNG chọn: chỉ ảnh người nuôi đồng ý mới được
/// chuyên gia đưa vào kho dữ liệu huấn luyện AI (sau khi xét nghiệm xác nhận).
class TrainConsentTile extends StatelessWidget {
  const TrainConsentTile({super.key, required this.value, required this.onChanged});

  final bool value;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) => CheckboxListTile(
        key: const Key('train-consent'),
        value: value,
        onChanged: (v) => onChanged(v ?? false),
        contentPadding: EdgeInsets.zero,
        controlAffinity: ListTileControlAffinity.leading,
        title: const Text('Cho phép dùng ảnh để cải thiện AI', style: TextStyle(fontWeight: FontWeight.w600)),
        subtitle: const Text(
            'Sau khi chuyên gia xét nghiệm xác nhận, ảnh (không kèm tên, số điện thoại) được dùng để AI chẩn đoán '
            'đúng hơn. Không chọn thì ảnh chỉ dùng cho ca này.',
            style: TextStyle(fontSize: 12.5)),
      );
}

/// Hotline lấy từ cấu hình máy chủ (CONTACT_HOTLINE), rỗng nếu chưa cấu hình. callHotlineSuffix ghép câu "…, gọi số".
String hotlineOf(BuildContext context) => context.read<CatalogModel?>()?.catalog?.contact.hotline.trim() ?? '';
String callHotlineSuffix(BuildContext context, String lead) {
  final h = hotlineOf(context);
  return h.isEmpty ? '' : '$lead$h.';
}
