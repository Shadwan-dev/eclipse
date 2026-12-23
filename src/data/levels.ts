import { Level } from '@/types/gamification';

export const levels: Level[] = [
  {
    level: 1,
    title: 'Aprendiz Lunar',
    xpRequired: 0,
    icon: '🌱',
    perks: ['Acceso a lecciones básicas'],
  },
  {
    level: 2,
    title: 'Explorador Espacial',
    xpRequired: 100,
    icon: '🚀',
    perks: ['Insignia de Explorador Espacial', 'Progreso visible en tu perfil'],
  },
  {
    level: 3,
    title: 'Astronauta en Entrenamiento',
    xpRequired: 300,
    icon: '🧑‍🚀',
    perks: ['Insignia de Astronauta en Entrenamiento', 'Más logros por descubrir'],
  },
  {
    level: 4,
    title: 'Científico Lunar',
    xpRequired: 600,
    icon: '🔬',
    perks: ['Insignia de Científico Lunar', 'Reconocimiento en tu perfil'],
  },
  {
    level: 5,
    title: 'Maestro del Sistema Solar',
    xpRequired: 1000,
    icon: '🌌',
    perks: ['Insignia de Maestro del Sistema Solar', 'Reconocimiento especial'],
  },
];
