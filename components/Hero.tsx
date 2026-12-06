'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Pill from '@/components/ui/Pill';
import CountUp from '@/components/ui/CountUp';
import { HERO_STATS, CONTACT_INFO } from '@/lib/constants';
import {
  EASE_EDITORIAL,
  lineRevealVariants,
  fadeItemVariants,
} from '@/lib/motion';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const fogParallaxY = useTransform(scrollYProgress, [0, 1], [0, 54]);

  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/AbdulFahad31', icon: Github },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/abdul-fahad-m', icon: Linkedin },
    { label: 'LeetCode', href: 'https://leetcode.com/u/abdul_fahad', icon: Code2 },
    { label: 'Email', href: `mailto:${CONTACT_INFO.email}`, icon: Mail },
  ];

  const getRevealProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          variants: fadeItemVariants,
          initial: 'hidden' as const,
          animate: 'visible' as const,
          custom: delay,
        };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative w-full lg:min-h-[calc(100svh-4rem)] flex flex-col justify-between pt-24 pb-6 md:pt-28 md:pb-8 border-b border-surface-border overflow-hidden bg-ink-black"
    >
      {/* Atmospheric CSS/SVG Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(65% 55% at 78% 42%, rgba(138, 141, 147, 0.10) 0%, rgba(17, 17, 19, 0.45) 45%, rgba(11, 11, 12, 0) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(45% 40% at 72% 48%, rgba(200, 16, 46, 0.08) 0%, rgba(11, 11, 12, 0) 70%)',
          }}
        />

        {/* Slow-drifting atmospheric fog blobs (pure radial gradients, zero CSS blur raster cost) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: fogParallaxY }}
          className="absolute inset-0 will-change-transform"
        >
          <div
            className="animate-fog-slow absolute -top-32 right-[-10%] w-[680px] h-[520px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(138, 141, 147, 0.11) 0%, rgba(138, 141, 147, 0.03) 45%, transparent 72%)',
            }}
          />
          <div
            className="animate-fog-slower absolute bottom-[-14%] right-[8%] w-[580px] h-[440px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.015) 45%, transparent 72%)',
            }}
          />
          <div
            className="animate-fog-slow absolute top-1/4 left-[-12%] w-[520px] h-[420px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(138, 141, 147, 0.07) 0%, rgba(138, 141, 147, 0.02) 45%, transparent 72%)',
            }}
          />
        </motion.div>

        {/* Subtle tactile vignette */}
        <div className="film-grain absolute inset-0 opacity-[0.025]" />

        {/* Abstract dark angular silhouette + thin Cherry Red rim-light SVG */}
        <svg
          className="absolute right-0 bottom-0 h-[85%] w-full lg:w-[60%] opacity-90"
          viewBox="0 0 800 680"
          fill="none"
          preserveAspectRatio="xMaxYMax slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="silhouetteFill" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#141417" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#0D0D0F" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#0B0B0C" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="cherryRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C8102E" stopOpacity="0" />
              <stop offset="30%" stopColor="#C8102E" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#E0203F" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#C8102E" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M170 680 L470 155 L800 325 L800 680 Z"
            fill="url(#silhouetteFill)"
          />
          <path
            d="M470 155 L490 680"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
          <motion.path
            d="M170 680 L470 155 L800 325"
            stroke="url(#cherryRim)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 1.6, delay: 0.85, ease: EASE_EDITORIAL }
            }
          />
        </svg>

        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink-black via-ink-black/70 to-transparent" />
      </div>

      {/* Main Hero Content */}
      <Container className="relative z-10 my-auto py-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <motion.div {...getRevealProps(0.22)}>
              <Pill>
                <span className="w-1.5 h-1.5 rounded-full bg-cherry" aria-hidden="true" />
                <span>Software Developer · Open to work</span>
              </Pill>
            </motion.div>

            <div className="space-y-3">
              <motion.p
                {...getRevealProps(0.26)}
                className="text-sm font-medium tracking-wide text-primary/90"
              >
                Abdul Fahad M <span className="text-smoke font-normal">— Full-Stack &amp; Mobile Applications</span>
              </motion.p>

              {/* Split-line masked reveal; grey line enters slightly after */}
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px] font-light tracking-[-0.03em] leading-[1.05] text-primary">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block will-change-transform"
                    variants={prefersReducedMotion ? undefined : lineRevealVariants}
                    initial={prefersReducedMotion ? false : 'hidden'}
                    animate="visible"
                    custom={0.04}
                  >
                    I build mobile apps
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block text-smoke will-change-transform"
                    variants={prefersReducedMotion ? undefined : lineRevealVariants}
                    initial={prefersReducedMotion ? false : 'hidden'}
                    animate="visible"
                    custom={0.14}
                  >
                    and the systems behind them.
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.p
              {...getRevealProps(0.28)}
              className="text-base sm:text-[17px] text-smoke leading-relaxed max-w-xl font-normal"
            >
              Flutter, Firebase, and increasingly, LLMs. Computer Science Engineering student at SREC Coimbatore, open to internships, freelance &amp; full-time roles.
            </motion.p>

            {/* Primary Red Pill CTA + Secondary Outlined Ghost Pill CTA */}
            <motion.div {...getRevealProps(0.36)} className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button href="#projects" variant="primary" size="md">
                <span>View projects</span>
                <ArrowDown className="w-4 h-4" />
              </Button>

              <Button href="#contact" variant="ghost" size="md">
                <span>Contact</span>
                <ArrowUpRight className="w-4 h-4 text-smoke" />
              </Button>
            </motion.div>

            {/* Outlined Circle Social Icons */}
            <motion.div {...getRevealProps(0.48)} className="pt-1 flex items-center gap-3">
              {socialLinks.map(link => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={link.label}
                    title={link.label}
                    className="w-11 h-11 rounded-full border border-surface-border bg-ink-black/80 flex items-center justify-center text-smoke hover:text-primary hover:border-cherry transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: High-Contrast B&W Portrait fading in from opacity 0 & scale 1.04 to 1 */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 1.2, delay: 0.18, ease: EASE_EDITORIAL }
              }
              className="relative w-full max-w-[270px] sm:max-w-[300px] lg:max-w-[325px] aspect-[4/5] will-change-transform"
            >
              <div
                className="absolute -inset-px rounded-card-lg opacity-80 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(200, 16, 46, 0.55) 0%, rgba(200, 16, 46, 0.08) 32%, transparent 65%)',
                  maskImage: 'linear-gradient(to bottom, black 40%, transparent 95%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 95%)',
                }}
                aria-hidden="true"
              />

              <div
                className="absolute -top-6 -left-6 w-56 h-56 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(200, 16, 46, 0.14) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />

              <div className="relative w-full h-full rounded-card-lg overflow-hidden bg-ink-black">
                <Image
                  src="/profile.jpg"
                  alt="Abdul Fahad M portrait"
                  fill
                  priority
                  className="object-cover object-top grayscale contrast-[1.25] brightness-[0.88]"
                  sizes="(max-width: 768px) 300px, 325px"
                />

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, #0B0B0C 4%, rgba(11,11,12,0.72) 26%, transparent 58%), linear-gradient(to right, rgba(11,11,12,0.55) 0%, transparent 28%, rgba(11,11,12,0.45) 100%)',
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Bottom Compact Stats Strip with Count-Up */}
      <Container className="relative z-10 mt-6 pt-5 border-t border-surface-border">
        <motion.div
          {...getRevealProps(0.54)}
          className="flex flex-wrap items-center gap-x-5 gap-y-2.5 font-sans text-[13px] sm:text-sm"
        >
          {HERO_STATS.map((stat, idx) => {
            const isNumeric = /^\d/.test(stat.value);
            return (
              <React.Fragment key={stat.label}>
                <div className="inline-flex items-baseline gap-1.5">
                  {isNumeric ? (
                    <CountUp value={stat.value} className="font-medium text-primary" />
                  ) : (
                    <span className="font-medium text-primary">{stat.value}</span>
                  )}
                  <span className="font-normal text-smoke">{stat.label}</span>
                </div>
                {idx < HERO_STATS.length - 1 && (
                  <span
                    className="hidden sm:inline-block h-3.5 w-px bg-surface-border"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
