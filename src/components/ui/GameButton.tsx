'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ReactNode, useState } from 'react';

interface GameButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'rpg' | 'arcade' | 'boss' | 'legendary' | 'neon' | 'pixel';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  showEffect?: boolean;
}

export const GameButton = ({
  children,
  onClick,
  variant = 'rpg',
  size = 'md',
  disabled = false,
  className = '',
  showEffect = true,
}: GameButtonProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const variants = {
    rpg: {
      base: 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700',
      shadow: 'shadow-[0_8px_0_rgba(79,70,229,0.3)] hover:shadow-[0_12px_0_rgba(79,70,229,0.2)]',
      border: 'border-2 border-white/20',
    },
    arcade: {
      base: 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600',
      shadow: 'shadow-[0_8px_0_rgba(251,146,60,0.4)] hover:shadow-[0_12px_0_rgba(251,146,60,0.3)]',
      border: 'border-4 border-yellow-300/50',
    },
    boss: {
      base: 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700',
      shadow: 'shadow-[0_8px_0_rgba(220,38,38,0.4)] hover:shadow-[0_12px_0_rgba(220,38,38,0.3)]',
      border: 'border-4 border-red-500/50',
    },
    legendary: {
      base: 'bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-500 hover:to-yellow-500',
      shadow: 'shadow-[0_8px_0_rgba(245,158,11,0.4)] hover:shadow-[0_12px_0_rgba(245,158,11,0.3)]',
      border: 'border-4 border-amber-300/60',
    },
    neon: {
      base: 'bg-transparent hover:bg-cyan-400/10 text-cyan-400',
      shadow: 'shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:shadow-[0_0_50px_rgba(34,211,238,0.4)]',
      border: 'border-2 border-cyan-400',
    },
    pixel: {
      base: 'bg-green-500 hover:bg-green-600 text-white font-mono',
      shadow: 'shadow-[0_6px_0_rgba(22,163,74,0.4)] hover:shadow-[0_10px_0_rgba(22,163,74,0.3)]',
      border: 'border-4 border-green-400/30',
    },
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-12 py-4 text-lg',
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      className={`
        relative rounded-xl font-bold transition-all duration-200
        ${variants[variant].base}
        ${variants[variant].shadow}
        ${variants[variant].border}
        ${sizes[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
        transform ${isPressed ? 'translate-y-2' : isHovered ? '-translate-y-1' : ''}
        ${isHovered ? 'scale-105' : ''}
      `}
      style={{
        transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Efecto de brillo */}
      {showEffect && isHovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/0 via-white/20 to-white/0"
        />
      )}

      {/* Contenido */}
      <span className="relative flex items-center justify-center gap-2">{children}</span>

      {/* Efecto de partículas al hacer hover (legendario) */}
      {variant === 'legendary' && isHovered && (
        <AnimatePresence>
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 0, x: 0 }}
              animate={{
                opacity: [0, 1, 0],
                y: -30 - Math.random() * 20,
                x: (Math.random() - 0.5) * 40,
                scale: [0.5, 1.5, 0.5],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="absolute text-yellow-300 text-sm"
              style={{
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            >
              ✦
            </motion.span>
          ))}
        </AnimatePresence>
      )}

      {/* Efecto de "sombra de juego" */}
      <div className="absolute inset-0 rounded-xl -z-10 bg-black/20 blur-md" />
    </motion.button>
  );
};
