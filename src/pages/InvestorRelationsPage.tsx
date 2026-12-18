import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  X,
} from 'lucide-react';
import { EsgCarbonDashboard } from '../components/EsgCarbonDashboard';
import { RouteState } from '../components/Navbar';
import {
  ESG_PILLARS,
  INVESTOR_METRICS,
  STAKEHOLDER_DOCUMENTS,
  DisclosureCategory,
  StakeholderDocument,
} from '../data/investorData';
import { CORPORATE_INFO, DIRECTORS, SUBSIDIARIES } from '../data/singoData';
import { createSubmission } from '../lib/submissionsService';

interface InvestorRelationsPageProps {
  onNavigate: (next: RouteState) => void;
}

const FILTER_TABS: { id: DisclosureCategory; label: string }[] = [
  { id: 'all', label: 'All Disclosures' },
  { id: 'financial', label: 'Financial & Statutory' },
  { id: 'esg', label: 'ESG & Clean Energy' },
  { id: 'governance', label: 'Corporate Governance' },
];

function downloadBriefDocument(doc: StakeholderDocument) {
  const content = [
    `SINGO GROUP — STAKEHOLDER & INVESTOR DISCLOSURE`,
    `Reference Code: ${doc.referenceCode}`,
    `Title: ${doc.title}`,
    `Entity: ${doc.entity}`,
    `Reporting Period: ${doc.period}`,
    `Category: ${doc.categoryLabel}`,
    ``,
    `EXECUTIVE SUMMARY`,
    doc.summary,
    ``,
    `KEY DISCLOSURES`,
    ...doc.keyPoints.map((pt, idx) => `${idx + 1}. ${pt}`),
    ``,
    `CORPORATE CONTACTS`,
    `Corporate Office: ${CORPORATE_INFO.corporateOffice.address}`,
    `Registered Office: ${CORPORATE_INFO.registeredOffice.address}`,
    `Email: ${CORPORATE_INFO.digital.email} | Phone: ${CORPORATE_INFO.digital.phone}`,
    `Website: ${CORPORATE_INFO.digital.website}`,
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${doc.referenceCode}_${doc.id}.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function InvestorRelationsPage({ onNavigate }: InvestorRelationsPageProps) {
  const [activeCategory, setActiveCategory] = useState<DisclosureCategory>('all');
  const [selectedDoc, setSelectedDoc] = useState<StakeholderDocument | null>(null);

  const [stakeholderForm, setStakeholderForm] = useState({
    name: '',
    email: '',
    institution: '',
    interest: 'Financial & Statutory Filings',
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  const filteredDocs =
    activeCategory === 'all'
      ? STAKEHOLDER_DOCUMENTS
      : STAKEHOLDER_DOCUMENTS.filter((doc) => doc.category === activeCategory);

  const handleStakeholderSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSubmitting(true);

    try {
      const refId = await createSubmission({
        submissionType: 'investor_request',
        subsidiary: 'Singo Group Investor Relations',
        contactName: stakeholderForm.name,
        contactEmail: stakeholderForm.email,
        contactPhone: '',
        organization: stakeholderForm.institution,
        subjectOrItem: stakeholderForm.interest,
        quantityOrDate: '',
        message: stakeholderForm.notes,
      });
      setSubmittedRefId(refId);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Unable to submit stakeholder request.'
      );
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Breadcrumb Strip */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home', section: 'top' })}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Group Overview</span>
          </button>

          <p className="text-xs text-slate-500">
            Assam, India · 5 Operating Subsidiaries · Stakeholder Portal
          </p>
        </div>
      </div>

      {/* 1. Institutional Hero & Quantitative Metrics */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-medium text-emerald-800">
              Shareholder, Institutional &amp; Regulatory Reporting
            </p>
            <h1
              className="font-display font-bold text-slate-900 tracking-tight leading-[1.1]"
              style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
            >
              Investor Relations &amp; ESG Disclosures
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Transparent statutory filings, project capital briefs, and Environmental, Social, and Governance (ESG) disclosures across Singo Group’s integrated operations in civil engineering, dairy &amp; food processing, poultry agribusiness, compressed bio-gas, and healthcare.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('esg-carbon-dashboard')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>ESG &amp; Carbon Offset Tracker</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('disclosures-registry')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Reports &amp; Filings
              </button>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {INVESTOR_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-slate-800">{metric.label}</p>
                <p className="text-xs text-slate-500">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Financial Reports & Statutory Disclosures Registry */}
      <section id="disclosures-registry" className="py-16 border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-emerald-800">
                Corporate Filings &amp; Project Briefs
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Financial Reports &amp; Regulatory Disclosures
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Inspect official group profiles, GOBARdhan clean-energy dossiers, ZED-Pledge compliance briefs, and governance charters.
              </p>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter disclosures by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="p-6 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-emerald-800 tabular-nums">
                      {doc.referenceCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.entity}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{doc.period}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {doc.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {doc.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedDoc(doc)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Read Disclosure</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadBriefDocument(doc)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download Brief</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive ESG Performance & Carbon Offset Dashboard */}
      <EsgCarbonDashboard />

      {/* 3. ESG Framework Disclosures */}
      <section id="esg-framework" className="py-16 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-emerald-800">
              Sustainability &amp; Stewardship
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Environmental, Social &amp; Governance (ESG) Framework
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Every Singo Group entity operates within an integrated circular economy designed for long-term resilience across Assam.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {ESG_PILLARS.map((item) => (
              <div
                key={item.pillar}
                className="bg-slate-50 rounded-xl border border-slate-200 p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs font-semibold text-emerald-800">
                    {item.index} {item.pillar}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.mandate}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-slate-200 text-sm text-slate-700">
                  {item.commitments.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-emerald-800 mt-0.5">—</span>
                      <span className="leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Subsidiary Entity & Asset Allocation Matrix */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-emerald-800">
                Corporate Structure
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Subsidiary Entity &amp; Governance Matrix
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Board Oversight: {DIRECTORS.map((d) => d.name).join(' & ')}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                  <th className="py-3.5 px-6">Subsidiary Entity</th>
                  <th className="py-3.5 px-4">Core Sector</th>
                  <th className="py-3.5 px-4">Timeline</th>
                  <th className="py-3.5 px-4">Primary Registrations</th>
                  <th className="py-3.5 px-6 text-right">Entity Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {SUBSIDIARIES.map((sub) => (
                  <tr key={sub.slug} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-6 font-display font-semibold text-slate-900">
                      {sub.name}
                    </td>
                    <td className="py-4 px-4 text-slate-600">{sub.sector}</td>
                    <td className="py-4 px-4 font-mono text-xs text-slate-700 tabular-nums">
                      {sub.established}
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-600">
                      {sub.registrations.join(' · ')}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'subsidiary', slug: sub.slug })}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 cursor-pointer whitespace-nowrap"
                      >
                        <span>View Page</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Stakeholder & Institutional Request Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium text-emerald-800">
              Investor &amp; Lender Desk
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Request Statutory &amp; Financial Dossiers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Institutional lenders, project partners, and stakeholders may request audited financial statements, bankable project reports (DPRs), or compliance certificates directly from our Corporate Governance desk.
            </p>
            <div className="pt-2 space-y-2 text-sm text-slate-600">
              <p>
                <strong className="text-slate-900">Corporate Office:</strong>{' '}
                {CORPORATE_INFO.corporateOffice.address}
              </p>
              <p>
                <strong className="text-slate-900">Registered Office:</strong>{' '}
                {CORPORATE_INFO.registeredOffice.address}
              </p>
              <p>
                <strong className="text-slate-900">Direct Desk:</strong>{' '}
                {CORPORATE_INFO.digital.email} ·{' '}
                <span className="font-mono tabular-nums">{CORPORATE_INFO.digital.phone}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-8">
              {submittedRefId ? (
                <div className="py-8 px-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    Stakeholder Request Saved
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, {stakeholderForm.name}. Your request regarding{' '}
                    <span className="font-medium text-slate-900">{stakeholderForm.interest}</span> has been stored (Ref:{' '}
                    <span className="font-mono font-semibold text-slate-900">{submittedRefId}</span>).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRefId(null);
                      setStakeholderForm({
                        name: '',
                        email: '',
                        institution: '',
                        interest: 'Financial & Statutory Filings',
                        notes: '',
                      });
                    }}
                    className="inline-flex items-center px-4 py-2 text-xs font-medium text-emerald-900 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => void handleStakeholderSubmit(e)} noValidate className="space-y-4">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Stakeholder Document Request
                  </h3>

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
                      <label htmlFor="inv-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="inv-name"
                        type="text"
                        required
                        value={stakeholderForm.name}
                        onChange={(e) =>
                          setStakeholderForm({ ...stakeholderForm, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                      />
                    </div>
                    <div>
                      <label htmlFor="inv-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Institutional Email
                      </label>
                      <input
                        id="inv-email"
                        type="email"
                        required
                        value={stakeholderForm.email}
                        onChange={(e) =>
                          setStakeholderForm({ ...stakeholderForm, email: e.target.value })
                        }
                        placeholder="name@institution.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inv-org" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Institution / Bank / Agency
                      </label>
                      <input
                        id="inv-org"
                        type="text"
                        value={stakeholderForm.institution}
                        onChange={(e) =>
                          setStakeholderForm({ ...stakeholderForm, institution: e.target.value })
                        }
                        placeholder="Organization name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                      />
                    </div>
                    <div>
                      <label htmlFor="inv-topic" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Disclosure Scope
                      </label>
                      <select
                        id="inv-topic"
                        value={stakeholderForm.interest}
                        onChange={(e) =>
                          setStakeholderForm({ ...stakeholderForm, interest: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                      >
                        <option value="Financial & Statutory Filings">Financial &amp; Statutory Filings</option>
                        <option value="3.0 TPD CBG Project DPR & GOBARdhan">3.0 TPD CBG Project DPR &amp; GOBARdhan</option>
                        <option value="ESG & ZED-Pledge Documentation">ESG &amp; ZED-Pledge Documentation</option>
                        <option value="Joint Venture / Institutional Partnership">Joint Venture / Institutional Partnership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inv-notes" className="block text-xs font-medium text-slate-700 mb-1.5">
                      Request Details
                    </label>
                    <textarea
                      id="inv-notes"
                      rows={3}
                      required
                      value={stakeholderForm.notes}
                      onChange={(e) =>
                        setStakeholderForm({ ...stakeholderForm, notes: e.target.value })
                      }
                      placeholder="Specify the subsidiary, financial period, or ESG documentation required..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                    />
                  </div>

                  <div className="pt-1 flex justify-end">
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {formSubmitting ? 'Saving Request...' : 'Submit Request'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Disclosure Preview Modal */}
      {selectedDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclosure-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-emerald-800">
                    {selectedDoc.referenceCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedDoc.entity}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{selectedDoc.period}</span>
                </div>
                <h3
                  id="disclosure-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  {selectedDoc.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                aria-label="Close disclosure preview"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedDoc.summary}
              </p>
              <div className="bg-slate-50 rounded-lg border border-slate-200 p-5 space-y-2.5">
                <p className="text-xs font-semibold text-slate-800">Key Disclosure Points</p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {selectedDoc.keyPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-emerald-800 mt-0.5">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => downloadBriefDocument(selectedDoc)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Disclosure Brief</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
