'use client';

import React from 'react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionNumber from '@/components/ui/SectionNumber';
import Card from '@/components/ui/Card';
import { FadeUp, StaggerGroup, StaggerItem } from '@/components/ui/Motion';
import { PORTFOLIO_METRICS } from '@/lib/constants';

export default function About() {
  const academicFacts = [
    { label: 'Degree', value: PORTFOLIO_METRICS.degreeFull },
    { label: 'Institution', value: PORTFOLIO_METRICS.institution },
    { label: 'Graduation', value: PORTFOLIO_METRICS.graduation },
    {
      label: 'Academic Standing',
      value: `CGPA: ${PORTFOLIO_METRICS.cgpa} / ${PORTFOLIO_METRICS.cgpaScale}`,
      highlight: true,
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-32 border-b border-surface-border bg-surface-raised overflow-x-clip"
    >
      {/* Soft cherry-red radial glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/3 w-[720px] h-[720px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 16, 46, 0.08) 0%, rgba(200, 16, 46, 0.03) 38%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <SectionNumber number="01" />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering real-world mobile applications"
          mutedTitle="and intelligent systems."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: First-Person Editorial Narrative */}
          <StaggerGroup className="lg:col-span-7 space-y-5 text-base sm:text-lg text-smoke leading-relaxed font-normal">
            <StaggerItem>
              <p>
                I am a final-year Computer Science Engineering student at Sri Ramakrishna Engineering College, Coimbatore, with a strong interest in software development and mobile application development. I primarily work with Flutter and Firebase, and I enjoy building practical applications that solve real-world problems.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                My projects include AmpTrail, an EV charging slot booking application, RoadCare, a community-driven pothole reporting platform with AI-based severity analysis, and ForensiAI, an AI-powered forensic investigation platform built using FastAPI, React, and AI technologies. I have also explored modern web development through projects such as an AI-native email client built with Next.js.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Alongside development, I actively practice Data Structures and Algorithms, Java, SQL, OOP, DBMS, OS, and Computer Networks for software engineering roles. I have solved {PORTFOLIO_METRICS.problemsSolved} programming problems across competitive programming and coding platforms, while continuously improving my problem-solving and development skills.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                I am particularly interested in software engineering, Flutter development, backend systems, and practical AI integration, with a focus on building reliable and useful applications.
              </p>
            </StaggerItem>
          </StaggerGroup>

          {/* Right: Sticky Quick Facts Spec List */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <FadeUp delay={0.14}>
              <Card className="p-6 sm:p-8">
                <div className="flex items-center justify-between pb-4 border-b border-surface-border">
                  <h3 className="font-mono text-[11px] font-medium text-smoke antialiased uppercase tracking-[0.16em]">
                    Quick Facts
                  </h3>
                  <span className="w-1.5 h-1.5 rounded-full bg-cherry" aria-hidden="true" />
                </div>

                <dl className="divide-y divide-surface-border">
                  {academicFacts.map(item => (
                    <div
                      key={item.label}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5"
                    >
                      <dt className="text-xs font-medium text-smoke uppercase tracking-wider sm:w-36 shrink-0">
                        {item.label}
                      </dt>
                      <dd
                        className={`text-sm font-medium sm:text-right ${
                          item.highlight ? 'text-primary' : 'text-primary/90'
                        }`}
                      >
                        {item.highlight ? (
                          <>
                            CGPA: <span className="text-cherry font-semibold">{PORTFOLIO_METRICS.cgpa}</span> / {PORTFOLIO_METRICS.cgpaScale}
                          </>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
}
