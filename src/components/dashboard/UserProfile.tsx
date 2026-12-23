'use client';

import { useProgress } from '@/context/ProgressProvider';
import { lessons } from '@/data/lessons';
import { motion } from 'framer-motion';
import { Award, BookOpen, CheckCircle, Flame, Zap } from 'lucide-react';

export const UserProfile = () => {
  const { stats, achievements, levelInfo, nextLevel, xpProgress } = useProgress();
  const unlockedAchievements = achievements.filter((achievement) => achievement.unlocked);
  const totalAchievements = achievements.length;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32" />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-4xl" aria-hidden="true">
                  {levelInfo.icon}
                </span>
                <div>
                  <h2 className="text-2xl font-bold text-white">Nivel {levelInfo.level}</h2>
                  <p className="text-sm text-white/70">{levelInfo.title}</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gradient">{stats.totalXP}</div>
              <div className="text-xs text-white/60">XP total</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-xs text-white/60 mb-1">
              <span>{nextLevel ? 'Progreso al siguiente nivel' : 'Nivel máximo alcanzado'}</span>
              <span>{nextLevel ? `${Math.round(xpProgress)} %` : '100 %'}</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${xpProgress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex justify-between text-xs text-white/50 mt-1">
              <span>{levelInfo.xpRequired} XP</span>
              <span>{nextLevel ? `${nextLevel.xpRequired} XP` : 'Nivel máximo'}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {levelInfo.perks.map((perk, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/70 flex items-center gap-1"
              >
                <Zap className="w-3 h-3 text-yellow-300" aria-hidden="true" />
                {perk}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          icon={<BookOpen className="w-4 h-4" />}
          label="Lecciones"
          value={stats.lessonsCompleted}
          total={lessons.length}
          color="blue"
        />
        <StatCard
          icon={<CheckCircle className="w-4 h-4" />}
          label="Quizzes aprobados"
          value={stats.quizzesPassed}
          color="green"
        />
        <StatCard
          icon={<Flame className="w-4 h-4" />}
          label="Racha"
          value={`${stats.streak} ${stats.streak === 1 ? 'día' : 'días'}`}
          color="orange"
        />
        <StatCard
          icon={<Award className="w-4 h-4" />}
          label="Logros"
          value={`${unlockedAchievements.length}/${totalAchievements}`}
          color="purple"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-300" aria-hidden="true" />
            Logros
          </h3>
          <span className="text-sm text-white/60">
            {unlockedAchievements.length} de {totalAchievements}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`glass-card p-3 text-center ${
                achievement.unlocked
                  ? 'border-purple-400/40 bg-purple-500/10'
                  : 'opacity-70'
              }`}
              title={achievement.description}
            >
              <div className="text-3xl mb-1" aria-hidden="true">
                {achievement.icon}
              </div>
              <div className="text-xs font-medium text-white">{achievement.title}</div>
              <div className="text-[10px] text-white/60 mt-1">
                {achievement.unlocked ? '✓ Desbloqueado' : '🔒 Bloqueado'}
              </div>
              <div className="text-[10px] text-white/50 mt-1">{achievement.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({
  icon,
  label,
  value,
  total,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  total?: number;
  color: string;
}) => {
  const colors = {
    blue: 'from-blue-500/20 to-blue-600/20 border-blue-500/20',
    green: 'from-green-500/20 to-green-600/20 border-green-500/20',
    orange: 'from-orange-500/20 to-orange-600/20 border-orange-500/20',
    purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/20',
  };

  return (
    <div
      className={`glass-card p-3 border bg-gradient-to-br ${colors[color as keyof typeof colors]}`}
    >
      <div className="flex items-center gap-2 text-white/70 text-xs">
        {icon}
        {label}
      </div>
      <div className="text-xl font-bold text-white mt-1">
        {value}
        {total !== undefined && <span className="text-sm text-white/60 ml-1">/ {total}</span>}
      </div>
    </div>
  );
};
