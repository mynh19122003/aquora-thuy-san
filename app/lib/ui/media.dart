import 'dart:async';

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../theme.dart';

/// Ảnh từ máy chủ, có khung chờ và khung lỗi cùng tông màu app.
class NetImage extends StatelessWidget {
  const NetImage(this.image, {super.key, this.fit = BoxFit.cover});

  final MediaImage image;
  final BoxFit fit;

  @override
  Widget build(BuildContext context) => Image.network(
        context.read<ApiClient>().absoluteUrl(image.path),
        fit: fit,
        semanticLabel: image.caption.isEmpty ? null : image.caption,
        loadingBuilder: (_, child, p) =>
            p == null ? child : const ColoredBox(color: AppColors.mist),
        errorBuilder: (_, __, ___) => const ColoredBox(
          color: AppColors.mist,
          child: Center(
              child: Icon(Icons.broken_image_outlined, color: AppColors.muted)),
        ),
      );
}

/// Một khung minh hoạ khi chưa có ảnh thật: chuyên gia tải ảnh lên trong trang quản trị là ảnh thật thay vào.
class GalleryPlaceholder {
  const GalleryPlaceholder(this.icon, this.caption);

  final IconData icon;
  final String caption;
}

/// Ảnh chạy tự động (gallery): lướt tay được, tự chuyển sau vài giây, có chú thích và chấm vị trí.
/// Chạm vào ảnh để xem toàn màn hình, phóng to được.
class AutoGallery extends StatefulWidget {
  const AutoGallery(
      {super.key,
      required this.images,
      this.placeholders = const [],
      this.aspectRatio = 16 / 9});

  final List<MediaImage> images;
  final List<GalleryPlaceholder> placeholders;
  final double aspectRatio;

  @override
  State<AutoGallery> createState() => _AutoGalleryState();
}

class _AutoGalleryState extends State<AutoGallery> {
  final _page = PageController();
  Timer? _timer;
  int _index = 0;

  int get _count => widget.images.isNotEmpty
      ? widget.images.length
      : widget.placeholders.length;

  @override
  void initState() {
    super.initState();
    _restart();
  }

  @override
  void didUpdateWidget(covariant AutoGallery old) {
    super.didUpdateWidget(old);
    if (old.images.length != widget.images.length) {
      _index = 0;
      _restart();
    }
  }

  /// Tự chuyển ảnh. Tắt khi người dùng bật "giảm chuyển động" của hệ thống hoặc chỉ có một ảnh.
  void _restart() {
    _timer?.cancel();
    if (_count < 2) return;
    _timer = Timer.periodic(const Duration(seconds: 4), (_) {
      if (!mounted || !_page.hasClients) return;
      if (MediaQuery.maybeDisableAnimationsOf(context) ?? false) return;
      _page.animateToPage((_index + 1) % _count,
          duration: const Duration(milliseconds: 450), curve: Curves.easeOut);
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    _page.dispose();
    super.dispose();
  }

  void _openFull(int start) => Navigator.of(context).push(MaterialPageRoute(
        fullscreenDialog: true,
        builder: (_) => _FullGallery(images: widget.images, start: start),
      ));

  @override
  Widget build(BuildContext context) {
    if (_count == 0) return const SizedBox.shrink();
    final real = widget.images.isNotEmpty;
    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: LayoutBuilder(builder: (context, c) {
        // Màn rộng (máy tính bảng, Windows) không để ảnh cao quá mức.
        final height = (c.maxWidth / widget.aspectRatio).clamp(150.0, 340.0);
        return SizedBox(
          height: height,
          child: ClipRRect(
            borderRadius: BorderRadius.circular(AppShape.card),
            child: Stack(fit: StackFit.expand, children: [
              PageView.builder(
                controller: _page,
                itemCount: _count,
                onPageChanged: (i) {
                  setState(() => _index = i);
                  _restart(); // người dùng vừa lướt: đếm lại từ đầu
                },
                itemBuilder: (_, i) => real
                    ? Semantics(
                        button: true,
                        label: widget.images[i].caption.isEmpty
                            ? 'Xem ảnh'
                            : 'Xem ảnh: ${widget.images[i].caption}',
                        child: GestureDetector(
                            onTap: () => _openFull(i),
                            child: NetImage(widget.images[i])),
                      )
                    : _Placeholder(widget.placeholders[i]),
              ),
              if (real && widget.images[_index].caption.isNotEmpty)
                Positioned(
                  left: 0,
                  right: 0,
                  bottom: 0,
                  child: IgnorePointer(
                    child: Container(
                      padding: const EdgeInsets.fromLTRB(14, 26, 14, 26),
                      decoration: const BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.topCenter,
                          end: Alignment.bottomCenter,
                          colors: [Color(0x00000000), Color(0xAA000000)],
                        ),
                      ),
                      child: Text(widget.images[_index].caption,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                              color: Colors.white,
                              fontWeight: FontWeight.w600,
                              fontSize: 14)),
                    ),
                  ),
                ),
              if (_count > 1)
                Positioned(
                  bottom: 10,
                  left: 0,
                  right: 0,
                  child: IgnorePointer(
                    child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          for (var i = 0; i < _count; i++)
                            AnimatedContainer(
                              duration: const Duration(milliseconds: 250),
                              margin: const EdgeInsets.symmetric(horizontal: 3),
                              width: i == _index ? 18 : 6,
                              height: 6,
                              decoration: BoxDecoration(
                                color: i == _index
                                    ? Colors.white
                                    : const Color(0x99FFFFFF),
                                borderRadius: BorderRadius.circular(3),
                              ),
                            ),
                        ]),
                  ),
                ),
            ]),
          ),
        );
      }),
    );
  }
}

class _Placeholder extends StatelessWidget {
  const _Placeholder(this.p);

  final GalleryPlaceholder p;

  @override
  Widget build(BuildContext context) => DecoratedBox(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFFDCE5E3), Color(0xFFB3C4C2)],
          ),
        ),
        // Co lại khi khung thấp (điện thoại nhỏ, chữ to) thay vì tràn.
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: FittedBox(
            fit: BoxFit.scaleDown,
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Container(
                width: 64,
                height: 64,
                decoration: const BoxDecoration(
                    color: Color(0xE6FFFFFF), shape: BoxShape.circle),
                child: Icon(p.icon, size: 30, color: AppColors.brand),
              ),
              const SizedBox(height: 10),
              Text(p.caption,
                  style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                      color: AppColors.text)),
              const SizedBox(height: 4),
              const Text('Ảnh minh hoạ đang được cập nhật',
                  style: TextStyle(fontSize: 12, color: AppColors.brand)),
            ]),
          ),
        ),
      );
}

/// Xem ảnh toàn màn hình, lướt qua lại, chụm hai ngón để phóng to.
class _FullGallery extends StatefulWidget {
  const _FullGallery({required this.images, required this.start});

  final List<MediaImage> images;
  final int start;

  @override
  State<_FullGallery> createState() => _FullGalleryState();
}

class _FullGalleryState extends State<_FullGallery> {
  late final _page = PageController(initialPage: widget.start);
  late int _index = widget.start;

  @override
  void dispose() {
    _page.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final caption = widget.images[_index].caption;
    return Scaffold(
      backgroundColor: Colors.black,
      appBar: AppBar(
        backgroundColor: Colors.black,
        foregroundColor: Colors.white,
        title: Text('${_index + 1} / ${widget.images.length}',
            style: const TextStyle(color: Colors.white)),
      ),
      body: Column(children: [
        Expanded(
          child: PageView.builder(
            controller: _page,
            itemCount: widget.images.length,
            onPageChanged: (i) => setState(() => _index = i),
            itemBuilder: (_, i) => InteractiveViewer(
                child: Center(
                    child: NetImage(widget.images[i], fit: BoxFit.contain))),
          ),
        ),
        if (caption.isNotEmpty)
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Text(caption,
                  textAlign: TextAlign.center,
                  style: const TextStyle(color: Colors.white, fontSize: 15)),
            ),
          ),
      ]),
    );
  }
}
