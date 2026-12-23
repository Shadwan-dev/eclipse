'use client';

import { StellarBackground } from '@/components/animations/StellarBackground';
import { LessonCard } from '@/components/lessons/LessonCard';
import { LinkButton } from '@/components/ui/LinkButton';
import { useProgress } from '@/context/ProgressProvider';
import { lessons } from '@/data/lessons';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Filter, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

const categoryLabels: Record<string, string> = {
  astronomia: 'Astronomía',
  ciencia: 'Ciencia',
  cultura: 'Cultura',
  exploracion: 'Exploración',
  historia: 'Historia',
};

export default function LessonsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const { stats } = useProgress();

  const categories = useMemo(
    () => Array.from(new Set(lessons.map((lesson) => lesson.category))),
    []
  );

  const filteredLessons = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return lessons.filter((lesson) => {
      const matchesSearch =
        !term ||
        lesson.title.toLowerCase().includes(term) ||
        lesson.description.toLowerCase().includes(term) ||
        lesson.keyConcepts.some((concept) => concept.toLowerCase().includes(term));
      const matchesDifficulty = filterDifficulty === 'all' || lesson.difficulty === filterDifficulty;
      const matchesCategory = filterCategory === 'all' || lesson.category === filterCategory;
      return matchesSearch && matchesDifficulty && matchesCategory;
    });
  }, [searchTerm, filterDifficulty, filterCategory]);

  return (
    <main className="min-h-screen relative pt-20 pb-16">
      <StellarBackground />

      <div className="relative max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10 pt-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
            📚 Biblioteca <span className="text-gradient">Lunar</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Explora lecciones interactivas, simulaciones y actividades para comprender la Luna.
          </p>
          <div className="mt-4 text-sm text-white/60 flex flex-wrap justify-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              {lessons.length} lecciones disponibles
            </span>
            <span>
              Has completado <strong className="text-white">{stats.lessonsCompleted}</strong> de{' '}
              {lessons.length}
            </span>
          </div>
        </motion.div>

        <div className="glass-card p-5 md:p-6 mb-8 border-l-4 border-yellow-400/60">
          <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white mb-1">
                ¿Estás en 7.º grado? Empieza por investigar
              </h2>
              <p className="text-sm text-white/70">
                Las fases y los eclipses se estudian desde la primaria. En 7.º grado puedes
                profundizar con el método científico, los modelos y la interpretación de datos.
              </p>
            </div>
            <LinkButton href="/lessons/ciencia-lunar" variant="secondary" size="sm">
              Ir a “Ciencia en acción”
            </LinkButton>
          </div>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Buscar lecciones"
              placeholder="Buscar lecciones, conceptos o temas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/30 transition-colors text-white placeholder-white/50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Filter className="w-4 h-4" aria-hidden="true" />
              <span>Filtros:</span>
            </div>
            <label className="sr-only" htmlFor="filtro-nivel">
              Filtrar por nivel
            </label>
            <select
              id="filtro-nivel"
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white/80 focus:outline-none focus:border-purple-400"
            >
              <option value="all">Todos los niveles</option>
              <option value="beginner">Principiante</option>
              <option value="intermediate">Intermedio</option>
              <option value="advanced">Avanzado</option>
            </select>
            <label className="sr-only" htmlFor="filtro-categoria">
              Filtrar por categoría
            </label>
            <select
              id="filtro-categoria"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white/80 focus:outline-none focus:border-purple-400"
            >
              <option value="all">Todas las categorías</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryLabels[cat] ?? cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {filteredLessons.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
              role="status"
            >
              <p className="text-white/60">No se encontraron lecciones con esos filtros.</p>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredLessons.map((lesson, index) => (
                <LessonCard key={lesson.id} lesson={lesson} index={index} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
