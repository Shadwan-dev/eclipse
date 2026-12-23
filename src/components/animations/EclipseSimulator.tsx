'use client';

import { AlertTriangle, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

interface EclipseSimulatorProps {
  type?: 'solar' | 'lunar';
  autoPlay?: boolean;
}

interface BaseGeometry {
  sunX: number;
  sunY: number;
  sunR: number;
  moonX: number;
  moonY: number;
  moonR: number;
  earthX: number;
  earthY: number;
  earthR: number;
  status: 'total' | 'partial' | 'penumbral' | 'none';
  statusText: string;
}

interface SolarGeometry extends BaseGeometry {
  kind: 'solar';
  targetX: number;
  shadowY: number;
  umbraR: number;
  penumbraR: number;
}

interface LunarGeometry extends BaseGeometry {
  kind: 'lunar';
}

type EclipseGeometry = SolarGeometry | LunarGeometry;

const computeSolarGeometry = (width: number, height: number, progress: number): SolarGeometry => {
  const centerY = height / 2;
  const offset = (progress - 0.5) * 2 * height * 0.16;
  const sunR = width * 0.08;
  const moonR = width * 0.045;
  const earthR = width * 0.075;
  const sunX = width * 0.14;
  const moonX = width * 0.47;
  const earthX = width * 0.8;
  const moonY = centerY + offset;
  const dSunMoon = moonX - sunX;
  const umbraLength = (moonR * dSunMoon) / (sunR - moonR);
  const targetX = earthX - earthR * 0.55;
  const shadowY = centerY + offset * ((targetX - sunX) / dSunMoon);
  const lengthFromMoon = targetX - moonX;
  const umbraR = Math.max(0, moonR * (1 - lengthFromMoon / umbraLength));
  const penumbraR = Math.max(0, moonR + (lengthFromMoon * (sunR + moonR)) / dSunMoon);
  const delta = Math.abs(shadowY - centerY);

  let status: SolarGeometry['status'] = 'none';
  let statusText = 'Sin eclipse solar';
  if (delta < earthR - umbraR) {
    status = 'total';
    statusText = 'Eclipse solar total';
  } else if (delta < earthR + penumbraR) {
    status = 'partial';
    statusText = 'Eclipse solar parcial';
  }

  return {
    kind: 'solar',
    sunX,
    sunY: centerY,
    sunR,
    moonX,
    moonY,
    moonR,
    earthX,
    earthY: centerY,
    earthR,
    status,
    statusText,
    targetX,
    shadowY,
    umbraR,
    penumbraR,
  };
};

const computeLunarGeometry = (width: number, height: number, progress: number): LunarGeometry => {
  const centerY = height / 2;
  const offset = (progress - 0.5) * 2 * height * 0.28;
  const sunR = width * 0.08;
  const earthR = width * 0.075;
  const moonR = width * 0.035;
  const sunX = width * 0.14;
  const earthX = width * 0.47;
  const moonX = width * 0.8;
  const dSunEarth = earthX - sunX;
  const lengthEarthMoon = moonX - earthX;
  const umbraR = Math.max(0, earthR - (lengthEarthMoon * (sunR - earthR)) / dSunEarth);
  const penumbraR = earthR + (lengthEarthMoon * (sunR + earthR)) / dSunEarth;
  const delta = Math.abs(offset);

  let status: LunarGeometry['status'] = 'none';
  let statusText = 'Sin eclipse lunar';
  if (delta < umbraR - moonR) {
    status = 'total';
    statusText = 'Eclipse lunar total';
  } else if (delta < umbraR + moonR) {
    status = 'partial';
    statusText = 'Eclipse lunar parcial';
  } else if (delta < penumbraR + moonR) {
    status = 'penumbral';
    statusText = 'Eclipse lunar penumbral';
  }

  return {
    kind: 'lunar',
    sunX,
    sunY: centerY,
    sunR,
    moonX,
    moonY: centerY + offset,
    moonR,
    earthX,
    earthY: centerY,
    earthR,
    status,
    statusText,
  };
};

export const EclipseSimulator = ({ type = 'solar', autoPlay = true }: EclipseSimulatorProps) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [speed, setSpeed] = useState(1);
  const [status, setStatus] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const descriptionId = useId();

  const progressRef = useRef(0.5);
  const directionRef = useRef(1);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speed);
  const statusRef = useRef('');
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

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

    progressRef.current = 0.5;
    directionRef.current = 1;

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

    const stars = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.5 + Math.random() * 1.5,
      alpha: 0.25 + Math.random() * 0.6,
    }));

    const draw = () => {
      if (!width || !height) {
        resize();
        animationIdRef.current = requestAnimationFrame(draw);
        return;
      }

      const progress = progressRef.current;
      const geometry: EclipseGeometry =
        type === 'solar'
          ? computeSolarGeometry(width, height, progress)
          : computeLunarGeometry(width, height, progress);

      if (geometry.statusText !== statusRef.current) {
        statusRef.current = geometry.statusText;
        setStatus(geometry.statusText);
      }

      // Fondo
      const background = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.7
      );
      background.addColorStop(0, '#110c2a');
      background.addColorStop(1, '#04040c');
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, width, height);

      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.fill();
      });

      const drawSun = () => {
        const gradient = ctx.createRadialGradient(
          geometry.sunX,
          geometry.sunY,
          0,
          geometry.sunX,
          geometry.sunY,
          geometry.sunR
        );
        gradient.addColorStop(0, '#fff7b0');
        gradient.addColorStop(0.45, '#ffd54a');
        gradient.addColorStop(1, '#ff8a00');
        ctx.beginPath();
        ctx.arc(geometry.sunX, geometry.sunY, geometry.sunR, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.save();
        ctx.strokeStyle = 'rgba(255,215,100,0.3)';
        ctx.lineWidth = 1.5;
        for (let index = 0; index < 8; index += 1) {
          const angle = (index / 8) * Math.PI * 2;
          const inner = geometry.sunR + 6;
          const outer = geometry.sunR + 16;
          ctx.beginPath();
          ctx.moveTo(
            geometry.sunX + Math.cos(angle) * inner,
            geometry.sunY + Math.sin(angle) * inner
          );
          ctx.lineTo(
            geometry.sunX + Math.cos(angle) * outer,
            geometry.sunY + Math.sin(angle) * outer
          );
          ctx.stroke();
        }
        ctx.restore();
      };

      const drawEarth = () => {
        const gradient = ctx.createRadialGradient(
          geometry.earthX - geometry.earthR * 0.35,
          geometry.earthY - geometry.earthR * 0.35,
          0,
          geometry.earthX,
          geometry.earthY,
          geometry.earthR
        );
        gradient.addColorStop(0, '#4db6ac');
        gradient.addColorStop(0.55, '#1e88e5');
        gradient.addColorStop(1, '#0d2b6b');
        ctx.beginPath();
        ctx.arc(geometry.earthX, geometry.earthY, geometry.earthR, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Mitad nocturna (la luz llega desde la izquierda)
        ctx.beginPath();
        ctx.arc(
          geometry.earthX,
          geometry.earthY,
          geometry.earthR,
          -Math.PI / 2,
          Math.PI / 2,
          false
        );
        ctx.closePath();
        ctx.fillStyle = 'rgba(3, 8, 32, 0.62)';
        ctx.fill();
      };

      const drawSolarMoon = () => {
        ctx.beginPath();
        ctx.arc(geometry.moonX, geometry.moonY, geometry.moonR, 0, Math.PI * 2);
        ctx.fillStyle = '#3f3f46';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(
          geometry.moonX,
          geometry.moonY,
          geometry.moonR,
          Math.PI / 2,
          (3 * Math.PI) / 2,
          false
        );
        ctx.closePath();
        ctx.fillStyle = '#e5e7eb';
        ctx.fill();
      };

      const labels: { text: string; x: number; y: number; bold?: boolean }[] = [];

      drawSun();

      if (geometry.kind === 'solar') {
        drawEarth();

        // Cono de sombra de la Luna hasta la superficie terrestre.
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.10)';
        ctx.beginPath();
        ctx.moveTo(geometry.moonX, geometry.moonY - geometry.moonR);
        ctx.lineTo(geometry.targetX, geometry.shadowY - geometry.penumbraR);
        ctx.lineTo(geometry.targetX, geometry.shadowY + geometry.penumbraR);
        ctx.lineTo(geometry.moonX, geometry.moonY + geometry.moonR);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(0,0,0,0.30)';
        ctx.beginPath();
        ctx.moveTo(geometry.moonX, geometry.moonY - geometry.moonR);
        ctx.lineTo(geometry.targetX, geometry.shadowY - geometry.umbraR);
        ctx.lineTo(geometry.targetX, geometry.shadowY + geometry.umbraR);
        ctx.lineTo(geometry.moonX, geometry.moonY + geometry.moonR);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        drawSolarMoon();

        labels.push(
          { text: 'Sol', x: geometry.sunX, y: geometry.sunY + geometry.sunR + 20 },
          { text: 'Luna', x: geometry.moonX, y: geometry.moonY + geometry.moonR + 18 },
          { text: 'Tierra', x: geometry.earthX, y: geometry.earthY + geometry.earthR + 20 }
        );
      } else {
        // Conos de sombra de la Tierra, detrás de ella.
        const umbraAtEdge = Math.max(
          0,
          geometry.earthR -
            ((width - geometry.earthX) * (geometry.sunR - geometry.earthR)) /
              (geometry.earthX - geometry.sunX)
        );
        const penumbraAtEdge =
          geometry.earthR +
          ((width - geometry.earthX) * (geometry.sunR + geometry.earthR)) /
            (geometry.earthX - geometry.sunX);

        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.beginPath();
        ctx.moveTo(geometry.earthX, geometry.earthY - geometry.earthR);
        ctx.lineTo(width, geometry.earthY - penumbraAtEdge);
        ctx.lineTo(width, geometry.earthY + penumbraAtEdge);
        ctx.lineTo(geometry.earthX, geometry.earthY + geometry.earthR);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.beginPath();
        ctx.moveTo(geometry.earthX, geometry.earthY - geometry.earthR);
        ctx.lineTo(width, geometry.earthY - umbraAtEdge);
        ctx.lineTo(width, geometry.earthY + umbraAtEdge);
        ctx.lineTo(geometry.earthX, geometry.earthY + geometry.earthR);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        drawEarth();

        // Luna: rojiza si está dentro de la umbra.
        const moonColor =
          geometry.status === 'total'
            ? '#7f1d1d'
            : geometry.status === 'partial'
              ? '#8a4a3a'
              : geometry.status === 'penumbral'
                ? '#b8a29a'
                : '#e5e7eb';
        ctx.beginPath();
        ctx.arc(geometry.moonX, geometry.moonY, geometry.moonR, 0, Math.PI * 2);
        ctx.fillStyle = moonColor;
        ctx.fill();

        // Un leve sombreado de la mitad nocturna de la Luna.
        ctx.beginPath();
        ctx.arc(
          geometry.moonX,
          geometry.moonY,
          geometry.moonR,
          -Math.PI / 2,
          Math.PI / 2,
          false
        );
        ctx.closePath();
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fill();

        labels.push(
          { text: 'Sol', x: geometry.sunX, y: geometry.sunY + geometry.sunR + 20 },
          { text: 'Tierra', x: geometry.earthX, y: geometry.earthY + geometry.earthR + 20 },
          { text: 'Luna', x: geometry.moonX, y: geometry.moonY + geometry.moonR + 18 },
          {
            text: 'Sombra de la Tierra',
            x: geometry.earthX + geometry.earthR * 2.2,
            y: geometry.earthY - Math.min(height * 0.17, 80),
          }
        );
      }

      // Textos sobre el lienzo
      ctx.textAlign = 'center';
      ctx.fillStyle =
        geometry.status === 'none'
          ? 'rgba(255,255,255,0.65)'
          : geometry.kind === 'solar'
            ? 'rgba(255,200,120,0.95)'
            : 'rgba(255,190,190,0.95)';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(geometry.statusText, width / 2, 28);

      ctx.font = '12px sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      labels.forEach((label) => {
        ctx.font = label.bold ? '600 13px sans-serif' : '12px sans-serif';
        ctx.fillText(label.text, label.x, label.y);
      });

      ctx.textAlign = 'left';
      ctx.font = '11px sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fillText('Esquema visto desde arriba. Tamaños y distancias no a escala.', 12, height - 12);

      if (isPlayingRef.current) {
        progressRef.current += 0.0025 * speedRef.current * directionRef.current;
        if (progressRef.current >= 1) {
          progressRef.current = 1;
          directionRef.current = -1;
        } else if (progressRef.current <= 0) {
          progressRef.current = 0;
          directionRef.current = 1;
        }
      }

      animationIdRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      observer.disconnect();
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
    };
  }, [type]);

  const handleCenter = () => {
    progressRef.current = 0.5;
    directionRef.current = 1;
  };

  const handleReset = () => {
    progressRef.current = 0.5;
    directionRef.current = 1;
    setSpeed(1);
  };

  return (
    <div className="glass-card p-4 md:p-6">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        {type === 'solar' ? '🌞' : '🌕'} Simulador de eclipse{' '}
        {type === 'solar' ? 'solar' : 'lunar'}
      </h3>

      <div className="relative w-full aspect-square">
        <canvas
          ref={canvasRef}
          className="w-full h-full rounded-xl"
          role="img"
          aria-label={
            type === 'solar'
              ? 'Esquema de un eclipse solar: el Sol a la izquierda, la Luna entre el Sol y la Tierra, y la sombra de la Luna proyectada sobre la Tierra.'
              : 'Esquema de un eclipse lunar: el Sol a la izquierda, la Tierra en el centro y la Luna a la derecha, dentro de la sombra de la Tierra.'
          }
          aria-describedby={descriptionId}
        />
      </div>

      <p id={descriptionId} className="sr-only">
        Este es un modelo simplificado. Los tamaños y las distancias no están a escala. La animación
        desplaza la Luna por encima y por debajo de la línea de alineación para mostrar cuándo hay
        eclipse y cuándo no.
      </p>

      <p className="mt-4 text-sm text-white/80" aria-live="polite">
        Estado: <strong className="text-white">{status || 'Calculando...'}</strong>
      </p>

      <p className="mt-1 text-sm text-white/70">
        {type === 'solar'
          ? 'La Luna debe estar alineada entre el Sol y la Tierra. Si se desplaza, su sombra deja de caer sobre la Tierra.'
          : 'La Luna debe pasar por la sombra de la Tierra. La zona central más oscura es la umbra; alrededor está la penumbra.'}
      </p>

      {type === 'solar' && (
        <div className="mt-4 p-3 rounded-xl border border-yellow-400/40 bg-yellow-400/10 flex gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-200 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-white/80">
            Nunca mires al Sol directamente durante un eclipse sin filtros homologados. Las gafas de
            sol comunes no son seguras.
          </p>
        </div>
      )}

      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-2"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4" aria-hidden="true" />
            )}
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            type="button"
            onClick={handleCenter}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Centrar
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reiniciar
          </button>
        </div>

        <div>
          <label htmlFor={`eclipse-speed-${type}`} className="text-xs text-white/70">
            Velocidad: {speed.toFixed(1)}x
          </label>
          <input
            id={`eclipse-speed-${type}`}
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={speed}
            onChange={(event) => setSpeed(parseFloat(event.target.value))}
            className="w-full h-1 mt-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-white/70">
        {type === 'solar'
          ? 'La luz del Sol llega desde la izquierda. La umbra es la zona de sombra total; la penumbra, la de sombra parcial.'
          : 'La luz del Sol llega desde la izquierda. Durante la totalidad, la Luna adquiere un tono rojizo porque la atmósfera terrestre desvía hacia ella la luz roja.'}
      </p>

      <p className="mt-2 text-xs text-white/60">
        {type === 'solar'
          ? 'Este modelo muestra eclipses totales y parciales. También existen eclipses anulares, cuando la Luna está más lejos y deja un anillo de luz.'
          : 'Los eclipses lunares son seguros de observar a simple vista.'}
      </p>
    </div>
  );
};
