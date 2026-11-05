import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// Cùng bảng màu với website: xanh rêu trầm, nền trắng ngà, điểm nhấn đồng thau.
class AppColors {
  static const brand = Color(0xFF234B43);
  static const brandSoft = Color(0xFFE5ECE9);
  static const bg = Color(0xFFF6F5F1);
  static const surface = Colors.white;
  static const accent = Color(0xFFA8875A);
  static const text = Color(0xFF1F2523);
  static const muted = Color(0xFF6B6F6C);
  static const line = Color(0xFFE2DFD8);
  static const ok = Color(0xFF3E7D5A);
  static const warn = Color(0xFFC08A2E);
  static const bad = Color(0xFFB4483C);
}

ThemeData buildTheme() {
  final scheme = ColorScheme.fromSeed(
    seedColor: AppColors.brand,
    primary: AppColors.brand,
    secondary: AppColors.accent,
    surface: AppColors.surface,
  );
  final base = ThemeData(colorScheme: scheme, useMaterial3: true, scaffoldBackgroundColor: AppColors.bg);
  // Arimo là font không chân cùng kích thước chữ với Arial. Android/iOS không có sẵn Arial nên dùng Arimo cho mọi nền tảng.
  final text = GoogleFonts.arimoTextTheme(base.textTheme).apply(bodyColor: AppColors.text, displayColor: AppColors.text);
  return base.copyWith(textTheme: text);
}
