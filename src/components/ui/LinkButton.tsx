import { ButtonSize, ButtonVariant, getButtonClasses } from '@/components/ui/buttonStyles';
import Link from 'next/link';
import { ReactNode } from 'react';

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const LinkButton = ({
  href,
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ariaLabel,
}: LinkButtonProps) => {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={getButtonClasses({ variant, size, fullWidth, className })}
    >
      <span className="flex items-center justify-center gap-2">{children}</span>
    </Link>
  );
};
