'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { CONTACT_INFO } from '@/lib/constants';
import { EASE_EDITORIAL } from '@/lib/motion';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'problem-solving', label: 'Problem Solving', href: '#problem-solving' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  // Shrink and deepen navbar blur/opacity past 80px scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (y < 220) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sections = NAV_LINKS.map(link => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* 2px fixed cherry-red scroll progress bar */}
      {!prefersReducedMotion && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2px] bg-cherry origin-left z-50 pointer-events-none"
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
        />
      )}

      {/* Fixed height slot prevents CLS when the inner bar shrinks on scroll */}
      <div className="sticky top-0 z-40 w-full h-16">
        <header
          className={`fixed top-0 inset-x-0 z-40 w-full border-b border-surface-border transition-[height,background-color,backdrop-filter] duration-300 ${
            scrolled
              ? 'h-14 bg-ink-black/90 backdrop-blur-xl'
              : 'h-16 bg-ink-black/80'
          }`}
        >
          <Container className="h-full flex items-center justify-between gap-4">
            {/* Logo mark with thin red chevron */}
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-sm font-medium text-primary tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded-md py-1"
            >
              <svg
                width="20"
                height="14"
                viewBox="0 0 20 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M1.5 12L10 2.5L18.5 12"
                  stroke="#C8102E"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Abdul Fahad M</span>
            </a>

            {/* Desktop Navigation with sliding red active underline */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
              {NAV_LINKS.map(link => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`relative text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded-sm py-1.5 ${
                      isActive ? 'text-primary' : 'text-smoke hover:text-primary'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.35, ease: EASE_EDITORIAL }
                        }
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-cherry rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Header Light Pill CTA */}
            <div className="hidden lg:flex items-center">
              <Button
                href={`mailto:${CONTACT_INFO.email}`}
                variant="light"
                size="sm"
              >
                Get in touch
              </Button>
            </div>

            {/* Mobile Toggle (44px+ touch target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-smoke hover:text-primary rounded-pill border border-surface-border hover:border-surface-borderHover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </Container>
        </header>
      </div>

      {/* Full-screen Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-ink-black/95 backdrop-blur-xl flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between h-12">
            <a
              href="#top"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2.5 text-sm font-medium text-primary"
            >
              <svg
                width="20"
                height="14"
                viewBox="0 0 20 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M1.5 12L10 2.5L18.5 12"
                  stroke="#C8102E"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Abdul Fahad M</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-smoke hover:text-primary rounded-pill border border-surface-border"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-2 my-auto" aria-label="Mobile Menu Links">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[48px] flex items-center justify-between text-2xl font-light tracking-tight text-smoke hover:text-primary border-b border-surface-border py-3 transition-colors"
              >
                <span>{link.label}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cherry/60" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="pt-4">
            <Button
              href={`mailto:${CONTACT_INFO.email}`}
              variant="light"
              size="lg"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get in touch
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
