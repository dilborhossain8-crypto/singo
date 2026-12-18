import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Inbox,
  LogOut,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { RouteState } from '../components/Navbar';
import { SingoLogo } from '../components/SingoLogo';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
} from '../lib/firebase';
import {
  deleteSubmission,
  listSubmissions,
  SubmissionRecord,
  SubmissionStatus,
  SubmissionType,
  updateSubmissionStatus,
} from '../lib/submissionsService';

interface AdminInboxPageProps {
  onNavigate: (next: RouteState) => void;
}

const TYPE_LABELS: Record<SubmissionType, string> = {
  dairy_poultry_order: 'Dairy & Poultry Order',
  healthcare_appointment: 'Healthcare Patient',
  corporate_inquiry: 'Corporate Inquiry',
  investor_request: 'Investor Request',
};

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  new: 'bg-amber-50 text-amber-800 border-amber-200',
  in_review: 'bg-slate-100 text-slate-800 border-slate-300',
  resolved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

const STATUS_LABELS: Record<SubmissionStatus, string> = {
  new: 'New',
  in_review: 'In Review',
  resolved: 'Resolved',
};

function formatTimestamp(record: SubmissionRecord): string {
  if (!record.createdAt) return 'Pending';
  try {
    return record.createdAt.toDate().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

function exportSubmissionsCsv(rows: SubmissionRecord[]) {
  const headers = [
    'ID',
    'Type',
    'Subsidiary',
    'Name',
    'Email',
    'Phone',
    'Organization',
    'Subject / Item',
    'Quantity / Date',
    'Status',
    'Admin Notes',
    'Message',
  ];
  const lines = [
    headers.join(','),
    ...rows.map((r) =>
      [
        r.id,
        TYPE_LABELS[r.submissionType] ?? r.submissionType,
        r.subsidiary,
        r.contactName,
        r.contactEmail,
        r.contactPhone,
        r.organization,
        r.subjectOrItem,
        r.quantityOrDate,
        r.status,
        r.adminNotes,
        r.message,
      ]
        .map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`)
        .join(',')
    ),
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'singo_group_admin_inbox.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function AdminInboxPage({ onNavigate }: AdminInboxPageProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [authError, setAuthError] = useState('');

  const [items, setItems] = useState<SubmissionRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState('');

  const [typeFilter, setTypeFilter] = useState<'all' | SubmissionType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | SubmissionStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<SubmissionStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthError('');
      if (!currentUser) {
        setIsAuthorizedAdmin(false);
        setItems([]);
        setAuthReady(true);
        return;
      }

      if (
        currentUser.emailVerified &&
        currentUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
      ) {
        setIsAuthorizedAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAuthorizedAdmin(adminSnap.exists());
      } catch {
        setIsAuthorizedAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  const loadInbox = useCallback(async () => {
    if (!authReady || !user || !isAuthorizedAdmin) return;
    setLoadingList(true);
    setListError('');
    try {
      const data = await listSubmissions();
      setItems(data);
      if (data.length > 0 && !selectedId) {
        setSelectedId(data[0].id);
        setDraftStatus(data[0].status);
        setDraftNotes(data[0].adminNotes);
      }
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Unable to load submissions.');
    } finally {
      setLoadingList(false);
    }
  }, [authReady, user, isAuthorizedAdmin, selectedId]);

  useEffect(() => {
    void loadInbox();
  }, [loadInbox]);

  const handleSelectItem = (item: SubmissionRecord) => {
    setSelectedId(item.id);
    setDraftStatus(item.status);
    setDraftNotes(item.adminNotes);
    setSaveFeedback('');
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Google sign-in could not be completed.'
      );
    }
  };

  const handleSaveTriage = async () => {
    if (!selectedItem) return;
    setSavingId(selectedItem.id);
    setSaveFeedback('');
    try {
      await updateSubmissionStatus(selectedItem.id, draftStatus, draftNotes);
      setItems((prev) =>
        prev.map((row) =>
          row.id === selectedItem.id
            ? { ...row, status: draftStatus, adminNotes: draftNotes }
            : row
        )
      );
      setSaveFeedback('Saved to database.');
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Failed to update submission.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setSavingId(id);
    try {
      await deleteSubmission(id);
      const remaining = items.filter((i) => i.id !== id);
      setItems(remaining);
      if (remaining.length > 0) {
        handleSelectItem(remaining[0]);
      } else {
        setSelectedId(null);
      }
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Failed to delete submission.');
    } finally {
      setSavingId(null);
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return items.filter((item) => {
      const matchType = typeFilter === 'all' || item.submissionType === typeFilter;
      const matchStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchQuery =
        !q ||
        item.contactName.toLowerCase().includes(q) ||
        item.contactEmail.toLowerCase().includes(q) ||
        item.subsidiary.toLowerCase().includes(q) ||
        item.subjectOrItem.toLowerCase().includes(q);
      return matchType && matchStatus && matchQuery;
    });
  }, [items, typeFilter, statusFilter, searchTerm]);

  const selectedItem =
    filteredItems.find((i) => i.id === selectedId) ??
    items.find((i) => i.id === selectedId) ??
    filteredItems[0] ??
    null;

  const counts = useMemo(() => {
    return {
      total: items.length,
      newCount: items.filter((i) => i.status === 'new').length,
      reviewCount: items.filter((i) => i.status === 'in_review').length,
      resolvedCount: items.filter((i) => i.status === 'resolved').length,
    };
  }, [items]);

  if (!authReady) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-4">
        <div className="text-sm text-slate-600 font-medium">
          Checking administrator session...
        </div>
      </div>
    );
  }

  if (!user || !isAuthorizedAdmin) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-100 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-xl border border-slate-200 p-8 space-y-6">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home', section: 'top' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Singo Group</span>
          </button>

          <div className="flex items-center gap-3">
            <SingoLogo variant="mark" className="w-10 h-10 shrink-0" />
            <div>
              <h1 className="font-display text-xl font-bold text-slate-900">
                Singo Group Admin Inbox
              </h1>
              <p className="text-xs text-slate-500">
                Inquiries, Bulk Dairy Orders &amp; Patient Bookings
              </p>
            </div>
          </div>

          {user && !isAuthorizedAdmin ? (
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 space-y-2 text-xs text-amber-900">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Restricted Administrator Access</span>
              </div>
              <p className="leading-relaxed">
                Signed in as <span className="font-mono font-medium">{user.email}</span>. Only verified Singo Group administrators ({BOOTSTRAPPED_ADMIN_EMAIL}) can view customer and patient records.
              </p>
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-amber-300 text-amber-900 font-medium hover:bg-amber-100 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Switch Google Account</span>
              </button>
            </div>
          ) : (
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in with your authorized Singo Group Google administrator account to review corporate inquiries, dairy &amp; poultry bulk orders, investor briefs, and healthcare patient requests.
            </p>
          )}

          {authError && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
            >
              {authError}
            </div>
          )}

          {!user && (
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Sign In with Google
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Admin Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Inbox className="w-6 h-6 text-emerald-800 shrink-0" aria-hidden="true" />
            <div>
              <h1 className="font-display text-xl font-bold text-slate-900">
                Singo Group Admin Inbox
              </h1>
              <p className="text-xs text-slate-500">
                Signed in as <span className="font-mono text-slate-700">{user.email}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadInbox()}
              disabled={loadingList}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingList ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={() => exportSubmissionsCsv(filteredItems)}
              disabled={filteredItems.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 rounded-lg cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => signOut(auth)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-300 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="bg-white rounded-xl border border-slate-200 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="p-5">
            <p className="text-xs text-slate-500">Total Submissions</p>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums mt-1">
              {counts.total}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500">New / Unread</p>
            <p className="font-mono text-2xl font-semibold text-amber-700 tabular-nums mt-1">
              {counts.newCount}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500">In Review</p>
            <p className="font-mono text-2xl font-semibold text-slate-800 tabular-nums mt-1">
              {counts.reviewCount}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500">Resolved</p>
            <p className="font-mono text-2xl font-semibold text-emerald-800 tabular-nums mt-1">
              {counts.resolvedCount}
            </p>
          </div>
        </div>

        {listError && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
          >
            {listError}
          </div>
        )}

        {/* Filter Bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', 'All Channels'],
                ['dairy_poultry_order', 'Dairy & Poultry Orders'],
                ['healthcare_appointment', 'Healthcare Patients'],
                ['corporate_inquiry', 'Corporate Inquiries'],
                ['investor_request', 'Investor Requests'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTypeFilter(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  typeFilter === key
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | SubmissionStatus)}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-800"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="in_review">In Review</option>
              <option value="resolved">Resolved</option>
            </select>

            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, email, item..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 w-52"
              />
            </div>
          </div>
        </div>

        {/* Inbox Split Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* List Pane */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
            {loadingList ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Loading database submissions...
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <p className="text-sm font-medium text-slate-800">
                  No submissions found
                </p>
                <p className="text-xs text-slate-500">
                  New corporate inquiries, dairy/poultry orders, investor requests, and patient bookings appear here automatically.
                </p>
              </div>
            ) : (
              filteredItems.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectItem(item)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer space-y-1.5 ${
                      isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-emerald-800">
                        {TYPE_LABELS[item.submissionType]}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[11px] font-medium rounded border ${STATUS_STYLES[item.status]}`}
                      >
                        {STATUS_LABELS[item.status]}
                      </span>
                    </div>
                    <p className="font-display text-sm font-bold text-slate-900">
                      {item.contactName}
                    </p>
                    <p className="text-xs text-slate-700 line-clamp-1">
                      {item.subjectOrItem}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="truncate max-w-[180px]">{item.subsidiary}</span>
                      <span className="font-mono tabular-nums">{formatTimestamp(item)}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Detail & Triage Pane */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
            {!selectedItem ? (
              <div className="py-16 text-center text-sm text-slate-500">
                Select a submission from the list to inspect details and update status.
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-emerald-800">
                      {TYPE_LABELS[selectedItem.submissionType]} · {selectedItem.subsidiary}
                    </p>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {selectedItem.subjectOrItem}
                    </h2>
                    <p className="text-xs font-mono text-slate-500 tabular-nums">
                      Ref: {selectedItem.id} · {formatTimestamp(selectedItem)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleDelete(selectedItem.id)}
                    disabled={savingId === selectedItem.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 border border-red-200 hover:bg-red-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-slate-50 rounded-lg border border-slate-200 p-4">
                  <div>
                    <dt className="text-xs text-slate-500">Contact Name</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">
                      {selectedItem.contactName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Email</dt>
                    <dd className="font-medium text-slate-900 mt-0.5 break-all">
                      {selectedItem.contactEmail}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Phone</dt>
                    <dd className="font-mono text-slate-900 mt-0.5">
                      {selectedItem.contactPhone || 'Not provided'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Organization / Location</dt>
                    <dd className="text-slate-900 mt-0.5">
                      {selectedItem.organization || 'Individual / Direct'}
                    </dd>
                  </div>
                  {selectedItem.quantityOrDate && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-slate-500">Volume / Preferred Date</dt>
                      <dd className="font-mono text-slate-900 mt-0.5">
                        {selectedItem.quantityOrDate}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-slate-600">Submission Message</p>
                  <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-lg border border-slate-200">
                    {selectedItem.message}
                  </p>
                </div>

                {/* Admin Triage Controls */}
                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="triage-status"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Workflow Status
                      </label>
                      <select
                        id="triage-status"
                        value={draftStatus}
                        onChange={(e) => setDraftStatus(e.target.value as SubmissionStatus)}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value="new">New</option>
                        <option value="in_review">In Review</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="triage-notes"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Internal Follow-Up Notes
                    </label>
                    <textarea
                      id="triage-notes"
                      rows={3}
                      value={draftNotes}
                      onChange={(e) => setDraftNotes(e.target.value)}
                      placeholder="Record callback notes, dispatch confirmation, or clinic slot assigned..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {saveFeedback ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>{saveFeedback}</span>
                      </span>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      onClick={() => void handleSaveTriage()}
                      disabled={savingId === selectedItem.id}
                      className="px-5 py-2 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 rounded-lg cursor-pointer"
                    >
                      {savingId === selectedItem.id ? 'Saving...' : 'Save Triage Update'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
