'use client';

import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { MapPin, Eye } from 'lucide-react';
import { EASE_EDITORIAL } from '@/lib/motion';

export default function RoadCareHeroVisual() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <div
      ref={containerRef}
      className="w-full bg-ink-black border border-surface-border rounded-card p-5 sm:p-6 flex flex-col justify-between min-h-[240px] select-none"
    >
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-smoke font-medium gap-2">
        <span className="flex items-center gap-1.5 text-primary font-medium">
          <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cherry" /> Gemini 2.5 Flash Vision
        </span>
        <span className="text-[11px] text-smoke-muted">Mapbox Spatial Tracking</span>
      </div>

      {/* Map Pin & Severity Meter (transform/opacity only) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 items-center my-auto py-3">
        <div className="flex flex-col items-center justify-center p-3.5 bg-surface-raised border border-surface-border rounded-xl">
          <motion.div
            initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: -18, opacity: 0 }}
            animate={isInView || prefersReducedMotion ? { y: 0, opacity: 1 } : { y: -18, opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.7, ease: EASE_EDITORIAL }
            }
          >
            <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-cherry fill-cherry/20" />
          </motion.div>
          <span className="text-[10px] sm:text-[11px] text-smoke font-medium mt-1.5">
            Coimbatore, IN
          </span>
        </div>

        <div className="p-3.5 bg-surface-raised border border-surface-border rounded-xl space-y-2.5">
          <div className="flex items-center justify-between text-[11px] sm:text-xs">
            <span className="text-smoke font-medium">Severity</span>
            <span className="text-cherry font-semibold">Grade 4/5</span>
          </div>
          <div className="w-full h-2 bg-ink-black rounded-full overflow-hidden border border-surface-border">
            <motion.div
              className="w-full h-full bg-cherry rounded-full origin-left will-change-transform"
              initial={{ scaleX: prefersReducedMotion ? 0.8 : 0 }}
              animate={isInView || prefersReducedMotion ? { scaleX: 0.8 } : { scaleX: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.8, ease: EASE_EDITORIAL }
              }
            />
          </div>
          <div className="text-[10px] sm:text-[11px] text-smoke-muted">
            Est. Depth: ~8.4 cm
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] sm:text-xs text-smoke pt-3 border-t border-surface-border">
        <span>Supabase Spatial Data</span>
        <span className="text-cherry font-medium">Auto-Assessment</span>
      </div>
    </div>
  );
}
