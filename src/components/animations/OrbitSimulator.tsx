'use client';

import { useEffect, useRef, useState } from 'react';

interface OrbitSimulatorProps {
  speed?: number;
  showTrail?: boolean;
  showLabels?: boolean;
}

const SIDEREAL_MONTH_DAYS = 27.3;

export const OrbitSimulator = ({
  speed = 1,
  showTrail = true,
  showLabels = true,
}: OrbitSimulatorProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedValue, setSpeedValue] = useState(speed);
  const [trailEnabled, setTrailEnabled] = useState(showTrail);
  const [labelsEnabled, setLabelsEnabled] = useState(showLabels);
  const [days, setDays] = useState(0);

  const angleRef = useRef(0);
  const trailRef = useRef<{ x: number; y: number }[]>([]);
  const animationIdRef = useRef<number | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speedValue);
  const trailEnabledRef = useRef(trailEnabled);
  const labelsEnabledRef = useRef(labelsEnabled);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speedValue;
  }, [speedValue]);

  useEffect(() => {
    trailEnabledRef.current = trailEnabled;
    if (!trailEnabled) trailRef.current = [];
  }, [trailEnabled]);

  useEffect(() => {
    labelsEnabledRef.current = labelsEnabled;
  }, [labelsEnabled]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    resize();

    const stars = Array.from({ length: 80 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.5 + Math.random() * 1.5,
      alpha: 0.3 + Math.random() * 0.6,
    }));
    const daysRef = { current: 0 };

    const draw = () => {
      if (!width || !height) {
        resize();
        animationIdRef.current = requestAnimationFrame(draw);
        return;
      }

      const centerX = width / 2;
      const centerY = height / 2;
      const orbitRadius = Math.min(width, height) * 0.34;
      const earthRadius = Math.max(14, orbitRadius * 0.15);
      const moonRadius = Math.max(8, orbitRadius * 0.09);

      // Fondo espacial
      const background = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        Math.max(width, height) * 0.7
      );
      background.addColorStop(0, '#17103a');
      background.addColorStop(1, '#070712');
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, width, height);

      // Estrellas fijas
      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.fill();
      });

      // Sol fuera de escala, en la esquina superior izquierda
      const sunX = Math.min(64, width * 0.12);
      const sunY = Math.min(64, height * 0.12);
      const sunRadius = Math.max(18, Math.min(width, height) * 0.055);
      const sunGradient = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunRadius);
      sunGradient.addColorStop(0, '#fff7b0');
      sunGradient.addColorStop(0.5, '#ffd54a');
      sunGradient.addColorStop(1, '#ff8a00');
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
      ctx.fillStyle = sunGradient;
      ctx.fill();

      // Flechas de luz solar (dirección aproximada: de izquierda a derecha)
      ctx.save();
      ctx.strokeStyle = 'rgba(255,215,100,0.35)';
      ctx.fillStyle = 'rgba(255,215,100,0.35)';
      ctx.lineWidth = 1.5;
      const arrowY = sunY + sunRadius + 18;
      for (let i = 0; i < 3; i += 1) {
        const startX = sunX + 8 + i * 10;
        const endX = Math.min(width * 0.42, startX + 90);
        ctx.beginPath();
        ctx.moveTo(startX, arrowY + i * 8);
        ctx.lineTo(endX, arrowY + i * 8);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(endX - 7, arrowY + i * 8 - 4);
        ctx.lineTo(endX, arrowY + i * 8);
        ctx.lineTo(endX - 7, arrowY + i * 8 + 4);
        ctx.fill();
      }
      ctx.restore();

      // Órbita lunar
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbitRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(167,139,250,0.45)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 8]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Tierra (centro)
      const earthGradient = ctx.createRadialGradient(
        centerX - earthRadius * 0.35,
        centerY - earthRadius * 0.35,
        0,
        centerX,
        centerY,
        earthRadius
      );
      earthGradient.addColorStop(0, '#4db6ac');
      earthGradient.addColorStop(0.55, '#1e88e5');
      earthGradient.addColorStop(1, '#0d2b6b');
      ctx.beginPath();
      ctx.arc(centerX, centerY, earthRadius, 0, Math.PI * 2);
      ctx.fillStyle = earthGradient;
      ctx.fill();

      // Noche terrestre: mitad derecha (la luz llega desde la izquierda)
      ctx.beginPath();
      ctx.arc(centerX, centerY, earthRadius, -Math.PI / 2, Math.PI / 2, false);
      ctx.closePath();
      ctx.fillStyle = 'rgba(3, 8, 32, 0.62)';
      ctx.fill();

      // Luna orbitando
      const currentAngle = angleRef.current;
      const moonX = centerX + Math.cos(currentAngle) * orbitRadius;
      const moonY = centerY + Math.sin(currentAngle) * orbitRadius;

      if (trailEnabledRef.current) {
        trailRef.current = [...trailRef.current, { x: moonX, y: moonY }].slice(-60);
        trailRef.current.forEach((point, index) => {
          const alpha = (index / trailRef.current.length) * 0.4;
          ctx.beginPath();
          ctx.arc(point.x, point.y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(196,181,253,${alpha})`;
          ctx.fill();
        });
      }

      // Luna: mitad izquierda iluminada por el Sol
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#3f3f46';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius, Math.PI / 2, (3 * Math.PI) / 2, false);
      ctx.closePath();
      ctx.fillStyle = '#e5e7eb';
      ctx.fill();

      // Etiquetas
      if (labelsEnabledRef.current) {
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        ctx.font = '600 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Tierra', centerX, centerY - earthRadius - 10);
        ctx.fillText('Luna', moonX, moonY + moonRadius + 18);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.font = '12px sans-serif';
        ctx.fillText('Luz del Sol', sunX + sunRadius + 20, sunY - 6);
      }

      // Datos
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Vista desde arriba. Tamaños y distancias no a escala.', 14, height - 34);
      ctx.fillText('Órbita sideral: 27,3 días', 14, height - 16);

      if (isPlayingRef.current) {
        angleRef.current = (angleRef.current + 0.008 * speedRef.current) % (Math.PI * 2);
        const nextDays = (angleRef.current / (Math.PI * 2)) * SIDEREAL_MONTH_DAYS;
        // Se actualiza el estado con menos frecuencia para no re-renderizar cada cuadro.
        if (Math.abs(nextDays - (daysRef.current ?? 0)) > 0.05) {
          daysRef.current = nextDays;
          setDays(nextDays);
        }
      }

      animationIdRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      observer.disconnect();
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
    };
  }, []);

  const handleReset = () => {
    angleRef.current = 0;
    trailRef.current = [];
    setDays(0);
  };

  return (
    <div className="relative glass-card p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="text-lg font-bold text-white">🌌 Órbita de la Luna alrededor de la Tierra</h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            className="px-3 py-1 text-sm bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
          >
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1 text-sm bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
          >
            Reiniciar
          </button>
        </div>
      </div>

      <div className="relative w-full aspect-square">
        <canvas
          ref={canvasRef}
          className="w-full h-full rounded-xl"
          role="img"
          aria-label="Simulación de la Luna orbitando alrededor de la Tierra. La Tierra está en el centro, la Luna recorre una órbita circular y la luz del Sol llega desde la izquierda."
        />
      </div>

      <p className="mt-3 text-sm text-white/70">
        La Tierra está en el centro y la Luna gira a su alrededor. La luz del Sol llega desde la
        izquierda. Los tamaños y las distancias están simplificados.
      </p>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="orbit-speed" className="text-xs text-white/70">
            Velocidad: {speedValue.toFixed(1)}x
          </label>
          <input
            id="orbit-speed"
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={speedValue}
            onChange={(event) => setSpeedValue(parseFloat(event.target.value))}
            className="w-full h-1 mt-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <div className="flex items-center gap-5 text-xs text-white/70">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={trailEnabled}
              onChange={(event) => setTrailEnabled(event.target.checked)}
            />
            Estela
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={labelsEnabled}
              onChange={(event) => setLabelsEnabled(event.target.checked)}
            />
            Etiquetas
          </label>
        </div>
      </div>

      <p className="mt-3 text-sm text-white/70">
        Posición en la órbita: {days.toFixed(1)} de 27,3 días (mes sideral).
      </p>
    </div>
  );
};
