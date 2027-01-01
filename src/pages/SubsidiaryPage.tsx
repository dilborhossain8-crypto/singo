import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { RouteState } from '../components/Navbar';
import {
  DairyPoultryCatalogAndOrder,
  EngineeringGalleryAndBrief,
  HealthcarePatientPortal,
} from '../components/SubsidiaryModules';
import { CORPORATE_INFO, SUBSIDIARIES, Subsidiary } from '../data/singoData';

interface SubsidiaryPageProps {
  slug: string;
  onNavigate: (next: RouteState) => void;
}

export function SubsidiaryPage({ slug, onNavigate }: SubsidiaryPageProps) {
  const subsidiary: Subsidiary =
    SUBSIDIARIES.find((s) => s.slug === slug) ?? SUBSIDIARIES[0];

  const currentIndex = SUBSIDIARIES.findIndex((s) => s.slug === subsidiary.slug);
  const otherSubsidiaries = SUBSIDIARIES.filter((s) => s.slug !== subsidiary.slug);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Top Breadcrumb & Subsidiary Switcher */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home', section: 'companies' })}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Group Companies</span>
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {SUBSIDIARIES.map((item) => {
              const active = item.slug === subsidiary.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate({ page: 'subsidiary', slug: item.slug })}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subsidiary Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-emerald-800">{subsidiary.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{subsidiary.established}</span>
                  <span aria-hidden="true">·</span>
                  <span>{subsidiary.location}</span>
                </div>

                <h1
                  className="font-display font-bold text-slate-900 tracking-tight leading-[1.12]"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', textWrap: 'balance' }}
                >
                  {subsidiary.name}
                </h1>

                <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
                  {subsidiary.tagline}
                </p>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {subsidiary.fullOverview}
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home', section: 'contact' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Inquire with {subsidiary.shortName}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                {subsidiary.slug === 'singo-engineering' && (
                  <a
                    href={CORPORATE_INFO.digital.engineeringErpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Singo Engineering ERP Login</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {subsidiary.slug === 'singo-food' && (
                  <a
                    href={CORPORATE_INFO.digital.foodErpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Singo Food ERP Login</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                <span className="text-xs text-slate-500">
                  Director Oversight: <strong className="text-slate-800">{subsidiary.leadDirector}</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full aspect-4/3 lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={subsidiary.image}
                  alt={subsidiary.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={subsidiary.name}
                />
              </div>
            </div>
          </div>

          {/* 4-Column Operational Metrics Strip */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {subsidiary.metrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <p className="font-mono text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums">
                  {m.value}
                </p>
                <p className="text-sm font-medium text-slate-800">{m.label}</p>
                <p className="text-xs text-slate-500">{m.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subsidiary Vision & Mission */}
      <section className="py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-medium text-emerald-800 mb-1.5">
              Entity Mandate
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Vision &amp; Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-3">
              <p className="font-mono text-xs font-medium text-emerald-800">01. Entity Vision</p>
              <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
                {subsidiary.vision}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-3">
              <p className="font-mono text-xs font-medium text-emerald-800">02. Entity Mission</p>
              <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
                {subsidiary.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Goals */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-emerald-800 mb-1.5">
              Strategic Roadmap
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Core Goals &amp; Execution Priorities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subsidiary.goals.map((goal) => (
              <div
                key={goal.number}
                className="bg-slate-50 rounded-xl border border-slate-200 p-7 space-y-2.5"
              >
                <span className="font-mono text-sm font-semibold text-emerald-800 tabular-nums">
                  {goal.number}
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {goal.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {goal.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Scope, Compliance & Group Synergy */}
      <section className="py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-8 space-y-5">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Operational Capabilities &amp; Highlights
            </h2>
            <ul className="space-y-3">
              {subsidiary.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white rounded-xl p-7 space-y-3">
              <p className="text-xs font-medium text-emerald-400">
                Intra-Group Value Chain Synergy
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                {subsidiary.synergyNote}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-7 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Registrations &amp; Governance Frameworks
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {subsidiary.registrations.map((reg) => (
                  <li key={reg} className="flex items-center gap-2">
                    <span className="font-mono text-xs text-emerald-800">—</span>
                    <span>{reg}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 text-xs text-slate-500 border-t border-slate-100">
                Registered Corporate Contact: {CORPORATE_INFO.digital.email} · {CORPORATE_INFO.digital.phone}
              </p>
            </div>
          </div>
        </div>
      </section>

      {subsidiary.slug === 'singo-engineering' && <EngineeringGalleryAndBrief />}
      {(subsidiary.slug === 'singo-food' || subsidiary.slug === 'singo-agro') && (
        <DairyPoultryCatalogAndOrder activeSlug={subsidiary.slug} />
      )}
      {subsidiary.slug === 'singo-healthcare' && <HealthcarePatientPortal />}

      {/* Explore Other Singo Group Companies */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Other Singo Group Subsidiaries
            </h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              Entity {currentIndex + 1} of {SUBSIDIARIES.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherSubsidiaries.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onNavigate({ page: 'subsidiary', slug: other.slug })}
                className="text-left bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 p-5 flex flex-col justify-between space-y-4 transition-colors cursor-pointer"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-emerald-800">{other.sector}</p>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {other.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <span>View Entity Page</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
