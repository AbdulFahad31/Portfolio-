import React from 'react';

interface CardProps {
  children: React.ReactNode;
  hoverGlow?: boolean;
  raised?: boolean;
  className?: string;
}

export default function Card({
  children,
  hoverGlow = false,
  raised = false,
  className = '',
}: CardProps) {
  const surfaceBg = raised ? 'bg-surface-raised' : 'bg-surface-card';
  const hoverStyles = hoverGlow
    ? 'transition-all duration-300 hover:-translate-y-0.5 hover:border-cherry-border hover:shadow-[0_0_32px_-12px_rgba(200,16,46,0.28)]'
    : 'transition-colors duration-200 hover:border-surface-borderHover';

  return (
    <div
      className={`${surfaceBg} border border-surface-border rounded-card-lg ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
