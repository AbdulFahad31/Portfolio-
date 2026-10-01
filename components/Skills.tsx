'use client';

import React from 'react';

export default function Skills() {
  const skillGroups = [
    {
      category: 'Languages',
      skills: ['Java', 'Dart', 'Python', 'C'],
    },
    {
      category: 'Frameworks & Mobile',
      skills: ['Flutter', 'Android Studio', 'State Management (Bloc / Provider)'],
    },
    {
      category: 'Cloud & Backend',
      skills: ['Firebase', 'Supabase', 'RESTful APIs', 'FastAPI'],
    },
    {
      category: 'Databases',
      skills: ['Firestore', 'PostgreSQL', 'MongoDB', 'MySQL', 'SQL'],
    },
    {
      category: 'AI & Multimodal Systems',
      skills: ['Gemini API', 'CrewAI', 'LLM Integration', 'Multi-Agent Orchestration'],
    },
    {
      category: 'Developer Tools',
      skills: ['Git', 'GitHub', 'Docker', 'Jira', 'VS Code', 'Figma'],
    },
    {
      category: 'Computer Science Fundamentals',
      skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
  ];

  return (
    <section className="relative w-full py-20 md:py-28 border-b border-surface-border bg-surface overflow-hidden" id="skills">
      {/* Soft ambient glow */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold tracking-wider text-accent uppercase">
            Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-2">
            Languages, frameworks, and tools I use daily.
          </h2>
        </div>

        {/* Clean Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map(group => (
            <div
              key={group.category}
              className="bg-surface-panel border border-surface-border rounded-xl p-6 shadow-sm hover:border-surface-borderLight transition-all duration-200"
            >
              <h3 className="text-sm font-bold text-ink-900 tracking-tight mb-4 pb-2 border-b border-surface-border">
                {group.category}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {group.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-surface hover:bg-surface-panelHover text-ink-700 hover:text-ink-900 text-xs font-medium rounded-lg border border-surface-border transition-colors"
                  >
                    {skill}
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
