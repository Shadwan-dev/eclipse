'use client';

import { ButtonSize, ButtonVariant, getButtonClasses } from '@/components/ui/buttonStyles';
import { HTMLMotionProps, motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  glow?: boolean;
  pulse?: boolean;
  shake?: boolean;
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  glow = false,
  pulse = false,
  shake = false,
  className = '',
  ...props
}: ButtonProps) => {
  const extraClasses = [
    'group',
    glow ? 'animate-glow-pulse' : '',
    pulse ? 'animate-pulse-game' : '',
    shake ? 'hover:animate-shake' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.button
      whileHover={{
        scale: variant === 'game' || variant === 'boss' || variant === 'legendary' ? 1.1 : 1.05,
        y: -2,
        transition: { type: 'spring', stiffness: 300 },
      }}
      whileTap={{ scale: 0.95 }}
      className={getButtonClasses({
        variant,
        size,
        fullWidth,
        className: `${extraClasses} ${className}`,
      })}
      {...props}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -skew-x-12"
        aria-hidden="true"
      />

      {(variant === 'boss' || variant === 'legendary') && (
        <span
          className="pointer-events-none absolute inset-0 rounded-xl border-2 border-white/20 animate-border-flow"
          aria-hidden="true"
        />
      )}

      <span className="relative flex items-center justify-center gap-2">{children}</span>

      {variant === 'legendary' && (
        <span
          className="pointer-events-none absolute -top-1 -right-1 text-yellow-300 text-xs animate-sparkle"
          aria-hidden="true"
        >
          ✦
        </span>
      )}
    </motion.button>
  );
};
