import { Feather } from 'lucide-react';
import { useNavigation, Page } from '../../context/NavigationContext';
import { FOOTER_SECTIONS, SOCIAL_LINKS } from '../../data/content';

export function Footer() {
  const { navigate } = useNavigation();

  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-400 to-electric-500 text-navy-950">
                <Feather className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-bold text-white">
                Nexi<span className="text-gradient">quill</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              We engineer software that feels effortless — products, platforms, and teams built for what comes next.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Sections */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-300">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.page ? (
                      <button
                        onClick={() => navigate(link.page as Page)}
                        className="text-slate-400 transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <span className="cursor-pointer text-slate-400 transition-colors duration-200 hover:text-white">
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Nexiquill Labs. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Crafted with precision in the dark mode era.
          </p>
        </div>
      </div>
    </footer>
  );
}
