'use client';

import React from 'react';
import { ArrowUpRight, Github, Award } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionNumber from '@/components/ui/SectionNumber';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Pill from '@/components/ui/Pill';
import Button from '@/components/ui/Button';
import { FadeUp, StaggerGroup, StaggerItem } from '@/components/ui/Motion';
import AmpTrailHeroVisual from './projects/AmpTrailHeroVisual';
import ForensiAIHeroVisual from './projects/ForensiAIHeroVisual';
import RoadCareHeroVisual from './projects/RoadCareHeroVisual';

export default function Projects() {
  const featuredProjects = [
    {
      title: 'AmpTrail',
      tagline: 'Real-Time EV Charging Slot Booking & Role-Based Access Control',
      badge: 'Govt. of India Copyright Registered',
      description:
        'A full-stack mobile platform engineered to eliminate EV charger congestion and reservation conflicts. Integrates Role-Based Access Control (RBAC) with live Firestore document synchronization to prevent double-booking across charging hubs.',
      highlights: [
        'Live Firestore sync prevents simultaneous booking of identical charging slots.',
        'Centralized admin dashboard with complete CRUD operations across stations, users, and bays.',
        'Embedded Mapbox navigation providing turn-by-turn routing to charging locations.',
        'Firebase Authentication with tokenized role verification for drivers and operators.',
      ],
      tech: ['Flutter', 'Firebase', 'Firestore', 'Mapbox', 'RBAC'],
      github: 'https://github.com/AbdulFahad31/AmpTrail',
      visual: <AmpTrailHeroVisual />,
    },
    {
      title: 'ForensiAI',
      tagline: 'Multi-Agent Forensic Investigation & Evidence Analysis Platform',
      badge: '1st Prize · HackHere Hackathon (StartupTN affiliated)',
      description:
        'An AI-powered forensic workspace built within 24 hours. Leverages autonomous multi-agent workflows (CrewAI) to automate complex case review, cross-correlate evidence timestamps, and generate structured investigative briefs.',
      highlights: [
        'CrewAI multi-agent hierarchy coordinating evidence extraction and synthesis.',
        'LLM-assisted anomaly detection reduces manual review effort by approximately 25%.',
        'FastAPI asynchronous backend for low-latency inference streaming.',
        'Interactive React dashboard for case file inspection and audit trails.',
      ],
      tech: ['CrewAI', 'FastAPI', 'React', 'Gemini / LLMs', 'Python'],
      github: 'https://github.com/AbdulFahad31/ForensiAI',
      visual: <ForensiAIHeroVisual />,
    },
    {
      title: 'RoadCare',
      tagline: 'AI-Powered Road Hazard Assessment & Spatial Tracking App',
      badge: 'Multimodal Vision with Gemini 2.5 Flash',
      description:
        'A mobile reporting client that converts user-uploaded photos into structured damage assessments. Uses Google Gemini 2.5 Flash vision to classify damage severity and estimate pothole dimensions for municipal road maintenance.',
      highlights: [
        'Gemini 2.5 Flash vision model auto-generates structured JSON defect reports.',
        'Classifies structural damage severity and calculates dimensional depth estimates.',
        'Supabase PostgreSQL database with spatial queries for road defect clustering.',
        'Mapbox integration for precise geographic defect pinpointing and routing.',
      ],
      tech: ['Flutter', 'Supabase', 'Gemini 2.5 Flash', 'Mapbox', 'PostgreSQL'],
      github: 'https://github.com/AbdulFahad31/RoadCare',
      visual: <RoadCareHeroVisual />,
    },
  ];

  interface SecondaryProject {
    name: string;
    tech: string;
    desc: string;
    github?: string;
  }

  const moreProjects: SecondaryProject[] = [
    {
      name: 'Medovate',
      tech: 'Flutter · Firebase · Firestore · FCM',
      desc: 'Mobile-first healthcare consultation platform with real-time doctor availability calendars, Firebase Cloud Messaging push notifications, and responsive patient UI.',
    },
  ];

  return (
    <section
      id="projects"
      className="relative w-full py-24 md:py-32 border-b border-surface-border bg-ink-black overflow-hidden"
    >
      {/* Soft cherry-red radial glow */}
      <div
        className="pointer-events-none absolute top-1/4 -left-32 w-[740px] h-[740px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 16, 46, 0.08) 0%, rgba(200, 16, 46, 0.03) 38%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <SectionNumber number="04" />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected applications built"
          mutedTitle="for real-world impact."
          className="mb-16"
        />

        {/* 3 Cinematic Featured Project Cards with Spotlight */}
        <StaggerGroup className="space-y-10 sm:space-y-12">
          {featuredProjects.map(project => (
            <StaggerItem key={project.title}>
              <SpotlightCard hoverLift className="p-6 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Information Column */}
                  <div className="lg:col-span-6 space-y-5">
                    <Pill variant="accent">
                      <Award className="w-3.5 h-3.5 text-cherry shrink-0" />
                      <span>{project.badge}</span>
                    </Pill>

                    <div className="space-y-1.5">
                      <h3 className="text-2xl sm:text-3xl font-light text-primary tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-smoke-light">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[15px] text-smoke leading-relaxed font-normal">
                      {project.description}
                    </p>

                    <ul className="space-y-2 text-xs sm:text-sm text-smoke list-disc list-outside pl-4 marker:text-cherry/70">
                      {project.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>

                    <div className="pt-1 flex flex-wrap gap-2">
                      {project.tech.map(t => (
                        <Pill key={t} variant="interactive">
                          {t}
                        </Pill>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Button
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        variant="primary"
                        size="sm"
                      >
                        <Github className="w-4 h-4" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Custom Animated Visual Column */}
                  <div className="lg:col-span-6 w-full overflow-hidden">
                    {project.visual}
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* More Projects Clean Table */}
        <FadeUp delay={0.1} className="mt-20 pt-14 border-t border-surface-border space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-primary tracking-tight">
              More Projects &amp; Open Source
            </h3>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-smoke antialiased">
              Archive
            </span>
          </div>

          <div className="w-full overflow-x-auto rounded-card border border-surface-border bg-surface-raised">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-surface-border text-[11px] uppercase tracking-[0.14em] text-smoke-muted">
                  <th className="py-3.5 px-5 font-medium">Project</th>
                  <th className="py-3.5 px-5 font-medium">Stack</th>
                  <th className="py-3.5 px-5 font-medium">Overview</th>
                  <th className="py-3.5 px-5 font-medium text-right">Repository</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border text-sm">
                {moreProjects.map(p => (
                  <tr
                    key={p.name}
                    className="hover:bg-surface-card/70 transition-colors"
                  >
                    <td className="py-4 px-5 font-medium text-primary align-top whitespace-nowrap">
                      {p.name}
                    </td>
                    <td className="py-4 px-5 text-xs text-smoke align-top whitespace-nowrap">
                      {p.tech}
                    </td>
                    <td className="py-4 px-5 text-xs sm:text-sm text-smoke leading-relaxed align-top">
                      {p.desc}
                    </td>
                    <td className="py-4 px-5 text-right align-top whitespace-nowrap">
                      {p.github ? (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-cherry transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Repository</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-smoke-muted">
                          Private / In Progress
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-4 flex justify-center">
            <Button
              href="https://github.com/AbdulFahad31"
              target="_blank"
              rel="noreferrer"
              variant="ghost"
              size="lg"
            >
              <span>See everything on GitHub</span>
              <ArrowUpRight className="w-4 h-4 text-smoke" />
            </Button>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
