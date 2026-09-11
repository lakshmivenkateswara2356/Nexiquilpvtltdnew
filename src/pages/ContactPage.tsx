import React, { useState } from 'react';
import { Calendar, Plus, ArrowRight } from 'lucide-react';
import { Section } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal, useInView } from '../components/ui/Reveal';
import {
  FormField,
  Input,
  Textarea,
  Select,
  SubmitButton,
  FormStatusMessage,
} from '../components/ui/FormControls';
import {
  CONTACT_INFO_CARDS,
  FAQS,
  PROJECT_TYPES,
  BUDGET_RANGES,
} from '../data/content';

export function ContactPage() {
  const { ref: heroRef, shown: heroShown } = useInView();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 850));
      setStatus('success');
      setForm({
        fullName: '',
        email: '',
        company: '',
        projectType: '',
        budget: '',
        message: '',
      });
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong on our end. Please try again in a moment.');
    }
  };

  return (
    <>
      {/* Contact Hero */}
      <Section className="relative flex min-h-[65vh] flex-col justify-center pt-32 pb-16">
        <div
          ref={heroRef}
          className={`max-w-3xl ${heroShown ? 'animate-fade-up' : 'opacity-0'}`}
        >
          <Badge>Contact</Badge>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
            Let's build something{' '}
            <span className="text-gradient-animate">together</span>.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Whether you have a fully specced product or a half-formed idea, we'd love to hear from you. Tell us where you're headed and we'll reply within two business days.
          </p>
        </div>
      </Section>

      {/* Contact Info Cards */}
      <Section className="mt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_INFO_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const content = (
              <div className="glass glossy-top glass-hover group h-full rounded-3xl p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:bg-aqua-400/10 group-hover:ring-aqua-400/30">
                  <Icon className="h-5 w-5 text-aqua-400" />
                </span>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {card.label}
                </div>
                <div className="mt-1 font-display text-base font-medium text-white group-hover:text-aqua-400 transition-colors">
                  {card.value}
                </div>
              </div>
            );

            return (
              <Reveal key={card.label} delay={idx * 60}>
                {card.href ? (
                  <a href={card.href} className="block h-full">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Inquiry Form */}
      <Section className="mt-24" id="form">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left Sticky Info */}
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <Badge>Start a conversation</Badge>
              <h2 className="mt-6 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Tell us about <span className="text-gradient">your project</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                The more context you share, the more useful our first reply will be. Don't worry about polish — bullet points are perfect.
              </p>

              <div className="mt-8 flex items-center gap-4 rounded-2xl glass p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-aqua-400/15 text-aqua-400">
                  <Calendar className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">Prefer to talk first?</div>
                  <div className="text-xs text-slate-400">Book a free 30-minute intro call.</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delay={120}>
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
              <div className="animate-float-slow absolute -right-16 -top-16 h-48 w-48 rounded-full bg-aqua-500/20 blur-3xl" />

              <form onSubmit={handleSubmit} className="relative grid gap-5 sm:grid-cols-2">
                <FormField label="Full name">
                  <Input
                    required
                    placeholder="Ada Lovelace"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </FormField>

                <FormField label="Work email">
                  <Input
                    required
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </FormField>

                <FormField label="Company (optional)">
                  <Input
                    placeholder="Company name"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </FormField>

                <FormField label="Project type">
                  <Select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  >
                    <option value="" disabled className="bg-navy-850 text-slate-400">
                      Select one
                    </option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-navy-850">
                        {t}
                      </option>
                    ))}
                  </Select>
                </FormField>

                <div className="sm:col-span-2">
                  <FormField label="Budget range">
                    <Select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    >
                      <option value="" disabled className="bg-navy-850 text-slate-400">
                        Select budget
                      </option>
                      {BUDGET_RANGES.map((b) => (
                        <option key={b} value={b} className="bg-navy-850">
                          {b}
                        </option>
                      ))}
                    </Select>
                  </FormField>
                </div>

                <div className="sm:col-span-2">
                  <FormField label="How can we help?">
                    <Textarea
                      rows={5}
                      required
                      placeholder="Give us the high level: what are you building, what's the timeline, and what does success look like?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </FormField>
                </div>

                <div className="sm:col-span-2">
                  <SubmitButton
                    status={status}
                    idleLabel="Send project inquiry"
                    loadingLabel="Sending inquiry..."
                  />
                  <FormStatusMessage status={status} errorMsg={errorMsg} />
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ Accordion */}
      <Section className="mt-32">
        <SectionHeader
          eyebrow="Good to know"
          title={
            <>
              Questions, <span className="text-gradient">answered</span>
            </>
          }
          center
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {FAQS.map((faq, idx) => (
            <Reveal key={faq.q} delay={idx * 60}>
              <details className="group glass glossy-top rounded-2xl p-6 transition-all duration-300">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="font-display text-base font-semibold text-white">
                    {faq.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-aqua-400 ring-1 ring-white/10 transition-transform duration-300 group-open:rotate-45">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {faq.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Bottom CTA Banner */}
      <Section className="mt-32">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-16">
            <div className="animate-float-slow absolute -left-20 -top-20 h-60 w-60 rounded-full bg-aqua-500/20 blur-3xl" />
            <div className="animate-float-med absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-electric-500/20 blur-3xl" />

            <div className="relative z-10">
              <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
                Not sure where to start?{' '}
                <span className="text-gradient-animate">That's fine.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-slate-400">
                Send us a one-liner. We'll help you figure out the shape of the problem before any commitment.
              </p>
              <a
                href="#form"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-glow group mt-8 inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold text-white"
              >
                Send a message
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
