# Fısıltı 🤫

Anonim sosyal paylaşım uygulaması — Flutter + Firebase

## Hafta 1 Tamamlananlar

- [x] Flutter proje yapısı (`lib/core`, `lib/features`, `lib/shared`)
- [x] Tüm bağımlılıklar (`pubspec.yaml`)
- [x] Firebase bağlantısı (placeholder config)
- [x] Dark/Light tema sistemi
- [x] Renk paleti (`AppColors`)
- [x] Font sistemi — Nunito (`AppTextStyles`)
- [x] Sabitler (`AppConstants`)
- [x] 12 kategori (`AppCategories`)
- [x] Türkçe ve İngilizce string'ler
- [x] `UserModel` — fromJson/toJson/copyWith
- [x] `PostModel` — fromJson/toJson/copyWith
- [x] `CommentModel` — fromJson/toJson/copyWith
- [x] Splash Screen (animasyonlu)
- [x] Skeleton ekranlar (shimmer)
- [x] Unit testler (User, Post, Comment)

## Sonraki Adımlar (Hafta 2)

- Firebase Auth (email + Google)
- Kullanıcı kayıt / giriş ekranları
- Riverpod auth provider
- Protected routes

## Firebase Kurulumu

1. [Firebase Console](https://console.firebase.google.com)'da proje oluştur
2. Android/iOS uygulaması ekle
3. `flutterfire configure` çalıştır
4. `lib/core/firebase/firebase_options.dart` otomatik güncellenecek

## Proje Yapısı

```
lib/
├── core/
│   ├── constants/     # AppConstants, AppCategories
│   ├── firebase/      # FirebaseOptions, FirestoreService
│   ├── l10n/          # StringsTr, StringsEn
│   ├── router/        # GoRouter config
│   └── theme/         # AppTheme, AppColors, AppTextStyles
├── features/
│   ├── comment/models/
│   ├── post/models/
│   ├── splash/
│   └── user/models/
└── shared/
    └── widgets/       # SkeletonCard, SkeletonPostCard
```
