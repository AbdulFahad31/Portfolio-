'use client';

import React from 'react';

export default function About() {
  const academicFacts = [
    { label: 'Degree', value: 'B.E. Computer Science and Engineering' },
    { label: 'Institution', value: 'Sri Ramakrishna Engineering College, Coimbatore' },
    { label: 'Graduation', value: 'August 2023 — April 2027' },
    { label: 'Academic Standing', value: 'CGPA: 8.15 / 10.0' },
  ];

  return (
    <section className="relative w-full py-20 md:py-28 border-b border-surface-border bg-surface-subtle overflow-hidden" id="about">
      {/* Soft diffuse ambient glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold tracking-wider text-accent uppercase">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-2">
            Engineering real-world mobile applications and intelligent systems.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: First-Person Narrative */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-ink-600 leading-relaxed font-normal">
            <p>
              I am a Computer Science Engineering student at Sri Ramakrishna Engineering College, Coimbatore. I focus on building production-grade mobile applications with Flutter and Firebase, with an emphasis on real-time data sync, clean architecture, and role-based access control (RBAC).
            </p>
            <p>
              In addition to client-side development, I integrate modern AI capabilities into real applications — from multimodal damage assessment with Google Gemini to multi-agent workflows with CrewAI and FastAPI.
            </p>
            <p>
              My engineering approach is grounded in strong fundamentals across Data Structures & Algorithms, Object-Oriented Design, and Database Architecture, with over 800 problems solved across competitive programming platforms.
            </p>
          </div>

          {/* Right: Key Academic Details (Exactly 4 rows) */}
          <div className="lg:col-span-5 bg-surface-panel border border-surface-border rounded-2xl p-6 sm:p-7 shadow-sm space-y-5">
            <h3 className="text-sm font-bold text-ink-900 uppercase tracking-wider pb-3 border-b border-surface-border">
              Quick Facts
            </h3>

            <div className="divide-y divide-surface-border">
              {academicFacts.map(item => (
                <div key={item.label} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                  <span className="text-xs font-semibold text-ink-500 uppercase sm:w-36">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-ink-900 sm:text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
