'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, FileText } from 'lucide-react';

export default function ForensiAIHeroVisual() {
  return (
    <div className="w-full bg-surface border border-surface-border rounded-xl p-6 flex flex-col justify-between h-56 relative overflow-hidden select-none">
      <div className="flex items-center justify-between text-xs text-ink-600 font-medium">
        <span className="flex items-center gap-1.5 text-accent font-semibold">
          <FileText className="w-4 h-4" /> Automated Case Analysis
        </span>
        <span className="text-accent bg-accent-muted px-2.5 py-0.5 rounded-full font-semibold border border-accent/20">
          1st Prize · HackHere
        </span>
      </div>

      {/* Document Silhouette with drifting Magnifier & Animated Highlight */}
      <div className="relative w-full max-w-xs mx-auto my-auto bg-surface-panel border border-surface-border rounded-lg p-4 shadow-sm space-y-2">
        <div className="h-2 w-3/4 bg-surface-border rounded" />
        <div className="relative h-2 w-full bg-surface rounded overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-accent/30"
            animate={{
              left: ['-100%', '0%', '100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
        <div className="h-2 w-5/6 bg-surface-border rounded" />
        <div className="h-2 w-2/3 bg-surface-border rounded" />

        {/* Soft Drifting Magnifying Glass */}
        <motion.div
          className="absolute text-accent drop-shadow-md"
          animate={{
            x: [10, 160, 60, 10],
            y: [-10, 15, 0, -10],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="p-2 bg-surface-panel/90 backdrop-blur-sm rounded-full border border-accent/40 shadow-sm flex items-center justify-center">
            <Search className="w-4 h-4 text-accent" />
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between text-xs text-ink-600 pt-3 border-t border-surface-border">
        <span>CrewAI Multi-Agent Workflow</span>
        <span className="text-accent font-medium">~25% Faster Case Triage</span>
      </div>
    </div>
  );
}
