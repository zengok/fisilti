import 'package:flutter/material.dart';

class AppColors {
  AppColors._();

  // Ana marka renkleri
  static const Color primary = Color(0xFF6C63FF);       // Mor-mavi
  static const Color primaryLight = Color(0xFF9D97FF);
  static const Color primaryDark = Color(0xFF3D35CC);

  static const Color secondary = Color(0xFFFF6584);     // Pembe-kırmızı
  static const Color secondaryLight = Color(0xFFFF97AA);
  static const Color secondaryDark = Color(0xFFCC3558);

  static const Color accent = Color(0xFF43E97B);        // Yeşil

  // Dark tema yüzeyleri
  static const Color darkBackground = Color(0xFF0D0D0D);
  static const Color darkSurface = Color(0xFF1A1A1A);
  static const Color darkSurface2 = Color(0xFF242424);
  static const Color darkSurface3 = Color(0xFF2E2E2E);
  static const Color darkDivider = Color(0xFF2A2A2A);

  // Light tema yüzeyleri
  static const Color lightBackground = Color(0xFFF8F8F8);
  static const Color lightSurface = Color(0xFFFFFFFF);
  static const Color lightSurface2 = Color(0xFFF0F0F0);
  static const Color lightDivider = Color(0xFFE0E0E0);

  // Metin renkleri
  static const Color textPrimary = Color(0xFFFFFFFF);
  static const Color textSecondary = Color(0xFFB0B0B0);
  static const Color textTertiary = Color(0xFF6E6E6E);
  static const Color textOnPrimary = Color(0xFFFFFFFF);

  static const Color textPrimaryLight = Color(0xFF1A1A1A);
  static const Color textSecondaryLight = Color(0xFF5A5A5A);

  // Durum renkleri
  static const Color success = Color(0xFF43E97B);
  static const Color warning = Color(0xFFFFB74D);
  static const Color error = Color(0xFFFF5252);
  static const Color info = Color(0xFF40C4FF);

  // Şeffaflıklar
  static Color primaryOpacity10 = primary.withOpacity(0.10);
  static Color primaryOpacity20 = primary.withOpacity(0.20);
  static Color whiteOpacity10 = Colors.white.withOpacity(0.10);
  static Color whiteOpacity5 = Colors.white.withOpacity(0.05);
}
