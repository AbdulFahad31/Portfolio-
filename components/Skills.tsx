'use client';

import React from 'react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionNumber from '@/components/ui/SectionNumber';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Pill from '@/components/ui/Pill';
import { StaggerGroup, StaggerItem } from '@/components/ui/Motion';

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
    <section
      id="skills"
      className="relative w-full py-24 md:py-32 border-b border-surface-border bg-ink-black overflow-hidden"
    >
      <SectionNumber number="02" />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, frameworks, and tools"
          mutedTitle="I use daily."
          className="mb-14"
        />

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {skillGroups.map(group => {
            const countLabel = String(group.skills.length).padStart(2, '0');
            return (
              <StaggerItem key={group.category}>
                <SpotlightCard raised className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-surface-border">
                    <h3 className="text-sm font-medium text-primary tracking-tight">
                      {group.category}
                    </h3>
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-pill text-xs font-medium text-cherry bg-cherry/10 border border-cherry-border shrink-0">
                      {countLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map(skill => (
                      <Pill key={skill} variant="skill">
                        {skill}
                      </Pill>
                    ))}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
