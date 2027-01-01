import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { RouteState } from '../components/Navbar';
import {
  CORPORATE_INFO,
  DIRECTORS,
  MILESTONES,
  SUBSIDIARIES,
} from '../data/singoData';
import { createSubmission } from '../lib/submissionsService';

interface HomePageProps {
  onNavigate: (next: RouteState) => void;
}

const GROUP_PROOF_METRICS = [
  { value: '2008', label: 'Civil Infrastructure Origins', context: 'Assam field heritage' },
  { value: '5 Entities', label: 'Integrated Group Companies', context: 'EPC, Dairy, Agro, CBG, Health' },
  { value: '200 Cows', label: 'Holstein Friesian Dairy Farm', context: 'Singo Food Industries' },
  { value: '3.0 TPD', label: 'Greenfield CBG & FOM Plant', context: '5-acre Naisapur campus' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    subsidiary: 'General Group Inquiry',
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSubmitting(true);

    try {
      const refId = await createSubmission({
        submissionType: 'corporate_inquiry',
        subsidiary: formState.subsidiary,
        contactName: formState.name,
        contactEmail: formState.email,
        contactPhone: formState.phone,
        organization: formState.organization,
        subjectOrItem: `Corporate Inquiry · ${formState.subsidiary}`,
        quantityOrDate: '',
        message: formState.message,
      });
      setSubmittedRefId(refId);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Unable to save inquiry. Please try again.'
      );
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div id="top">
      {/* 1. Hero Section + 4-Column Proof Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Proposition */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-xs font-medium text-emerald-800 tracking-wide">
                  Headquartered in Guwahati &amp; Kokrajhar, Assam · Est. 2008
                </p>
                <h1
                  className="font-display font-bold text-slate-900 tracking-tight leading-[1.1] max-w-xl"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
                >
                  Engineering Resilience Across Northeast India
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {CORPORATE_INFO.overview}
                </p>
              </div>

              <div className="pt-8 space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'home', section: 'companies' })}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Group Companies</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'home', section: 'contact' })}
                    className="inline-flex items-center px-5 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    Contact Corporate Office
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'subsidiary', slug: 'singo-food' })}
                    className="hover:text-emerald-800 underline underline-offset-2 cursor-pointer"
                  >
                    Dairy &amp; Poultry Bulk Catalog
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'subsidiary', slug: 'singo-healthcare' })}
                    className="hover:text-emerald-800 underline underline-offset-2 cursor-pointer"
                  >
                    Patient Diagnostic Appointments
                  </button>
                </div>
              </div>
            </div>

            {/* Right Dominant Architectural Visual */}
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-16/10 lg:aspect-auto lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                <ResilientImage
                  src={CORPORATE_INFO.heroImage}
                  alt="Modern civil engineering bridge infrastructure and green energy campus amidst Assam hills"
                  className="w-full h-full object-cover"
                  fallbackTitle="Singo Group Infrastructure"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-xs text-slate-300 mb-1">
                    Multi-Sector Enterprise · Assam, India
                  </p>
                  <p className="font-display text-base sm:text-lg font-semibold tracking-tight">
                    Civil EPC · Dairy Processing · Poultry Agribusiness · CBG Bio-Energy · Healthcare
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Quantitative Proof Strip */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {GROUP_PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums tracking-tight">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-slate-800">{metric.label}</p>
                <p className="text-xs text-slate-500">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-emerald-800 mb-2">
                Corporate Mandate
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Vision &amp; Mission
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-3">
              <p className="font-mono text-xs font-medium text-emerald-800">01. Our Vision</p>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Long-Term Economic Self-Reliance
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                {CORPORATE_INFO.vision}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-3">
              <p className="font-mono text-xs font-medium text-emerald-800">02. Our Mission</p>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Disciplined Execution &amp; Value-Chain Partnerships
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                {CORPORATE_INFO.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Group Companies & Business Verticals */}
      <section id="companies" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-emerald-800">
                Operating Entities
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Group Companies &amp; Business Verticals
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Select any subsidiary below to open its dedicated profile page with full sector vision, strategic goals, and operational capabilities.
              </p>
            </div>
            <p className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
              5 Registered Private Limited Entities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {SUBSIDIARIES.map((sub, idx) => {
              const isMarquee = idx < 2;
              return (
                <article
                  key={sub.slug}
                  className={`group bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-slate-300 ${
                    isMarquee ? 'lg:col-span-3' : 'lg:col-span-2'
                  }`}
                >
                  <div>
                    <div className="aspect-4/3 w-full overflow-hidden bg-slate-200 border-b border-slate-200">
                      <ResilientImage
                        src={sub.image}
                        alt={sub.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        fallbackTitle={sub.shortName}
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-emerald-800">{sub.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span>{sub.established}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                        {sub.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {sub.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3 border-t border-slate-200/70 mt-2">
                    {sub.slug === 'singo-engineering' ? (
                      <a
                        href={CORPORATE_INFO.digital.engineeringErpUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-slate-700 hover:text-emerald-800 underline underline-offset-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        Singo Engineering ERP Login
                      </a>
                    ) : sub.slug === 'singo-food' ? (
                      <a
                        href={CORPORATE_INFO.digital.foodErpUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-slate-700 hover:text-emerald-800 underline underline-offset-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        Singo Food ERP Login
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500 truncate max-w-[160px]">
                        {sub.location}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'subsidiary', slug: sub.slug })}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Vision &amp; Details</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Flagship Initiative Spotlight + Chronological Milestones */}
      <section id="milestones" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Flagship Initiative */}
          <div className="bg-slate-900 rounded-xl overflow-hidden text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-medium text-emerald-400">
                  Flagship Clean Energy Initiative · 2026–Present
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
                  style={{ textWrap: 'balance' }}
                >
                  3.0 TPD Greenfield CBG &amp; FOM/LFOM Project at Naisapur, Srirampur
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  Advancing a 5-acre Compressed Bio-Gas and Fermented Organic Manure (FOM/LFOM) facility under Singo Renewal Energy Pvt. Ltd., utilizing captive dairy farm feedstock and registered under Startup India, Udyam MSME, GST, Assam CBG Policy 2026, and the national GOBARdhan portal.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-slate-800">
                <div>
                  <p className="font-mono text-xl font-semibold text-white tabular-nums">3.0 TPD</p>
                  <p className="text-xs text-slate-400 mt-1">CBG Output Capacity</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-white tabular-nums">5 Acres</p>
                  <p className="text-xs text-slate-400 mt-1">Naisapur Site</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-white tabular-nums">FOM/LFOM</p>
                  <p className="text-xs text-slate-400 mt-1">Organic Manure</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-white tabular-nums">2026</p>
                  <p className="text-xs text-slate-400 mt-1">GOBARdhan Scheme</p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'subsidiary', slug: 'singo-renewable-energy' })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Read Renewable Energy Plan</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 min-h-[260px]">
              <ResilientImage
                src="/src/assets/images/singo_renewable_cbg_1797522975029.jpg"
                alt="3.0 TPD Greenfield Compressed Bio-Gas plant anaerobic digester domes in Assam"
                className="w-full h-full object-cover"
                fallbackTitle="Naisapur CBG Project"
              />
            </div>
          </div>

          {/* Key Milestones Timeline */}
          <div>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium text-emerald-800 mb-2">
                Growth Trajectory
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Key Milestones &amp; Corporate Evolution
              </h2>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200">
              {MILESTONES.map((item) => (
                <div
                  key={item.year}
                  className="p-6 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-2">
                    <span className="font-mono text-sm font-semibold text-emerald-800 tabular-nums">
                      {item.year}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{item.entity}</p>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Leadership & Governance */}
      <section id="leadership" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-medium text-emerald-800">
              Board of Directors
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Leadership &amp; Governance
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Steered by engineering and governance leadership committed to regulatory integrity and long-term regional value creation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DIRECTORS.map((director) => (
              <div
                key={director.name}
                className="bg-slate-50 rounded-xl border border-slate-200 p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-slate-200 bg-slate-200 shrink-0">
                      <ResilientImage
                        src={director.portrait}
                        alt={director.portraitAlt}
                        className="w-full h-full object-cover object-top"
                        fallbackTitle={director.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-slate-900">
                          {director.name}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0">
                          {director.activeSince}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-emerald-800 mt-0.5">
                        {director.role} · {director.qualification}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {director.bio}
                  </p>
                </div>

                <div className="pt-2 space-y-2">
                  <p className="text-xs font-medium text-slate-500">Core Portfolios</p>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {director.focusAreas.map((area) => (
                      <li key={area} className="flex items-baseline gap-2">
                        <span className="text-emerald-700 font-mono text-xs">—</span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Offices & Corporate Inquiry Form */}
      <section id="contact" className="py-16 sm:py-20 bg-slate-50 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Office Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <p className="text-xs font-medium text-emerald-800">
                  Offices &amp; Channels
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Connect with Singo Group
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Reach our corporate headquarters in Guwahati or our registered office in Kokrajhar for EPC tenders, agribusiness partnerships, CBG feedstock coordination, or healthcare inquiries.
                </p>
              </div>

              <div className="space-y-5">
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      {CORPORATE_INFO.corporateOffice.label}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {CORPORATE_INFO.corporateOffice.address}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      {CORPORATE_INFO.registeredOffice.label}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {CORPORATE_INFO.registeredOffice.address}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${CORPORATE_INFO.digital.email}`}
                      className="text-slate-800 font-medium hover:text-emerald-800 transition-colors"
                    >
                      {CORPORATE_INFO.digital.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                    <a
                      href="tel:+918638279804"
                      className="font-mono text-slate-800 font-medium hover:text-emerald-800 transition-colors tabular-nums"
                    >
                      {CORPORATE_INFO.digital.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
                  Send a Corporate Inquiry
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Messages are routed directly to the relevant Singo Group subsidiary desk.
                </p>

                {submittedRefId ? (
                  <div className="py-10 px-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" aria-hidden="true" />
                    <h4 className="font-display text-lg font-semibold text-slate-900">
                      Inquiry Saved for {formState.subsidiary}
                    </h4>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, {formState.name}. Your inquiry has been stored in our admin inbox (Ref:{' '}
                      <span className="font-mono font-semibold text-slate-900">{submittedRefId}</span>).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRefId(null);
                        setFormState({
                          name: '',
                          email: '',
                          phone: '',
                          organization: '',
                          subsidiary: 'General Group Inquiry',
                          message: '',
                        });
                      }}
                      className="mt-2 inline-flex items-center px-4 py-2 text-xs font-medium text-emerald-900 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => void handleInquirySubmit(e)} noValidate className="space-y-4">
                    {formError && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                        />
                      </div>

                      <div>
                        <label htmlFor="inq-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="inq-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="inq-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Phone (Optional)
                        </label>
                        <input
                          id="inq-phone"
                          type="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                        />
                      </div>

                      <div>
                        <label htmlFor="inq-org" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Organization
                        </label>
                        <input
                          id="inq-org"
                          type="text"
                          value={formState.organization}
                          onChange={(e) =>
                            setFormState({ ...formState, organization: e.target.value })
                          }
                          placeholder="Company or institution"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                        />
                      </div>

                      <div>
                        <label htmlFor="inq-sub" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Subsidiary / Sector
                        </label>
                        <select
                          id="inq-sub"
                          value={formState.subsidiary}
                          onChange={(e) =>
                            setFormState({ ...formState, subsidiary: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                        >
                          <option value="General Group Inquiry">General Group Inquiry</option>
                          {SUBSIDIARIES.map((s) => (
                            <option key={s.slug} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inq-msg" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Inquiry Details
                      </label>
                      <textarea
                        id="inq-msg"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Describe your project, partnership proposal, or inquiry..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                      />
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        Direct desk: {CORPORATE_INFO.digital.phone}
                      </p>
                      <button
                        type="submit"
                        disabled={formSubmitting}
                        className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {formSubmitting ? 'Saving Inquiry...' : 'Submit Inquiry'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
