export function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Deep cosmic gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#0d1339_0%,_#070b1c_45%,_#04060f_100%)]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-faint opacity-60" />

      {/* Floating ambient orbs */}
      <div className="animate-float-slow absolute -left-32 top-10 h-[500px] w-[500px] rounded-full bg-aqua-500/10 blur-[120px]" />
      <div className="animate-float-med absolute -right-32 top-1/3 h-[600px] w-[600px] rounded-full bg-electric-500/10 blur-[140px]" />
      <div className="animate-float absolute bottom-20 left-1/4 h-[450px] w-[450px] rounded-full bg-navy-600/20 blur-[130px]" />
    </div>
  );
}
