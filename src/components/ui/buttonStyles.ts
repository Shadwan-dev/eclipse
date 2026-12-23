export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'game'
  | 'boss'
  | 'legendary'
  | 'neon';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: `
    bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600
    hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700
    text-white font-bold
    border-2 border-white/20
    shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.5)]
  `,
  secondary: `
    bg-gradient-to-r from-cyan-500 to-blue-500
    hover:from-cyan-600 hover:to-blue-600
    text-white font-bold
    border-2 border-cyan-400/30
    shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.4)]
  `,
  ghost: `
    bg-transparent
    hover:bg-white/10
    text-white/70 hover:text-white
    border-2 border-white/10 hover:border-white/30
  `,
  game: `
    bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500
    hover:from-yellow-500 hover:via-orange-600 hover:to-red-600
    text-white font-black uppercase tracking-wider
    border-4 border-yellow-300/50
    shadow-[0_0_30px_rgba(251,191,36,0.4)] hover:shadow-[0_0_60px_rgba(251,191,36,0.6)]
  `,
  boss: `
    bg-gradient-to-r from-purple-700 via-pink-700 to-red-700
    hover:from-purple-800 hover:via-pink-800 hover:to-red-800
    text-white font-black uppercase tracking-widest
    border-4 border-red-500/50
    shadow-[0_0_40px_rgba(239,68,68,0.4)] hover:shadow-[0_0_80px_rgba(239,68,68,0.6)]
  `,
  legendary: `
    bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500
    hover:from-amber-500 hover:via-yellow-500 hover:to-amber-600
    text-gray-900 font-black uppercase tracking-wider
    border-4 border-amber-300/60
    shadow-[0_0_40px_rgba(251,191,36,0.5)] hover:shadow-[0_0_80px_rgba(251,191,36,0.7)]
  `,
  neon: `
    bg-transparent
    text-cyan-400 font-bold
    border-2 border-cyan-400
    shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_50px_rgba(34,211,238,0.6)]
    hover:bg-cyan-400/10
  `,
};

export const buttonSizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  xl: 'px-10 py-5 text-xl',
};

export const getButtonClasses = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}) =>
  [
    'relative inline-flex items-center justify-center rounded-xl font-bold transition-all duration-200 text-center',
    buttonVariants[variant],
    buttonSizes[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
