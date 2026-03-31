import 'package:flutter_test/flutter_test.dart';
import 'package:fisilti/features/post/models/post_model.dart';

void main() {
  group('PostModel', () {
    final now = DateTime(2026, 1, 1, 12, 0);

    final testPost = PostModel(
      id: 'post-123',
      authorId: 'user-456',
      authorUsername: 'whisper_user',
      isAnonymous: false,
      content: 'Bu bir test fısıltısı',
      categoryId: 'general',
      likesCount: 42,
      commentsCount: 7,
      createdAt: now,
    );

    test('fromJson → toJson round-trip', () {
      final json = testPost.toJson();
      final restored = PostModel.fromJson({...json, 'createdAt': now});

      expect(restored.id, testPost.id);
      expect(restored.authorId, testPost.authorId);
      expect(restored.content, testPost.content);
      expect(restored.categoryId, testPost.categoryId);
      expect(restored.likesCount, testPost.likesCount);
      expect(restored.commentsCount, testPost.commentsCount);
    });

    test('varsayılan değerler doğru', () {
      final minimal = PostModel(
        id: 'min',
        authorId: 'user',
        content: 'içerik',
        createdAt: now,
      );
      expect(minimal.isAnonymous, true);
      expect(minimal.categoryId, 'general');
      expect(minimal.imageUrls, isEmpty);
      expect(minimal.likesCount, 0);
      expect(minimal.visibility, PostVisibility.everyone);
    });

    test('displayAuthor — anonim post', () {
      final anon = testPost.copyWith(isAnonymous: true);
      expect(anon.displayAuthor, 'Anonim');
    });

    test('displayAuthor — gerçek kullanıcı', () {
      expect(testPost.displayAuthor, 'whisper_user');
    });

    test('copyWith çalışıyor', () {
      final updated = testPost.copyWith(likesCount: 100, content: 'güncellendi');
      expect(updated.likesCount, 100);
      expect(updated.content, 'güncellendi');
      expect(updated.authorId, testPost.authorId);
    });
  });
}
