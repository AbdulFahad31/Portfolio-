'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Problem Solving', href: '#problem-solving' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/90 backdrop-blur-md border-b border-surface-border transition-all">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#top" className="text-base font-bold text-ink-900 hover:text-accent transition-colors tracking-tight">
          Abdul Fahad M
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-ink-600 hover:text-ink-900 transition-colors clean-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Header CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="mailto:abdulfahad676@gmail.com"
            className="px-4 py-2 bg-accent hover:bg-accent-hover text-surface text-sm font-semibold rounded-lg transition-all duration-200 shadow-sm"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-ink-700 hover:text-ink-900 rounded-lg hover:bg-surface-panel transition-colors"
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-surface-border px-6 py-5 space-y-3">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-ink-700 hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="mailto:abdulfahad676@gmail.com"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-2.5 text-center bg-accent text-surface font-semibold text-sm rounded-lg"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
