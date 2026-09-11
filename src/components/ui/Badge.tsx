import React from 'react';

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-aqua-400 backdrop-blur-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-aqua-400 animate-pulse-glow" />
      {children}
    </span>
  );
}
