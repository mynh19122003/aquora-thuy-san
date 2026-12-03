import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:speech_to_text/speech_to_text.dart';

import '../theme.dart';
import 'permissions.dart';
import 'widgets.dart';

/// Nút micro: nói triệu chứng, chữ được điền vào ô [controller] (nối thêm vào phần đã gõ).
/// Dùng bộ nhận dạng giọng nói có sẵn của máy, ưu tiên tiếng Việt.
class VoiceInputButton extends StatefulWidget {
  const VoiceInputButton({super.key, required this.controller, this.autoStart = false});

  // Plugin Windows đang ở bản beta và chỉ liệt kê ngôn ngữ tiếng Anh.
  static bool get supported => defaultTargetPlatform != TargetPlatform.windows;

  final TextEditingController controller;

  /// Bắt đầu nghe ngay khi nút hiện (khi người dùng bấm "Nói triệu chứng" ở Trang chủ).
  final bool autoStart;

  @override
  State<VoiceInputButton> createState() => _VoiceInputButtonState();
}

class _VoiceInputButtonState extends State<VoiceInputButton> {
  final _speech = SpeechToText();
  bool _ready = false, _listening = false, _starting = false;
  String _before = '';

  @override
  void initState() {
    super.initState();
    if (widget.autoStart) WidgetsBinding.instance.addPostFrameCallback((_) => _toggle());
  }

  @override
  void dispose() {
    _speech.cancel();
    super.dispose();
  }

  Future<bool> _init() async {
    if (_ready) return true;
    try {
      final permitted = await _speech.hasPermission;
      if (!mounted) return false;
      if (!permitted &&
          !await confirmPermission(
            context,
            title: 'Dùng micro để nhập bằng giọng nói?',
            explanation: 'Điện thoại sẽ chuyển lời bạn nói thành chữ và điền vào ô đang nhập. '
                'Bạn vẫn có thể gõ bằng bàn phím.',
          )) {
        return false;
      }
      if (!mounted) return false;
      _ready = await _speech.initialize(
        onStatus: (s) {
          if ((s == 'done' || s == 'notListening') && mounted) setState(() => _listening = false);
        },
        onError: (e) {
          if (!mounted) return;
          setState(() => _listening = false);
          if (e.errorMsg != 'error_no_match' && e.errorMsg != 'error_speech_timeout') {
            showSnack(context, 'Chưa nghe được, bấm micro và nói lại gần máy hơn.');
          }
        },
      );
    } catch (_) {
      _ready = false;
    }
    if (!_ready && mounted) {
      showSnack(context, 'Chưa dùng được nhập giọng nói. Kiểm tra quyền micro và nhận dạng giọng nói trong Cài đặt.');
    }
    return _ready;
  }

  Future<void> _toggle() async {
    if (!mounted || _starting) return;
    if (_listening) {
      await _speech.stop();
      if (mounted) setState(() => _listening = false);
      return;
    }
    _starting = true;
    try {
      if (await _init() && mounted) await _listen();
    } finally {
      _starting = false;
    }
  }

  Future<void> _listen() async {
    // Ưu tiên tiếng Việt nếu máy có; không có thì để máy tự chọn.
    final locales = await _speech.locales();
    if (!mounted) return;
    final vi = locales.where((l) => l.localeId.toLowerCase().startsWith('vi')).firstOrNull;
    final text = widget.controller.text.trim();
    _before = text.isEmpty ? '' : '$text ';
    setState(() => _listening = true);
    await _speech.listen(
      listenOptions: SpeechListenOptions(
        partialResults: true,
        listenMode: ListenMode.dictation,
        localeId: vi?.localeId,
        listenFor: const Duration(seconds: 60),
        pauseFor: const Duration(seconds: 5),
      ),
      onResult: (r) {
        if (!mounted) return;
        widget.controller.text = '$_before${r.recognizedWords}';
        widget.controller.selection = TextSelection.collapsed(offset: widget.controller.text.length);
      },
    );
  }

  @override
  Widget build(BuildContext context) => Tooltip(
        message: _listening ? 'Dừng nghe' : 'Nói triệu chứng',
        child: IconButton(
          onPressed: _toggle,
          style: IconButton.styleFrom(
            backgroundColor: _listening ? AppColors.bad : AppColors.brandSoft,
            foregroundColor: _listening ? Colors.white : AppColors.brand,
          ),
          icon: Icon(_listening ? Icons.stop_rounded : Icons.mic_none_rounded),
          tooltip: null,
        ),
      );
}
