'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface SectionNumberProps {
  number: string;
}

export default function SectionNumber({ number }: SectionNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Moves slightly with scroll (~0.8x scroll speed relative to viewport)
  const y = useTransform(scrollYProgress, [0, 1], [-32, 32]);

  return (
    <motion.span
      ref={ref}
      style={prefersReducedMotion ? undefined : { y }}
      className="pointer-events-none select-none absolute top-6 right-6 lg:top-10 lg:right-12 font-sans font-light text-[88px] sm:text-[132px] lg:text-[176px] leading-none tracking-[-0.04em] text-white/[0.04]"
      aria-hidden="true"
    >
      {number}
    </motion.span>
  );
}
