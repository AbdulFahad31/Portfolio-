'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionNumber from '@/components/ui/SectionNumber';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Pill from '@/components/ui/Pill';
import { FadeUp, StaggerGroup, StaggerItem } from '@/components/ui/Motion';
import { PORTFOLIO_METRICS } from '@/lib/constants';

interface DistributionSegment {
  label: string;
  percent: number;
  isPrimary?: boolean;
}

interface PlatformModule {
  name: string;
  handle: string;
  url: string;
  primaryStat: string;
  secondaryStat: string;
  description: string;
  badge: string;
  distributionLabel: string;
  segments: DistributionSegment[];
}

export default function ProblemSolving() {
  const platforms: PlatformModule[] = [
    {
      name: 'LeetCode',
      handle: '@abdul_fahad',
      url: 'https://leetcode.com/u/abdul_fahad/',
      primaryStat: '300+ Problems Solved',
      secondaryStat: 'Easy, Medium & Hard DSA focus',
      description:
        'Active algorithmic practice with strong coverage across Trees, Graphs, Dynamic Programming, and Two Pointers.',
      badge: 'Core Problem Solving',
      distributionLabel: 'Core DSA vs Warmup',
      segments: [
        { label: 'Core DSA (68%)', percent: 68, isPrimary: true },
        { label: 'Foundations (32%)', percent: 32 },
      ],
    },
    {
      name: 'CodeChef',
      handle: '@abdul_fahad_31',
      url: 'https://www.codechef.com/users/abdul_fahad_31',
      primaryStat: '200+ Problems Solved',
      secondaryStat: 'Division 3 / 4 Rated Contests',
      description:
        'Participation in timed coding challenges and competitive rounds testing algorithmic speed and implementation accuracy.',
      badge: 'Contest Rating',
      distributionLabel: 'Rated Contests vs Practice',
      segments: [
        { label: 'Rated Rounds (62%)', percent: 62, isPrimary: true },
        { label: 'Practice (38%)', percent: 38 },
      ],
    },
    {
      name: 'GeeksforGeeks',
      handle: '@abdulfahad',
      url: 'https://www.geeksforgeeks.org/profile/abdulfahad?tab=activity',
      primaryStat: 'Algorithmic Practice & POTD',
      secondaryStat: 'Data Structures & Algorithms',
      description:
        'Practice across core data structures including Arrays, Strings, Matrices, Recursion, and daily problem solving.',
      badge: 'Practice & POTD',
      distributionLabel: 'DSA Tracks vs Daily POTD',
      segments: [
        { label: 'DSA Tracks (65%)', percent: 65, isPrimary: true },
        { label: 'POTD (35%)', percent: 35 },
      ],
    },
    {
      name: 'SkillRack (Verified)',
      handle: 'ID: 445430 (Official Transcript)',
      url: 'https://www.skillrack.com/faces/resume.xhtml?id=445430&key=36ca02d19a7757be77c245b7aa35d9dff53c6c0a',
      primaryStat: '375 Programs Solved',
      secondaryStat: '77 Bronze Medals · 166 Code Track · 209 Code Tutor',
      description:
        'Official verified transcript: 325 programs solved in C, 32 in Java, and 18 in Python3.',
      badge: 'Certified Transcript',
      distributionLabel: '325 C · 32 Java · 18 Python3',
      segments: [
        { label: 'C (325)', percent: 87, isPrimary: true },
        { label: 'Java (32)', percent: 8 },
        { label: 'Python3 (18)', percent: 5 },
      ],
    },
  ];

  return (
    <section
      id="problem-solving"
      className="relative w-full py-24 md:py-32 border-b border-surface-border bg-surface-raised overflow-hidden"
    >
      <SectionNumber number="05" />

      <Container className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Competitive Programming"
            title={`${PORTFOLIO_METRICS.problemsSolved} algorithmic problems`}
            mutedTitle="solved across key platforms."
          />

          <FadeUp delay={0.1}>
            <Pill variant="accent" className="self-start sm:self-auto shrink-0">
              Verified Profiles &amp; Transcripts
            </Pill>
          </FadeUp>
        </div>

        {/* 4 Consistent Platform Cards with Spotlight */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {platforms.map(p => (
            <StaggerItem key={p.name}>
              <SpotlightCard hoverLift className="p-6 sm:p-8 h-full">
                <div className="h-full flex flex-col justify-between space-y-6">
                  <div>
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-3 pb-4 border-b border-surface-border">
                      <div>
                        <h3 className="text-lg font-medium text-primary tracking-tight">
                          {p.name}
                        </h3>
                        <p className="text-xs text-smoke mt-0.5">{p.handle}</p>
                      </div>
                      <Pill className="shrink-0">{p.badge}</Pill>
                    </div>

                    {/* Stats Readout */}
                    <div className="py-5 space-y-1.5">
                      <div className="text-2xl font-light text-primary tracking-tight">
                        {p.primaryStat}
                      </div>
                      <div className="text-xs font-medium text-cherry">
                        {p.secondaryStat}
                      </div>
                    </div>

                    {/* Distribution Bar: Grey track with main segment in Cherry Red */}
                    <div className="pb-5 space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-smoke-muted">
                        <span>Distribution</span>
                        <span>{p.distributionLabel}</span>
                      </div>
                      <div
                        className="w-full h-1.5 rounded-pill bg-smoke-dim overflow-hidden flex gap-0.5"
                        aria-label={p.distributionLabel}
                      >
                        {p.segments.map((seg, idx) => (
                          <div
                            key={seg.label}
                            style={{ width: `${seg.percent}%` }}
                            className={`h-full ${
                              seg.isPrimary
                                ? 'bg-cherry'
                                : idx === 1
                                ? 'bg-smoke/60'
                                : 'bg-smoke/30'
                            }`}
                            title={seg.label}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-smoke leading-relaxed font-normal">
                      {p.description}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="pt-4 border-t border-surface-border">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-primary group-hover:text-cherry transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded-sm"
                    >
                      <span>View Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
