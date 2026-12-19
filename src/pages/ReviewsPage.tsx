import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  MessageSquareText,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Lock,
  Info,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { TurnstileWidget } from '../components/TurnstileWidget';
import {
  ACADEMIC_YEARS,
  MAX_FEEDBACK_LENGTH,
  MEC_DEPARTMENTS,
  MIN_FEEDBACK_LENGTH,
  PublicReview,
  REVIEW_CATEGORIES,
  ReviewCategory,
  ReviewStats,
  reviewService,
} from '../services/reviewService';
import { isTurnstileConfigured } from '../lib/supabase';
import { usePageMeta } from '../components/usePageMeta';

export function ReviewsPage() {
  usePageMeta(
    'Student Experiences & Reviews',
    'Anonymous student feedback and moderated reviews for the PALS, Naandi Foundation, and Mahindra Pride Classroom programme at Muthayammal Engineering College.'
  );

  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [stats, setStats] = useState<ReviewStats>({ publishedCount: 0, averageRating: null });
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [filterCat, setFilterCat] = useState<'All' | ReviewCategory>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'lowest'>('newest');

  // Form state (strictly anonymous — no name, no login, no consent checkbox)
  const [department, setDepartment] = useState(MEC_DEPARTMENTS[2]);
  const [academicYear, setAcademicYear] = useState(ACADEMIC_YEARS[2]);
  const [category, setCategory] = useState<ReviewCategory>('Overall Event Experience');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [feedback, setFeedback] = useState('');
  const [website, setWebsite] = useState(''); // invisible honeypot
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [formNotice, setFormNotice] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const configured = reviewService.isConfigured();

  const loadData = useCallback(async () => {
    if (!configured) {
      setLoadingList(false);
      setListError(null);
      return;
    }

    setLoadingList(true);
    setListError(null);
    try {
      const [rows, agg] = await Promise.all([
        reviewService.listPublishedReviews({ category: filterCat, sortBy, limit: 50 }),
        reviewService.getApprovedStats(),
      ]);
      setReviews(rows);
      setStats(agg);
    } catch (err) {
      setListError(
        err instanceof Error
          ? err.message
          : 'Approved reviews are temporarily unavailable. Please try again later.'
      );
    } finally {
      setLoadingList(false);
    }
  }, [configured, filterCat, sortBy]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormNotice(null);

    const trimmed = feedback.trim();
    if (trimmed.length < MIN_FEEDBACK_LENGTH) {
      setFormNotice({
        type: 'error',
        text: `Please write at least ${MIN_FEEDBACK_LENGTH} characters of feedback.`,
      });
      return;
    }
    if (trimmed.length > MAX_FEEDBACK_LENGTH) {
      setFormNotice({
        type: 'error',
        text: `Feedback must be ${MAX_FEEDBACK_LENGTH} characters or fewer.`,
      });
      return;
    }
    if (!turnstileToken) {
      setFormNotice({
        type: 'error',
        text: 'Please complete the CAPTCHA verification before submitting.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const result = await reviewService.submitAnonymousReview({
        department,
        academicYear,
        category,
        rating,
        feedback: trimmed,
        turnstileToken,
        website,
      });

      if (!result.ok) {
        setFormNotice({
          type: 'error',
          text: result.error ?? 'Could not submit feedback. Please try again.',
        });
        setTurnstileResetKey((k) => k + 1);
        return;
      }

      setFeedback('');
      setWebsite('');
      setRating(4);
      setTurnstileResetKey((k) => k + 1);
      setFormNotice({
        type: 'success',
        text:
          result.message ??
          'Thank you. Your anonymous feedback has been submitted for moderation and will appear publicly only after approval.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Student Corner"
        title="Student Experiences & Reviews"
        subtitle="Anonymous, moderated student feedback. Only reviews approved by a portal administrator are published publicly — no student account or login is required."
        breadcrumbs={[
          { label: 'Student Corner' },
          { label: 'Reviews & Feedback' },
        ]}
        badgeText="Anonymous · Moderated"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Aggregate Stats Strip */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Approved Reviews
            </div>
            <div className="mt-1 font-display text-3xl font-semibold text-navy-900">
              {loadingList ? '—' : stats.publishedCount}
            </div>
            <div className="mt-0.5 text-xs text-slate-500">Publicly published after moderation</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Average Rating
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-display text-3xl font-semibold text-navy-900">
                {loadingList
                  ? '—'
                  : stats.averageRating !== null
                  ? stats.averageRating.toFixed(1)
                  : 'N/A'}
              </span>
              {!loadingList && stats.averageRating !== null && (
                <Star className="h-5 w-5 fill-gold-500 text-gold-500" aria-hidden="true" />
              )}
            </div>
            <div className="mt-0.5 text-xs text-slate-500">Out of 5 (approved submissions only)</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Privacy Model
            </div>
            <div className="mt-1 font-display text-xl font-semibold text-navy-900">
              100% Anonymous
            </div>
            <div className="mt-0.5 text-xs text-slate-500">
              No student login, name, or email collected
            </div>
          </div>
        </section>

        {/* Category Filter & Sort Controls */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['All', ...REVIEW_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  filterCat === cat
                    ? 'bg-navy-900 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-600/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="review-sort" className="text-xs font-semibold text-slate-600">
              Sort by
            </label>
            <select
              id="review-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'highest' | 'lowest')}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-navy-900 focus:border-navy-700 focus:outline-none"
            >
              <option value="newest">Newest first</option>
              <option value="highest">Highest rating</option>
              <option value="lowest">Lowest rating</option>
            </select>
          </div>
        </div>

        {/* Public Approved Reviews */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold text-navy-900">
              Published Reviews
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              {loadingList ? 'Loading…' : `${reviews.length} shown`}
            </span>
          </div>

          {!configured && (
            <div className="rounded-xl border border-amber-200 bg-gold-50 p-4 text-sm text-amber-950 flex items-start gap-2.5">
              <AlertCircle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
              <span>
                The reviews database is not configured in this environment yet. Once connected, approved anonymous reviews will appear here.
              </span>
            </div>
          )}

          {loadingList && (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 flex items-center justify-center gap-2 text-sm text-slate-600">
              <Loader2 className="h-5 w-5 animate-spin text-navy-700" aria-hidden="true" />
              Loading approved reviews…
            </div>
          )}

          {!loadingList && listError && (
            <div className="rounded-xl border border-amber-200 bg-gold-50 p-5 flex items-start gap-3 text-sm text-amber-950">
              <AlertCircle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
              <div className="space-y-2">
                <p>{listError}</p>
                <button
                  type="button"
                  onClick={loadData}
                  className="text-xs font-bold underline underline-offset-2 cursor-pointer"
                >
                  Retry
                </button>
              </div>
            </div>
          )}

          {!loadingList && !listError && reviews.length === 0 && (
            <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center">
              <MessageSquareText className="mx-auto h-9 w-9 text-slate-300" aria-hidden="true" />
              <p className="mt-4 font-display text-2xl font-medium text-navy-900">
                {filterCat === 'All'
                  ? 'No student reviews have been published yet.'
                  : `No approved reviews in "${filterCat}" yet.`}
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
                Submitted feedback is anonymous and enters a moderation queue. Approved reviews are labelled “Approved” once reviewed by a portal administrator.
              </p>
            </div>
          )}

          {!loadingList && !listError && reviews.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              {reviews.map((r) => (
                <article
                  key={r.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-navy-900">Anonymous Student</div>
                        <div className="text-xs text-slate-500">
                          {r.department} · {r.academicYear}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        Approved
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-navy-50 px-2.5 py-0.5 text-xs font-medium text-navy-800">
                        {r.category}
                      </span>
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`Rated ${r.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-4 w-4 ${
                              n <= r.rating ? 'fill-gold-500 text-gold-500' : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap break-words">
                      {r.feedback}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {new Date(r.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <span>Anonymous submission</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Anonymous Submission Form */}
        <section id="submit-feedback" className="grid gap-8 lg:grid-cols-12 scroll-mt-24">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-navy-900">
                Submit Anonymous Feedback
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-navy-50 px-3 py-1 text-[11px] font-semibold text-navy-800">
                <Lock className="h-3 w-3 text-gold-600" aria-hidden="true" />
                No Login Required
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              {/* Invisible honeypot field for basic bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website-hp">Leave this field empty</label>
                <input
                  id="website-hp"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="student-dept" className="block text-sm font-semibold text-navy-900">
                    Department
                  </label>
                  <select
                    id="student-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    disabled={submitting}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none disabled:opacity-60"
                  >
                    {MEC_DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="student-year" className="block text-sm font-semibold text-navy-900">
                    Academic Year
                  </label>
                  <select
                    id="student-year"
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    disabled={submitting}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none disabled:opacity-60"
                  >
                    {ACADEMIC_YEARS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="review-category" className="block text-sm font-semibold text-navy-900">
                  Organisation / Aspect Being Reviewed
                </label>
                <select
                  id="review-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ReviewCategory)}
                  disabled={submitting}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none disabled:opacity-60"
                >
                  {REVIEW_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold text-navy-900">Star Rating</span>
                <div className="mt-2 flex items-center gap-1.5">
                  {([1, 2, 3, 4, 5] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      disabled={submitting}
                      aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
                      onClick={() => setRating(n)}
                      className="rounded-md p-1 transition-transform hover:scale-110 cursor-pointer disabled:opacity-60"
                    >
                      <Star
                        className={`h-7 w-7 ${
                          n <= rating ? 'fill-gold-500 text-gold-500' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm font-semibold text-navy-900">{rating} / 5</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="review-feedback" className="block text-sm font-semibold text-navy-900">
                    Written Feedback
                  </label>
                  <span
                    className={`text-xs ${
                      feedback.trim().length < MIN_FEEDBACK_LENGTH
                        ? 'text-slate-400'
                        : feedback.trim().length > MAX_FEEDBACK_LENGTH
                        ? 'text-rose-700 font-semibold'
                        : 'text-emerald-700 font-medium'
                    }`}
                  >
                    {feedback.trim().length} / {MAX_FEEDBACK_LENGTH}
                  </span>
                </div>
                <textarea
                  id="review-feedback"
                  rows={4}
                  maxLength={MAX_FEEDBACK_LENGTH}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  disabled={submitting}
                  placeholder="Share honest, constructive feedback (15–2,000 characters). Please do not include phone numbers, emails, or personal identifiers."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none disabled:opacity-60"
                />
              </div>

              {/* Cloudflare Turnstile CAPTCHA */}
              <div>
                <span className="block text-sm font-semibold text-navy-900 mb-2">
                  Verification
                </span>
                <TurnstileWidget
                  action="submit_review"
                  resetKey={turnstileResetKey}
                  onToken={setTurnstileToken}
                />
              </div>

              {formNotice && (
                <div
                  role="status"
                  className={`rounded-lg p-3.5 text-xs font-medium flex items-start gap-2 ${
                    formNotice.type === 'error'
                      ? 'bg-rose-50 text-rose-800 border border-rose-200'
                      : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  }`}
                >
                  {formNotice.type === 'error' ? (
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{formNotice.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || !configured || !isTurnstileConfigured}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Submitting Feedback…' : 'Submit Anonymous Feedback'}
              </button>
            </form>
          </div>

          {/* Privacy & Moderation Info Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-navy-900 p-7 text-white space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
                <Info className="h-4 w-4" aria-hidden="true" />
                Privacy &amp; Moderation Notice
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">
                How Submissions Work
              </h3>
              <ul className="space-y-3 text-xs leading-relaxed text-slate-200">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Strictly anonymous:</strong> No name, email, roll number, or student login is collected or published.
                  </span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Moderated before publication:</strong> Every submission starts as <em>pending</em> and appears publicly only after administrator approval. Approved submissions are labelled <strong>“Approved”</strong> — they are not represented as identity-verified students.
                  </span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Abuse &amp; spam protection:</strong> Submissions use server-verified Cloudflare Turnstile, duplicate checks, and temporary non-reversible HMAC-hashed rate-limit records (raw IP addresses are never stored).
                  </span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Please protect your privacy:</strong> Do not paste personal contact details inside your written feedback.
                  </span>
                </li>
              </ul>

              <div className="pt-4 border-t border-white/10 text-xs text-slate-300 flex items-center justify-between gap-2">
                <span>Portal administrator?</span>
                <Link
                  to="/admin/reviews"
                  className="font-semibold text-amber-200 underline underline-offset-2 hover:text-white"
                >
                  Moderation Sign In →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
