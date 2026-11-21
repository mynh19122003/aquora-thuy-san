import 'package:flutter/material.dart';
import 'package:speech_to_text/speech_to_text.dart';

import '../theme.dart';
import 'widgets.dart';

/// Nút micro: nói triệu chứng, chữ được điền vào ô [controller] (nối thêm vào phần đã gõ).
/// Dùng bộ nhận dạng giọng nói có sẵn của máy (iOS, Android, Windows), tiếng Việt.
class VoiceInputButton extends StatefulWidget {
  const VoiceInputButton({super.key, required this.controller, this.autoStart = false});

  final TextEditingController controller;

  /// Bắt đầu nghe ngay khi nút hiện (khi người dùng bấm "Nói triệu chứng" ở Trang chủ).
  final bool autoStart;

  @override
  State<VoiceInputButton> createState() => _VoiceInputButtonState();
}

class _VoiceInputButtonState extends State<VoiceInputButton> {
  final _speech = SpeechToText();
  bool _ready = false, _listening = false;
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
    return _ready;
  }

  Future<void> _toggle() async {
    if (_listening) {
      await _speech.stop();
      setState(() => _listening = false);
      return;
    }
    if (!await _init()) {
      if (mounted) {
        showSnack(context, 'Máy chưa cho dùng micro / nhận giọng nói. Mở Cài đặt để cấp quyền, hoặc gõ chữ.');
      }
      return;
    }
    // Ưu tiên tiếng Việt nếu máy có; không có thì để máy tự chọn.
    final locales = await _speech.locales();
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
