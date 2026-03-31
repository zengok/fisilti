class PostCategory {
  final String id;
  final String labelTr;
  final String labelEn;
  final String emoji;

  const PostCategory({
    required this.id,
    required this.labelTr,
    required this.labelEn,
    required this.emoji,
  });
}

class AppCategories {
  AppCategories._();

  static const List<PostCategory> all = [
    PostCategory(
      id: 'general',
      labelTr: 'Genel',
      labelEn: 'General',
      emoji: '💬',
    ),
    PostCategory(
      id: 'confession',
      labelTr: 'İtiraf',
      labelEn: 'Confession',
      emoji: '🤫',
    ),
    PostCategory(
      id: 'question',
      labelTr: 'Soru',
      labelEn: 'Question',
      emoji: '❓',
    ),
    PostCategory(
      id: 'love',
      labelTr: 'Aşk & İlişki',
      labelEn: 'Love & Relationship',
      emoji: '💕',
    ),
    PostCategory(
      id: 'funny',
      labelTr: 'Komik',
      labelEn: 'Funny',
      emoji: '😂',
    ),
    PostCategory(
      id: 'sad',
      labelTr: 'Üzücü',
      labelEn: 'Sad',
      emoji: '😢',
    ),
    PostCategory(
      id: 'advice',
      labelTr: 'Tavsiye',
      labelEn: 'Advice',
      emoji: '💡',
    ),
    PostCategory(
      id: 'rant',
      labelTr: 'Şikayet',
      labelEn: 'Rant',
      emoji: '😤',
    ),
    PostCategory(
      id: 'school',
      labelTr: 'Okul & Üniversite',
      labelEn: 'School & University',
      emoji: '🎓',
    ),
    PostCategory(
      id: 'work',
      labelTr: 'İş Hayatı',
      labelEn: 'Work Life',
      emoji: '💼',
    ),
    PostCategory(
      id: 'family',
      labelTr: 'Aile',
      labelEn: 'Family',
      emoji: '👨‍👩‍👧',
    ),
    PostCategory(
      id: 'dream',
      labelTr: 'Hayal & Hedef',
      labelEn: 'Dream & Goal',
      emoji: '🌟',
    ),
  ];

  static PostCategory getById(String id) {
    return all.firstWhere(
      (c) => c.id == id,
      orElse: () => all.first,
    );
  }
}
