import React from 'react';

type PillVariant = 'default' | 'interactive' | 'accent' | 'skill';

interface PillProps {
  children: React.ReactNode;
  variant?: PillVariant;
  className?: string;
}

const pillVariants: Record<PillVariant, string> = {
  default:
    'px-3.5 py-1.5 text-xs font-medium bg-surface-raised/80 border-surface-border text-smoke',
  interactive:
    'px-3.5 py-1.5 text-xs font-medium bg-transparent border-surface-border text-smoke hover:border-cherry hover:text-primary',
  accent:
    'px-3.5 py-1.5 text-xs font-medium bg-cherry-subtle border-cherry-border text-primary',
  skill:
    'h-9 px-3.5 text-sm font-normal bg-transparent border-[rgba(255,255,255,0.14)] text-[#B8BABF] hover:border-cherry hover:text-cherry hover:bg-cherry/10',
};

export default function Pill({
  children,
  variant = 'default',
  className = '',
}: PillProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-pill border tracking-wide transition-colors duration-200 ${pillVariants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
