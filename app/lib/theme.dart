import 'package:flutter/material.dart';

/// Font chữ của toàn app (đóng gói trong assets/fonts).
const appFontFamily = 'Arimo';

/// Bảng màu theo bản thiết kế mới (xám xanh trầm, nền trắng ngà, màu cát và đồng thau).
class AppColors {
  static const brand = Color(0xFF2E454B);
  static const brandSoft = Color(0xFFE6ECEC);
  static const mist = Color(0xFFEDF1F0);
  static const sand = Color(0xFFF0EADF);
  static const bg = Color(0xFFF4F3EF);
  static const surface = Colors.white;
  static const accent = Color(0xFF85663B);
  static const text = Color(0xFF1D2326);
  static const muted = Color(0xFF66706F);
  static const line = Color(0xFFE5E2DB);
  static const ok = Color(0xFF3F7258);
  static const okSoft = Color(0xFFE3EEE7);
  static const warn = Color(0xFF87590F);
  static const warnSoft = Color(0xFFF5EBD8);
  static const bad = Color(0xFF9B3D33);
  static const badSoft = Color(0xFFF6E4E1);
}

/// Bo góc và đổ bóng dùng chung.
class AppShape {
  static const double card = 20;
  static const double control = 16;
  static const double field = 14;

  static const shadow = [
    BoxShadow(color: Color(0x0A1D2326), blurRadius: 2, offset: Offset(0, 1)),
    BoxShadow(color: Color(0x0F1D2326), blurRadius: 24, offset: Offset(0, 8)),
  ];
}

/// Điểm ngắt bề rộng: dưới [compact] là điện thoại, từ [wide] trở lên dùng thanh bên.
class Breakpoints {
  static const double compact = 600;
  static const double wide = 840;

  /// Chiều cao tối thiểu để đặt thanh điều hướng bên trái (5 mục + tên app).
  static const double railMinHeight = 520;
}

ThemeData buildTheme() {
  final scheme = ColorScheme.fromSeed(
    seedColor: AppColors.brand,
    primary: AppColors.brand,
    onPrimary: Colors.white,
    secondary: AppColors.accent,
    surface: AppColors.surface,
    error: AppColors.bad,
  );
  final base = ThemeData(
    colorScheme: scheme,
    useMaterial3: true,
    fontFamily: appFontFamily,
    scaffoldBackgroundColor: AppColors.bg,
  );
  // Arimo là font không chân cùng kích thước chữ với Arial. Android/iOS không có sẵn Arial nên dùng Arimo cho mọi nền tảng.
  final text = base.textTheme.apply(fontFamily: appFontFamily, bodyColor: AppColors.text, displayColor: AppColors.text);

  OutlineInputBorder border(Color c, [double w = 1]) => OutlineInputBorder(
        borderRadius: BorderRadius.circular(AppShape.field),
        borderSide: BorderSide(color: c, width: w),
      );

  return base.copyWith(
    textTheme: text,
    appBarTheme: AppBarTheme(
      backgroundColor: AppColors.bg,
      surfaceTintColor: Colors.transparent,
      elevation: 0,
      scrolledUnderElevation: 0,
      centerTitle: true,
      titleTextStyle: text.titleLarge?.copyWith(fontSize: 19, fontWeight: FontWeight.w700, letterSpacing: -.2),
    ),
    cardTheme: CardThemeData(
      color: AppColors.surface,
      surfaceTintColor: Colors.transparent,
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.card)),
    ),
    dividerTheme: const DividerThemeData(color: AppColors.line, space: 1, thickness: 1),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size(64, 54),
        backgroundColor: AppColors.brand,
        foregroundColor: Colors.white,
        textStyle: const TextStyle(fontFamily: appFontFamily, fontSize: 15, fontWeight: FontWeight.w600),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.control)),
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        minimumSize: const Size(64, 54),
        foregroundColor: AppColors.brand,
        backgroundColor: AppColors.surface,
        side: const BorderSide(color: AppColors.line),
        textStyle: const TextStyle(fontFamily: appFontFamily, fontSize: 15, fontWeight: FontWeight.w600),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.control)),
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        foregroundColor: AppColors.brand,
        textStyle: const TextStyle(fontFamily: appFontFamily, fontSize: 14, fontWeight: FontWeight.w600),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: AppColors.surface,
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 15),
      hintStyle: const TextStyle(fontFamily: appFontFamily, color: AppColors.muted),
      border: border(AppColors.line),
      enabledBorder: border(AppColors.line),
      focusedBorder: border(AppColors.brand, 1.5),
      errorBorder: border(AppColors.bad),
      focusedErrorBorder: border(AppColors.bad, 1.5),
    ),
    chipTheme: ChipThemeData(
      backgroundColor: AppColors.surface,
      selectedColor: AppColors.brand,
      side: const BorderSide(color: AppColors.line),
      labelStyle: const TextStyle(fontFamily: appFontFamily, fontSize: 13, color: AppColors.text),
      secondaryLabelStyle: const TextStyle(fontFamily: appFontFamily, fontSize: 13, color: Colors.white),
      checkmarkColor: Colors.white,
      showCheckmark: false,
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 8),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
    ),
    navigationBarTheme: NavigationBarThemeData(
      backgroundColor: AppColors.surface,
      surfaceTintColor: Colors.transparent,
      indicatorColor: AppColors.brandSoft,
      height: 68,
      labelTextStyle: WidgetStateProperty.resolveWith((s) => TextStyle(
            fontFamily: appFontFamily,
            fontSize: 11,
            fontWeight: s.contains(WidgetState.selected) ? FontWeight.w700 : FontWeight.w400,
            color: s.contains(WidgetState.selected) ? AppColors.brand : AppColors.muted,
          )),
      iconTheme: WidgetStateProperty.resolveWith(
          (s) => IconThemeData(size: 22, color: s.contains(WidgetState.selected) ? AppColors.brand : AppColors.muted)),
    ),
    navigationRailTheme: const NavigationRailThemeData(
      backgroundColor: AppColors.surface,
      indicatorColor: AppColors.brandSoft,
      selectedIconTheme: IconThemeData(color: AppColors.brand),
      unselectedIconTheme: IconThemeData(color: AppColors.muted),
      selectedLabelTextStyle:
          TextStyle(fontFamily: appFontFamily, fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.brand),
      unselectedLabelTextStyle: TextStyle(fontFamily: appFontFamily, fontSize: 12, color: AppColors.muted),
    ),
    snackBarTheme: SnackBarThemeData(
      behavior: SnackBarBehavior.floating,
      backgroundColor: AppColors.text,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.field)),
    ),
    progressIndicatorTheme: const ProgressIndicatorThemeData(color: AppColors.brand),
  );
}
