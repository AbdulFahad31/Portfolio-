'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import Container from '@/components/ui/Container';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Problem Solving', href: '#problem-solving' },
    { label: 'Contact', href: '#contact' },
  ];

  const paletteTokens = [
    { name: 'Jet Black', hex: '#0B0B0C', swatch: 'bg-[#0B0B0C] border-surface-borderHover' },
    { name: 'Smoke Grey', hex: '#8A8D93', swatch: 'bg-[#8A8D93] border-transparent' },
    { name: 'Cherry Red', hex: '#C8102E', swatch: 'bg-[#C8102E] border-transparent' },
  ];

  return (
    <footer className="w-full bg-surface-raised py-12">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Brand */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-primary tracking-tight">
              <svg
                width="16"
                height="11"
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
            </div>
            <p className="text-xs text-smoke mt-1.5">
              Software Developer · Mobile &amp; Full-Stack Applications
            </p>
          </div>

          {/* Center: Quick Links */}
          <nav
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-smoke"
            aria-label="Footer Navigation"
          >
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-primary transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Back to Top Outlined Pill */}
          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-pill border border-surface-border text-xs font-medium text-smoke hover:text-primary hover:border-cherry transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright + Tiny Design-Token Spec Detail */}
        <div className="mt-10 pt-6 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-smoke-muted">
          <span>© {new Date().getFullYear()} Abdul Fahad M. All rights reserved.</span>

          <div
            className="flex items-center gap-4 text-[11px] tracking-wide uppercase"
            aria-label="Design system palette tokens"
          >
            {paletteTokens.map(token => (
              <div key={token.hex} className="inline-flex items-center gap-1.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full border ${token.swatch}`}
                  aria-hidden="true"
                />
                <span className="text-smoke">{token.hex}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
