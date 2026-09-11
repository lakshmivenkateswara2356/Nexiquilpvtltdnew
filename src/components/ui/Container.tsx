import React from 'react';

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative mx-auto max-w-7xl px-4 sm:px-6 ${className}`}>
      {children}
    </section>
  );
}
