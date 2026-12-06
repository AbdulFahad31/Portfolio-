'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { EASE_EDITORIAL } from '@/lib/motion';

export default function AmpTrailHeroVisual() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.3 });
  const [level, setLevel] = useState(72);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;
    const timer = setInterval(() => {
      setLevel(prev => (prev >= 98 ? 45 : prev + 1));
    }, 1200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isInView]);

  return (
    <div
      ref={containerRef}
      className="w-full bg-ink-black border border-surface-border rounded-card p-5 sm:p-6 flex flex-col justify-between min-h-[240px] select-none"
    >
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-smoke font-medium">
        <span className="flex items-center gap-1.5 text-primary font-medium">
          <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cherry fill-cherry" /> Live Charging Session
        </span>
        <span className="text-[11px] text-smoke-muted">Firestore Synced</span>
      </div>

      {/* Battery Cell Graphic (scaleX transform-only GPU animation) */}
      <div className="flex flex-col items-center justify-center my-auto py-4">
        <div className="flex items-center gap-1.5 w-full justify-center">
          <div className="w-full max-w-[190px] sm:max-w-[240px] h-12 sm:h-14 rounded-xl border border-smoke/30 p-1.5 flex items-center bg-surface-raised">
            <motion.div
              className="w-full h-full rounded-lg bg-gradient-to-r from-cherry-pressed to-cherry shadow-[0_0_16px_rgba(200,16,46,0.3)] origin-left will-change-transform"
              initial={{ scaleX: prefersReducedMotion ? level / 100 : 0.2 }}
              animate={{ scaleX: level / 100 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { ease: EASE_EDITORIAL, duration: 0.6 }
              }
            />
          </div>
          <div className="w-1.5 sm:w-2 h-5 sm:h-6 bg-smoke/30 rounded-r-md" />
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl sm:text-2xl font-light text-primary tabular-nums tracking-tight">
            {level}%
          </span>
          <span className="text-[11px] sm:text-xs text-smoke">· 150 kW Fast Charge</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] sm:text-xs text-smoke pt-3 border-t border-surface-border">
        <span>Slot A-02 Reserved</span>
        <span className="text-cherry font-medium">0 Conflicts</span>
      </div>
    </div>
  );
}
