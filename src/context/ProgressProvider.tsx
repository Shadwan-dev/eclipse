'use client';

import { achievements as initialAchievements } from '@/data/achievements';
import { lessons } from '@/data/lessons';
import { levels } from '@/data/levels';
import { Achievement, Level } from '@/types/gamification';
import { Lesson } from '@/types';
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

const STORAGE_KEY = 'eclipse_state_v1';
const LEGACY_PROGRESS_KEY = 'eclipse_progress';
const LEGACY_GAME_KEY = 'eclipse_gamification';
const MAX_HISTORY = 40;

export interface LessonProgress {
  completed: boolean;
  bestScore: number;
  lastScore: number;
  attempts: number;
  lastAccessed: string;
  firstCompletedAt?: string;
}

export interface HistoryEntry {
  id: string;
  type: 'quiz' | 'achievement';
  lessonId?: string;
  lessonTitle?: string;
  score?: number;
  passed?: boolean;
  title?: string;
  icon?: string;
  date: string;
}

export interface AppProgressState {
  version: 1;
  lessons: Record<string, LessonProgress>;
  totalXP: number;
  achievements: Achievement[];
  history: HistoryEntry[];
  streak: number;
  lastActiveDate: string;
}

export interface ProgressStats {
  lessonsCompleted: number;
  lessonsAttempted: number;
  quizzesPassed: number;
  highScores: number;
  averageQuizScore: number;
  estimatedMinutes: number;
  favoriteCategory: string | null;
  streak: number;
  totalXP: number;
  level: number;
  achievementsUnlocked: number;
  achievementsTotal: number;
}

export interface QuizResult {
  passed: boolean;
  score: number;
  bestScore: number;
  attempts: number;
  firstPass: boolean;
  improved: boolean;
  xpGained: number;
  unlockedAchievements: Achievement[];
}

interface ProgressContextValue {
  state: AppProgressState;
  lessonsProgress: Record<string, LessonProgress>;
  achievements: Achievement[];
  history: HistoryEntry[];
  levelInfo: Level;
  nextLevel: Level | null;
  xpProgress: number;
  stats: ProgressStats;
  completeQuiz: (lesson: Lesson, score: number) => QuizResult;
  resetProgress: () => void;
  getLessonProgress: (lessonId: string) => LessonProgress | undefined;
  ready: boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const createInitialState = (): AppProgressState => ({
  version: 1,
  lessons: {},
  totalXP: 0,
  achievements: initialAchievements.map((achievement) => ({ ...achievement })),
  history: [],
  streak: 0,
  lastActiveDate: '',
});

const localDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const makeId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const computeStats = (state: AppProgressState): ProgressStats => {
  const entries = Object.entries(state.lessons);
  const completedEntries = entries.filter(([, progress]) => progress.completed);
  const attemptedEntries = entries.filter(([, progress]) => progress.attempts > 0);
  const highScores = completedEntries.filter(([, progress]) => progress.bestScore >= 80).length;

  const categoryCounts: Record<string, number> = {};
  let estimatedMinutes = 0;
  let scoreSum = 0;

  completedEntries.forEach(([lessonId, progress]) => {
    const lesson = lessons.find((item) => item.id === lessonId);
    if (!lesson) return;
    categoryCounts[lesson.category] = (categoryCounts[lesson.category] ?? 0) + 1;
    estimatedMinutes += lesson.duration;
    scoreSum += progress.bestScore;
  });

  const favoriteCategory =
    Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const levelInfo =
    [...levels].reverse().find((level) => state.totalXP >= level.xpRequired) ?? levels[0];

  return {
    lessonsCompleted: completedEntries.length,
    lessonsAttempted: attemptedEntries.length,
    quizzesPassed: completedEntries.length,
    highScores,
    averageQuizScore: completedEntries.length
      ? Math.round(scoreSum / completedEntries.length)
      : 0,
    estimatedMinutes,
    favoriteCategory,
    streak: state.streak,
    totalXP: state.totalXP,
    level: levelInfo.level,
    achievementsUnlocked: state.achievements.filter((achievement) => achievement.unlocked).length,
    achievementsTotal: state.achievements.length,
  };
};

const achievementMet = (
  achievement: Achievement,
  state: AppProgressState,
  stats: ProgressStats
) => {
  const { type, value } = achievement.requirements;
  switch (type) {
    case 'lessons_completed':
      return stats.lessonsCompleted >= value;
    case 'quizzes_passed':
      return stats.quizzesPassed >= value;
    case 'high_scores':
      return stats.highScores >= value;
    case 'streak_days':
      return state.streak >= value;
    case 'xp_earned':
      return state.totalXP >= value;
    case 'specific_lesson':
      return Boolean(
        achievement.requirements.lessonId &&
          state.lessons[achievement.requirements.lessonId]?.completed
      );
    default:
      return false;
  }
};

const applyAchievements = (
  base: AppProgressState
): { state: AppProgressState; unlocked: Achievement[] } => {
  let totalXP = base.totalXP;
  let history = [...base.history];
  const achievements = base.achievements.map((achievement) => ({ ...achievement }));
  const unlocked: Achievement[] = [];
  let changed = true;
  let guard = 0;

  while (changed && guard < 10) {
    changed = false;
    guard += 1;
    const provisional: AppProgressState = { ...base, achievements, totalXP };
    const stats = computeStats(provisional);

    achievements.forEach((achievement, index) => {
      if (achievement.unlocked) return;
      if (!achievementMet(achievement, provisional, stats)) return;

      const unlockedAt = new Date().toISOString();
      const nextAchievement = { ...achievement, unlocked: true, unlockedAt };
      achievements[index] = nextAchievement;
      totalXP += achievement.xpReward;
      unlocked.push(nextAchievement);
      history = [
        {
          id: makeId('achievement'),
          type: 'achievement',
          title: achievement.title,
          icon: achievement.icon,
          date: unlockedAt,
        },
        ...history,
      ].slice(0, MAX_HISTORY);
      changed = true;
    });
  }

  return {
    state: { ...base, achievements, totalXP, history },
    unlocked,
  };
};

const parseOldLessonProgress = (
  raw: string
): Record<string, LessonProgress> => {
  const result: Record<string, LessonProgress> = {};
  try {
    const parsed = JSON.parse(raw) as Record<
      string,
      { completed?: boolean; score?: number; lastAccessed?: string }
    >;
    Object.entries(parsed).forEach(([lessonId, progress]) => {
      if (!lessons.some((lesson) => lesson.id === lessonId)) return;
      const score = Number.isFinite(progress.score) ? Number(progress.score) : 0;
      result[lessonId] = {
        completed: Boolean(progress.completed),
        bestScore: score,
        lastScore: score,
        attempts: 1,
        lastAccessed: progress.lastAccessed ?? new Date().toISOString(),
        firstCompletedAt: progress.completed ? progress.lastAccessed : undefined,
      };
    });
  } catch {
    // Los datos antiguos corruptos se ignoran; el estudiante empieza de cero.
  }
  return result;
};

const loadState = (): AppProgressState => {
  const initial = createInitialState();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppProgressState>;
      const baseAchievements = initial.achievements.map((achievement) => {
        const saved = parsed.achievements?.find((item) => item.id === achievement.id);
        return saved ? { ...achievement, ...saved } : achievement;
      });

      return {
        version: 1,
        lessons: parsed.lessons ?? {},
        totalXP: Number.isFinite(parsed.totalXP) ? Number(parsed.totalXP) : 0,
        achievements: baseAchievements,
        history: Array.isArray(parsed.history) ? parsed.history.slice(0, MAX_HISTORY) : [],
        streak: Number.isFinite(parsed.streak) ? Number(parsed.streak) : 0,
        lastActiveDate: parsed.lastActiveDate ?? '',
      };
    }

    // Migración desde las versiones anteriores que guardaban el progreso en
    // dos claves separadas. Se conserva lo esencial y se recalcula el resto.
    const legacyProgress = localStorage.getItem(LEGACY_PROGRESS_KEY);
    const legacyGame = localStorage.getItem(LEGACY_GAME_KEY);
    if (!legacyProgress && !legacyGame) return initial;

    const migrated = createInitialState();

    if (legacyProgress) {
      migrated.lessons = parseOldLessonProgress(legacyProgress);
    }

    if (legacyGame) {
      try {
        const parsed = JSON.parse(legacyGame) as {
          progress?: {
            totalXP?: number;
            streak?: number;
            lastActive?: string;
            lessonsCompleted?: number;
          };
          achievements?: Achievement[];
        };
        const oldProgress = parsed.progress ?? {};
        migrated.totalXP = Number.isFinite(oldProgress.totalXP) ? Number(oldProgress.totalXP) : 0;
        migrated.streak = Number.isFinite(oldProgress.streak) ? Number(oldProgress.streak) : 0;
        if (oldProgress.lastActive) {
          const date = new Date(oldProgress.lastActive);
          if (!Number.isNaN(date.getTime())) migrated.lastActiveDate = localDateKey(date);
        }
        if (Array.isArray(parsed.achievements)) {
          migrated.achievements = migrated.achievements.map((achievement) => {
            const saved = parsed.achievements?.find((item) => item.id === achievement.id);
            return saved ? { ...achievement, ...saved } : achievement;
          });
        }
      } catch {
        // Migración parcial: se conserva el progreso de lecciones ya leído.
      }
    }

    return migrated;
  } catch {
    return initial;
  }
};

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppProgressState>(createInitialState);
  const [ready, setReady] = useState(false);
  const stateRef = useRef(state);

  useEffect(() => {
    const loaded = loadState();
    stateRef.current = loaded;
    setState(loaded);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Si el navegador bloquea el almacenamiento, la sesión sigue funcionando
      // en memoria durante la visita actual.
    }
  }, [state, ready]);

  const completeQuiz = useCallback((lesson: Lesson, score: number): QuizResult => {
    const previousState = stateRef.current;
    const previousLesson = previousState.lessons[lesson.id];
    const now = new Date();
    const today = localDateKey(now);
    const passingScore = lesson.quiz.passingScore ?? 70;
    const passed = score >= passingScore;
    const attempts = (previousLesson?.attempts ?? 0) + 1;
    const bestScore = Math.max(previousLesson?.bestScore ?? 0, score);
    const wasCompleted = previousLesson?.completed ?? false;
    const firstPass = passed && !wasCompleted;
    const improved = passed && wasCompleted && score > (previousLesson?.bestScore ?? 0);
    const baseXp = firstPass ? 50 + Math.round(score / 10) : improved ? 10 : 0;

    let streak = previousState.streak;
    if (previousState.lastActiveDate !== today) {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      streak =
        previousState.lastActiveDate === localDateKey(yesterday)
          ? previousState.streak + 1
          : 1;
    }

    const updatedLesson: LessonProgress = {
      completed: wasCompleted || passed,
      bestScore,
      lastScore: score,
      attempts,
      lastAccessed: now.toISOString(),
      firstCompletedAt:
        previousLesson?.firstCompletedAt ?? (wasCompleted || passed ? now.toISOString() : undefined),
    };

    const withAttempt: AppProgressState = {
      ...previousState,
      lessons: { ...previousState.lessons, [lesson.id]: updatedLesson },
      totalXP: previousState.totalXP + baseXp,
      streak,
      lastActiveDate: today,
      history: [
        {
          id: makeId('quiz'),
          type: 'quiz',
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          score,
          passed,
          date: now.toISOString(),
        },
        ...previousState.history,
      ].slice(0, MAX_HISTORY),
    };

    const finalState = applyAchievements(withAttempt);
    stateRef.current = finalState.state;
    setState(finalState.state);

    return {
      passed,
      score,
      bestScore,
      attempts,
      firstPass,
      improved,
      xpGained: finalState.state.totalXP - previousState.totalXP,
      unlockedAchievements: finalState.unlocked,
    };
  }, []);

  const resetProgress = useCallback(() => {
    const next = createInitialState();
    stateRef.current = next;
    setState(next);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_PROGRESS_KEY);
      localStorage.removeItem(LEGACY_GAME_KEY);
    } catch {
      // El estado en memoria ya quedó reiniciado.
    }
  }, []);

  const levelInfo = useMemo(
    () => [...levels].reverse().find((level) => state.totalXP >= level.xpRequired) ?? levels[0],
    [state.totalXP]
  );
  const nextLevel = useMemo(
    () => levels.find((level) => level.level === levelInfo.level + 1) ?? null,
    [levelInfo.level]
  );
  const xpProgress = useMemo(() => {
    if (!nextLevel) return 100;
    const span = nextLevel.xpRequired - levelInfo.xpRequired;
    if (span <= 0) return 100;
    return Math.min(100, Math.max(0, ((state.totalXP - levelInfo.xpRequired) / span) * 100));
  }, [levelInfo, nextLevel, state.totalXP]);

  const stats = useMemo(() => computeStats(state), [state]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      lessonsProgress: state.lessons,
      achievements: state.achievements,
      history: state.history,
      levelInfo,
      nextLevel,
      xpProgress,
      stats,
      completeQuiz,
      resetProgress,
      getLessonProgress: (lessonId: string) => state.lessons[lessonId],
      ready,
    }),
    [state, levelInfo, nextLevel, xpProgress, stats, completeQuiz, resetProgress, ready]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress debe usarse dentro de ProgressProvider');
  }
  return context;
};
