'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';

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

  return (
    <footer className="w-full bg-surface border-t border-surface-border py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand */}
        <div className="text-center sm:text-left">
          <div className="text-base font-bold text-ink-900 tracking-tight">
            Abdul Fahad M
          </div>
          <p className="text-xs text-ink-600 mt-1">
            Software Developer · Mobile & Full-Stack Applications
          </p>
        </div>

        {/* Center: Quick Links */}
        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-ink-600">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Back to Top */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-surface-border text-xs font-medium text-ink-700 hover:text-accent hover:border-accent/40 bg-surface-panel transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-6 mt-8 pt-6 border-t border-surface-border text-center text-xs text-ink-500">
        © {new Date().getFullYear()} Abdul Fahad M. All rights reserved.
      </div>
    </footer>
  );
}
