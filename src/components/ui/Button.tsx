import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'maroon' | 'whatsapp' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  isExternal?: boolean;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  isExternal = false,
  children,
  className,
  icon,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-henna-gold focus-visible:ring-offset-2';

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs md:text-sm gap-1.5 min-h-[38px]',
    md: 'px-6 py-3 text-sm md:text-base gap-2 min-h-[46px]',
    lg: 'px-8 py-3.5 text-base md:text-lg gap-2.5 min-h-[52px]',
  };

  const variantStyles = {
    primary:
      'bg-henna-primary text-white hover:bg-[#72321b] shadow-md hover:shadow-lg shadow-henna-primary/20',
    secondary:
      'bg-henna-cream text-henna-primary border border-henna-surface hover:bg-henna-surface',
    outline:
      'bg-transparent text-henna-primary border-2 border-henna-primary hover:bg-henna-primary hover:text-white',
    maroon:
      'bg-henna-maroon text-white hover:bg-[#621721] shadow-md hover:shadow-lg shadow-henna-maroon/20',
    whatsapp:
      'bg-henna-whatsapp text-white hover:bg-[#20b858] shadow-md hover:shadow-lg shadow-henna-whatsapp/25 font-semibold',
    ghost:
      'bg-transparent text-henna-text hover:bg-henna-cream hover:text-henna-primary',
  };

  const combinedClasses = cn(baseStyles, sizeStyles[size], variantStyles[variant], className);

  const content = (
    <>
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (href) {
    if (isExternal || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a
          href={href}
          className={combinedClasses}
          target={isExternal || href.startsWith('http') ? '_blank' : undefined}
          rel={isExternal || href.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
};
