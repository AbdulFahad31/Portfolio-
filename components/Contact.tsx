'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Code2, ArrowUpRight, CheckCircle2, Send, Copy, Check } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionNumber from '@/components/ui/SectionNumber';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { StaggerGroup, StaggerItem } from '@/components/ui/Motion';
import { CONTACT_INFO } from '@/lib/constants';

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
      const mailto = `mailto:${CONTACT_INFO.email}?subject=Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
      window.location.href = mailto;
    }, 500);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactMethods = [
    { label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}`, icon: Mail },
    { label: 'Phone', value: CONTACT_INFO.phone, href: CONTACT_INFO.phoneHref, icon: Phone },
    { label: 'LinkedIn', value: 'linkedin.com/in/abdul-fahad-m', href: 'https://linkedin.com/in/abdul-fahad-m', icon: Linkedin },
    { label: 'GitHub', value: 'github.com/AbdulFahad31', href: 'https://github.com/AbdulFahad31', icon: Github },
    { label: 'LeetCode', value: 'leetcode.com/u/abdul_fahad', href: 'https://leetcode.com/u/abdul_fahad', icon: Code2 },
  ];

  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-32 border-b border-surface-border bg-ink-black overflow-hidden"
    >
      <SectionNumber number="06" />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let’s build something"
          mutedTitle="together."
          description="I am open to software engineering internships, mobile development freelance projects, and full-time opportunities. Feel free to reach out directly."
          className="mb-14"
        />

        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Channels Card */}
          <StaggerItem className="lg:col-span-5">
            <Card raised className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-surface-border">
                <h3 className="font-mono text-[11px] font-medium text-smoke antialiased uppercase tracking-[0.16em]">
                  Direct Channels
                </h3>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="min-h-[36px] px-3 py-1 rounded-pill border border-surface-border hover:border-cherry text-xs font-medium text-primary flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-cherry" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-smoke" />
                  )}
                  <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                </button>
              </div>

              <div className="space-y-2">
                {contactMethods.map(item => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-card border border-transparent hover:border-surface-border transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-full border border-surface-border group-hover:border-cherry/60 bg-ink-black flex items-center justify-center text-smoke group-hover:text-cherry transition-colors shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium uppercase tracking-wider text-smoke-muted">
                            {item.label}
                          </div>
                          <div className="text-sm font-medium text-primary group-hover:text-white truncate transition-colors">
                            {item.value}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-smoke-muted group-hover:text-cherry transition-colors shrink-0 ml-2" />
                    </a>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-surface-border flex items-center gap-2.5 text-xs text-smoke">
                <MapPin className="w-4 h-4 text-cherry shrink-0" />
                <span>{CONTACT_INFO.location}</span>
              </div>
            </Card>
          </StaggerItem>

          {/* Right: Modern Editorial Contact Form */}
          <StaggerItem className="lg:col-span-7">
            <Card className="p-6 sm:p-8 lg:p-10">
              <h3 className="text-xl font-light text-primary tracking-tight mb-6">
                Send a Message
              </h3>

              {status === 'sent' ? (
                <div className="p-8 text-center space-y-4 bg-surface-raised border border-cherry-border rounded-card">
                  <CheckCircle2 className="w-10 h-10 text-cherry mx-auto" />
                  <h4 className="text-base font-medium text-primary">Message Received</h4>
                  <p className="text-sm text-smoke max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out, {formData.name}. Opening your default email client to finalize delivery.
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ name: '', email: '', message: '' });
                    }}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-smoke uppercase tracking-[0.12em] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full min-h-[48px] px-4 py-3.5 rounded-xl border border-surface-border focus:border-cherry focus:ring-2 focus:ring-cherry/30 outline-none text-sm text-primary placeholder:text-smoke-muted transition-all bg-ink-black"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-smoke uppercase tracking-[0.12em] mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full min-h-[48px] px-4 py-3.5 rounded-xl border border-surface-border focus:border-cherry focus:ring-2 focus:ring-cherry/30 outline-none text-sm text-primary placeholder:text-smoke-muted transition-all bg-ink-black"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-smoke uppercase tracking-[0.12em] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your team, project, or opportunity..."
                      className="w-full px-4 py-3.5 rounded-xl border border-surface-border focus:border-cherry focus:ring-2 focus:ring-cherry/30 outline-none text-sm text-primary placeholder:text-smoke-muted transition-all resize-none bg-ink-black"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'sending'}
                    className="w-full"
                  >
                    <Send className="w-4 h-4" />
                    <span>{status === 'sending' ? 'Sending Message...' : 'Send Message'}</span>
                  </Button>
                </form>
              )}
            </Card>
          </StaggerItem>
        </StaggerGroup>
      </Container>
    </section>
  );
}
