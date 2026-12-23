'use client';

import { StellarBackground } from '@/components/animations/StellarBackground';
import { LessonContent } from '@/components/lessons/LessonContent';
import { LinkButton } from '@/components/ui/LinkButton';
import { lessons as allLessons } from '@/data/lessons';
import { Lesson } from '@/types';
import { ArrowLeft, BookOpenCheck, ExternalLink, FlaskConical } from 'lucide-react';
import Link from 'next/link';

interface LessonDetailPageProps {
  lesson: Lesson;
}

export const LessonDetailPage = ({ lesson }: LessonDetailPageProps) => {
  const lessonIndex = allLessons.findIndex((item) => item.id === lesson.id);
  const nextLesson = lessonIndex >= 0 ? allLessons[lessonIndex + 1] : undefined;

  return (
    <main className="min-h-screen relative pt-24 pb-16">
      <StellarBackground />

      <div className="relative max-w-6xl mx-auto px-4">
        <Link
          href="/lessons"
          className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          Volver a lecciones
        </Link>

        <LessonContent lesson={lesson} />

        {lesson.activities && lesson.activities.length > 0 && (
          <section className="mt-12" aria-labelledby="actividades-leccion">
            <h2
              id="actividades-leccion"
              className="text-xl font-semibold text-white mb-4 flex items-center gap-2"
            >
              <FlaskConical className="w-5 h-5 text-green-300" aria-hidden="true" />
              Actividad sugerida
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {lesson.activities.map((activity) => (
                <div key={activity.id} className="glass-card p-5">
                  <h3 className="text-white font-semibold">{activity.title}</h3>
                  <p className="text-sm text-white/70 mt-1">{activity.description}</p>
                  <ol className="mt-3 space-y-1 text-sm text-white/70 list-decimal list-inside">
                    {activity.instructions.map((instruction, index) => (
                      <li key={index}>{instruction}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>
        )}

        {lesson.sources && lesson.sources.length > 0 && (
          <section className="mt-12" aria-labelledby="fuentes-leccion">
            <h2
              id="fuentes-leccion"
              className="text-xl font-semibold text-white mb-4 flex items-center gap-2"
            >
              <BookOpenCheck className="w-5 h-5 text-blue-300" aria-hidden="true" />
              Fuentes para profundizar
            </h2>
            <p className="text-sm text-white/60 mb-3">
              Los enlaces externos requieren conexión a Internet. La lección funciona completa sin
              ellos.
            </p>
            <ul className="space-y-2">
              {lesson.sources.map((source, index) => (
                <li key={index} className="text-sm">
                  {source.url ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 text-blue-200 hover:text-white underline decoration-blue-200/40 underline-offset-2"
                    >
                      <ExternalLink className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                      {source.title}
                    </a>
                  ) : (
                    <span className="text-white/70">{source.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {nextLesson && (
          <div className="mt-10 flex justify-end">
            <LinkButton href={`/lessons/${nextLesson.id}`} variant="secondary" size="md">
              Siguiente: {nextLesson.title}
              <span aria-hidden="true">→</span>
            </LinkButton>
          </div>
        )}
      </div>
    </main>
  );
};
