import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
  TALENT_BENEFITS,
  TALENT_STEPS,
  TALENT_STATS,
  TALENT_PERKS_LIST,
} from '../data/content';

export function TalentPage() {
  const { ref: heroRef, shown: heroShown } = useInView();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    discipline: '',
    experience: '',
    portfolioUrl: '',
    notes: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus('success');
      setForm({
        fullName: '',
        email: '',
        discipline: '',
        experience: '',
        portfolioUrl: '',
        notes: '',
      });
    } catch {
      setStatus('error');
      setErrorMsg('Submission error. Please try again.');
    }
  };

  return (
    <>
      {/* Talent Hero */}
      <Section className="relative flex min-h-[80vh] flex-col justify-center pt-32 pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div
            ref={heroRef}
            className={`max-w-2xl ${heroShown ? 'animate-fade-up' : 'opacity-0'}`}
          >
            <Badge>Nexiquill Talent</Badge>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              The network for{' '}
              <span className="text-gradient-animate">elite</span> engineers.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Nexiquill Talent connects vetted, senior engineers and designers with ambitious teams and high-impact projects. Join a curated network, get matched to work that fits, and build with the best.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#join"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-glow group flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white"
              >
                Apply to network
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#how"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="glass glass-hover flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-medium text-slate-300 hover:text-white"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Network Metrics Visual Card */}
          <Reveal delay={150} className="relative hidden lg:block">
            <div className="glass-strong relative overflow-hidden rounded-3xl p-8 shadow-2xl">
              <div className="animate-float-slow absolute -right-10 -top-10 h-40 w-40 rounded-full bg-aqua-400/20 blur-3xl" />
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-aqua-400">
                  Network Metrics
                </span>
                <span className="rounded-full bg-aqua-400/10 px-2.5 py-0.5 text-[10px] font-medium text-aqua-400">
                  Curated Roster
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {TALENT_STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/5 bg-white/[0.02] p-4"
                    >
                      <Icon className="h-5 w-5 text-aqua-400" />
                      <div className="mt-3 font-display text-2xl font-bold text-white">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-400">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Why Join */}
      <Section className="mt-24">
        <SectionHeader
          eyebrow="Why talent join"
          title={
            <>
              A network that <span className="text-gradient">works for you</span>
            </>
          }
          subtitle="We built Nexiquill Talent the way we'd want a network to treat us — selective, transparent, and respectful of your time."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TALENT_BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={idx * 70}>
                <div className="glass glossy-top glass-hover group h-full rounded-3xl p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:bg-aqua-400/10 group-hover:ring-aqua-400/30">
                    <Icon className="h-6 w-6 text-aqua-400" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {benefit.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* How It Works */}
      <Section className="mt-32" id="how">
        <SectionHeader
          eyebrow="The process"
          title={
            <>
              How it <span className="text-gradient">works</span>
            </>
          }
          subtitle="From profile submission to your first embedded sprint in four structured phases."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TALENT_STEPS.map((step, idx) => (
            <Reveal key={step.n} delay={idx * 70}>
              <div className="glass glossy-top glass-hover group h-full rounded-3xl p-7">
                <span className="font-mono text-2xl font-bold text-aqua-400">
                  {step.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Join Application */}
      <Section className="mt-32" id="join">
        <div className="glass-strong relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
          <div className="animate-float-slow absolute -left-20 -top-20 h-60 w-60 rounded-full bg-aqua-500/20 blur-3xl" />

          <div className="relative z-10 grid gap-12 lg:grid-cols-2">
            {/* Left Col: Pitch & Perks */}
            <div>
              <Badge>Join the network</Badge>
              <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                Apply to <span className="text-gradient-animate">Nexiquill Talent</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Tell us about yourself. If there's a match, a member of our talent team will reach out within a week to start the conversation.
              </p>

              <ul className="mt-8 space-y-3.5">
                {TALENT_PERKS_LIST.map((perk) => (
                  <li key={perk} className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-aqua-400" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Col: Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Full Name">
                    <Input
                      required
                      placeholder="Linus Torvalds"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    />
                  </FormField>
                  <FormField label="Email Address">
                    <Input
                      required
                      type="email"
                      placeholder="linus@kernel.org"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </FormField>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Primary Discipline">
                    <Select
                      value={form.discipline}
                      onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                    >
                      <option value="" disabled className="bg-navy-950 text-slate-400">
                        Select discipline
                      </option>
                      <option value="Frontend Engineering" className="bg-navy-950">
                        Frontend Engineering
                      </option>
                      <option value="Backend / Distributed Systems" className="bg-navy-950">
                        Backend / Distributed Systems
                      </option>
                      <option value="Full-stack Engineering" className="bg-navy-950">
                        Full-stack Engineering
                      </option>
                      <option value="AI / ML Engineering" className="bg-navy-950">
                        AI / ML Engineering
                      </option>
                      <option value="Product Design / Systems" className="bg-navy-950">
                        Product Design / Systems
                      </option>
                      <option value="DevOps / Cloud Infrastructure" className="bg-navy-950">
                        DevOps / Cloud Infrastructure
                      </option>
                    </Select>
                  </FormField>

                  <FormField label="Years of Experience">
                    <Select
                      value={form.experience}
                      onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    >
                      <option value="" disabled className="bg-navy-950 text-slate-400">
                        Select experience
                      </option>
                      <option value="3-5 years" className="bg-navy-950">
                        3 - 5 years
                      </option>
                      <option value="6-9 years" className="bg-navy-950">
                        6 - 9 years
                      </option>
                      <option value="10+ years" className="bg-navy-950">
                        10+ years
                      </option>
                    </Select>
                  </FormField>
                </div>

                <FormField label="Portfolio / GitHub / Profile Link">
                  <Input
                    placeholder="https://github.com/username"
                    value={form.portfolioUrl}
                    onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                  />
                </FormField>

                <FormField label="Brief summary / preferred work">
                  <Textarea
                    rows={3}
                    placeholder="Tell us about the kinds of problems you love working on..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </FormField>

                <SubmitButton
                  status={status}
                  idleLabel="Apply to network"
                  loadingLabel="Sending application..."
                />
                <FormStatusMessage status={status} errorMsg={errorMsg} />
              </form>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
