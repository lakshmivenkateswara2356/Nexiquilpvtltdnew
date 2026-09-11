import {
  Code2,
  Palette,
  Cloud,
  Cpu,
  LineChart,
  Shield,
  Sparkles,
  Layers,
  GitBranch,
  Rocket,
  Gem,
  Compass,
  Heart,
  Infinity,
  Target,
  Trophy,
  Users,
  MapPin,
  Plane,
  Sun,
  GraduationCap,
  Coffee,
  Zap,
  Briefcase,
  Clock,
  BadgeCheck,
  Globe,
  Award,
  TrendingUp,
  Mail,
  Phone,
  Twitter,
  Linkedin,
  Github,
  Instagram,
  LucideIcon
} from 'lucide-react';

export interface NavItem {
  id: 'home' | 'about' | 'careers' | 'talent' | 'contact';
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'careers', label: 'Careers' },
  { id: 'talent', label: 'Talent' },
  { id: 'contact', label: 'Contact' },
];

export const FOOTER_SECTIONS = [
  {
    title: 'Company',
    links: [
      { label: 'Home', page: 'home' as const },
      { label: 'About us', page: 'about' as const },
      { label: 'Careers', page: 'careers' as const },
      { label: 'Talent network', page: 'talent' as const },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Contact', page: 'contact' as const },
      { label: 'Press kit' },
      { label: 'Partnerships' },
      { label: 'Newsletter' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy' },
      { label: 'Terms' },
      { label: 'Security' },
      { label: 'Cookies' },
    ],
  },
];

export const SOCIAL_LINKS = [
  { Icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
  { Icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
  { Icon: Github, label: 'GitHub', href: 'https://github.com' },
  { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
];

export const HOME_STATS = [
  { value: '120+', label: 'Products shipped' },
  { value: '40+', label: 'Engineers & designers' },
  { value: '18', label: 'Countries served' },
  { value: '99.98%', label: 'Uptime delivered' },
];

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const SERVICES: ServiceItem[] = [
  {
    icon: Code2,
    title: 'Product Engineering',
    desc: 'Full-stack web & mobile products built with modern, type-safe stacks and obsessive attention to detail.',
  },
  {
    icon: Palette,
    title: 'Design Systems',
    desc: 'Interfaces and design languages that scale across teams — beautiful, accessible, consistent.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'Resilient infrastructure, CI/CD, and observability so you can ship daily with confidence.',
  },
  {
    icon: Cpu,
    title: 'AI & Machine Learning',
    desc: 'LLM-powered features, retrieval pipelines, and intelligent automation wired into real products.',
  },
  {
    icon: LineChart,
    title: 'Data Platforms',
    desc: 'Pipelines, warehouses, and dashboards that turn raw events into decisions you can trust.',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    desc: 'Threat modeling, hardening, and audits so your software is safe by construction, not by accident.',
  },
];

export const PROCESS_STEPS = [
  {
    icon: Sparkles,
    title: 'Discover',
    desc: 'Workshops, research, and a sharp product brief that aligns everyone before a line of code.',
  },
  {
    icon: Layers,
    title: 'Design',
    desc: 'Interactive prototypes and a design system that makes the right thing the easy thing.',
  },
  {
    icon: GitBranch,
    title: 'Build',
    desc: 'Iterative delivery in weekly increments — working software you can touch from week one.',
  },
  {
    icon: Rocket,
    title: 'Scale',
    desc: 'Hardening, observability, and growth engineering for the moment traction arrives.',
  },
];

export interface ProjectItem {
  title: string;
  tag: string;
  icon: LucideIcon;
  accent: string;
  metric?: string;
  metricLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Quantel Analytics',
    tag: 'SaaS · Data Platform',
    icon: LineChart,
    accent: 'from-aqua-500/30 to-electric-500/20',
    metric: '10x',
    metricLabel: 'Query performance improvement',
  },
  {
    title: 'Vortex AI Console',
    tag: 'AI · Internal Tooling',
    icon: Cpu,
    accent: 'from-electric-500/30 to-aqua-500/20',
    metric: '9 weeks',
    metricLabel: 'From concept to enterprise launch',
  },
  {
    title: 'Northwind Commerce',
    tag: 'E-commerce · Headless',
    icon: Layers,
    accent: 'from-navy-600/40 to-aqua-500/20',
    metric: '0 downtime',
    metricLabel: 'During migration of 4M+ accounts',
  },
  {
    title: 'Helio Health',
    tag: 'Mobile · HIPAA',
    icon: Shield,
    accent: 'from-aqua-500/30 to-navy-600/30',
    metric: '100%',
    metricLabel: 'SOC2 and HIPAA compliant audits',
  },
];

export const TESTIMONIALS = [
  {
    quote: 'Nexiquill shipped our MVP in nine weeks and stayed on to scale it to 200k users. They feel like the team we always wished we had.',
    name: 'Mara Velez',
    role: 'CEO, Quantel',
    avatar: 'MV',
  },
  {
    quote: 'The craft is unreal. Every screen, every interaction — it just feels premium. Our investors noticed within the first demo.',
    name: 'Idris Khan',
    role: 'Founder, Vortex AI',
    avatar: 'IK',
  },
  {
    quote: 'They embedded with us for a year and rebuilt our entire platform without a single day of downtime. Genuinely world-class.',
    name: 'Sofia Rinaldi',
    role: 'CTO, Northwind',
    avatar: 'SR',
  },
];

export const PRINCIPLES = [
  {
    icon: Gem,
    title: 'Craft over chaos',
    desc: 'Details are not decorations. They are the difference between software people tolerate and software people love.',
  },
  {
    icon: Compass,
    title: 'Direction over speed',
    desc: 'We move fast, but never without a map. Every sprint ladders up to an outcome that matters.',
  },
  {
    icon: Heart,
    title: 'Partners, not vendors',
    desc: 'We share the risk, the wins, and the hard conversations. Your roadmap is our roadmap.',
  },
  {
    icon: Infinity,
    title: 'Compounding quality',
    desc: 'Systems, tests, and docs that pay dividends long after the launch press release fades.',
  },
  {
    icon: Target,
    title: 'Outcomes, not output',
    desc: 'We measure ourselves by what changes for your users and your business — not by tickets closed.',
  },
  {
    icon: Trophy,
    title: 'Quiet excellence',
    desc: 'No drama, no noise. Just consistently excellent work that speaks for itself in the product.',
  },
];

export const TIMELINE = [
  {
    year: '2019',
    title: 'The first quill',
    desc: 'Two founders, one laptop, and a single contract to build a fintech dashboard.',
  },
  {
    year: '2020',
    title: 'Going distributed',
    desc: 'Hired across four time zones and proved remote-first could ship faster, not slower.',
  },
  {
    year: '2021',
    title: 'Design joins engineering',
    desc: 'Brought design in-house and built the design system that now powers every product.',
  },
  {
    year: '2023',
    title: 'AI practice launched',
    desc: 'Stood up a dedicated AI team and shipped our first LLM-powered product features.',
  },
  {
    year: '2024',
    title: 'Talent network',
    desc: 'Opened the Nexiquill Talent network to connect vetted engineers with ambitious teams.',
  },
  {
    year: '2025',
    title: '120 products shipped',
    desc: 'Crossed 120 products in production and expanded to serve teams in 18 countries.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Eliana Rouse',
    role: 'Co-founder, CEO',
    initials: 'ER',
    focus: 'Product & strategy',
  },
  {
    name: 'Devon Ash',
    role: 'Co-founder, CTO',
    initials: 'DA',
    focus: 'Architecture & AI',
  },
  {
    name: 'Priya Nadar',
    role: 'Head of Design',
    initials: 'PN',
    focus: 'Design systems',
  },
  {
    name: 'Marcus Lee',
    role: 'Principal Engineer',
    initials: 'ML',
    focus: 'Platforms & infra',
  },
  {
    name: 'Lena Ortiz',
    role: 'Head of Talent',
    initials: 'LO',
    focus: 'People & network',
  },
  {
    name: 'Jonas Bauer',
    role: 'Lead, AI Practice',
    initials: 'JB',
    focus: 'ML & LLM apps',
  },
];

export const ABOUT_STATS = [
  { icon: Users, value: '40+', label: 'Team members' },
  { icon: MapPin, value: '12', label: 'Time zones' },
  { icon: Trophy, value: '120+', label: 'Products shipped' },
  { icon: Heart, value: '96%', label: 'Client retention' },
];

export const CAREERS_BENEFITS = [
  {
    icon: Plane,
    title: 'Remote-first',
    desc: "Work from anywhere. We're distributed across 12 time zones and we mean it.",
  },
  {
    icon: Sun,
    title: 'Flexible hours',
    desc: 'Async by default. Structure your day around deep work, not standups.',
  },
  {
    icon: Heart,
    title: 'Top-of-market pay',
    desc: 'Compensation benchmarked to the top 10% in your region, reviewed yearly.',
  },
  {
    icon: GraduationCap,
    title: 'Learning budget',
    desc: '$3,000 annual budget for courses, books, conferences, and tools.',
  },
  {
    icon: Coffee,
    title: 'Quarterly retreats',
    desc: 'We gather somewhere inspiring every quarter to build and bond.',
  },
  {
    icon: Zap,
    title: 'Real ownership',
    desc: 'You own outcomes, not tickets. Ship to production from week one.',
  },
];

export interface JobRole {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
  icon: LucideIcon;
  description?: string;
}

export const JOB_ROLES: JobRole[] = [
  {
    id: 'frontend',
    title: 'Senior Frontend Engineer',
    team: 'Product',
    location: 'Remote · Global',
    type: 'Full-time',
    icon: Briefcase,
    description: 'Lead client-facing web application development with React, Next.js, and modern TypeScript. Collaborate directly with world-class designers and founders.',
  },
  {
    id: 'platform',
    title: 'Staff Platform Engineer',
    team: 'Infrastructure',
    location: 'Remote · EU/US',
    type: 'Full-time',
    icon: Clock,
    description: 'Design and operate ultra-resilient distributed architectures on AWS/GCP with Kubernetes, Terraform, and advanced CI/CD automation.',
  },
  {
    id: 'design',
    title: 'Product Designer',
    team: 'Design',
    location: 'Remote · Global',
    type: 'Full-time',
    icon: Briefcase,
    description: 'Craft high-fidelity interactions, unified multi-brand design systems, and delightful product journeys that set industry benchmarks.',
  },
  {
    id: 'ai-ml',
    title: 'AI/ML Engineer',
    team: 'AI Practice',
    location: 'Remote · US/EU',
    type: 'Full-time',
    icon: Zap,
    description: 'Build enterprise-grade LLM applications, retrieval-augmented workflows, agentic tool chains, and fine-tuning pipelines.',
  },
  {
    id: 'devrel',
    title: 'DevRel Engineer',
    team: 'Growth',
    location: 'Remote · Global',
    type: 'Full-time',
    icon: Briefcase,
    description: 'Champion our developer ecosystem, create deep-dive engineering content, run workshops, and build open-source tools.',
  },
  {
    id: 'em',
    title: 'Engineering Manager',
    team: 'Product',
    location: 'Remote · EU',
    type: 'Full-time',
    icon: Clock,
    description: 'Mentor and grow senior multidisciplinary engineering pods, remove blockers, and uphold our standard of engineering excellence.',
  },
];

export const TALENT_BENEFITS = [
  {
    icon: Sparkles,
    title: 'Curated, not crowded',
    desc: 'Every member is reviewed by a senior engineer. You join a network where quality is the gate.',
  },
  {
    icon: Rocket,
    title: 'High-impact projects',
    desc: 'Get matched to product work at funded startups and scale-ups — not maintenance slogs.',
  },
  {
    icon: BadgeCheck,
    title: 'Fair, transparent pay',
    desc: 'You see the budget upfront. No bidding wars, no race-to-the-bottom rates.',
  },
  {
    icon: Clock,
    title: 'You set the schedule',
    desc: 'Choose full-time, part-time, or contract. You decide when and how much you work.',
  },
];

export const TALENT_STEPS = [
  {
    n: '01',
    title: 'Apply',
    desc: "Submit your profile — portfolio, stack, and the work you're proud of. Takes about 10 minutes.",
  },
  {
    n: '02',
    title: 'Vetting',
    desc: 'A senior engineer reviews your work and has a 45-minute technical conversation. No whiteboard puzzles.',
  },
  {
    n: '03',
    title: 'Match',
    desc: 'We send you opportunities that fit your skills and availability. You accept or pass — always your call.',
  },
  {
    n: '04',
    title: 'Build',
    desc: 'Embed with the team, ship real work, and get paid on time. We handle the contracts and the chasing.',
  },
];

export const TALENT_STATS = [
  { icon: Users, value: '1,200+', label: 'Vetted talent' },
  { icon: Globe, value: '38', label: 'Countries' },
  { icon: Award, value: '94%', label: 'Match success' },
  { icon: TrendingUp, value: 'Top 8%', label: 'Acceptance rate' },
];

export const TALENT_PERKS_LIST = [
  'Free to apply, always',
  'No spam or low-ball bidding wars',
  'Transparent contracts & timely direct payments',
  'Access to invite-only engineering salons & workshops',
  'Global community of senior peers',
];

export const CONTACT_INFO_CARDS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@nexiquill.com',
    href: 'mailto:hello@nexiquill.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (415) 555-0142',
    href: 'tel:+14155550142',
  },
  {
    icon: MapPin,
    label: 'Studios',
    value: 'Remote-first · HQ in Lisbon',
    href: undefined,
  },
  {
    icon: Clock,
    label: 'Response time',
    value: 'Within 2 business days',
    href: undefined,
  },
];

export const FAQS = [
  {
    q: 'How quickly will you respond?',
    a: 'Within two business days. For most inquiries we reply the same day during EU/US business hours.',
  },
  {
    q: 'Do you work with early-stage startups?',
    a: 'Yes — a large share of our work is MVPs and pre-seed products. We can also help shape the scope before we start building.',
  },
  {
    q: "What's your typical engagement?",
    a: 'Most engagements run 3–9 months with a small dedicated team. We also take on shorter audits and advisory work.',
  },
  {
    q: 'Can you augment our existing team?',
    a: 'Absolutely. Through Nexiquill Talent we embed vetted engineers and designers into in-house teams for as long as you need.',
  },
];

export const PROJECT_TYPES = [
  'Full product build (0 to 1)',
  'Platform / architecture overhaul',
  'Design system & product redesign',
  'AI / ML feature integration',
  'Team augmentation (Nexiquill Talent)',
  'Advisory / technical audit',
];

export const BUDGET_RANGES = [
  '< $25k',
  '$25k - $50k',
  '$50k - $100k',
  '$100k+',
];
