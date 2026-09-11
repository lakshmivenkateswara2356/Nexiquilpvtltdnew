import { useState, useEffect } from 'react';
import { Feather, Menu, X, ArrowRight } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { NAV_ITEMS, NavItem } from '../../data/content';

export function Navbar() {
  const { page, navigate } = useNavigation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: NavItem['id']) => {
    navigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/5 bg-navy-950/80 py-3.5 shadow-2xl backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 text-left"
          aria-label="Nexiquill Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-400 to-electric-500 text-navy-950 shadow-lg shadow-aqua-500/20 transition-transform duration-300 group-hover:scale-105">
            <Feather className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
            Nexi<span className="text-gradient">quill</span>
          </span>
        </button>

        {/* Desktop Nav Items */}
        <nav className="glass hidden items-center gap-1 rounded-full border border-white/10 px-4 py-1.5 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]" />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-glow group hidden items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white sm:inline-flex"
          >
            Start a project
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="glass flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 hover:text-white md:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-white/10 bg-navy-950/95 px-6 py-6 shadow-2xl backdrop-blur-2xl md:hidden animate-fade-in">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-aqua-400'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-aqua-400" />}
                </button>
              );
            })}
          </nav>
          <div className="mt-6 pt-4 border-t border-white/10">
            <button
              onClick={() => handleNavClick('contact')}
              className="btn-glow flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
