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
        semanticLabel: image.caption.isEmpty ? 'Ảnh trong thư viện' : image.caption,
        loadingBuilder: (_, child, p) => p == null ? child : const ColoredBox(color: AppColors.mist),
        errorBuilder: (_, __, ___) => const ColoredBox(
          color: AppColors.mist,
          child: Center(child: Icon(Icons.broken_image_outlined, color: AppColors.muted)),
        ),
      );
}

/// Bộ ảnh có thể lướt hoặc chuyển bằng nút, kèm chú thích và vị trí.
/// Chạm vào ảnh để xem toàn màn hình, phóng to được. Chưa có ảnh thì không hiện gì (không chiếm chỗ của nội dung chính).
class AutoGallery extends StatefulWidget {
  const AutoGallery({super.key, required this.images, this.aspectRatio = 16 / 9, this.bottomSpacing = 14});

  final List<MediaImage> images;
  final double aspectRatio;
  final double bottomSpacing;

  @override
  State<AutoGallery> createState() => _AutoGalleryState();
}

class _AutoGalleryState extends State<AutoGallery> {
  final _page = PageController();
  Timer? _timer;
  int _index = 0;
  bool _paused = false;
  bool _focused = false;

  int get _count => widget.images.length;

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
    if (_count < 2 || _paused || _focused) return;
    _timer = Timer.periodic(const Duration(seconds: 4), (_) {
      if (!mounted || !_page.hasClients) return;
      if (MediaQuery.maybeDisableAnimationsOf(context) ?? false) return;
      _step(1);
    });
  }

  void _step(int offset) {
    if (!_page.hasClients || _count < 2) return;
    final target = (_index + offset) % _count;
    if (MediaQuery.disableAnimationsOf(context)) {
      _page.jumpToPage(target);
    } else {
      _page.animateToPage(target, duration: const Duration(milliseconds: 350), curve: Curves.easeOut);
    }
  }

  @override
  void dispose() {
    _timer?.cancel();
    _page.dispose();
    super.dispose();
  }

  Future<void> _openFull(int start) async {
    _timer?.cancel();
    await Navigator.of(context, rootNavigator: true).push(MaterialPageRoute(
      fullscreenDialog: true,
      builder: (_) => _FullGallery(images: widget.images, start: start),
    ));
    if (mounted) _restart();
  }

  @override
  Widget build(BuildContext context) {
    if (_count == 0) return const SizedBox.shrink();
    return Padding(
      padding: EdgeInsets.only(bottom: widget.bottomSpacing),
      child: Focus(
        onFocusChange: (value) {
          _focused = value;
          _restart();
        },
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          LayoutBuilder(builder: (context, c) {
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
                    itemBuilder: (_, i) => Semantics(
                      button: true,
                      label: widget.images[i].caption.isEmpty ? 'Xem ảnh' : 'Xem ảnh: ${widget.images[i].caption}',
                      child: Material(
                        child: InkWell(onTap: () => _openFull(i), child: NetImage(widget.images[i])),
                      ),
                    ),
                  ),
                ]),
              ),
            );
          }),
          if (widget.images[_index].caption.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Text(widget.images[_index].caption, style: AppType.body),
            ),
          if (_count > 1)
            Wrap(alignment: WrapAlignment.center, crossAxisAlignment: WrapCrossAlignment.center, spacing: 8, children: [
              IconButton(tooltip: 'Ảnh trước', icon: const Icon(Icons.chevron_left), onPressed: () => _step(-1)),
              Text('${_index + 1} / $_count', style: AppType.caption),
              IconButton(tooltip: 'Ảnh tiếp theo', icon: const Icon(Icons.chevron_right), onPressed: () => _step(1)),
              if (!MediaQuery.disableAnimationsOf(context))
                IconButton(
                  tooltip: _paused ? 'Bật tự chuyển ảnh' : 'Dừng tự chuyển ảnh',
                  icon: Icon(_paused ? Icons.play_arrow_rounded : Icons.pause_rounded),
                  onPressed: () {
                    setState(() => _paused = !_paused);
                    _restart();
                  },
                ),
            ]),
        ]),
      ),
    );
  }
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
        title: Text('${_index + 1} / ${widget.images.length}', style: const TextStyle(color: Colors.white)),
      ),
      body: Column(children: [
        Expanded(
          child: PageView.builder(
            controller: _page,
            itemCount: widget.images.length,
            onPageChanged: (i) => setState(() => _index = i),
            itemBuilder: (_, i) =>
                InteractiveViewer(child: Center(child: NetImage(widget.images[i], fit: BoxFit.contain))),
          ),
        ),
        if (widget.images.length > 1)
          Wrap(alignment: WrapAlignment.center, children: [
            IconButton(
              tooltip: 'Ảnh trước',
              color: Colors.white,
              icon: const Icon(Icons.chevron_left),
              onPressed: _index == 0 ? null : () => _page.jumpToPage(_index - 1),
            ),
            IconButton(
              tooltip: 'Ảnh tiếp theo',
              color: Colors.white,
              icon: const Icon(Icons.chevron_right),
              onPressed: _index + 1 == widget.images.length ? null : () => _page.jumpToPage(_index + 1),
            ),
          ]),
        if (caption.isNotEmpty)
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Text(caption, textAlign: TextAlign.center, style: AppType.body.copyWith(color: Colors.white)),
            ),
          ),
      ]),
    );
  }
}
