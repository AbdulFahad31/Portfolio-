'use client';

import React from 'react';
import { ArrowUpRight, Github, Award } from 'lucide-react';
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

  const moreProjects = [
    {
      name: 'Medovate',
      tech: 'Flutter · Firebase · Firestore · FCM',
      desc: 'Mobile-first healthcare consultation platform with real-time doctor availability calendars, Firebase Cloud Messaging push notifications, and responsive patient UI.',
      github: 'https://github.com/AbdulFahad31',
    },
  ];

  return (
    <section className="relative w-full py-20 md:py-28 border-b border-surface-border bg-surface overflow-hidden" id="projects">
      {/* Soft ambient glow */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[400px] bg-accent/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-bold tracking-wider text-accent uppercase">
            Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-2">
            Selected applications built for real-world impact.
          </h2>
        </div>

        {/* 3 Featured Projects */}
        <div className="space-y-12">
          {featuredProjects.map(project => (
            <div
              key={project.title}
              className="bg-surface-panel border border-surface-border rounded-2xl p-6 sm:p-10 shadow-lg hover:border-surface-borderLight transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Information Column */}
                <div className="lg:col-span-6 space-y-4">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-muted text-accent rounded-full text-xs font-semibold border border-accent/20">
                    <Award className="w-3.5 h-3.5" />
                    <span>{project.badge}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-ink-900 tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-sm font-medium text-accent">
                    {project.tagline}
                  </p>

                  <p className="text-sm text-ink-600 leading-relaxed font-normal">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-1.5 text-xs sm:text-sm text-ink-600 list-disc list-outside pl-4">
                    {project.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {project.tech.map(t => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-surface text-ink-600 text-xs font-medium rounded-md border border-surface-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Link Button */}
                  <div className="pt-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-surface text-xs font-semibold rounded-lg transition-colors shadow-sm"
                    >
                      <Github className="w-4 h-4" />
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Custom SVG Animation Column */}
                <div className="lg:col-span-6">
                  {project.visual}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* More Projects Section */}
        <div className="mt-16 pt-12 border-t border-surface-border space-y-6">
          <h3 className="text-lg font-bold text-ink-900">
            More Projects & Open Source
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {moreProjects.map(p => (
              <div
                key={p.name}
                className="p-6 bg-surface-panel border border-surface-border rounded-xl shadow-sm hover:border-surface-borderLight transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-base font-bold text-ink-900">{p.name}</h4>
                    <span className="text-xs text-accent font-medium">{p.tech}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-600 leading-relaxed mb-4">
                    {p.desc}
                  </p>
                </div>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Repository Link</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>

          <div className="text-center pt-6">
            <a
              href="https://github.com/AbdulFahad31"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-surface-panel hover:bg-surface-panelHover border border-surface-border text-ink-800 font-medium text-sm rounded-lg transition-all shadow-sm"
            >
              <span>See everything on GitHub</span>
              <ArrowUpRight className="w-4 h-4 text-ink-500" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
