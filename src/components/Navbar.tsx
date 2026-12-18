import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CORPORATE_INFO } from '../data/singoData';
import { SingoLogo } from './SingoLogo';

export type RouteState =
  | { page: 'home'; section?: string }
  | { page: 'subsidiary'; slug: string }
  | { page: 'investors' }
  | { page: 'webmail' }
  | { page: 'food-erp' }
  | { page: 'admin' };

interface NavbarProps {
  route: RouteState;
  onNavigate: (next: RouteState) => void;
}

const NAV_ITEMS: { label: string; target: RouteState }[] = [
  { label: 'Overview', target: { page: 'home', section: 'top' } },
  { label: 'Companies', target: { page: 'home', section: 'companies' } },
  { label: 'Investors', target: { page: 'investors' } },
  { label: 'Leadership', target: { page: 'home', section: 'leadership' } },
  { label: 'Contact', target: { page: 'home', section: 'contact' } },
];

export function Navbar({ route, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (target: RouteState) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Emblem */}
        <button
          type="button"
          onClick={() => handleNavClick({ page: 'home', section: 'top' })}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-md"
        >
          <SingoLogo variant="mark" className="w-8 h-8 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Singo Group
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.target.page === 'investors' && route.page === 'investors') ||
              (item.target.page === 'home' &&
                item.target.section === 'companies' &&
                route.page === 'subsidiary') ||
              (item.target.page === 'home' &&
                route.page === 'home' &&
                route.section === item.target.section);

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  isActive
                    ? 'text-slate-900 border-emerald-700'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Webmail Portal) + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={CORPORATE_INFO.digital.webmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-700 text-[#ffffff] ${
              route.page === 'webmail'
                ? 'bg-emerald-800'
                : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            Webmail Portal
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.target)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
