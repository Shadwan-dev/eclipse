'use client';

import { useEffect, useMemo, useState } from 'react';

const phases = [
  { name: 'Luna Nueva', emoji: '🌑', angle: 0 },
  { name: 'Luna Creciente', emoji: '🌒', angle: 45 },
  { name: 'Cuarto Creciente', emoji: '🌓', angle: 90 },
  { name: 'Gibosa Creciente', emoji: '🌔', angle: 135 },
  { name: 'Luna Llena', emoji: '🌕', angle: 180 },
  { name: 'Gibosa Menguante', emoji: '🌖', angle: 225 },
  { name: 'Cuarto Menguante', emoji: '🌗', angle: 270 },
  { name: 'Luna Menguante', emoji: '🌘', angle: 315 },
];

const SYNODIC_MONTH_DAYS = 29.5;

interface MoonPhaseSimulatorProps {
  onPhaseChange?: (phase: string) => void;
}

const normalizeAngle = (angle: number) => ((angle % 360) + 360) % 360;

const nearestPhaseIndex = (angle: number) =>
  Math.floor(((normalizeAngle(angle) + 22.5) % 360) / 45);

/**
 * Devuelve la trayectoria de la parte iluminada de un disco lunar visto desde
 * la Tierra, para el hemisferio norte. angle = 0 es Luna Nueva y 180 es Luna
 * Llena. La forma se construye con el terminador (elipse) y el borde del disco.
 */
const buildIlluminatedPath = (centerX: number, centerY: number, radius: number, angle: number) => {
  const normalized = normalizeAngle(angle);
  const waxing = normalized <= 180;
  const phaseAngle = waxing ? normalized : 360 - normalized;
  const theta = (phaseAngle * Math.PI) / 180;
  const steps = 48;
  const points: [number, number][] = [];

  // Borde derecho del disco, de arriba a abajo.
  for (let index = 0; index <= steps; index += 1) {
    const dy = -radius + (2 * radius * index) / steps;
    const x = centerX + Math.sqrt(Math.max(0, radius * radius - dy * dy));
    points.push([x, centerY + dy]);
  }

  // Terminador, de abajo a arriba. Su semieje horizontal es r·cos(theta).
  for (let index = 0; index <= steps; index += 1) {
    const dy = radius - (2 * radius * index) / steps;
    const normalizedY = dy / radius;
    const x =
      centerX +
      radius * Math.cos(theta) * Math.sqrt(Math.max(0, 1 - normalizedY * normalizedY));
    points.push([x, centerY + dy]);
  }

  const mapped = points.map(([x, y]) =>
    waxing ? [x, y] : [2 * centerX - x, y]
  ) as [number, number][];

  return `M ${mapped.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L ')} Z`;
};

export const MoonPhaseSimulator = ({ onPhaseChange }: MoonPhaseSimulatorProps) => {
  const [angle, setAngle] = useState(0);
  const currentIndex = nearestPhaseIndex(angle);
  const currentPhase = phases[currentIndex];

  const illuminatedPercent = Math.round(
    ((1 - Math.cos((normalizeAngle(angle) * Math.PI) / 180)) / 2) * 100
  );
  const days = ((normalizeAngle(angle) / 360) * SYNODIC_MONTH_DAYS).toFixed(1);

  const orbitAngle = (normalizeAngle(angle) + 180) * (Math.PI / 180);
  const orbitRadius = 132;
  const moonX = 200 + orbitRadius * Math.cos(orbitAngle);
  const moonY = 200 + orbitRadius * Math.sin(orbitAngle);
  const phasePath = useMemo(() => buildIlluminatedPath(60, 60, 50, angle), [angle]);

  useEffect(() => {
    onPhaseChange?.(currentPhase.name);
  }, [currentPhase.name, onPhaseChange]);

  const handlePhaseChange = (index: number) => {
    setAngle(phases[index].angle);
  };

  return (
    <div className="glass-card p-4 md:p-6">
      <h3 className="text-lg font-bold text-white mb-1">🌙 Simulador de fases lunares</h3>
      <p className="text-sm text-white/70 mb-4">
        Mueve la Luna en su órbita y observa cómo cambia la porción iluminada que vemos desde la
        Tierra.
      </p>

      <div className="grid md:grid-cols-2 gap-6 items-center">
        <figure>
          <svg
            viewBox="0 0 400 400"
            className="w-full h-auto rounded-xl bg-[#080a1c]"
            role="img"
            aria-label="Diagrama visto desde arriba: el Sol está a la izquierda, la Tierra en el centro y la Luna en su órbita. La mitad de la Luna que mira al Sol está iluminada."
          >
            <defs>
              <radialGradient id="earth-gradient" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#4db6ac" />
                <stop offset="55%" stopColor="#1e88e5" />
                <stop offset="100%" stopColor="#0d2b6b" />
              </radialGradient>
              <radialGradient id="sun-gradient" cx="40%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#fff7b0" />
                <stop offset="55%" stopColor="#ffd54a" />
                <stop offset="100%" stopColor="#ff8a00" />
              </radialGradient>
            </defs>

            <circle cx="200" cy="200" r={orbitRadius} fill="none" stroke="rgba(167,139,250,0.45)" strokeWidth="1.5" strokeDasharray="5 8" />

            <circle cx="27" cy="200" r="24" fill="url(#sun-gradient)" />
            <g stroke="rgba(255,215,100,0.35)" strokeWidth="1.5">
              <line x1="55" y1="170" x2="95" y2="158" />
              <line x1="55" y1="200" x2="95" y2="200" />
              <line x1="55" y1="230" x2="95" y2="242" />
            </g>
            <text x="27" y="244" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="11">
              Sol
            </text>

            <circle cx="200" cy="200" r="32" fill="url(#earth-gradient)" />
            <path
              d="M 200 168 A 32 32 0 0 1 200 232 Z"
              fill="rgba(3, 8, 32, 0.6)"
            />
            <text x="200" y="255" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="13" fontWeight="600">
              Tierra
            </text>

            <circle cx={moonX} cy={moonY} r="13" fill="#3f3f46" />
            <path
              d={`M ${moonX} ${moonY - 13} A 13 13 0 0 0 ${moonX} ${moonY + 13} Z`}
              fill="#e5e7eb"
            />
            <text x={moonX} y={moonY + 29} textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="12">
              Luna
            </text>
            <text x="200" y="384" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11">
              Vista desde arriba. Tamaños y distancias no a escala.
            </text>
          </svg>
        </figure>

        <div className="text-center">
          <div className="text-6xl mb-2" aria-hidden="true">
            {currentPhase.emoji}
          </div>
          <h4 className="text-xl font-bold text-white" aria-live="polite">
            {currentPhase.name}
          </h4>
          <figure className="mx-auto mt-4 w-40">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-auto"
              role="img"
              aria-label={`Vista desde la Tierra: ${currentPhase.name}, ${illuminatedPercent} % iluminada.`}
            >
              <circle cx="60" cy="60" r="50" fill="#26263a" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <path d={phasePath} fill="#e5e7eb" />
            </svg>
            <figcaption className="text-xs text-white/60 mt-2">
              Vista desde la Tierra (hemisferio norte)
            </figcaption>
          </figure>
          <p className="text-sm text-white/70 mt-3">
            Iluminación visible: <strong className="text-white">{illuminatedPercent} %</strong>
          </p>
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="moon-phase-position" className="text-sm text-white/70">
          Posición de la Luna en su órbita (día {days} de 29,5)
        </label>
        <input
          id="moon-phase-position"
          type="range"
          min="0"
          max="360"
          step="1"
          value={angle}
          onChange={(event) => setAngle(Number(event.target.value))}
          aria-valuetext={`${currentPhase.name}, día ${days} de 29,5, ${illuminatedPercent} por ciento iluminada`}
          className="w-full h-2 mt-3 bg-white/20 rounded-lg appearance-none cursor-pointer accent-purple-400"
        />
        <div className="flex justify-between text-xs text-white/50 mt-1">
          <span>Día 0</span>
          <span>Día 7,4</span>
          <span>Día 14,7</span>
          <span>Día 22,1</span>
          <span>Día 29,5</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 justify-center">
        {phases.map((phase, index) => (
          <button
            key={phase.name}
            type="button"
            onClick={() => handlePhaseChange(index)}
            aria-pressed={currentIndex === index}
            className={`px-3 py-1.5 rounded-full text-xs transition-all ${
              currentIndex === index
                ? 'bg-purple-500/30 text-purple-100 border border-purple-400/60'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {phase.emoji} {phase.name}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-white/60">
        En Cuba, que está en el hemisferio norte, la Luna creciente se ilumina por la derecha y la
        menguante por la izquierda. En el hemisferio sur se invierte.
      </p>
    </div>
  );
};
