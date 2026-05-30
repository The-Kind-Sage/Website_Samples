import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import type { PortfolioSection } from '../constants/portfolio';
import type { ThemeModeClasses } from '../hooks/useThemeMode';

type Props = {
  sections: PortfolioSection[];
  onNavigate: (index: number) => void;
  accentGradient: string;
  brand: string;
  email?: string;
  tc: ThemeModeClasses;
};

const SiteFooter = ({ sections, onNavigate, accentGradient, brand, email, tc }: Props) => (
  <footer className={`py-10 sm:py-14 px-4 sm:px-12 border-t relative z-10 mb-[calc(4rem+env(safe-area-inset-bottom))] lg:mb-0 ${tc.border}`}>
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onNavigate(i)}
            className={`text-left text-[10px] sm:text-xs font-mono uppercase tracking-widest transition-colors touch-manipulation ${tc.textSubtle} ${tc.linkHover}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className={`flex flex-col sm:flex-row justify-between items-center gap-6 pt-6 border-t ${tc.border}`}>
        <button type="button" onClick={() => onNavigate(0)} className="flex items-center gap-3 touch-manipulation">
          <div
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accentGradient} flex items-center justify-center font-bold text-sm text-white`}
          >
            RC
          </div>
          <span className={`font-futuristic font-bold tracking-widest text-xs sm:text-sm uppercase ${tc.text}`}>
            {brand}
          </span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {email && (
            <a href={`mailto:${email}`} className={`text-xs font-mono transition-colors ${tc.textMuted} hover:opacity-100`}>
              {email}
            </a>
          )}
          <Link to="/admin" className={`text-xs font-mono transition-colors ${tc.textFaint} hover:text-indigo-500`}>
            Admin
          </Link>
          <button
            type="button"
            onClick={() => onNavigate(0)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-mono touch-manipulation ${tc.hoverSurface}`}
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
            Top
          </button>
        </div>
      </div>

      <p className={`text-center text-[9px] font-mono tracking-widest ${tc.textFaint}`}>
        © {new Date().getFullYear()} • {brand} • IT STUDENT PORTFOLIO
      </p>
    </div>
  </footer>
);

export default SiteFooter;
