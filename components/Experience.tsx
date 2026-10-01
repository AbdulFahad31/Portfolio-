'use client';

import React from 'react';
import { Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Flutter Mobile Application Intern',
      company: 'Vision Corp Infotech',
      location: 'Coimbatore, India',
      period: 'Dec 2025 — Jan 2026',
      bullets: [
        'Built and optimized 7+ cross-platform Flutter application screens, reducing UI-related bugs and improving load consistency across Android and iOS.',
        'Refactored UI widgets for modular reusability and enhanced responsive layouts.',
        'Collaborated within an Agile engineering team, participating in sprint planning and peer code reviews.',
      ],
      tags: ['Flutter', 'Dart', 'Android', 'iOS', 'Agile'],
    },
    {
      role: 'Database Intern',
      company: 'ABT Limited',
      location: 'Coimbatore, India',
      period: 'May 2025 — Jun 2025',
      bullets: [
        'Assisted in developing a web application with MongoDB database integration.',
        'Designed structured document schemas and implemented RESTful API endpoints for scalable data retrieval.',
        'Validated endpoint performance and data integrity through structured API testing.',
      ],
      tags: ['MongoDB', 'REST APIs', 'Database Design', 'Node.js'],
    },
  ];

  return (
    <section className="relative w-full py-20 md:py-28 border-b border-surface-border bg-surface-subtle overflow-hidden" id="experience">
      {/* Soft ambient glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold tracking-wider text-accent uppercase">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-2">
            Professional internships and team contributions.
          </h2>
        </div>

        {/* Clean Timeline */}
        <div className="space-y-8">
          {experiences.map(exp => (
            <div
              key={exp.role}
              className="clean-card p-6 sm:p-8 space-y-4"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-surface-border">
                <div>
                  <h3 className="text-xl font-bold text-ink-900">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-accent mt-0.5">
                    {exp.company} · <span className="text-ink-600 font-normal">{exp.location}</span>
                  </p>
                </div>
                
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-600 bg-surface px-3 py-1 rounded-full border border-surface-border shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-accent" />
                  {exp.period}
                </span>
              </div>

              {/* Bullets */}
              <ul className="space-y-2 text-sm text-ink-600 leading-relaxed list-disc list-outside pl-4">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              {/* Tags */}
              <div className="pt-2 flex flex-wrap gap-2">
                {exp.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 bg-surface text-ink-600 font-medium rounded-md border border-surface-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
