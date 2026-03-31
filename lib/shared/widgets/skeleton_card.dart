import 'package:flutter/material.dart';
import 'package:shimmer/shimmer.dart';
import '../../core/theme/app_colors.dart';

class SkeletonCard extends StatelessWidget {
  final double? height;
  final double? width;
  final double borderRadius;

  const SkeletonCard({
    super.key,
    this.height,
    this.width,
    this.borderRadius = 12,
  });

  @override
  Widget build(BuildContext context) {
    return Shimmer.fromColors(
      baseColor: AppColors.darkSurface2,
      highlightColor: AppColors.darkSurface3,
      child: Container(
        height: height,
        width: width ?? double.infinity,
        decoration: BoxDecoration(
          color: AppColors.darkSurface2,
          borderRadius: BorderRadius.circular(borderRadius),
        ),
      ),
    );
  }
}

class SkeletonPostCard extends StatelessWidget {
  const SkeletonPostCard({super.key});

  @override
  Widget build(BuildContext context) {
    return Shimmer.fromColors(
      baseColor: AppColors.darkSurface2,
      highlightColor: AppColors.darkSurface3,
      child: Container(
        margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: AppColors.darkSurface2,
          borderRadius: BorderRadius.circular(16),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Başlık satırı (avatar + username)
            Row(
              children: [
                _box(40, 40, radius: 20),
                const SizedBox(width: 12),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _box(120, 14),
                    const SizedBox(height: 6),
                    _box(80, 11),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 16),
            // İçerik satırları
            _box(double.infinity, 14),
            const SizedBox(height: 8),
            _box(double.infinity, 14),
            const SizedBox(height: 8),
            _box(200, 14),
            const SizedBox(height: 16),
            // Alt satır (like, comment)
            Row(
              children: [
                _box(60, 12),
                const SizedBox(width: 16),
                _box(60, 12),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _box(double width, double height, {double radius = 8}) {
    return Container(
      width: width,
      height: height,
      decoration: BoxDecoration(
        color: AppColors.darkSurface3,
        borderRadius: BorderRadius.circular(radius),
      ),
    );
  }
}

class SkeletonFeedList extends StatelessWidget {
  final int itemCount;

  const SkeletonFeedList({super.key, this.itemCount = 5});

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      physics: const NeverScrollableScrollPhysics(),
      shrinkWrap: true,
      itemCount: itemCount,
      itemBuilder: (_, __) => const SkeletonPostCard(),
    );
  }
}
