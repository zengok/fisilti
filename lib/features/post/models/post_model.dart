import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:equatable/equatable.dart';

enum PostVisibility { everyone, followersOnly }

class PostModel extends Equatable {
  final String id;
  final String authorId;
  final String? authorUsername;
  final String? authorAvatarUrl;
  final bool isAnonymous;
  final String content;
  final String categoryId;
  final List<String> imageUrls;
  final int likesCount;
  final int commentsCount;
  final int sharesCount;
  final bool isEdited;
  final bool isDeleted;
  final PostVisibility visibility;
  final DateTime createdAt;
  final DateTime? updatedAt;

  const PostModel({
    required this.id,
    required this.authorId,
    this.authorUsername,
    this.authorAvatarUrl,
    this.isAnonymous = true,
    required this.content,
    this.categoryId = 'general',
    this.imageUrls = const [],
    this.likesCount = 0,
    this.commentsCount = 0,
    this.sharesCount = 0,
    this.isEdited = false,
    this.isDeleted = false,
    this.visibility = PostVisibility.everyone,
    required this.createdAt,
    this.updatedAt,
  });

  factory PostModel.fromJson(Map<String, dynamic> json) {
    return PostModel(
      id: json['id'] as String,
      authorId: json['authorId'] as String,
      authorUsername: json['authorUsername'] as String?,
      authorAvatarUrl: json['authorAvatarUrl'] as String?,
      isAnonymous: json['isAnonymous'] as bool? ?? true,
      content: json['content'] as String,
      categoryId: json['categoryId'] as String? ?? 'general',
      imageUrls: List<String>.from(json['imageUrls'] as List? ?? []),
      likesCount: (json['likesCount'] as num?)?.toInt() ?? 0,
      commentsCount: (json['commentsCount'] as num?)?.toInt() ?? 0,
      sharesCount: (json['sharesCount'] as num?)?.toInt() ?? 0,
      isEdited: json['isEdited'] as bool? ?? false,
      isDeleted: json['isDeleted'] as bool? ?? false,
      visibility: PostVisibility.values.firstWhere(
        (v) => v.name == (json['visibility'] as String? ?? 'everyone'),
        orElse: () => PostVisibility.everyone,
      ),
      createdAt: _parseTimestamp(json['createdAt']),
      updatedAt: json['updatedAt'] != null
          ? _parseTimestamp(json['updatedAt'])
          : null,
    );
  }

  factory PostModel.fromFirestore(DocumentSnapshot<Map<String, dynamic>> doc) {
    final data = doc.data()!;
    return PostModel.fromJson({...data, 'id': doc.id});
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'authorId': authorId,
      if (authorUsername != null) 'authorUsername': authorUsername,
      if (authorAvatarUrl != null) 'authorAvatarUrl': authorAvatarUrl,
      'isAnonymous': isAnonymous,
      'content': content,
      'categoryId': categoryId,
      'imageUrls': imageUrls,
      'likesCount': likesCount,
      'commentsCount': commentsCount,
      'sharesCount': sharesCount,
      'isEdited': isEdited,
      'isDeleted': isDeleted,
      'visibility': visibility.name,
      'createdAt': Timestamp.fromDate(createdAt),
      if (updatedAt != null) 'updatedAt': Timestamp.fromDate(updatedAt!),
    };
  }

  PostModel copyWith({
    String? id,
    String? authorId,
    String? authorUsername,
    String? authorAvatarUrl,
    bool? isAnonymous,
    String? content,
    String? categoryId,
    List<String>? imageUrls,
    int? likesCount,
    int? commentsCount,
    int? sharesCount,
    bool? isEdited,
    bool? isDeleted,
    PostVisibility? visibility,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return PostModel(
      id: id ?? this.id,
      authorId: authorId ?? this.authorId,
      authorUsername: authorUsername ?? this.authorUsername,
      authorAvatarUrl: authorAvatarUrl ?? this.authorAvatarUrl,
      isAnonymous: isAnonymous ?? this.isAnonymous,
      content: content ?? this.content,
      categoryId: categoryId ?? this.categoryId,
      imageUrls: imageUrls ?? this.imageUrls,
      likesCount: likesCount ?? this.likesCount,
      commentsCount: commentsCount ?? this.commentsCount,
      sharesCount: sharesCount ?? this.sharesCount,
      isEdited: isEdited ?? this.isEdited,
      isDeleted: isDeleted ?? this.isDeleted,
      visibility: visibility ?? this.visibility,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  String get displayAuthor => isAnonymous ? 'Anonim' : (authorUsername ?? 'Bilinmeyen');

  @override
  List<Object?> get props => [
        id, authorId, authorUsername, authorAvatarUrl, isAnonymous,
        content, categoryId, imageUrls, likesCount, commentsCount,
        sharesCount, isEdited, isDeleted, visibility, createdAt, updatedAt,
      ];
}

DateTime _parseTimestamp(dynamic value) {
  if (value is Timestamp) return value.toDate();
  if (value is DateTime) return value;
  if (value is String) return DateTime.parse(value);
  return DateTime.now();
}
