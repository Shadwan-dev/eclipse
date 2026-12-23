'use client';

import { EclipseSimulator } from '@/components/animations/EclipseSimulator';
import { MoonPhaseSimulator } from '@/components/animations/MoonPhaseSimulator';
import { OrbitSimulator } from '@/components/animations/OrbitSimulator';
import { StellarBackground } from '@/components/animations/StellarBackground';
import { GameButton } from '@/components/ui/GameButton';
import { motion } from 'framer-motion';
import { Moon, Orbit, Sparkles, Sun, Telescope, Zap } from 'lucide-react';
import { useState } from 'react';

export default function SimulationPage() {
  const [activeSimulation, setActiveSimulation] = useState<'orbit' | 'phases' | 'eclipse'>('orbit');
  const [eclipseType, setEclipseType] = useState<'solar' | 'lunar'>('solar');

  return (
    <main className="min-h-screen relative pt-20 pb-16">
      <StellarBackground />

      <div className="relative max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 pt-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
            🎮 Simulaciones <span className="text-gradient">Interactivas</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Explora la Luna y sus fenómenos con simulaciones interactivas en tiempo real
          </p>
        </motion.div>

        {/* Selector de simulación */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <GameButton
            variant={activeSimulation === 'orbit' ? 'legendary' : 'neon'}
            size="md"
            onClick={() => setActiveSimulation('orbit')}
          >
            <Orbit className="w-4 h-4" />
            Órbita Lunar
          </GameButton>
          <GameButton
            variant={activeSimulation === 'phases' ? 'legendary' : 'neon'}
            size="md"
            onClick={() => setActiveSimulation('phases')}
          >
            <Moon className="w-4 h-4" />
            Fases Lunares
          </GameButton>
          <GameButton
            variant={activeSimulation === 'eclipse' ? 'legendary' : 'neon'}
            size="md"
            onClick={() => setActiveSimulation('eclipse')}
          >
            <Sun className="w-4 h-4" />
            Eclipses
          </GameButton>
        </div>

        {/* Selector de tipo de eclipse */}
        {activeSimulation === 'eclipse' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3 justify-center mb-8"
          >
            <button
              onClick={() => setEclipseType('solar')}
              className={`px-4 py-2 rounded-lg transition-all ${
                eclipseType === 'solar'
                  ? 'bg-purple-500/30 text-white border border-purple-500/50'
                  : 'bg-white/5 text-white/40 hover:bg-white/10'
              }`}
            >
              🌞 Eclipse Solar
            </button>
            <button
              onClick={() => setEclipseType('lunar')}
              className={`px-4 py-2 rounded-lg transition-all ${
                eclipseType === 'lunar'
                  ? 'bg-purple-500/30 text-white border border-purple-500/50'
                  : 'bg-white/5 text-white/40 hover:bg-white/10'
              }`}
            >
              🌕 Eclipse Lunar
            </button>
          </motion.div>
        )}

        {/* Simulador activo */}
        <motion.div
          key={activeSimulation}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          {activeSimulation === 'orbit' && <OrbitSimulator speed={1} />}
          {activeSimulation === 'phases' && <MoonPhaseSimulator />}
          {activeSimulation === 'eclipse' && <EclipseSimulator type={eclipseType} />}
        </motion.div>

        {/* Recursos educativos */}
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 text-yellow-400">
              <Telescope className="w-5 h-5" />
              <span className="font-medium">Observa</span>
            </div>
            <p className="text-sm text-white/40 mt-1">
              Explora los fenómenos lunares en tiempo real
            </p>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 text-blue-400">
              <Zap className="w-5 h-5" />
              <span className="font-medium">Interactúa</span>
            </div>
            <p className="text-sm text-white/40 mt-1">
              Arrastra, ajusta y controla las simulaciones
            </p>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 text-green-400">
              <Sparkles className="w-5 h-5" />
              <span className="font-medium">Aprende</span>
            </div>
            <p className="text-sm text-white/40 mt-1">
              Descubre datos fascinantes en cada simulación
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
