import { ArrowRight, Star, Terminal, Check, Sparkles } from 'lucide-react';
import { Section } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal, useInView } from '../components/ui/Reveal';
import { useNavigation } from '../context/NavigationContext';
import {
  HOME_STATS,
  SERVICES,
  PROJECTS,
  PROCESS_STEPS,
  TESTIMONIALS,
} from '../data/content';

export function HomePage() {
  const { navigate } = useNavigation();
  const { ref: heroRef, shown: heroShown } = useInView();

  return (
    <>
      {/* Hero Section */}
      <Section className="relative flex min-h-[90vh] flex-col justify-center pt-32 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div
            ref={heroRef}
            className={`max-w-2xl ${heroShown ? 'animate-fade-up' : 'opacity-0'}`}
          >
            <Badge>Software Studio · 2025</Badge>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
              Software, engineered to feel{' '}
              <span className="text-gradient-animate">effortless</span>.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Nexiquill is a software studio crafting premium products, resilient platforms, and world-class engineering teams. From first sketch to global scale — we build what comes next.
            </p>

            <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <button
                onClick={() => navigate('contact')}
                className="btn-glow group flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-cyan-500/10"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('work');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="glass glass-hover flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-medium text-slate-300 hover:text-white"
              >
                Explore our work
              </button>
            </div>

            {/* Quick check pill list */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-aqua-400/15 text-aqua-400">
                  <Check className="h-3 w-3" />
                </span>
                <span>Type-safe architectures</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-aqua-400/15 text-aqua-400">
                  <Check className="h-3 w-3" />
                </span>
                <span>Sub-100ms response targets</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-aqua-400/15 text-aqua-400">
                  <Check className="h-3 w-3" />
                </span>
                <span>Enterprise SOC2/HIPAA ready</span>
              </div>
            </div>
          </div>

          {/* Hero Interactive Terminal & Telemetry Card */}
          <Reveal delay={200} className="relative hidden lg:block">
            <div className="relative mx-auto w-full max-w-md">
              {/* Glow background behind card */}
              <div className="animate-pulse-glow absolute -inset-2 rounded-3xl bg-gradient-to-r from-aqua-500/20 to-electric-500/20 blur-2xl" />

              <div className="glass-strong relative overflow-hidden rounded-2xl border border-white/10 p-6 shadow-2xl">
                {/* Window header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-xs font-mono text-slate-400">
                      nexiquill-core :: prod-cluster
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Active
                  </span>
                </div>

                {/* Simulated Telemetry Stats */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                    <div className="text-[11px] text-slate-400">Uptime Metric</div>
                    <div className="mt-1 font-display text-lg font-semibold text-white">99.98%</div>
                    <div className="text-[10px] text-emerald-400">+0.02% 30d SLA</div>
                  </div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                    <div className="text-[11px] text-slate-400">p99 Latency</div>
                    <div className="mt-1 font-display text-lg font-semibold text-aqua-400">38ms</div>
                    <div className="text-[10px] text-slate-400">18 edge nodes</div>
                  </div>
                </div>

                {/* Code Terminal Snippet */}
                <div className="mt-4 rounded-xl border border-white/5 bg-navy-950/70 p-4 font-mono text-xs text-slate-300">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Terminal className="h-3.5 w-3.5 text-aqua-400" />
                    <span>nexiquill deploy --env=production</span>
                  </div>
                  <div className="mt-2 space-y-1 text-[11px]">
                    <p className="text-slate-400">✔ Validating cryptographic schemas... done</p>
                    <p className="text-slate-400">✔ Compiling design tokens & client bundles</p>
                    <p className="text-aqua-400">→ Deployed 12 micro-frontends in 4.2s</p>
                    <p className="text-emerald-400">● Status: Zero defect release certified</p>
                  </div>
                </div>

                {/* Footer badge */}
                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>Engineered with precision</span>
                  <span className="flex items-center gap-1 text-aqua-400">
                    <Sparkles className="h-3.5 w-3.5" /> High Craft
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Stats Bar */}
      <Section className="mt-12">
        <div className="glass rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {HOME_STATS.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 60} className="text-center">
                <div className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                  <span className="text-gradient">{stat.value}</span>
                </div>
                <div className="mt-2 text-xs font-medium text-slate-400 sm:text-sm">
                  {stat.label}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Capabilities / Services */}
      <Section className="mt-32" id="services">
        <SectionHeader
          eyebrow="Capabilities"
          title={
            <>
              What we <span className="text-gradient">engineer</span>
            </>
          }
          subtitle="From zero-to-one product sprints to enterprise platform overhauls, our engineering pods deliver robust, beautifully built solutions."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={idx * 70}>
                <div className="glass glossy-top glass-hover group relative flex h-full flex-col justify-between rounded-3xl p-7">
                  <div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-aqua-400/10 group-hover:ring-aqua-400/30">
                      <Icon className="h-6 w-6 text-aqua-400" />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {service.desc}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-aqua-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span>Learn more</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Selected Work / Projects */}
      <Section className="mt-32" id="work">
        <SectionHeader
          eyebrow="Selected Work"
          title={
            <>
              Crafted for <span className="text-gradient">ambitious</span> companies
            </>
          }
          subtitle="A glimpse into platforms, intelligence systems, and applications we've designed and engineered from the ground up."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const Icon = project.icon;
            return (
              <Reveal key={project.title} delay={idx * 90}>
                <div className="glass glossy-top glass-hover group relative overflow-hidden rounded-3xl p-8">
                  {/* Subtle gradient corner illumination */}
                  <div
                    className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${project.accent} blur-3xl transition-transform duration-500 group-hover:scale-125`}
                  />

                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:ring-aqua-400/30">
                          <Icon className="h-6 w-6 text-aqua-400" />
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wide text-aqua-400">
                          {project.tag}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                        {project.title}
                      </h3>

                      {project.metric && (
                        <div className="mt-6 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                          <div className="font-display text-2xl font-bold text-white">
                            {project.metric}
                          </div>
                          <div className="mt-1 text-xs text-slate-400">
                            {project.metricLabel}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-4">
                      <span className="text-xs text-slate-400">Full case study available upon request</span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-aqua-400" />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Process / How We Build */}
      <Section className="mt-32">
        <SectionHeader
          eyebrow="Our Process"
          title={
            <>
              How we <span className="text-gradient">build</span>
            </>
          }
          subtitle="A battle-tested methodology designed to cut noise, derisk architecture, and ship software with high velocity."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={idx * 70}>
                <div className="glass glossy-top glass-hover group relative flex h-full flex-col justify-between rounded-3xl p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:bg-aqua-400/10 group-hover:ring-aqua-400/30">
                        <Icon className="h-6 w-6 text-aqua-400" />
                      </span>
                      <span className="font-mono text-sm font-semibold text-slate-600 group-hover:text-aqua-400/50">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="mt-32">
        <SectionHeader
          eyebrow="Client Stories"
          title={
            <>
              Trusted by <span className="text-gradient">founders & leaders</span>
            </>
          }
          subtitle="Here's what working with the Nexiquill team feels like from the partners who've scaled with us."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, idx) => (
            <Reveal key={testimonial.name} delay={idx * 80}>
              <div className="glass glossy-top glass-hover group flex h-full flex-col justify-between rounded-3xl p-8">
                <div>
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-6 text-sm leading-relaxed text-slate-300">
                    "{testimonial.quote}"
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-white/5 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-aqua-400 to-electric-500 font-display text-xs font-bold text-navy-950">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-slate-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="mt-32">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-16">
            <div className="animate-float-slow absolute -left-20 -top-20 h-60 w-60 rounded-full bg-aqua-500/20 blur-3xl" />
            <div className="animate-float-med absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-electric-500/20 blur-3xl" />

            <div className="relative z-10">
              <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
                Ready to engineer something{' '}
                <span className="text-gradient-animate">extraordinary</span>?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-slate-400">
                Let's discuss your product roadmap, timeline, and architectural targets. We reply to all inquiries within two business days.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <button
                  onClick={() => navigate('contact')}
                  className="btn-glow group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold text-white"
                >
                  Start a project
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
