import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Trash2,
  LogOut,
  Loader2,
  ShieldCheck,
  AlertCircle,
  History,
  Star,
  Lock,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  AdminReview,
  MAX_MODERATION_NOTE_LENGTH,
  ModerationAuditEntry,
  ReviewModerationStatus,
  reviewService,
} from '../services/reviewService';
import { usePageMeta } from '../components/usePageMeta';

type AdminTab = ReviewModerationStatus | 'all' | 'audit';

export function AdminReviewsPage() {
  usePageMeta(
    'Review Moderation (Admin)',
    'Restricted administrator moderation interface for approving, rejecting, deleting, and auditing anonymous student reviews.'
  );

  const [authState, setAuthState] = useState<'checking' | 'signed_out' | 'forbidden' | 'admin'>(
    'checking'
  );
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('pending');
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [auditEntries, setAuditEntries] = useState<ModerationAuditEntry[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  const verifySession = useCallback(async () => {
    if (!reviewService.isConfigured()) {
      setAuthState('signed_out');
      return;
    }
    setAuthState('checking');
    const session = await reviewService.getSession();
    if (!session) {
      setAuthState('signed_out');
      return;
    }
    const isAdmin = await reviewService.checkAdminAccess();
    if (!isAdmin) {
      await reviewService.signOutAdmin();
      setAuthState('forbidden');
      return;
    }
    setAuthState('admin');
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  const loadTabData = useCallback(async () => {
    if (authState !== 'admin') return;
    setLoadingData(true);
    setDataError(null);
    try {
      if (activeTab === 'audit') {
        const log = await reviewService.adminListAuditLog(100, 0);
        setAuditEntries(log);
      } else {
        const rows = await reviewService.adminListReviews(activeTab, 50, 0);
        setReviews(rows);
      }
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Could not load moderation data.');
    } finally {
      setLoadingData(false);
    }
  }, [authState, activeTab]);

  useEffect(() => {
    loadTabData();
  }, [loadTabData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (username.trim().toLowerCase() !== 'naandi_admin' || !password) {
      setLoginError('Invalid username or password.');
      return;
    }
    setLoginBusy(true);
    try {
      const res = await reviewService.signInAdmin('naandi_admin@admin.nanddi.invalid', password);
      if (!res.ok) {
        setLoginError(res.error ?? 'Sign-in failed.');
        return;
      }
      setPassword('');
      setAuthState('admin');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleSignOut = async () => {
    await reviewService.signOutAdmin();
    setReviews([]);
    setAuditEntries([]);
    setAuthState('signed_out');
  };

  const handleApprove = async (id: string) => {
    setBusyId(id);
    setDataError(null);
    setActionNotice(null);
    try {
      await reviewService.adminApproveReview(id, notesById[id]);
      setNotesById((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setActionNotice('Review approved and published publicly.');
      await loadTabData();
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Approval failed.');
    } finally {
      setBusyId(null);
    }
  };

  const handleReject = async (id: string) => {
    setBusyId(id);
    setDataError(null);
    setActionNotice(null);
    try {
      await reviewService.adminRejectReview(id, notesById[id]);
      setNotesById((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setActionNotice('Review marked as rejected (hidden from public view).');
      await loadTabData();
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Rejection failed.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      'Permanently delete this review? A snapshot will remain recorded in the moderation audit history.'
    );
    if (!confirmed) return;
    setBusyId(id);
    setDataError(null);
    setActionNotice(null);
    try {
      await reviewService.adminDeleteReview(id, notesById[id]);
      setNotesById((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setActionNotice('Review deleted. Deletion event recorded in audit history.');
      await loadTabData();
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Deletion failed.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Administration"
        title="Review Moderation Console"
        subtitle="Restricted to explicitly provisioned portal administrators. Students never need an account or login. All permissions are enforced inside PostgreSQL RPCs."
        breadcrumbs={[
          { label: 'Student Corner', to: '/reviews' },
          { label: 'Admin Moderation' },
        ]}
        badgeText="Admin Only · No Public Signup"
        actions={
          authState === 'admin' ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20 cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out
            </button>
          ) : undefined
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        {authState === 'checking' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 flex items-center justify-center gap-2 text-sm text-slate-600">
            <Loader2 className="h-5 w-5 animate-spin text-navy-700" aria-hidden="true" />
            Verifying administrator session…
          </div>
        )}

        {(authState === 'signed_out' || authState === 'forbidden') && (
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  Administrator Sign In
                </h2>
                <p className="text-xs text-slate-500">Username and password · restricted administrator access</p>
              </div>
            </div>

            {authState === 'forbidden' && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800">
                That account is not authorized as a review administrator and has been signed out.
              </div>
            )}

            {!reviewService.isConfigured() && (
              <div className="rounded-lg border border-amber-200 bg-gold-50 p-3 text-xs text-amber-950">
                Supabase environment variables are not configured in this build.
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-username" className="block text-sm font-semibold text-navy-900">
                  Username
                </label>
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="block text-sm font-semibold text-navy-900">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none"
                />
              </div>

              {loginError && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loginBusy || !reviewService.isConfigured()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-800 cursor-pointer disabled:opacity-50"
              >
                {loginBusy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {loginBusy ? 'Signing In…' : 'Sign In'}
              </button>
            </form>
          </div>
        )}

        {authState === 'admin' && (
          <div className="space-y-6">
            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'pending', label: 'Pending' },
                  { id: 'approved', label: 'Approved' },
                  { id: 'rejected', label: 'Rejected' },
                  { id: 'all', label: 'All Reviews' },
                  { id: 'audit', label: 'Audit History' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActionNotice(null);
                    setDataError(null);
                    setActiveTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-navy-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-600/40'
                  }`}
                >
                  {tab.id === 'audit' && <History className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.label}
                </button>
              ))}
            </div>

            {actionNotice && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {actionNotice}
              </div>
            )}

            {dataError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-800 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                {dataError}
              </div>
            )}

            {loadingData ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 flex items-center justify-center gap-2 text-sm text-slate-600">
                <Loader2 className="h-5 w-5 animate-spin text-navy-700" aria-hidden="true" />
                Loading {activeTab === 'audit' ? 'audit history' : 'reviews'}…
              </div>
            ) : activeTab === 'audit' ? (
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full min-w-[780px] text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-bold uppercase tracking-wider text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Timestamp</th>
                      <th className="px-4 py-3">Action</th>
                      <th className="px-4 py-3">Status Change</th>
                      <th className="px-4 py-3">Category / Dept</th>
                      <th className="px-4 py-3">Rating</th>
                      <th className="px-4 py-3">Note</th>
                      <th className="px-4 py-3">Review ID</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {auditEntries.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                          No moderation audit events recorded yet.
                        </td>
                      </tr>
                    ) : (
                      auditEntries.map((entry) => (
                        <tr key={entry.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                            {new Date(entry.createdAt).toLocaleString('en-IN')}
                          </td>
                          <td className="px-4 py-3 font-bold uppercase text-navy-900">
                            {entry.action}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {entry.previousStatus ?? '—'} → {entry.newStatus ?? 'deleted'}
                          </td>
                          <td className="px-4 py-3 text-slate-700">
                            <div>{entry.category}</div>
                            <div className="text-[11px] text-slate-500">
                              {entry.department} · {entry.academicYear}
                            </div>
                          </td>
                          <td className="px-4 py-3 font-semibold text-navy-900">{entry.rating}/5</td>
                          <td className="px-4 py-3 text-slate-600 max-w-xs break-words">
                            {entry.moderationNote || '—'}
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] text-slate-500">
                            {entry.reviewId.slice(0, 8)}…
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : reviews.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-600">
                No {activeTab === 'all' ? '' : `${activeTab} `}reviews found.
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((r) => {
                  const isBusy = busyId === r.id;
                  return (
                    <article
                      key={r.id}
                      className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-navy-900">
                              {r.department} · {r.academicYear}
                            </span>
                            <span className="rounded-md bg-navy-50 px-2 py-0.5 text-xs font-medium text-navy-800">
                              {r.category}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                            <span>
                              Submitted {new Date(r.createdAt).toLocaleString('en-IN')}
                            </span>
                            <span className="inline-flex items-center gap-0.5 font-semibold text-navy-900">
                              <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                              {r.rating}/5
                            </span>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                            r.status === 'approved'
                              ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                              : r.status === 'rejected'
                              ? 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
                              : 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                          }`}
                        >
                          {r.status === 'approved' && <ShieldCheck className="h-3.5 w-3.5" />}
                          {r.status}
                        </span>
                      </div>

                      <p className="rounded-lg bg-paper p-4 text-sm leading-relaxed text-slate-800 whitespace-pre-wrap break-words border border-slate-200/70">
                        {r.feedback}
                      </p>

                      {r.moderationNote && (
                        <div className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200">
                          <strong>Saved internal note:</strong> {r.moderationNote}
                        </div>
                      )}

                      <div className="flex flex-col gap-3 pt-2 border-t border-slate-100 md:flex-row md:items-center md:justify-between">
                        <input
                          type="text"
                          maxLength={MAX_MODERATION_NOTE_LENGTH}
                          value={notesById[r.id] ?? ''}
                          onChange={(e) =>
                            setNotesById((prev) => ({ ...prev, [r.id]: e.target.value }))
                          }
                          placeholder="Optional internal moderation / deletion note (max 500 chars)"
                          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-navy-900 focus:border-navy-700 focus:outline-none"
                        />

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            disabled={isBusy || r.status === 'approved'}
                            onClick={() => handleApprove(r.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800 cursor-pointer disabled:opacity-40"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Approve
                          </button>

                          <button
                            type="button"
                            disabled={isBusy || r.status === 'rejected'}
                            onClick={() => handleReject(r.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700 cursor-pointer disabled:opacity-40"
                          >
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Reject
                          </button>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDelete(r.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 cursor-pointer disabled:opacity-40"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
