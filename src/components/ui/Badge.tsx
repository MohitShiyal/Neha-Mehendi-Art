import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'organic' | 'bridal' | 'gold' | 'default';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  icon,
  className,
}) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-full tracking-wide';

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs gap-1',
    md: 'px-3.5 py-1 text-xs md:text-sm gap-1.5',
  };

  const variantStyles = {
    organic: 'bg-[#6F7A3A]/15 text-[#525B28] border border-[#6F7A3A]/30',
    bridal: 'bg-[#7A1F2B]/10 text-[#7A1F2B] border border-[#7A1F2B]/25',
    gold: 'bg-[#C79A45]/15 text-[#9A7326] border border-[#C79A45]/35',
    default: 'bg-[#F1DEC8] text-[#6E4A3A] border border-[#E2CEB7]',
  };

  return (
    <span className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
