export interface UserProgress {
  userId: string;
  totalXP: number;
  level: number;
  streak: number;
  lastActive: string;
  lessonsCompleted: number;
  quizzesPassed: number;
  achievements: string[];
  stats: {
    totalTimeSpent: number; // minutos
    lessonsStarted: number;
    avgQuizScore: number;
    favoriteCategory: string;
  };
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'learning' | 'streak' | 'mastery' | 'exploration' | 'special';
  xpReward: number;
  requirements: {
    type:
      | 'lessons_completed'
      | 'quizzes_passed'
      | 'high_scores'
      | 'streak_days'
      | 'xp_earned'
      | 'specific_lesson';
    value: number;
    lessonId?: string;
  };
  unlocked: boolean;
  unlockedAt?: string;
}

export interface Level {
  level: number;
  title: string;
  xpRequired: number;
  icon: string;
  perks: string[];
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  requirements: {
    type: 'complete_lesson' | 'pass_quiz' | 'explore_section';
    value: number;
  };
  expiresAt: string;
}
