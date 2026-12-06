'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SpotlightCardProps {
  children: React.ReactNode;
  raised?: boolean;
  hoverLift?: boolean;
  className?: string;
}

export default function SpotlightCard({
  children,
  raised = false,
  hoverLift = false,
  className = '',
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef({ x: 0, y: 0 });
  const [spotlightActive, setSpotlightActive] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    if (e.pointerType === 'touch' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    if (!spotlightActive) setSpotlightActive(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (e.pointerType === 'touch' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    coordsRef.current = { x: e.clientX, y: e.clientY };

    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--x', `${coordsRef.current.x - rect.left}px`);
      el.style.setProperty('--y', `${coordsRef.current.y - rect.top}px`);
    });
  };

  const surfaceBg = raised ? 'bg-surface-raised' : 'bg-surface-card';
  const liftClasses =
    hoverLift && !prefersReducedMotion
      ? 'transition-transform duration-300 hover:-translate-y-0.5'
      : '';

  return (
    <div
      ref={cardRef}
      onPointerEnter={prefersReducedMotion ? undefined : handlePointerEnter}
      onPointerMove={prefersReducedMotion ? undefined : handlePointerMove}
      className={`group relative overflow-hidden ${surfaceBg} border border-surface-border rounded-card-lg ${liftClasses} ${className}`}
    >
      {/* Cherry-red radial spotlight glow (~10% opacity, lazily mounted on pointer hover) */}
      {spotlightActive && !prefersReducedMotion && (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(200, 16, 46, 0.10), transparent 65%)',
            }}
            aria-hidden="true"
          />

          {/* Brighter 1px border highlight near cursor */}
          <div
            className="pointer-events-none absolute inset-0 rounded-card-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              padding: '1px',
              background:
                'radial-gradient(280px circle at var(--x, 50%) var(--y, 50%), rgba(200, 16, 46, 0.65), rgba(255, 255, 255, 0.16) 45%, transparent 75%)',
              WebkitMask:
                'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
