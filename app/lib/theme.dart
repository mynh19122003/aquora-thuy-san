import 'package:flutter/material.dart';

const appFontFamily = 'Inter';

class AppColors {
  static const brand = Color(0xFF0B6E6B);
  static const brandBright = Color(0xFF12A99C);
  static const brandSoft = Color(0xFFD8F0EC);
  static const brandWash = Color(0xFFEAF7F5);
  static const navy = Color(0xFF0F3B57);
  static const bgTop = Color(0xFFE4F3F6);
  static const bg = Color(0xFFF2F8F9);
  static const surface = Colors.white;
  static const text = Color(0xFF0F2E3D);
  static const muted = Color(0xFF3D5560);
  static const line = Color(0xFFE3ECEE);
  static const border = Color(0xFFC3D3D8);
  static const controlBorder = Color(0xFF65838D);
  static const ok = Color(0xFF14783A);
  static const okSoft = Color(0xFFE3F5E8);
  static const warn = Color(0xFF9A5B00);
  static const warnSoft = Color(0xFFFFF1D6);
  static const bad = Color(0xFFB42318);
  static const badSoft = Color(0xFFFDE8E8);
  static const danger = Color(0xFFC0262D);
  static const dangerSoft = Color(0xFFFDECEC);
  static const wave = Color(0xFF8FD3CC);
  static const navShadow = Color(0x220E505A);
  static const brandDivider = Color(0xFF9DB8C0);
  static const waterClear = Color(0xFFD9ECEF);
  static const waterPale = Color(0xFFB4DDA0);
  static const waterGreen = Color(0xFF7FBE75);
  static const waterDeep = Color(0xFF3F8E4A);
  static const waterBrown = Color(0xFF596535);

  static const mist = brandWash;
  static const sand = warnSoft;
  static const accent = brand;

  static const pageGradient = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: [bgTop, bg, bg],
    stops: [0, .22, 1],
  );
  static const cardGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [surface, brandWash],
  );
  // Điểm cuối đủ tương phản với chữ trắng trên cả nút.
  static const buttonGradient = LinearGradient(colors: [brand, Color(0xFF0F7E76)]);
}

class AppShape {
  static const double card = 20;
  static const double hero = 22;
  static const double control = 14;
  static const double field = 14;
  static const double tile = 12;
  static const double nav = 16;
  static const double pill = 999;

  static const shadow = [BoxShadow(color: Color(0x140E505A), blurRadius: 18, offset: Offset(0, 6))];
  static const buttonShadow = [BoxShadow(color: Color(0x470B6E6B), blurRadius: 14, offset: Offset(0, 6))];
}

class AppSpace {
  static const double gutter = 16;
  static const double gap = 12;
  static const double cardPad = 14;
  static const double touch = 48;
  static const double button = 54;
}

class AppType {
  static const body = TextStyle(fontFamily: appFontFamily, fontSize: 16, color: AppColors.text, height: 1.4);
  static const caption = TextStyle(fontFamily: appFontFamily, fontSize: 14, color: AppColors.muted, height: 1.38);
  static const label =
      TextStyle(fontFamily: appFontFamily, fontSize: 13, color: AppColors.muted, fontWeight: FontWeight.w700);
  static const cardTitle = TextStyle(
      fontFamily: appFontFamily, fontSize: 17, color: AppColors.navy, fontWeight: FontWeight.w800, height: 1.24);
  static const screenTitle = TextStyle(
      fontFamily: appFontFamily,
      fontSize: 25,
      color: AppColors.navy,
      fontWeight: FontWeight.w800,
      letterSpacing: -.75,
      height: 1.16);
  static const button = TextStyle(fontFamily: appFontFamily, fontSize: 17, fontWeight: FontWeight.w800, height: 1.24);
}

class AppPhotos {
  static const pond = 'assets/photos/ao.webp';
  static const fish = 'assets/photos/ca.webp';
  static const water = 'assets/photos/nuoc.webp';
  static const feeding = 'assets/photos/an.webp';
  static const feedPellets = 'assets/photos/cam-vien.webp';
  static const farmerFeeding = 'assets/photos/cho-an.webp';
  static const sickShrimp = 'assets/photos/tom-benh.webp';
  static const pondWater = 'assets/photos/nuoc-ao.webp';
  static const hemorrhagicFish = 'assets/photos/benh-xuat-huyet.webp';
  static const pondWaterColors = 'assets/photos/mau-nuoc-ao.webp';
  static const scatteringFeed = 'assets/photos/rai-cam.webp';
  static const weighingFeed = 'assets/photos/can-cam.webp';
  static const pondLabel = 'Nhìn từ trên cao xuống các ao nuôi';
  static const fishLabel = 'Cá rô phi đang bơi';
  static const waterLabel = 'Gợn sóng trên mặt nước';
  static const feedingLabel = 'Đàn cá ăn trên mặt ao';
  static const feedPelletsLabel = 'Thức ăn dạng viên cho tôm nuôi';
  static const farmerFeedingLabel = 'Người nuôi rải cám cho cá trong lồng bè';
  static const sickShrimpLabel = 'Tôm trên nền xanh, có vùng đỏ gần mang và các đốm nhạt trên vỏ';
  static const pondWaterLabel = 'Mặt nước ao nuôi tôm có màu xanh xám';
  static const hemorrhagicFishLabel = 'Cá rô phi nằm trong vợt, có đốm xuất huyết đỏ trên thân và vây';
  static const pondWaterColorsLabel = 'Mặt nước ao xanh đọt chuối với một vùng bọt do quạt nước tạo ra';
  static const scatteringFeedLabel = 'Người nuôi ghi chép bên ao tôm có dàn quạt nước';
  static const weighingFeedLabel = 'Hai bàn tay vốc cám viên bên ao nuôi';
}

class Breakpoints {
  static const double compact = 600;
  static const double wide = 840;
  static const double railMinHeight = 520;
}

ThemeData buildTheme() {
  final scheme = ColorScheme.fromSeed(
    seedColor: AppColors.brand,
    primary: AppColors.brand,
    onPrimary: Colors.white,
    secondary: AppColors.brand,
    secondaryContainer: AppColors.brandSoft,
    onSecondaryContainer: AppColors.brand,
    surface: AppColors.surface,
    onSurface: AppColors.text,
    onSurfaceVariant: AppColors.muted,
    outline: AppColors.controlBorder,
    error: AppColors.bad,
  );
  final base = ThemeData(
    colorScheme: scheme,
    useMaterial3: true,
    fontFamily: appFontFamily,
    scaffoldBackgroundColor: AppColors.bg,
    materialTapTargetSize: MaterialTapTargetSize.padded,
  );
  final text = base.textTheme.apply(fontFamily: appFontFamily, bodyColor: AppColors.text, displayColor: AppColors.navy);
  OutlineInputBorder border(Color color, [double width = 1]) => OutlineInputBorder(
        borderRadius: BorderRadius.circular(AppShape.field),
        borderSide: BorderSide(color: color, width: width),
      );
  final controlShape = RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.control));

  return base.copyWith(
    textTheme: text.copyWith(
      bodyLarge: AppType.body,
      bodyMedium: AppType.body,
      bodySmall: AppType.caption,
      titleLarge: AppType.screenTitle,
      titleMedium: AppType.cardTitle,
      titleSmall: AppType.cardTitle,
      labelLarge: AppType.button,
      labelMedium: AppType.caption,
      labelSmall: AppType.label,
    ),
    appBarTheme: const AppBarTheme(
      backgroundColor: AppColors.bgTop,
      surfaceTintColor: Colors.transparent,
      elevation: 0,
      scrolledUnderElevation: 0,
      centerTitle: false,
      titleTextStyle: AppType.screenTitle,
    ),
    cardTheme: CardThemeData(
      color: AppColors.surface,
      surfaceTintColor: Colors.transparent,
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.card)),
    ),
    dialogTheme: DialogThemeData(
      backgroundColor: AppColors.surface,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.card)),
      titleTextStyle: AppType.screenTitle,
      contentTextStyle: AppType.body,
    ),
    dividerTheme: const DividerThemeData(color: AppColors.line, space: 1, thickness: 1),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size(AppSpace.touch, AppSpace.button),
        backgroundColor: AppColors.brand,
        foregroundColor: Colors.white,
        textStyle: AppType.button,
        shape: controlShape,
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        minimumSize: const Size(AppSpace.touch, AppSpace.touch),
        foregroundColor: AppColors.brand,
        backgroundColor: AppColors.surface,
        side: const BorderSide(color: AppColors.controlBorder),
        textStyle: AppType.body.copyWith(fontWeight: FontWeight.w700),
        shape: controlShape,
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        minimumSize: const Size(AppSpace.touch, AppSpace.touch),
        foregroundColor: AppColors.brand,
        textStyle: AppType.body.copyWith(fontWeight: FontWeight.w700),
      ),
    ),
    iconButtonTheme: const IconButtonThemeData(
        style: ButtonStyle(
      minimumSize: WidgetStatePropertyAll(Size.square(AppSpace.touch)),
    )),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: AppColors.surface,
      contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
      hintStyle: AppType.body.copyWith(color: AppColors.muted),
      labelStyle: AppType.body.copyWith(color: AppColors.muted),
      errorStyle: AppType.caption.copyWith(color: AppColors.bad),
      border: border(AppColors.controlBorder),
      enabledBorder: border(AppColors.controlBorder),
      focusedBorder: border(AppColors.brand, 2),
      errorBorder: border(AppColors.bad),
      focusedErrorBorder: border(AppColors.bad, 2),
    ),
    chipTheme: ChipThemeData(
      backgroundColor: AppColors.surface,
      selectedColor: AppColors.brand,
      side: BorderSide.none,
      labelStyle: AppType.body.copyWith(fontWeight: FontWeight.w700),
      secondaryLabelStyle: AppType.body.copyWith(color: Colors.white, fontWeight: FontWeight.w700),
      checkmarkColor: Colors.white,
      showCheckmark: false,
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 9),
      shape: const StadiumBorder(),
    ),
    navigationBarTheme: NavigationBarThemeData(
      backgroundColor: AppColors.surface,
      surfaceTintColor: Colors.transparent,
      indicatorColor: AppColors.brandSoft,
      indicatorShape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.nav)),
      height: 70,
      labelTextStyle: WidgetStateProperty.resolveWith(
          (s) => AppType.label.copyWith(color: s.contains(WidgetState.selected) ? AppColors.brand : AppColors.muted)),
      iconTheme: WidgetStateProperty.resolveWith(
          (s) => IconThemeData(size: 26, color: s.contains(WidgetState.selected) ? AppColors.brand : AppColors.muted)),
    ),
    navigationRailTheme: NavigationRailThemeData(
      backgroundColor: AppColors.surface,
      indicatorColor: AppColors.brandSoft,
      indicatorShape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.nav)),
      selectedIconTheme: const IconThemeData(color: AppColors.brand),
      unselectedIconTheme: const IconThemeData(color: AppColors.muted),
      selectedLabelTextStyle: AppType.label.copyWith(color: AppColors.brand),
      unselectedLabelTextStyle: AppType.label,
    ),
    snackBarTheme: SnackBarThemeData(
      behavior: SnackBarBehavior.floating,
      backgroundColor: AppColors.text,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppShape.field)),
    ),
    progressIndicatorTheme: const ProgressIndicatorThemeData(color: AppColors.brand),
  );
}
