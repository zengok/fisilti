import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:equatable/equatable.dart';

class CommentModel extends Equatable {
  final String id;
  final String postId;
  final String authorId;
  final String? authorUsername;
  final String? authorAvatarUrl;
  final bool isAnonymous;
  final String content;
  final String? parentCommentId; // null = ana yorum, dolu = yanıt
  final int likesCount;
  final int repliesCount;
  final bool isEdited;
  final bool isDeleted;
  final DateTime createdAt;
  final DateTime? updatedAt;

  const CommentModel({
    required this.id,
    required this.postId,
    required this.authorId,
    this.authorUsername,
    this.authorAvatarUrl,
    this.isAnonymous = false,
    required this.content,
    this.parentCommentId,
    this.likesCount = 0,
    this.repliesCount = 0,
    this.isEdited = false,
    this.isDeleted = false,
    required this.createdAt,
    this.updatedAt,
  });

  bool get isReply => parentCommentId != null;

  factory CommentModel.fromJson(Map<String, dynamic> json) {
    return CommentModel(
      id: json['id'] as String,
      postId: json['postId'] as String,
      authorId: json['authorId'] as String,
      authorUsername: json['authorUsername'] as String?,
      authorAvatarUrl: json['authorAvatarUrl'] as String?,
      isAnonymous: json['isAnonymous'] as bool? ?? false,
      content: json['content'] as String,
      parentCommentId: json['parentCommentId'] as String?,
      likesCount: (json['likesCount'] as num?)?.toInt() ?? 0,
      repliesCount: (json['repliesCount'] as num?)?.toInt() ?? 0,
      isEdited: json['isEdited'] as bool? ?? false,
      isDeleted: json['isDeleted'] as bool? ?? false,
      createdAt: _parseTimestamp(json['createdAt']),
      updatedAt: json['updatedAt'] != null
          ? _parseTimestamp(json['updatedAt'])
          : null,
    );
  }

  factory CommentModel.fromFirestore(
      DocumentSnapshot<Map<String, dynamic>> doc) {
    final data = doc.data()!;
    return CommentModel.fromJson({...data, 'id': doc.id});
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'postId': postId,
      'authorId': authorId,
      if (authorUsername != null) 'authorUsername': authorUsername,
      if (authorAvatarUrl != null) 'authorAvatarUrl': authorAvatarUrl,
      'isAnonymous': isAnonymous,
      'content': content,
      if (parentCommentId != null) 'parentCommentId': parentCommentId,
      'likesCount': likesCount,
      'repliesCount': repliesCount,
      'isEdited': isEdited,
      'isDeleted': isDeleted,
      'createdAt': Timestamp.fromDate(createdAt),
      if (updatedAt != null) 'updatedAt': Timestamp.fromDate(updatedAt!),
    };
  }

  CommentModel copyWith({
    String? id,
    String? postId,
    String? authorId,
    String? authorUsername,
    String? authorAvatarUrl,
    bool? isAnonymous,
    String? content,
    String? parentCommentId,
    int? likesCount,
    int? repliesCount,
    bool? isEdited,
    bool? isDeleted,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return CommentModel(
      id: id ?? this.id,
      postId: postId ?? this.postId,
      authorId: authorId ?? this.authorId,
      authorUsername: authorUsername ?? this.authorUsername,
      authorAvatarUrl: authorAvatarUrl ?? this.authorAvatarUrl,
      isAnonymous: isAnonymous ?? this.isAnonymous,
      content: content ?? this.content,
      parentCommentId: parentCommentId ?? this.parentCommentId,
      likesCount: likesCount ?? this.likesCount,
      repliesCount: repliesCount ?? this.repliesCount,
      isEdited: isEdited ?? this.isEdited,
      isDeleted: isDeleted ?? this.isDeleted,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  String get displayAuthor =>
      isAnonymous ? 'Anonim' : (authorUsername ?? 'Bilinmeyen');

  @override
  List<Object?> get props => [
        id, postId, authorId, authorUsername, authorAvatarUrl, isAnonymous,
        content, parentCommentId, likesCount, repliesCount,
        isEdited, isDeleted, createdAt, updatedAt,
      ];
}

DateTime _parseTimestamp(dynamic value) {
  if (value is Timestamp) return value.toDate();
  if (value is DateTime) return value;
  if (value is String) return DateTime.parse(value);
  return DateTime.now();
}
