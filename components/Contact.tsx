'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Code2, ArrowUpRight, CheckCircle2, Send, Copy, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      const mailto = `mailto:abdulfahad676@gmail.com?subject=Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
      window.location.href = mailto;
    }, 500);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('abdulfahad676@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactMethods = [
    { label: 'Email', value: 'abdulfahad676@gmail.com', href: 'mailto:abdulfahad676@gmail.com', icon: Mail },
    { label: 'Phone', value: '+91 75399 34156', href: 'tel:+917539934156', icon: Phone },
    { label: 'LinkedIn', value: 'linkedin.com/in/abdul-fahad-m', href: 'https://linkedin.com/in/abdul-fahad-m', icon: Linkedin },
    { label: 'GitHub', value: 'github.com/AbdulFahad31', href: 'https://github.com/AbdulFahad31', icon: Github },
    { label: 'LeetCode', value: 'leetcode.com/u/abdul_fahad', href: 'https://leetcode.com/u/abdul_fahad', icon: Code2 },
  ];

  return (
    <section className="relative w-full py-20 md:py-28 border-b border-surface-border bg-surface overflow-hidden" id="contact">
      {/* Soft ambient glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[350px] bg-accent/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-bold tracking-wider text-accent uppercase">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-2">
            Let’s build something together.
          </h2>
          <p className="text-base text-ink-600 mt-3 leading-relaxed">
            I am open to software engineering internships, mobile development freelance projects, and full-time opportunities. Feel free to reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Direct Channels Card */}
          <div className="lg:col-span-5 bg-surface-panel border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-surface-border">
              <h3 className="text-sm font-bold text-ink-900 uppercase tracking-wider">
                Direct Channels
              </h3>
              <button
                type="button"
                onClick={copyEmail}
                className="text-xs font-semibold text-accent hover:text-accent-hover flex items-center gap-1 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>
            </div>

            <div className="space-y-4 text-sm">
              {contactMethods.map(item => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-surface border border-transparent hover:border-surface-border transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-accent-muted text-accent rounded-lg border border-accent/20">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-ink-500">{item.label}</div>
                        <div className="text-sm font-semibold text-ink-900 group-hover:text-accent transition-colors">
                          {item.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-500 group-hover:text-accent transition-colors" />
                  </a>
                );
              })}
            </div>

            <div className="pt-4 border-t border-surface-border flex items-center gap-2 text-xs text-ink-500">
              <MapPin className="w-4 h-4 text-accent shrink-0" />
              <span>Coimbatore, Tamil Nadu, India · Available Remotely & Relocation</span>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-surface-panel border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-ink-900 mb-6">
              Send a Message
            </h3>

            {status === 'sent' ? (
              <div className="p-8 text-center space-y-3 bg-accent-muted border border-accent/20 rounded-xl">
                <CheckCircle2 className="w-10 h-10 text-accent mx-auto" />
                <h4 className="text-base font-bold text-ink-900">Message Received</h4>
                <p className="text-sm text-ink-600 max-w-md mx-auto">
                  Thank you for reaching out, {formData.name}. Opening your default email client to finalize delivery.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="mt-2 text-xs font-semibold text-accent hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-ink-700 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-lg border border-surface-border focus:border-accent focus:ring-1 focus:ring-accent outline-none text-sm text-ink-900 placeholder:text-ink-500 transition-all bg-surface"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-ink-700 uppercase tracking-wider mb-2">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@company.com"
                    className="w-full px-4 py-3 rounded-lg border border-surface-border focus:border-accent focus:ring-1 focus:ring-accent outline-none text-sm text-ink-900 placeholder:text-ink-500 transition-all bg-surface"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-ink-700 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your team, project, or opportunity..."
                    className="w-full px-4 py-3 rounded-lg border border-surface-border focus:border-accent focus:ring-1 focus:ring-accent outline-none text-sm text-ink-900 placeholder:text-ink-500 transition-all resize-none bg-surface"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-3.5 px-6 bg-accent hover:bg-accent-hover text-surface font-semibold text-sm rounded-lg transition-all duration-200 shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'sending' ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
