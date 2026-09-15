import React, { useState } from 'react';
import { ArrowRight, MapPin, Clock, Briefcase } from 'lucide-react';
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
  CAREERS_BENEFITS,
  JOB_ROLES,
  JobRole,
} from '../data/content';

export function CareersPage() {
  const { ref: heroRef, shown: heroShown } = useInView();
  const [selectedTeam, setSelectedTeam] = useState('All');
  const [activeRole, setActiveRole] = useState<JobRole | null>(null);

  // Form State
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    role: '',
    resumeUrl: '',
    contactNumber: '',
    experience: '',
    motivation: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const teams = ['All', 'Voice Support', 'Non-Voice Support', 'Digital Marketing', 'Sales', 'Operations'];

  const filteredRoles =
    selectedTeam === 'All'
      ? JOB_ROLES
      : JOB_ROLES.filter((r) => r.team === selectedTeam);

  const handleApplyClick = (role: JobRole) => {
    setActiveRole(role);
    setForm((prev) => ({ ...prev, role: role.title }));
    const formEl = document.getElementById('apply-form');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      if (!form.fullName || !form.email || !form.role || !form.contactNumber) {
        throw new Error('Please complete all required fields before starting the exam.');
      }

      const payload = {
        fullName: form.fullName,
        email: form.email,
        role: form.role,
        contactNumber: form.contactNumber,
        resumeUrl: form.resumeUrl || 'Not provided',
        experience: form.experience || 'Not provided',
        motivation: form.motivation || 'No additional note provided',
      };

      localStorage.setItem('nexiquill_pending_candidate', JSON.stringify(payload));

      const subject = encodeURIComponent(`Career Application - ${form.role}`);
      const body = encodeURIComponent(
        `Full Name: ${payload.fullName}\nEmail: ${payload.email}\nPhone: ${payload.contactNumber}\nRole: ${payload.role}\nResume: ${payload.resumeUrl || 'Not provided'}\nExperience: ${payload.experience || 'Not provided'}\nReason for role: ${payload.motivation || 'No additional note provided'}`
      );
      const mailtoLink = `mailto:careers@nexiquill.com?subject=${subject}&body=${body}`;

      await new Promise((resolve) => setTimeout(resolve, 400));
      setStatus('success');
      setForm({
        fullName: '',
        email: '',
        role: '',
        resumeUrl: '',
        contactNumber: '',
        experience: '',
        motivation: '',
      });

      if (typeof window !== 'undefined') {
        window.location.hash = 'career-exam';
      }

      setTimeout(() => {
        if (typeof window !== 'undefined') {
          window.location.href = mailtoLink;
        }
      }, 250);
    } catch (error) {
      setStatus('error');
      setErrorMsg(
        error instanceof Error
          ? error.message
          : 'Something went wrong on our end. Please try again in a moment.'
      );
    }
  };

  return (
    <>
      {/* Hero Section */}
      <Section className="relative flex min-h-[80vh] flex-col justify-center pt-32 pb-16">
        <div
          ref={heroRef}
          className={`max-w-3xl ${heroShown ? 'animate-fade-up' : 'opacity-0'}`}
        >
          <Badge>Careers at Nexiquill</Badge>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
            Build software you're{' '}
            <span className="text-gradient-animate">proud of</span>.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            We're a distributed team of engineers and designers who obsess over craft. High autonomy, zero bureaucracy, and work that sets the standard for modern software.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById('roles');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-glow group flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white"
            >
              View open roles
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section className="mt-24" id="benefits">
        <SectionHeader
          eyebrow="Why join us"
          title={
            <>
              Benefits that <span className="text-gradient">respect</span> you
            </>
          }
          subtitle="We invest in the whole person — not just the engineer. Here's what life at Nexiquill looks like."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAREERS_BENEFITS.map((benefit, idx) => {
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

      {/* Open Roles */}
      <Section className="mt-32" id="roles">
        <SectionHeader
          eyebrow="Open positions"
          title={
            <>
              Find your <span className="text-gradient">next role</span>
            </>
          }
          subtitle="We hire exceptional talent regardless of geography. Explore our active openings below."
        />

        {/* Team Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {teams.map((team) => (
            <button
              key={team}
              onClick={() => setSelectedTeam(team)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                selectedTeam === team
                  ? 'bg-aqua-400 text-navy-950 font-semibold shadow-lg shadow-aqua-400/20'
                  : 'glass text-slate-300 hover:text-white hover:border-white/20'
              }`}
            >
              {team}
            </button>
          ))}
        </div>

        {/* Roles List */}
        <div className="mt-8 space-y-4">
          {filteredRoles.map((role, idx) => (
            <Reveal key={role.id} delay={idx * 50}>
              <div className="glass glossy-top glass-hover group flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {role.title}
                    </h3>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-aqua-400">
                      {role.team}
                    </span>
                  </div>

                  {role.description && (
                    <p className="mt-2 max-w-2xl text-xs text-slate-400">
                      {role.description}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      {role.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-500" />
                      {role.type}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleApplyClick(role)}
                  className="btn-glow group shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
                >
                  Apply now
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Application Form */}
      <Section className="mt-32" id="apply-form">
        <div className="glass-strong relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
          <div className="animate-float-slow absolute -right-20 -top-20 h-60 w-60 rounded-full bg-aqua-500/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <Badge>Submit Application</Badge>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white">
              {activeRole ? (
                <>
                  Apply for <span className="text-gradient">{activeRole.title}</span>
                </>
              ) : (
                <>
                  Apply to join <span className="text-gradient">Nexiquill</span>
                </>
              )}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Don't see your exact title? We're always eager to meet high-craft builders. Send us your background.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Full Name">
                  <Input
                    required
                    placeholder="Grace Hopper"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </FormField>

                <FormField label="Email Address">
                  <Input
                    required
                    type="email"
                    placeholder="grace@hopper.org"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Role of Interest">
                  <Select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    required
                  >
                    <option value="" disabled className="bg-navy-950 text-slate-400">
                      Select a role
                    </option>
                    {JOB_ROLES.map((r) => (
                      <option key={r.id} value={r.title} className="bg-navy-950">
                        {r.title}
                      </option>
                    ))}
                  </Select>
                </FormField>

                <FormField label="Contact Number">
                  <Input
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.contactNumber}
                    onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Resume link / Drive / Portfolio">
                  <Input
                    placeholder="https://drive.google.com/..."
                    value={form.resumeUrl}
                    onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                  />
                </FormField>

                <FormField label="Current role / Experience">
                  <Input
                    placeholder="Customer Support Executive / 1 year experience"
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  />
                </FormField>
              </div>

              <FormField label="Why do you want this role? (optional)">
                <Textarea
                  rows={4}
                  placeholder="Share a short note about your experience and motivation for this opportunity..."
                  value={form.motivation}
                  onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                />
              </FormField>

              <SubmitButton
                status={status}
                idleLabel="Submit application"
                loadingLabel="Submitting application..."
              />
              <FormStatusMessage status={status} errorMsg={errorMsg} />
            </form>
          </div>
        </div>
      </Section>
    </>
  );
}
