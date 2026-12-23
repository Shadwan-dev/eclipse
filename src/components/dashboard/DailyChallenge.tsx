'use client';

import { useProgress } from '@/context/ProgressProvider';
import { LinkButton } from '@/components/ui/LinkButton';
import { CheckCircle, Target } from 'lucide-react';

export const DailyChallengeComponent = () => {
  const { history, stats } = useProgress();
  const today = new Date().toDateString();
  const completedToday = history.some(
    (entry) =>
      entry.type === 'quiz' &&
      entry.passed &&
      entry.date &&
      new Date(entry.date).toDateString() === today
  );

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-300" aria-hidden="true" />
          Reto de hoy
        </h3>
        {completedToday && (
          <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-200">
            Cumplido
          </span>
        )}
      </div>

      <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
        <span className="text-lg" aria-hidden="true">
          {completedToday ? '✅' : '🎯'}
        </span>
        <div className="flex-1">
          <h4 className="text-sm font-medium text-white">
            {completedToday ? '¡Reto cumplido!' : 'Completa una lección hoy'}
          </h4>
          <p className="text-xs text-white/70 mt-1">
            {completedToday
              ? 'Has aprobado al menos una lección hoy. Vuelve mañana para mantener tu racha.'
              : 'Aprobar una lección te ayuda a avanzar y mantiene tu racha de estudio.'}
          </p>
          {!completedToday && (
            <LinkButton href="/lessons" variant="secondary" size="sm" className="mt-3">
              Ir a las lecciones
            </LinkButton>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
        <CheckCircle className="w-4 h-4 text-green-300" aria-hidden="true" />
        Racha actual: {stats.streak} {stats.streak === 1 ? 'día' : 'días'}
      </div>
    </div>
  );
};
