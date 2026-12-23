'use client';

import { StellarBackground } from '@/components/animations/StellarBackground';
import { DailyChallengeComponent } from '@/components/dashboard/DailyChallenge';
import { UserProfile } from '@/components/dashboard/UserProfile';
import { LinkButton } from '@/components/ui/LinkButton';
import { useProgress } from '@/context/ProgressProvider';
import { motion } from 'framer-motion';
import { Calendar, RotateCcw, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

const categoryLabels: Record<string, string> = {
  astronomia: 'Astronomía',
  ciencia: 'Ciencia',
  cultura: 'Cultura',
  exploracion: 'Exploración',
  historia: 'Historia',
};

const formatDate = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('es-CU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export default function DashboardPage() {
  const { history, stats, resetProgress, ready } = useProgress();
  const recentActivity = history.slice(0, 6);

  const handleReset = () => {
    const confirmed = window.confirm(
      '¿Seguro que quieres borrar tu progreso, XP y logros guardados en este dispositivo? Esta acción no se puede deshacer.'
    );
    if (!confirmed) return;
    resetProgress();
    toast.success('Progreso reiniciado. Puedes empezar de nuevo.');
  };

  return (
    <main className="min-h-screen relative pt-20 pb-16">
      <StellarBackground />

      <div className="relative max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold font-display">
            🚀 Mi <span className="text-gradient">progreso lunar</span>
          </h1>
          <p className="text-white/70 mt-2">
            Sigue tu viaje de aprendizaje y desbloquea nuevos logros.
          </p>
          <p className="text-xs text-white/50 mt-2">
            Tu progreso se guarda solo en este dispositivo y navegador. Si compartes la computadora,
            reinícialo al terminar.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <UserProfile />
          </div>

          <div className="space-y-6">
            <DailyChallengeComponent />

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-purple-300" aria-hidden="true" />
                Actividad reciente
              </h3>
              {!ready ? (
                <p className="text-sm text-white/60">Cargando tu progreso...</p>
              ) : recentActivity.length === 0 ? (
                <div className="text-sm text-white/70">
                  <p>Aún no hay actividad registrada.</p>
                  <LinkButton href="/lessons" variant="secondary" size="sm" className="mt-3">
                    Comenzar una lección
                  </LinkButton>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentActivity.map((entry) => {
                    if (entry.type === 'achievement') {
                      return (
                        <div
                          key={entry.id}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
                        >
                          <span className="text-2xl" aria-hidden="true">
                            {entry.icon ?? '🏆'}
                          </span>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-white">
                              Logro desbloqueado
                            </div>
                            <div className="text-xs text-white/60">{entry.title}</div>
                          </div>
                          <div className="text-[10px] text-white/50 text-right">
                            {formatDate(entry.date)}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={entry.id}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        <span className="text-2xl" aria-hidden="true">
                          {entry.passed ? '📝' : '📚'}
                        </span>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-white">
                            {entry.passed ? 'Quiz aprobado' : 'Quiz intentado'}
                          </div>
                          <div className="text-xs text-white/60">
                            {entry.lessonTitle} — {entry.score} %
                          </div>
                        </div>
                        <div className="text-right">
                          <div
                            className={`text-xs ${
                              entry.passed ? 'text-green-200' : 'text-yellow-200'
                            }`}
                          >
                            {entry.passed ? 'Aprobado' : 'Revisar'}
                          </div>
                          <div className="text-[10px] text-white/50">
                            {formatDate(entry.date)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-green-300" aria-hidden="true" />
                Estadísticas de aprendizaje
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-white/60">Tiempo estimado de estudio</span>
                  <span className="text-white">{stats.estimatedMinutes} min</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-white/60">Lecciones completadas</span>
                  <span className="text-white">{stats.lessonsCompleted}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-white/60">Lecciones intentadas</span>
                  <span className="text-white">{stats.lessonsAttempted}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-white/60">Promedio de evaluaciones</span>
                  <span className="text-white">
                    {stats.lessonsCompleted > 0 ? `${stats.averageQuizScore} %` : '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-white/60">Categoría favorita</span>
                  <span className="text-white">
                    {stats.favoriteCategory
                      ? categoryLabels[stats.favoriteCategory] ?? stats.favoriteCategory
                      : '—'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end no-print">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 text-xs text-white/50 hover:text-white/80 transition-colors"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Reiniciar mi progreso
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
