'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function AmpTrailHeroVisual() {
  const [level, setLevel] = useState(72);

  useEffect(() => {
    const timer = setInterval(() => {
      setLevel(prev => (prev >= 98 ? 45 : prev + 1));
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-surface border border-surface-border rounded-xl p-6 flex flex-col justify-between h-56 select-none">
      <div className="flex items-center justify-between text-xs text-ink-600 font-medium">
        <span className="flex items-center gap-1.5 text-accent font-semibold">
          <Zap className="w-4 h-4 fill-accent" /> Live Charging Session
        </span>
        <span>Firestore Synced</span>
      </div>

      {/* Battery Cell Graphic */}
      <div className="flex flex-col items-center justify-center my-auto">
        <div className="flex items-center gap-1">
          <div className="w-48 sm:w-56 h-14 rounded-xl border-2 border-surface-borderLight p-1.5 flex items-center bg-surface-panel shadow-inner">
            <motion.div
              className="h-full rounded-lg bg-gradient-to-r from-accent to-accent-hover shadow-[0_0_12px_rgba(232,179,76,0.3)]"
              initial={{ width: '20%' }}
              animate={{ width: `${level}%` }}
              transition={{ ease: 'easeOut', duration: 0.6 }}
            />
          </div>
          <div className="w-2 h-6 bg-surface-borderLight rounded-r-md" />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-2xl font-bold text-ink-900 tracking-tight">{level}%</span>
          <span className="text-xs text-ink-600">· 150 kW Fast Charge</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-ink-600 pt-3 border-t border-surface-border">
        <span>Slot A-02 Reserved</span>
        <span className="text-accent font-medium">0 Double-Booking Conflicts</span>
      </div>
    </div>
  );
}
