import { FormEvent, useState } from 'react';
import { CheckCircle2, Download, ShoppingBag, Stethoscope } from 'lucide-react';
import {
  CORPORATE_INFO,
  DAIRY_POULTRY_CATALOG,
  EPC_GALLERY,
  HEALTHCARE_SERVICES,
} from '../data/singoData';
import { createSubmission } from '../lib/submissionsService';
import { ResilientImage } from './ResilientImage';

export function EngineeringGalleryAndBrief() {
  const handleDownloadBrief = () => {
    const content = [
      'SINGO ENGINEERING INDIA PVT. LTD. — EPC TENDER & CAPABILITY BRIEF',
      'Parent Group: Singo Group (www.singo.co.in)',
      'Corporate Office: ' + CORPORATE_INFO.corporateOffice.address,
      'Registered Office: ' + CORPORATE_INFO.registeredOffice.address,
      'Direct Contact: ' + CORPORATE_INFO.digital.email + ' | ' + CORPORATE_INFO.digital.phone,
      '',
      '01. CORPORATE LINEAGE & LEADERSHIP',
      '- Civil construction & infrastructure operations active in Assam since 2008.',
      '- Formalized as Singo Engineering India Pvt. Ltd. in 2018.',
      '- Engineering Execution Lead: Dilbor Hossain (Director, B.Tech Civil Engineering, active since 2014).',
      '',
      '02. CORE EPC CAPABILITIES',
      '- Multi-span concrete bridges, road corridors, and monsoon-resilient drainage works.',
      '- Turnkey RCC institutional buildings, diagnostic clinics, and commercial campuses.',
      '- Industrial civil foundations for greenfield CBG digesters (5-acre Naisapur campus) and modern dairy/poultry facilities.',
      '',
      '03. QUALITY & STATUTORY COMPLIANCE',
      '- Registered Private Limited entity under MCA, GST, and Udyam MSME.',
      '- Standardized concrete cube testing, material QA/QC, and site safety supervision.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Singo_Engineering_EPC_Capability_Brief.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-emerald-800">
              Executed Works &amp; Tender Readiness
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Engineering Project Gallery &amp; Capability Brief
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Civil engineering, structural RCC builds, and industrial site execution engineered for Northeast India’s terrain and monsoon standards.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadBrief}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Tender Capability Brief</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EPC_GALLERY.map((proj) => (
            <article
              key={proj.id}
              className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col"
            >
              <div className="aspect-4/3 w-full overflow-hidden border-b border-slate-200 bg-slate-200">
                <ResilientImage
                  src={proj.image}
                  alt={proj.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={proj.title}
                />
              </div>
              <div className="p-6 space-y-2.5 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-emerald-800">{proj.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{proj.location}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {proj.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{proj.scope}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DairyPoultryCatalogAndOrder({
  activeSlug,
}: {
  activeSlug: 'singo-food' | 'singo-agro';
}) {
  const [filterScope, setFilterScope] = useState<'all' | 'singo-food' | 'singo-agro'>(
    activeSlug
  );
  const defaultProduct =
    DAIRY_POULTRY_CATALOG.find((p) => p.subsidiarySlug === activeSlug)?.name ??
    DAIRY_POULTRY_CATALOG[0].name;

  const [orderForm, setOrderForm] = useState({
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    organization: '',
    subjectOrItem: defaultProduct,
    quantityOrDate: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [refId, setRefId] = useState<string | null>(null);

  const visibleProducts =
    filterScope === 'all'
      ? DAIRY_POULTRY_CATALOG
      : DAIRY_POULTRY_CATALOG.filter((item) => item.subsidiarySlug === filterScope);

  const handleSelectSku = (productName: string) => {
    setOrderForm((prev) => ({ ...prev, subjectOrItem: productName }));
    document.getElementById('bulk-order-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitOrder = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!orderForm.contactPhone.trim()) {
      setErrorMsg('Please enter a phone number so our dispatch desk can confirm delivery.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await createSubmission({
        submissionType: 'dairy_poultry_order',
        subsidiary:
          activeSlug === 'singo-food'
            ? 'Singo Food Industries Pvt. Ltd.'
            : 'Singo Agro Industries Pvt. Ltd.',
        contactName: orderForm.contactName,
        contactEmail: orderForm.contactEmail,
        contactPhone: orderForm.contactPhone,
        organization: orderForm.organization,
        subjectOrItem: orderForm.subjectOrItem,
        quantityOrDate: orderForm.quantityOrDate,
        message:
          orderForm.message.trim() ||
          `Bulk supply inquiry for ${orderForm.subjectOrItem} (${orderForm.quantityOrDate || 'Standard MOQ'}).`,
      });
      setRefId(id);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit bulk order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="b2b-catalog"
      className="py-14 sm:py-16 bg-white border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Catalog Header + Showcase Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-medium text-emerald-800">
                Direct Farm-to-Buyer Supply · ZED-Pledge Aligned
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Dairy &amp; Poultry B2B Product Catalog
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Serving regional retailers, sweet &amp; food businesses, hotels, and institutional buyers across Assam with fresh Holstein Friesian dairy products and commercial layer eggs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start">
              {(
                [
                  ['all', 'All Dairy & Poultry'],
                  ['singo-food', 'Dairy Products'],
                  ['singo-agro', 'Poultry Layer Eggs'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterScope(key)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    filterScope === key
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="w-full aspect-4/3 lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/dairy_products_catalog_1797582246773.jpg"
                alt="Fresh pasteurized milk bottles, stainless steel milk cans, paneer blocks, and natural curd"
                className="w-full h-full object-cover"
                fallbackTitle="Singo Dairy Catalog"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-slate-50 rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-emerald-800">{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.supplyFrequency}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-slate-500">Packaging</p>
                    <p className="font-medium text-slate-800 mt-0.5">{product.packFormat}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Minimum Order</p>
                    <p className="font-mono font-semibold text-slate-900 mt-0.5">
                      {product.moq}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectSku(product.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Request Bulk Order</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bulk Order Form */}
        <div
          id="bulk-order-form"
          className="bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-8 scroll-mt-20"
        >
          <div className="max-w-3xl space-y-2 mb-6">
            <p className="text-xs font-medium text-emerald-800">
              Wholesale &amp; Local Buyer Dispatch
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Submit a Dairy or Poultry Bulk Order Inquiry
            </h3>
            <p className="text-sm text-slate-600">
              Requests are logged directly to the Singo Food &amp; Agro dispatch inbox for same-day route confirmation.
            </p>
          </div>

          {refId ? (
            <div className="py-8 px-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" aria-hidden="true" />
              <h4 className="font-display text-lg font-semibold text-slate-900">
                Bulk Order Inquiry Saved
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Reference ID: <span className="font-mono font-semibold text-slate-900">{refId}</span>. Our dispatch team will contact you at{' '}
                <span className="font-mono text-slate-800">{orderForm.contactPhone}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRefId(null);
                  setOrderForm((prev) => ({
                    ...prev,
                    contactName: '',
                    contactPhone: '',
                    contactEmail: '',
                    organization: '',
                    quantityOrDate: '',
                    message: '',
                  }));
                }}
                className="px-4 py-2 text-xs font-medium text-emerald-900 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 cursor-pointer"
              >
                Place Another Order Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmitOrder(e)} noValidate className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="bo-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Buyer / Contact Name
                  </label>
                  <input
                    id="bo-name"
                    type="text"
                    required
                    value={orderForm.contactName}
                    onChange={(e) => setOrderForm({ ...orderForm, contactName: e.target.value })}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="bo-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="bo-phone"
                    type="tel"
                    required
                    value={orderForm.contactPhone}
                    onChange={(e) => setOrderForm({ ...orderForm, contactPhone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="bo-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="bo-email"
                    type="email"
                    required
                    value={orderForm.contactEmail}
                    onChange={(e) => setOrderForm({ ...orderForm, contactEmail: e.target.value })}
                    placeholder="buyer@business.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="bo-org" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Shop / Hotel / Institution
                  </label>
                  <input
                    id="bo-org"
                    type="text"
                    value={orderForm.organization}
                    onChange={(e) => setOrderForm({ ...orderForm, organization: e.target.value })}
                    placeholder="Business or delivery town"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="bo-item" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Product Selection
                  </label>
                  <select
                    id="bo-item"
                    value={orderForm.subjectOrItem}
                    onChange={(e) => setOrderForm({ ...orderForm, subjectOrItem: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  >
                    {DAIRY_POULTRY_CATALOG.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="bo-qty" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Estimated Quantity / Schedule
                  </label>
                  <input
                    id="bo-qty"
                    type="text"
                    value={orderForm.quantityOrDate}
                    onChange={(e) => setOrderForm({ ...orderForm, quantityOrDate: e.target.value })}
                    placeholder="e.g. 100L daily or 20 cartons/week"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bo-notes" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Delivery Location &amp; Notes
                </label>
                <textarea
                  id="bo-notes"
                  rows={3}
                  value={orderForm.message}
                  onChange={(e) => setOrderForm({ ...orderForm, message: e.target.value })}
                  placeholder="Share your delivery location in Assam, preferred morning/evening slot, or custom packaging needs..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submitting ? 'Saving Order Inquiry...' : 'Submit Bulk Order Inquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function HealthcarePatientPortal() {
  const [patientForm, setPatientForm] = useState({
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    organization: '',
    subjectOrItem: HEALTHCARE_SERVICES[0].title,
    quantityOrDate: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [refId, setRefId] = useState<string | null>(null);

  const handleSelectService = (title: string) => {
    setPatientForm((prev) => ({ ...prev, subjectOrItem: title }));
    document.getElementById('patient-booking-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitBooking = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!patientForm.contactPhone.trim()) {
      setErrorMsg('Please enter a contact phone number for appointment confirmation.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await createSubmission({
        submissionType: 'healthcare_appointment',
        subsidiary: 'Singo Healthcare Pvt. Ltd.',
        contactName: patientForm.contactName,
        contactEmail: patientForm.contactEmail,
        contactPhone: patientForm.contactPhone,
        organization: patientForm.organization || 'Patient Direct',
        subjectOrItem: patientForm.subjectOrItem,
        quantityOrDate: patientForm.quantityOrDate,
        message:
          patientForm.message.trim() ||
          `Patient booking request for ${patientForm.subjectOrItem} (${patientForm.quantityOrDate || 'Next available slot'}).`,
      });
      setRefId(id);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to save appointment request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="patient-services"
      className="py-14 sm:py-16 bg-white border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-emerald-800">
            Regional Patient Services · Assam
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Diagnostic &amp; Outpatient Patient Directory
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Select a diagnostic panel or outpatient consultation below to request a convenient appointment slot without long-distance travel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HEALTHCARE_SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="bg-slate-50 rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-medium text-emerald-800">{svc.department}</span>
                  <span className="font-mono">{svc.turnaround}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {svc.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{svc.description}</p>
              </div>

              <button
                type="button"
                onClick={() => handleSelectService(svc.title)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer self-start"
              >
                <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Request Appointment</span>
              </button>
            </div>
          ))}
        </div>

        {/* Patient Appointment Form */}
        <div
          id="patient-booking-form"
          className="bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-8 scroll-mt-20"
        >
          <div className="max-w-2xl space-y-1.5 mb-6">
            <p className="text-xs font-medium text-emerald-800">
              Patient Scheduling Desk
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Book a Diagnostic Test or Outpatient Visit
            </h3>
          </div>

          {refId ? (
            <div className="py-8 px-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" aria-hidden="true" />
              <h4 className="font-display text-lg font-semibold text-slate-900">
                Patient Request Received
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Reference ID: <span className="font-mono font-semibold text-slate-900">{refId}</span>. Our clinic coordinator will call{' '}
                <span className="font-mono text-slate-800">{patientForm.contactPhone}</span> to confirm your slot.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRefId(null);
                  setPatientForm((prev) => ({
                    ...prev,
                    contactName: '',
                    contactPhone: '',
                    contactEmail: '',
                    organization: '',
                    quantityOrDate: '',
                    message: '',
                  }));
                }}
                className="px-4 py-2 text-xs font-medium text-emerald-900 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 cursor-pointer"
              >
                Book Another Visit
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmitBooking(e)} noValidate className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="pt-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Patient Full Name
                  </label>
                  <input
                    id="pt-name"
                    type="text"
                    required
                    value={patientForm.contactName}
                    onChange={(e) => setPatientForm({ ...patientForm, contactName: e.target.value })}
                    placeholder="Patient name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="pt-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    id="pt-phone"
                    type="tel"
                    required
                    value={patientForm.contactPhone}
                    onChange={(e) =>
                      setPatientForm({ ...patientForm, contactPhone: e.target.value })
                    }
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="pt-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="pt-email"
                    type="email"
                    required
                    value={patientForm.contactEmail}
                    onChange={(e) =>
                      setPatientForm({ ...patientForm, contactEmail: e.target.value })
                    }
                    placeholder="patient@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="pt-district" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Town / District
                  </label>
                  <input
                    id="pt-district"
                    type="text"
                    value={patientForm.organization}
                    onChange={(e) =>
                      setPatientForm({ ...patientForm, organization: e.target.value })
                    }
                    placeholder="e.g. Gossaigaon, Kokrajhar, Guwahati"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="pt-service" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Diagnostic / Care Service
                  </label>
                  <select
                    id="pt-service"
                    value={patientForm.subjectOrItem}
                    onChange={(e) =>
                      setPatientForm({ ...patientForm, subjectOrItem: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  >
                    {HEALTHCARE_SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="pt-date" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="pt-date"
                    type="date"
                    value={patientForm.quantityOrDate}
                    onChange={(e) =>
                      setPatientForm({ ...patientForm, quantityOrDate: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pt-notes" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Symptoms or Referral Notes (Optional)
                </label>
                <textarea
                  id="pt-notes"
                  rows={2}
                  value={patientForm.message}
                  onChange={(e) => setPatientForm({ ...patientForm, message: e.target.value })}
                  placeholder="Share preferred morning/afternoon time or fasting blood test details..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submitting ? 'Submitting Request...' : 'Request Patient Appointment'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
