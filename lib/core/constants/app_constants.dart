class AppConstants {
  AppConstants._();

  // Uygulama
  static const String appName = 'Fısıltı';
  static const String appVersion = '1.0.0';
  static const String appBuildNumber = '1';

  // Firestore koleksiyon adları
  static const String usersCollection = 'users';
  static const String postsCollection = 'posts';
  static const String commentsCollection = 'comments';
  static const String likesCollection = 'likes';
  static const String notificationsCollection = 'notifications';
  static const String reportsCollection = 'reports';

  // Storage yolları
  static const String avatarsPath = 'avatars';
  static const String postImagesPath = 'post_images';

  // Pagination
  static const int defaultPageSize = 20;
  static const int commentsPageSize = 10;

  // Post sınırları
  static const int maxPostLength = 500;
  static const int minPostLength = 1;
  static const int maxCommentLength = 300;
  static const int maxImagesPerPost = 4;
  static const int maxUsernameLength = 30;
  static const int minUsernameLength = 3;

  // Cache
  static const Duration cacheExpiry = Duration(minutes: 30);
  static const Duration shortCacheExpiry = Duration(minutes: 5);

  // Animasyon süreleri
  static const Duration shortAnimation = Duration(milliseconds: 200);
  static const Duration mediumAnimation = Duration(milliseconds: 400);
  static const Duration longAnimation = Duration(milliseconds: 600);

  // Splash
  static const Duration splashDuration = Duration(seconds: 2);

  // Regex
  static final RegExp usernameRegex = RegExp(r'^[a-zA-Z0-9_]+$');
  static final RegExp emailRegex =
      RegExp(r'^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$');

  // Shared Prefs keys
  static const String prefThemeMode = 'theme_mode';
  static const String prefLanguage = 'language';
  static const String prefOnboardingDone = 'onboarding_done';
}
