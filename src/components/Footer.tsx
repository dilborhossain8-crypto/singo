import { CORPORATE_INFO, SUBSIDIARIES } from '../data/singoData';
import { RouteState } from './Navbar';
import { SingoLogo } from './SingoLogo';

interface FooterProps {
  onNavigate: (next: RouteState) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SingoLogo variant="seal" className="w-10 h-10 shrink-0" />
              <div>
                <p className="font-display text-base font-bold text-white tracking-tight">
                  {CORPORATE_INFO.groupName}
                </p>
                <p className="text-xs text-slate-400">Assam, India</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Multi-sector enterprise grounded in disciplined engineering execution, sustainable agribusiness, clean bio-gas energy, and regional healthcare.
            </p>
            <div className="pt-1 text-xs text-slate-400 space-y-1">
              <p>
                Web: <span className="text-slate-200">{CORPORATE_INFO.digital.website}</span>
              </p>
              <p>
                Webmail:{' '}
                <a
                  href={CORPORATE_INFO.digital.webmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
                >
                  {CORPORATE_INFO.digital.webmail}
                </a>
              </p>
            </div>
          </div>

          {/* Group Companies */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Group Companies
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SUBSIDIARIES.map((sub) => (
                <li key={sub.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'subsidiary', slug: sub.slug })}
                    className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {sub.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate & Registered Offices */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Offices
            </h3>
            <div className="space-y-4 text-sm text-slate-400">
              <div>
                <p className="text-xs font-medium text-slate-200 mb-1">
                  {CORPORATE_INFO.corporateOffice.label}
                </p>
                <p className="leading-relaxed">{CORPORATE_INFO.corporateOffice.address}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-200 mb-1">
                  {CORPORATE_INFO.registeredOffice.label}
                </p>
                <p className="leading-relaxed">{CORPORATE_INFO.registeredOffice.address}</p>
              </div>
            </div>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <p>
                Email:{' '}
                <a
                  href={`mailto:${CORPORATE_INFO.digital.email}`}
                  className="text-slate-200 hover:text-emerald-400 transition-colors"
                >
                  {CORPORATE_INFO.digital.email}
                </a>
              </p>
              <p>
                Phone:{' '}
                <a
                  href="tel:+918638279804"
                  className="font-mono text-slate-200 hover:text-emerald-400 transition-colors tabular-nums"
                >
                  {CORPORATE_INFO.digital.phone}
                </a>
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={CORPORATE_INFO.digital.webmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-900 hover:border-slate-600 transition-colors whitespace-nowrap"
                >
                  Webmail Login
                </a>
                <a
                  href={CORPORATE_INFO.digital.engineeringErpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 text-xs font-medium rounded-lg border border-emerald-800 text-emerald-300 hover:bg-emerald-950 hover:border-emerald-700 transition-colors whitespace-nowrap"
                >
                  Singo Engineering ERP Login
                </a>
                <a
                  href={CORPORATE_INFO.digital.foodErpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 text-xs font-medium rounded-lg border border-emerald-800 text-emerald-300 hover:bg-emerald-950 hover:border-emerald-700 transition-colors whitespace-nowrap"
                >
                  Singo Food ERP Login
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'admin' })}
                  className="inline-flex items-center px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-900 hover:border-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Admin Inbox
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Singo Group. All rights reserved.</p>
          <p>Headquartered in Guwahati &amp; Kokrajhar, Assam, India</p>
        </div>
      </div>
    </footer>
  );
}
