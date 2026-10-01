'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Eye } from 'lucide-react';

export default function RoadCareHeroVisual() {
  return (
    <div className="w-full bg-surface border border-surface-border rounded-xl p-6 flex flex-col justify-between h-56 select-none">
      <div className="flex items-center justify-between text-xs text-ink-600 font-medium">
        <span className="flex items-center gap-1.5 text-accent font-semibold">
          <Eye className="w-4 h-4" /> Gemini 2.5 Flash Vision
        </span>
        <span>Mapbox Spatial Tracking</span>
      </div>

      {/* Map Pin with Soft Bounce & Severity Meter */}
      <div className="grid grid-cols-2 gap-4 items-center my-auto">
        {/* Soft Dropping Map Pin Graphic */}
        <div className="flex flex-col items-center justify-center p-3 bg-surface-panel border border-surface-border rounded-lg shadow-sm">
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 18,
            }}
          >
            <MapPin className="w-8 h-8 text-accent fill-accent/20" />
          </motion.div>
          <span className="text-[11px] text-ink-600 font-medium mt-1">Coimbatore, IN</span>
        </div>

        {/* Severity Progress Bar */}
        <div className="p-3 bg-surface-panel border border-surface-border rounded-lg shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-600 font-medium">Pothole Severity</span>
            <span className="text-accent font-bold">Grade 4/5</span>
          </div>
          <div className="w-full h-2 bg-surface rounded-full overflow-hidden border border-surface-border">
            <motion.div
              className="h-full bg-accent rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: '80%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <div className="text-[11px] text-ink-500">
            Est. Depth: ~8.4 cm
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-ink-600 pt-3 border-t border-surface-border">
        <span>Supabase Spatial Data</span>
        <span className="text-accent font-medium">Automated Assessment</span>
      </div>
    </div>
  );
}
