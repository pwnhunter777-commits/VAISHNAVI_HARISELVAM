import { ArrowUp } from 'lucide-react';
import { FOOTER_LINKS, PROFILE } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] dark:bg-[#070C17] text-slate-300 border-t border-transparent dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-800">
          <div>
            <p className="font-display text-lg font-bold text-white tracking-tight">
              {PROFILE.name}
            </p>
            <p className="text-sm text-slate-400 mt-1">B.Pharm Graduate</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            Back to top
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p className="tabular-nums">© 2026 {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
