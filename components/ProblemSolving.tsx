'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProblemSolving() {
  const platforms = [
    {
      name: 'LeetCode',
      handle: '@abdul_fahad',
      url: 'https://leetcode.com/u/abdul_fahad/',
      primaryStat: '300+ Problems Solved',
      secondaryStat: 'Easy, Medium & Hard DSA focus',
      description: 'Active algorithmic practice with strong coverage across Trees, Graphs, Dynamic Programming, and Two Pointers.',
      badge: 'Core Problem Solving',
    },
    {
      name: 'CodeChef',
      handle: '@abdul_fahad_31',
      url: 'https://www.codechef.com/users/abdul_fahad_31',
      primaryStat: '200+ Problems Solved',
      secondaryStat: 'Division 3 / 4 Rated Contests',
      description: 'Participation in timed coding challenges and competitive rounds testing algorithmic speed and implementation accuracy.',
      badge: 'Contest Rating',
    },
    {
      name: 'GeeksforGeeks',
      handle: '@abdulfahad',
      url: 'https://www.geeksforgeeks.org/profile/abdulfahad?tab=activity',
      primaryStat: 'Algorithmic Practice & POTD',
      secondaryStat: 'Data Structures & Algorithms',
      description: 'Practice across core data structures including Arrays, Strings, Matrices, Recursion, and daily problem solving.',
      badge: 'Practice & POTD',
    },
    {
      name: 'SkillRack (Verified)',
      handle: 'ID: 445430 (Official Transcript)',
      url: 'https://www.skillrack.com/faces/resume.xhtml?id=445430&key=36ca02d19a7757be77c245b7aa35d9dff53c6c0a',
      primaryStat: '375 Programs Solved',
      secondaryStat: '77 Bronze Medals · 166 Code Track · 209 Code Tutor',
      description: 'Official verified transcript: 325 programs solved in C, 32 in Java, and 18 in Python3.',
      badge: 'Certified Transcript',
    },
  ];

  return (
    <section className="relative w-full py-20 md:py-28 border-b border-surface-border bg-surface-subtle overflow-hidden" id="problem-solving">
      {/* Soft ambient glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-accent uppercase">
              Competitive Programming
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-2">
              800+ algorithmic problems solved across key platforms.
            </h2>
          </div>

          <div className="text-sm font-semibold text-accent bg-accent-muted px-4 py-2 rounded-full self-start sm:self-auto shrink-0 border border-accent/20">
            Verified Profiles & Transcripts
          </div>
        </div>

        {/* 4 Consistent Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {platforms.map(p => (
            <div
              key={p.name}
              className="clean-card p-6 sm:p-8 flex flex-col justify-between space-y-6 group"
            >
              <div>
                {/* Card Top */}
                <div className="flex items-center justify-between pb-4 border-b border-surface-border">
                  <div>
                    <h3 className="text-lg font-bold text-ink-900">{p.name}</h3>
                    <p className="text-xs text-ink-500 font-medium">{p.handle}</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 bg-surface text-ink-600 font-medium rounded-full border border-surface-border">
                    {p.badge}
                  </span>
                </div>

                {/* Stats Readout */}
                <div className="py-4 space-y-1">
                  <div className="text-2xl font-bold text-ink-900 tracking-tight">
                    {p.primaryStat}
                  </div>
                  <div className="text-xs font-semibold text-accent">
                    {p.secondaryStat}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-ink-600 leading-relaxed font-normal">
                  {p.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="pt-4 border-t border-surface-border">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-900 group-hover:text-accent transition-colors"
                >
                  <span>View Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
