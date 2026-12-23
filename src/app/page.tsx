'use client';

import { EclipseSimulator } from '@/components/animations/EclipseSimulator';
import { StellarBackground } from '@/components/animations/StellarBackground';
import { Card } from '@/components/ui/Card';
import { LinkButton } from '@/components/ui/LinkButton';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Moon,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: <Moon className="w-8 h-8 text-yellow-300" aria-hidden="true" />,
      title: 'Simulaciones interactivas',
      description: 'Observa eclipses, fases lunares y la órbita de la Luna.',
      href: '/simulation',
    },
    {
      icon: <BookOpen className="w-8 h-8 text-blue-300" aria-hidden="true" />,
      title: 'Lecciones con evaluación',
      description: 'Aprende con contenido didáctico, preguntas de indagación y retroalimentación.',
      href: '/lessons',
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-green-300" aria-hidden="true" />,
      title: 'Modo Profesor',
      description: 'Guía docente con planificación, rúbricas y orientaciones de seguridad.',
      href: '/teacher',
    },
    {
      icon: <FlaskConical className="w-8 h-8 text-pink-300" aria-hidden="true" />,
      title: 'Ciencia en acción',
      description: 'Investiga, modela y argumenta con el método científico.',
      href: '/lessons/ciencia-lunar',
    },
  ];

  return (
    <main className="min-h-screen relative">
      <StellarBackground />

      <section className="relative px-4 pt-32 pb-20 md:pt-40 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="text-8xl mb-8 inline-block"
            aria-hidden="true"
          >
            🌙
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display">
            Descubre el <span className="text-gradient">Universo Lunar</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto">
            Una plataforma interactiva para explorar la Luna, sus fases, los eclipses y su
            importancia para la vida en la Tierra.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <LinkButton href="/lessons" size="lg">
              Comenzar a explorar
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </LinkButton>
            <LinkButton href="/simulation" variant="secondary" size="lg">
              Ver simulaciones
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </LinkButton>
          </div>
        </motion.div>
      </section>

      <section className="px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-8"
          >
            Simulación de <span className="text-gradient">eclipses</span>
          </motion.h2>

          <EclipseSimulator type="solar" autoPlay={false} />

          <div className="mt-4 text-center">
            <LinkButton href="/simulation" variant="secondary" size="sm">
              Ver todas las simulaciones →
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            ¿Por qué <span className="text-gradient">Eclipse</span>?
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link
                key={feature.href}
                href={feature.href}
                className="block rounded-2xl focus-visible:outline-none"
              >
                <Card delay={index * 0.1} className="h-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4 p-4 rounded-full bg-white/5">{feature.icon}</div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-white/70">{feature.description}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center glass-card p-12"
        >
          <h2 className="text-3xl font-bold mb-4">
            Prepárate para la <span className="text-gradient">aventura lunar</span>
          </h2>
          <p className="text-white/80 mb-8">
            Explora lecciones interactivas, simulaciones y actividades sobre nuestro satélite
            natural. Ideal para 7.º grado y para aprender sin conexión.
          </p>
          <LinkButton href="/lessons" size="lg" fullWidth>
            Comenzar ahora
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </LinkButton>
          <div className="mt-6 flex justify-center gap-4 text-sm text-white/60">
            <Link href="/teacher" className="hover:text-white underline underline-offset-2">
              Guía docente
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/about" className="hover:text-white underline underline-offset-2">
              Acerca del proyecto
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
