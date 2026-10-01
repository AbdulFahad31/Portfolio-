'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Code2 } from 'lucide-react';

export default function Hero() {
  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/AbdulFahad31', icon: Github },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/abdul-fahad-m', icon: Linkedin },
    { label: 'LeetCode', href: 'https://leetcode.com/u/abdul_fahad', icon: Code2 },
    { label: 'Email', href: 'mailto:abdulfahad676@gmail.com', icon: Mail },
  ];

  return (
    <section className="relative w-full pt-12 pb-20 md:pt-20 md:pb-28 border-b border-surface-border overflow-hidden bg-surface" id="top">
      {/* Soft warm amber glow motif */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-accent/[0.06] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-[400px] h-[300px] bg-accent/[0.05] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Typography & Core Info */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-surface-panel border border-surface-border rounded-full text-xs font-medium text-ink-700 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Open to internships, freelance & full-time roles</span>
            </div>

            {/* Name & Title */}
            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-ink-900 leading-[1.08]">
                Abdul Fahad M
              </h1>
              <p className="text-lg sm:text-xl font-medium text-accent">
                Software Developer — Full-Stack & Mobile Applications
              </p>
            </div>

            {/* Clear, Human Description with Highlighted Keywords */}
            <p className="text-base sm:text-lg text-ink-600 leading-relaxed max-w-xl font-normal">
              I build mobile apps and the systems behind them — <span className="text-accent font-medium">Flutter</span>, <span className="text-accent font-medium">Firebase</span>, and increasingly, <span className="text-accent font-medium">LLMs</span>. Computer Science Engineering student at SREC Coimbatore.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3 bg-accent hover:bg-accent-hover text-surface font-semibold text-sm rounded-lg transition-all duration-200 shadow-sm flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="mailto:abdulfahad676@gmail.com"
                className="px-6 py-3 bg-surface-panel hover:bg-surface-panelHover border border-surface-border text-ink-800 font-medium text-sm rounded-lg transition-all duration-200 shadow-sm flex items-center gap-2"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4 text-ink-500" />
              </a>
            </div>

            {/* Verified Social Profile Links */}
            <div className="pt-4 border-t border-surface-border flex flex-wrap items-center gap-6 text-sm text-ink-600">
              {socialLinks.map(link => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-accent transition-colors clean-link font-medium"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>

          </div>

          {/* Right Column: Clean, Polished Portrait Card with Soft Amber Rim-Light */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              {/* Soft ambient rim glow behind photo card */}
              <div className="absolute -inset-1.5 bg-accent/10 rounded-2xl blur-xl pointer-events-none" />
              
              <div className="relative w-full rounded-2xl p-2 bg-surface-panel border border-surface-border shadow-xl group">
                <div className="relative w-full h-[400px] rounded-xl overflow-hidden bg-surface">
                  <Image
                    src="/profile.png"
                    alt="Abdul Fahad M"
                    fill
                    priority
                    className="object-cover object-top filter grayscale contrast-[1.08] group-hover:grayscale-0 transition-all duration-500"
                    sizes="(max-width: 768px) 100vw, 360px"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
