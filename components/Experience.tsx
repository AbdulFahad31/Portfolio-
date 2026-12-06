'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionNumber from '@/components/ui/SectionNumber';
import Card from '@/components/ui/Card';
import Pill from '@/components/ui/Pill';
import { EASE_EDITORIAL, DURATION_BASE } from '@/lib/motion';

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: React.ReactNode[];
  tags: string[];
}

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.62'],
  });

  const experiences: ExperienceItem[] = [
    {
      role: 'Flutter Mobile Application Intern',
      company: 'Vision Corp Infotech',
      location: 'Coimbatore, India',
      period: 'Dec 2025 — Jan 2026',
      bullets: [
        <>
          Built and optimized <span className="text-cherry font-semibold">7+</span> cross-platform Flutter application screens, reducing UI-related bugs and improving load consistency across Android and iOS.
        </>,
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
    <section
      id="experience"
      className="relative w-full py-24 md:py-32 border-b border-surface-border bg-surface-raised overflow-hidden"
    >
      <SectionNumber number="03" />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Experience"
          title="Professional internships"
          mutedTitle="and team contributions."
          className="mb-14"
        />

        {/* Scroll-Scrubbed Vertical Timeline */}
        <div
          ref={timelineRef}
          className="relative ml-2 sm:ml-4 pl-6 sm:pl-10 space-y-10"
        >
          {/* Base grey vertical line */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px bg-surface-border"
            aria-hidden="true"
          />

          {/* Cherry-red fill line tied to scroll progress */}
          <motion.div
            className="absolute left-0 top-0 bottom-0 w-px bg-cherry origin-top will-change-transform"
            style={prefersReducedMotion ? undefined : { scaleY: scrollYProgress }}
            aria-hidden="true"
          />

          {experiences.map((exp, idx) => (
            <div key={exp.role} className="relative">
              {/* Cherry Red Dot Node scales 0 -> 1 when reached */}
              <motion.span
                initial={prefersReducedMotion ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: idx * 0.08, ease: EASE_EDITORIAL }
                }
                className="absolute -left-[29px] sm:-left-[45px] top-7 w-2.5 h-2.5 rounded-full bg-cherry ring-4 ring-surface-raised will-change-transform"
                aria-hidden="true"
              />

              {/* Entry fades up with slight x offset */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, x: 16 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: DURATION_BASE, delay: idx * 0.08, ease: EASE_EDITORIAL }
                }
                className="will-change-transform"
              >
                <Card hoverGlow className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-surface-border">
                    <div>
                      <h3 className="text-xl font-medium text-primary tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-primary/90 mt-1">
                        {exp.company}{' '}
                        <span className="text-smoke font-normal">· {exp.location}</span>
                      </p>
                    </div>

                    <span className="text-xs font-medium text-smoke shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-sm text-smoke leading-relaxed list-disc list-outside pl-4 marker:text-smoke-muted">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="pt-1 flex flex-wrap gap-2">
                    {exp.tags.map(tag => (
                      <Pill key={tag} variant="interactive">
                        {tag}
                      </Pill>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
