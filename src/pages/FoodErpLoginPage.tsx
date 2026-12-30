import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { RouteState } from '../components/Navbar';
import { SingoLogo } from '../components/SingoLogo';
import { CORPORATE_INFO } from '../data/singoData';

interface FoodErpLoginPageProps {
  onNavigate: (next: RouteState) => void;
}

const DAIRY_ERP_URL = CORPORATE_INFO.digital.foodErpUrl;

const ERP_ROLES = [
  'Plant & Dairy Operations Manager',
  '200-Cow HF Herd Supervisor',
  'Milk Collection & Cold-Chain Lead',
  'ZED-Pledge Quality Assurance',
  'Accounts & Feedstock Dispatch',
];

const ERP_MODULES = [
  {
    code: '01. Herd & Milking Log',
    title: '200-Cow Holstein Friesian Herd',
    summary: 'Daily yield tracking, veterinary checkups, and green fodder ration schedules.',
  },
  {
    code: '02. Chilling & Processing',
    title: 'Pasteurization & Value-Added Line',
    summary: 'Batch CIP sanitation logs, curd/paneer production batches, and cold-room temperature records.',
  },
  {
    code: '03. Circular Feedstock',
    title: 'Naisapur CBG Bio-Slurry Dispatch',
    summary: 'Daily cattle dung feedstock transfer metrics aligned with Singo Renewal Energy Pvt. Ltd.',
  },
  {
    code: '04. MSME ZED-Pledge QA',
    title: 'Zero-Defect Quality Compliance',
    summary: 'Microbiological testing, packaging traceability, and regulatory audit readiness.',
  },
];

export function FoodErpLoginPage({ onNavigate }: FoodErpLoginPageProps) {
  const [operatorId, setOperatorId] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(ERP_ROLES[0]);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberTerminal, setRememberTerminal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [authenticatedUser, setAuthenticatedUser] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmed = operatorId.trim();
    if (!trimmed) {
      setErrorMsg('Please enter your Singo Food ERP User ID or @singo.co.in email.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Please enter your ERP password (minimum 6 characters).');
      return;
    }

    setAuthenticatedUser(trimmed);
  };

  if (authenticatedUser) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-100 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <SingoLogo variant="mark" className="w-9 h-9 shrink-0" />
              <div>
                <p className="font-display text-base font-bold tracking-tight">
                  Singo Food Industries ERP
                </p>
                <p className="text-xs text-slate-400">
                  Signed in as {authenticatedUser} · {role}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={DAIRY_ERP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white transition-colors whitespace-nowrap"
              >
                <span>Singo Food ERP Login</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setAuthenticatedUser(null);
                  setPassword('');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-emerald-800">
                  Singo Food Industries Pvt. Ltd.
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                  Dairy &amp; Food Processing Operations Gateway
                </h2>
              </div>
              <span className="font-medium text-xs text-slate-500">
                Singo Food ERP Login
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ERP_MODULES.map((mod) => (
                <div
                  key={mod.code}
                  className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-2"
                >
                  <p className="font-mono text-xs font-medium text-emerald-800">
                    {mod.code}
                  </p>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'subsidiary', slug: 'singo-food' })}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Singo Food Industries Profile</span>
              </button>
              <a
                href={DAIRY_ERP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
              >
                <span>Singo Food ERP Login</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 bg-white rounded-xl border border-slate-200 overflow-hidden">
        {/* Left ERP Identity Panel */}
        <div className="lg:col-span-5 bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'subsidiary', slug: 'singo-food' })}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Singo Food Industries</span>
            </button>

            <div className="flex items-center gap-3.5 pt-2">
              <SingoLogo variant="seal" className="w-12 h-12 shrink-0" />
              <div>
                <h1 className="font-display text-xl font-bold text-white tracking-tight">
                  Singo Food ERP
                </h1>
                <p className="text-xs font-medium text-emerald-400">
                  Singo Food ERP Login
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Enterprise Resource Planning portal for Singo Food Industries Pvt. Ltd.—managing our 200-cow Holstein Friesian dairy farm, cold-chain milk processing, ZED-Pledge quality logs, and CBG feedstock dispatch.
            </p>

            <div className="pt-2">
              <a
                href={DAIRY_ERP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Singo Food ERP Login</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                Authorized plant supervisors, veterinary staff, and dairy processing operators only.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-slate-300 font-medium">ERP Support Desk</p>
              <p>
                {CORPORATE_INFO.digital.email} · {CORPORATE_INFO.digital.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12">
          <div className="max-w-md mx-auto space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-emerald-800">
                Dairy &amp; Food Processing ERP
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                Sign in to Singo Food ERP
              </h2>
              <p className="text-sm text-slate-500">
                Enter your plant operator credentials or open Singo Food ERP Login directly.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-800">Portal Status:</span> Live herd,
              cold-chain, and plant ERP authentication runs through{' '}
              <a
                href={DAIRY_ERP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
              >
                Singo Food ERP Login
              </a>
              . Launch the hosted portal link below for live operations, or preview module access here.
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="erp-role"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Operational Module / Role
                </label>
                <select
                  id="erp-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                >
                  {ERP_ROLES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="erp-user"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Employee ID or Corporate Email
                </label>
                <div className="relative">
                  <UserCheck
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="erp-user"
                    type="text"
                    autoComplete="username"
                    value={operatorId}
                    onChange={(e) => setOperatorId(e.target.value)}
                    placeholder="e.g. dairy.ops@singo.co.in or SF-104"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="erp-password"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowHelp((prev) => !prev)}
                    className="text-xs font-medium text-emerald-800 hover:text-emerald-950 cursor-pointer"
                  >
                    Need access?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="erp-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter ERP password"
                    className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {showHelp && (
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
                  ERP operator accounts are provisioned by Singo Food Industries Administration. Email{' '}
                  <span className="font-medium text-slate-900">{CORPORATE_INFO.digital.email}</span> or call{' '}
                  <span className="font-mono text-slate-900">{CORPORATE_INFO.digital.phone}</span>.
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberTerminal}
                    onChange={(e) => setRememberTerminal(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-emerald-800 focus:ring-emerald-700"
                  />
                  <span>Keep plant terminal signed in</span>
                </label>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors duration-150 cursor-pointer"
                >
                  Sign In to Singo Food ERP
                </button>

                <a
                  href={DAIRY_ERP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <span>Singo Food ERP Login</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
