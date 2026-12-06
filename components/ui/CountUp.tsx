'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '@/lib/motion';

interface CountUpProps {
  value: string;
  className?: string;
}

export default function CountUp({ value, className = '' }: CountUpProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  // Parse numeric prefix + optional suffix (e.g. "800+" -> 800, "+"; "8.15" -> 8.15, "")
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const numericTarget = match ? parseFloat(match[1]) : null;
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState<string>(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (numericTarget === null || prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const controls = animate(0, numericTarget, {
      duration: 1.15,
      ease: EASE_EDITORIAL,
      onUpdate: latest => {
        if (decimals > 0) {
          setDisplay(`${latest.toFixed(decimals)}${suffix}`);
        } else {
          setDisplay(`${Math.round(latest)}${suffix}`);
        }
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [isInView, numericTarget, decimals, suffix, value, prefersReducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefersReducedMotion ? value : display}
    </span>
  );
}
