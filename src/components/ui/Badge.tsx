import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'organic' | 'bridal' | 'gold' | 'default' | 'ochre';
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
    organic: 'bg-[#800000]/10 text-[#800000] border border-[#800000]/30 font-semibold',
    bridal: 'bg-[#800000] text-[#FFFDD0] border border-[#FFFDD0]/30 font-semibold',
    gold: 'bg-[#800000]/10 text-[#800000] border border-[#800000]/30 font-semibold shadow-xs',
    ochre: 'bg-[#FFFDD0] text-[#800000] border border-[#800000]/40 shadow-xs font-semibold',
    default: 'bg-[#FFFDD0] text-[#800000] border border-[#800000]/25 font-medium',
  };

  return (
    <span className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
