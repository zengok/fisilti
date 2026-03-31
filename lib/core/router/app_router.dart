import 'package:go_router/go_router.dart';
import 'package:flutter/material.dart';
import 'package:fisilti/features/splash/splash_screen.dart';

final appRouter = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const SplashScreen(),
    ),
    // TODO: Hafta 2'de auth ve feed route'ları eklenecek
    // GoRoute(path: '/login', builder: ...),
    // GoRoute(path: '/home', builder: ...),
  ],
);
