import React from 'react';
import { Badge } from './Badge';
import { useInView } from './Reveal';

interface SectionHeaderProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  center?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = false,
  className = '',
}: SectionHeaderProps) {
  const { ref, shown } = useInView();

  return (
    <div
      ref={ref}
      className={`${
        center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'
      } ${shown ? 'animate-fade-up' : 'opacity-0'} ${className}`}
    >
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
