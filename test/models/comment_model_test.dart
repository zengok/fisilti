import 'package:flutter_test/flutter_test.dart';
import 'package:fisilti/features/comment/models/comment_model.dart';

void main() {
  group('CommentModel', () {
    final now = DateTime(2026, 1, 1, 12, 0);

    final testComment = CommentModel(
      id: 'comment-789',
      postId: 'post-123',
      authorId: 'user-456',
      authorUsername: 'commenter',
      content: 'Bu bir yorum',
      createdAt: now,
    );

    test('fromJson → toJson round-trip', () {
      final json = testComment.toJson();
      final restored = CommentModel.fromJson({...json, 'createdAt': now});

      expect(restored.id, testComment.id);
      expect(restored.postId, testComment.postId);
      expect(restored.content, testComment.content);
      expect(restored.authorId, testComment.authorId);
    });

    test('isReply — ana yorum', () {
      expect(testComment.isReply, false);
    });

    test('isReply — yanıt yorum', () {
      final reply = testComment.copyWith(parentCommentId: 'comment-000');
      expect(reply.isReply, true);
    });

    test('displayAuthor — anonim', () {
      final anon = testComment.copyWith(isAnonymous: true);
      expect(anon.displayAuthor, 'Anonim');
    });

    test('displayAuthor — gerçek', () {
      expect(testComment.displayAuthor, 'commenter');
    });

    test('varsayılan değerler doğru', () {
      final minimal = CommentModel(
        id: 'c',
        postId: 'p',
        authorId: 'u',
        content: 'içerik',
        createdAt: now,
      );
      expect(minimal.likesCount, 0);
      expect(minimal.repliesCount, 0);
      expect(minimal.isAnonymous, false);
      expect(minimal.isEdited, false);
      expect(minimal.isDeleted, false);
      expect(minimal.parentCommentId, isNull);
    });

    test('copyWith çalışıyor', () {
      final updated = testComment.copyWith(content: 'güncellendi', likesCount: 5);
      expect(updated.content, 'güncellendi');
      expect(updated.likesCount, 5);
      expect(updated.postId, testComment.postId);
    });
  });
}
