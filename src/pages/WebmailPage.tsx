import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Eye,
  EyeOff,
  Inbox,
  Lock,
  LogOut,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { RouteState } from '../components/Navbar';
import { SingoLogo } from '../components/SingoLogo';
import { CORPORATE_INFO, SUBSIDIARIES } from '../data/singoData';

interface WebmailPageProps {
  onNavigate: (next: RouteState) => void;
}

interface MailThread {
  id: string;
  sender: string;
  subject: string;
  entity: string;
  date: string;
  preview: string;
  body: string;
}

const SAMPLE_CORRESPONDENCE: MailThread[] = [
  {
    id: 'msg-1',
    sender: 'GOBARdhan Nodal Cell · Assam',
    subject: 'Naisapur 3.0 TPD CBG & FOM/LFOM Registration Confirmation',
    entity: 'Singo Renewal Energy Pvt. Ltd.',
    date: '16 Dec 2026',
    preview:
      'Portal dossier verified for the 5-acre greenfield CBG campus at Naisapur, Srirampur under Assam CBG Policy 2026.',
    body: 'Dear Board of Directors,\n\nThe project registration dossier for the 3.0 TPD Greenfield Compressed Bio-Gas (CBG) and Fermented Organic Manure (FOM/LFOM) facility at Naisapur, Srirampur, Kokrajhar has been indexed on the national GOBARdhan portal alongside Udyam MSME and Startup India credentials.\n\nPlease coordinate with the civil engineering division for quarterly site progress uploads.',
  },
  {
    id: 'msg-2',
    sender: 'Dairy Operations · Khanapara',
    subject: 'Monthly Feedstock & 200-Cow HF Herd Yield Summary',
    entity: 'Singo Food Industries Pvt. Ltd.',
    date: '14 Dec 2026',
    preview:
      'Cold-chain milk processing targets achieved; daily organic manure volume scheduled for Naisapur digester supply.',
    body: 'Team,\n\nOur 200-cow Holstein Friesian dairy farm recorded steady morning and evening collection yields with zero cold-chain variance under ZED-Pledge hygiene protocols.\n\nDaily cattle dung feedstock logistics remain aligned with Singo Renewal Energy commissioning schedules.',
  },
  {
    id: 'msg-3',
    sender: 'EPC Tender Desk · Guwahati',
    subject: 'Structural Drawing Package — Assam District Infrastructure',
    entity: 'Singo Engineering India Pvt. Ltd.',
    date: '11 Dec 2026',
    preview:
      'Updated reinforcement schedule and concrete mix design approved for public works and clinical building foundations.',
    body: 'Engineering Team,\n\nPlease find the finalized structural drawings and QA/QC inspection checklist for ongoing EPC civil works and Singo Healthcare outpatient facility foundations.\n\nSite engineers are requested to submit weekly concrete cube test logs by Friday 17:00 IST.',
  },
];

export function WebmailPage({ onNavigate }: WebmailPageProps) {
  const [emailInput, setEmailInput] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [entityScope, setEntityScope] = useState('Singo Group Corporate');
  const [rememberDevice, setRememberDevice] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showResetHelp, setShowResetHelp] = useState(false);

  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [activeFolder, setActiveFolder] = useState<'inbox' | 'sent'>('inbox');
  const [selectedThreadId, setSelectedThreadId] = useState<string>(SAMPLE_CORRESPONDENCE[0].id);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const raw = emailInput.trim().toLowerCase();
    if (!raw) {
      setErrorMsg('Enter your @singo.co.in corporate email address or username.');
      return;
    }

    const normalizedEmail = raw.includes('@') ? raw : `${raw}@singo.co.in`;
    if (!normalizedEmail.endsWith('@singo.co.in')) {
      setErrorMsg('Access is restricted to authorized @singo.co.in corporate accounts.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Please enter your corporate password (minimum 6 characters).');
      return;
    }

    setSignedInUser(normalizedEmail);
  };

  if (signedInUser) {
    const selectedThread =
      SAMPLE_CORRESPONDENCE.find((t) => t.id === selectedThreadId) ?? SAMPLE_CORRESPONDENCE[0];

    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-white rounded-xl border border-slate-200 overflow-hidden">
          {/* Webmail Workspace Header */}
          <div className="bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <SingoLogo variant="mark" className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-display text-sm font-bold tracking-tight">
                  {CORPORATE_INFO.digital.webmail}
                </p>
                <p className="text-xs text-slate-400">
                  {signedInUser} · {entityScope}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSignedInUser(null);
                setPassword('');
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
            {/* Folders Sidebar */}
            <aside className="md:col-span-3 border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50 p-4 space-y-2">
              <button
                type="button"
                onClick={() => setActiveFolder('inbox')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeFolder === 'inbox'
                    ? 'bg-emerald-800 text-white'
                    : 'text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Inbox className="w-4 h-4" aria-hidden="true" />
                  <span>Inbox</span>
                </span>
                <span className="font-mono text-xs tabular-nums">
                  {SAMPLE_CORRESPONDENCE.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveFolder('sent')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeFolder === 'sent'
                    ? 'bg-emerald-800 text-white'
                    : 'text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Sent Items</span>
                </span>
                <span className="font-mono text-xs tabular-nums">0</span>
              </button>

              <div className="pt-6 mt-6 border-t border-slate-200 text-xs text-slate-500 space-y-2 px-2">
                <p className="font-medium text-slate-700">Live Zoho Mail Portal</p>
                <p className="leading-relaxed">
                  Workstation preview active for {signedInUser}. Open Zoho VirtualOffice for live email access.
                </p>
                <a
                  href={CORPORATE_INFO.digital.webmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold hover:underline"
                >
                  <span>Open Zoho Mail</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </aside>

            {/* Message List */}
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 divide-y divide-slate-200">
              {activeFolder === 'sent' ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No messages in Sent Items for this preview session.
                </div>
              ) : (
                SAMPLE_CORRESPONDENCE.map((thread) => {
                  const isSelected = thread.id === selectedThread.id;
                  return (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => setSelectedThreadId(thread.id)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer ${
                        isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                        <span className="font-medium text-emerald-800 truncate">
                          {thread.entity}
                        </span>
                        <span className="font-mono tabular-nums shrink-0">{thread.date}</span>
                      </div>
                      <p className="font-display text-sm font-semibold text-slate-900 line-clamp-1">
                        {thread.subject}
                      </p>
                      <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                        {thread.preview}
                      </p>
                    </button>
                  );
                })
              )}
            </div>

            {/* Reading Pane */}
            <div className="md:col-span-5 p-6 sm:p-8 bg-white">
              {activeFolder === 'sent' ? (
                <p className="text-sm text-slate-500">Select a message from Inbox to read.</p>
              ) : (
                <div className="space-y-5">
                  <div className="border-b border-slate-200 pb-4 space-y-1.5">
                    <p className="text-xs font-medium text-emerald-800">
                      {selectedThread.entity}
                    </p>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      {selectedThread.subject}
                    </h2>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                      <span>From: {selectedThread.sender}</span>
                      <span className="font-mono tabular-nums">{selectedThread.date}</span>
                    </div>
                  </div>
                  <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    {selectedThread.body}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 bg-white rounded-xl border border-slate-200 overflow-hidden">
        {/* Left Corporate Identity Panel */}
        <div className="lg:col-span-5 bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home', section: 'top' })}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to www.singo.co.in</span>
            </button>

            <div className="flex items-center gap-3.5 pt-2">
              <SingoLogo variant="seal" className="w-12 h-12 shrink-0" />
              <div>
                <h1 className="font-display text-xl font-bold text-white tracking-tight">
                  Singo Group Webmail
                </h1>
                <p className="font-mono text-xs text-emerald-400">
                  {CORPORATE_INFO.digital.webmail}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Authorized enterprise communication portal for directors, engineering managers, plant operations, and administrative staff across all five Singo Group subsidiaries.
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                Domain-restricted login for <span className="text-slate-200 font-mono">@singo.co.in</span> accounts.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-slate-300 font-medium">Corporate IT &amp; Helpdesk</p>
              <p>
                {CORPORATE_INFO.digital.email} · {CORPORATE_INFO.digital.phone}
              </p>
              <p className="text-slate-500">
                Khanapara, Guwahati &amp; Gossaigaon, Kokrajhar, Assam
              </p>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12">
          <div className="max-w-md mx-auto space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-emerald-800">
                Workstation Sign-In
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                Sign in to Singo Webmail
              </h2>
              <p className="text-sm text-slate-500">
                Use your Singo Group corporate email credentials or launch Zoho Mail directly.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-800">Portal Status:</span> Live{' '}
              <span className="font-mono text-slate-800">@singo.co.in</span> mailbox authentication
              runs externally on Zoho VirtualOffice (<span className="font-mono">accounts.zoho.in</span>).
              Use <span className="font-medium text-slate-800">Open Zoho Mail Sign-In</span> below
              for live email, or preview the local workstation view here.
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleLogin} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="webmail-entity"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Group Entity / Department
                </label>
                <select
                  id="webmail-entity"
                  value={entityScope}
                  onChange={(e) => setEntityScope(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                >
                  <option value="Singo Group Corporate">Singo Group Corporate</option>
                  {SUBSIDIARIES.map((sub) => (
                    <option key={sub.slug} value={sub.name}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="webmail-email"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Corporate Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="webmail-email"
                    type="email"
                    autoComplete="username"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@singo.co.in"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Enter your full address (e.g., info@singo.co.in) or username.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="webmail-password"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowResetHelp((prev) => !prev)}
                    className="text-xs font-medium text-emerald-800 hover:text-emerald-950 cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="webmail-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter corporate password"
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

              {showResetHelp && (
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
                  Password resets for <span className="font-mono">@singo.co.in</span> mailboxes are issued by Corporate Administration. Contact{' '}
                  <span className="font-medium text-slate-900">{CORPORATE_INFO.digital.email}</span> or call{' '}
                  <span className="font-mono text-slate-900">{CORPORATE_INFO.digital.phone}</span>.
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberDevice}
                    onChange={(e) => setRememberDevice(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-emerald-800 focus:ring-emerald-700"
                  />
                  <span>Keep me signed in on this device</span>
                </label>
              </div>

              <div className="space-y-2.5">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors duration-150 cursor-pointer"
                >
                  Sign In to Webmail
                </button>

                <a
                  href={CORPORATE_INFO.digital.webmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <span>Open Zoho Mail Sign-In</span>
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
