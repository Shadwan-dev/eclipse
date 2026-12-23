'use client';

import { Card } from '@/components/ui/Card';
import { LinkButton } from '@/components/ui/LinkButton';
import { lessons as allLessons } from '@/data/lessons';
import { useProgress } from '@/context/ProgressProvider';
import { Lesson } from '@/types';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Circle, Clock, Target } from 'lucide-react';
import Link from 'next/link';

interface LessonCardProps {
  lesson: Lesson;
  index: number;
}

export const LessonCard = ({ lesson, index }: LessonCardProps) => {
  const { getLessonProgress } = useProgress();
  const progress = getLessonProgress(lesson.id);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-300 bg-green-500/20';
      case 'intermediate':
        return 'text-yellow-200 bg-yellow-500/20';
      case 'advanced':
        return 'text-red-200 bg-red-500/20';
      default:
        return 'text-gray-200 bg-gray-500/20';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'Principiante';
      case 'intermediate':
        return 'Intermedio';
      case 'advanced':
        return 'Avanzado';
      default:
        return difficulty;
    }
  };

  const prerequisiteTitles = (lesson.prerequisites ?? [])
    .map((id) => allLessons.find((item) => item.id === id)?.title)
    .filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
    >
      <Card hover className="h-full">
        <div className="flex flex-col h-full">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white mb-2">{lesson.title}</h3>
              {lesson.subtitle && <p className="text-sm text-white/60">{lesson.subtitle}</p>}
              <p className="text-sm text-white/70 mt-2">{lesson.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${getDifficultyColor(lesson.difficulty)}`}
            >
              {getDifficultyLabel(lesson.difficulty)}
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60 flex items-center gap-1">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {lesson.duration} min
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60 flex items-center gap-1">
              <BookOpen className="w-3 h-3" aria-hidden="true" />
              {lesson.sections.length} secciones
            </span>
            {progress && (
              <span
                className={`text-xs px-3 py-1 rounded-full flex items-center gap-1 ${
                  progress.completed
                    ? 'bg-green-500/20 text-green-300'
                    : 'bg-blue-500/20 text-blue-200'
                }`}
              >
                {progress.completed ? (
                  <>
                    <CheckCircle className="w-3 h-3" aria-hidden="true" />
                    Completada
                  </>
                ) : (
                  <>
                    <Circle className="w-3 h-3" aria-hidden="true" />
                    {progress.attempts > 0 ? `${progress.bestScore} %` : 'Sin intentos'}
                  </>
                )}
              </span>
            )}
          </div>

          {progress?.completed && progress.bestScore > 0 && (
            <p className="mt-3 text-xs text-white/50">
              Mejor puntuación: <span className="text-white/80">{progress.bestScore} %</span> ·{' '}
              {progress.attempts} {progress.attempts === 1 ? 'intento' : 'intentos'}
            </p>
          )}

          <div className="mt-4 flex-1">
            <p className="text-xs text-white/50 mb-2 flex items-center gap-1">
              <Target className="w-3 h-3" aria-hidden="true" />
              Objetivos:
            </p>
            <ul className="space-y-1">
              {lesson.objectives.slice(0, 2).map((obj, i) => (
                <li key={i} className="text-xs text-white/70 flex items-start gap-2">
                  <span className="text-purple-300" aria-hidden="true">
                    •
                  </span>
                  {obj}
                </li>
              ))}
              {lesson.objectives.length > 2 && (
                <li className="text-xs text-white/50">+{lesson.objectives.length - 2} más</li>
              )}
            </ul>
          </div>

          <div className="mt-3 flex flex-wrap gap-1">
            {lesson.keyConcepts.slice(0, 3).map((concept, i) => (
              <span
                key={i}
                className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/50"
              >
                {concept}
              </span>
            ))}
            {lesson.keyConcepts.length > 3 && (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/40">
                +{lesson.keyConcepts.length - 3}
              </span>
            )}
          </div>

          {prerequisiteTitles.length > 0 && (
            <p className="mt-3 text-xs text-white/50">
              Requiere:{' '}
              {lesson.prerequisites?.map((id, index) => {
                const prerequisite = allLessons.find((item) => item.id === id);
                if (!prerequisite) return null;
                return (
                  <span key={id}>
                    {index > 0 && ', '}
                    <Link
                      href={`/lessons/${id}`}
                      className="underline decoration-white/30 underline-offset-2 hover:text-white"
                    >
                      {prerequisite.title}
                    </Link>
                  </span>
                );
              })}
            </p>
          )}

          <LinkButton
            href={`/lessons/${lesson.id}`}
            variant="primary"
            size="sm"
            fullWidth
            className="mt-4"
            ariaLabel={`${progress?.completed ? 'Repasar' : 'Comenzar'} la lección ${lesson.title}`}
          >
            {progress?.completed ? 'Repasar lección' : 'Comenzar lección'}
            <span aria-hidden="true">→</span>
          </LinkButton>
        </div>
      </Card>
    </motion.div>
  );
};
