'use client';

import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Search, FileText } from 'lucide-react';

export default function ForensiAIHeroVisual() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.3 });
  const shouldAnimate = isInView && !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className="w-full bg-ink-black border border-surface-border rounded-card p-5 sm:p-6 flex flex-col justify-between min-h-[240px] relative overflow-hidden select-none"
    >
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-smoke font-medium gap-2">
        <span className="flex items-center gap-1.5 text-primary font-medium">
          <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cherry" /> Automated Case Analysis
        </span>
        <span className="text-primary bg-cherry-subtle px-2.5 py-0.5 rounded-pill text-[11px] font-medium border border-cherry-border shrink-0">
          1st Prize · HackHere
        </span>
      </div>

      {/* Document Silhouette with Drifting Magnifier & Animated Highlight (transform/opacity only) */}
      <div className="relative w-full max-w-[240px] sm:max-w-xs mx-auto my-auto bg-surface-raised border border-surface-border rounded-xl p-4 space-y-2.5">
        <div className="h-2 w-3/4 bg-smoke-dim rounded-full" />
        <div className="relative h-2 w-full bg-ink-black rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-cherry/45 will-change-transform"
            animate={
              shouldAnimate
                ? { x: ['-100%', '0%', '100%'] }
                : { x: '0%' }
            }
            transition={
              shouldAnimate
                ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0 }
            }
          />
        </div>
        <div className="h-2 w-5/6 bg-smoke-dim rounded-full" />
        <div className="h-2 w-2/3 bg-smoke-dim rounded-full" />

        {/* Soft Drifting Magnifying Glass */}
        <motion.div
          className="absolute will-change-transform"
          animate={
            shouldAnimate
              ? { x: [0, 120, 50, 0], y: [-10, 15, 0, -10] }
              : { x: 60, y: 0 }
          }
          transition={
            shouldAnimate
              ? { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0 }
          }
        >
          <div className="p-2 bg-surface-card/95 backdrop-blur-sm rounded-full border border-cherry-border shadow-[0_0_16px_rgba(200,16,46,0.22)] flex items-center justify-center">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cherry" />
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between text-[11px] sm:text-xs text-smoke pt-3 border-t border-surface-border">
        <span>CrewAI Multi-Agent</span>
        <span className="text-cherry font-medium">~25% Faster Triage</span>
      </div>
    </div>
  );
}
