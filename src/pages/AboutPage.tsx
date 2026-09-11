import { ArrowRight, Sparkles } from 'lucide-react';
import { Section } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal, useInView } from '../components/ui/Reveal';
import { useNavigation } from '../context/NavigationContext';
import {
  PRINCIPLES,
  TIMELINE,
  TEAM_MEMBERS,
  ABOUT_STATS,
} from '../data/content';

export function AboutPage() {
  const { navigate } = useNavigation();
  const { ref: heroRef, shown: heroShown } = useInView();

  return (
    <>
      {/* About Hero */}
      <Section className="relative flex min-h-[85vh] flex-col justify-center pt-32 pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div
            ref={heroRef}
            className={`max-w-3xl ${heroShown ? 'animate-fade-up' : 'opacity-0'}`}
          >
            <Badge>About Nexiquill</Badge>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
              A studio built on{' '}
              <span className="text-gradient-animate">craft</span> and momentum.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              We started Nexiquill in 2019 with a simple conviction: software should feel effortless to the people who use it — and to the teams who build it. Today we're a distributed studio of engineers, designers, and product thinkers shipping for companies across the globe.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate('contact')}
                className="btn-glow group flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white"
              >
                Work with us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => navigate('careers')}
                className="glass glass-hover flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-medium text-slate-300 hover:text-white"
              >
                Join our team
              </button>
            </div>
          </div>

          {/* Abstract Studio Graphic */}
          <Reveal delay={150} className="relative hidden lg:block">
            <div className="glass-strong relative mx-auto w-full max-w-md overflow-hidden rounded-3xl p-8 shadow-2xl">
              <div className="animate-pulse-glow absolute -right-10 -top-10 h-40 w-40 rounded-full bg-aqua-400/20 blur-3xl" />
              <div className="text-xs font-mono text-aqua-400">nexiquill.manifesto</div>
              <div className="mt-4 font-display text-2xl font-semibold leading-snug text-white">
                "We don't build software just to close sprint tickets. We build things that feel extraordinary in human hands."
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4 text-xs text-slate-400">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-aqua-400">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-white">Engineering Philosophy</div>
                  <div>Distributed · Async · High-Autonomy</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Principles */}
      <Section className="mt-24" id="principles">
        <SectionHeader
          eyebrow="Our North Star"
          title={
            <>
              Principles that <span className="text-gradient">shape</span> everything
            </>
          }
          subtitle="The same six ideas guide every line of code, every screen, and every conversation inside Nexiquill."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((principle, idx) => {
            const Icon = principle.icon;
            return (
              <Reveal key={principle.title} delay={idx * 70}>
                <div className="glass glossy-top glass-hover group relative h-full overflow-hidden rounded-3xl p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:bg-aqua-400/10 group-hover:ring-aqua-400/30">
                    <Icon className="h-6 w-6 text-aqua-400" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {principle.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Timeline */}
      <Section className="mt-32" id="timeline">
        <SectionHeader
          eyebrow="Our journey"
          title={
            <>
              Six years of compounding <span className="text-gradient">momentum</span>
            </>
          }
          subtitle="From two engineers with a laptop to shipping products across 18 countries."
        />

        <div className="mt-14 relative border-l border-white/10 pl-6 sm:pl-10 space-y-12 ml-4">
          {TIMELINE.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 70} className="relative">
              {/* Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-navy-950 ring-4 ring-navy-950">
                <span className="h-2 w-2 rounded-full bg-aqua-400" />
              </div>

              <div className="glass glossy-top rounded-2xl p-6 transition-all duration-300 hover:border-white/20">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-aqua-400">
                  {item.year}
                </span>
                <h3 className="mt-1 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Leadership Team */}
      <Section className="mt-32" id="team">
        <SectionHeader
          eyebrow="Leadership"
          title={
            <>
              The people behind the <span className="text-gradient">craft</span>
            </>
          }
          subtitle="Engineers, operators, and designers with deep background in high-growth technology companies."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 70}>
              <div className="glass glossy-top glass-hover group h-full rounded-3xl p-7">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-aqua-400/20 to-electric-500/20 font-display text-base font-bold text-aqua-400 ring-1 ring-white/10">
                  {member.initials}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {member.name}
                </h3>
                <div className="text-sm font-medium text-aqua-400">{member.role}</div>
                <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs text-slate-400">
                  <span className="text-slate-500">Focus: </span>
                  {member.focus}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Global Impact Stats */}
      <Section className="mt-32">
        <div className="glass rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {ABOUT_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Reveal key={stat.label} delay={idx * 60} className="text-center">
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-aqua-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    <span className="text-gradient">{stat.value}</span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                    {stat.label}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* About CTA */}
      <Section className="mt-32">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-16">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Want to partner with our <span className="text-gradient-animate">studio</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              We take on a limited number of client engagements each quarter to ensure senior attention on every product.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => navigate('contact')}
                className="btn-glow group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold text-white"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
