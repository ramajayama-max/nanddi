import { FormEvent, useEffect, useState } from 'react';
import {
  Star,
  ShieldAlert,
  Trash2,
  Database,
  CheckCircle2,
  MessageSquareText,
  Lock,
  Info,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  MEC_DEPARTMENTS,
  REVIEW_CATEGORIES,
  ReviewCategory,
  reviewService,
  StudentReview,
} from '../services/reviewService';
import { usePageMeta } from '../components/usePageMeta';

export function ReviewsPage() {
  usePageMeta(
    'Student Experiences & Reviews',
    'Static student review and feedback interface designed for future moderated backend integration (PostgreSQL / Supabase / Neon / REST API). Zero fabricated reviews.'
  );

  const [published, setPublished] = useState<StudentReview[]>([]);
  const [drafts, setDrafts] = useState<StudentReview[]>([]);
  const [filterCat, setFilterCat] = useState<'All' | ReviewCategory>('All');

  // Form state
  const [name, setName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [department, setDepartment] = useState(MEC_DEPARTMENTS[2]);
  const [academicYear, setAcademicYear] = useState('III Year');
  const [category, setCategory] = useState<ReviewCategory>('Overall Event Experience');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [feedback, setFeedback] = useState('');
  const [consent, setConsent] = useState(false);
  const [formNotice, setFormNotice] = useState<{ type: 'error' | 'draft'; text: string } | null>(null);

  useEffect(() => {
    reviewService.listPublishedReviews().then(setPublished);
    setDrafts(reviewService.listLocalDrafts());
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!feedback.trim() || feedback.trim().length < 15) {
      setFormNotice({
        type: 'error',
        text: 'Please write at least 15 characters of feedback before saving a local draft preview.',
      });
      return;
    }
    if (!consent) {
      setFormNotice({
        type: 'error',
        text: 'Please tick the consent checkbox acknowledging this is a local-only draft preview.',
      });
      return;
    }
    const saved = reviewService.saveLocalDraft({
      name,
      isAnonymous,
      department,
      academicYear,
      category,
      rating,
      feedback,
      consentGiven: consent,
    });
    setDrafts((prev) => [saved, ...prev]);
    setName('');
    setFeedback('');
    setConsent(false);
    setFormNotice({
      type: 'draft',
      text: 'Saved as a LOCAL DRAFT on this device only (browser localStorage). It has NOT been submitted to a server, reviewed, or published publicly.',
    });
  };

  const handleDeleteDraft = (id: string) => {
    reviewService.deleteLocalDraft(id);
    setDrafts((prev) => prev.filter((d) => d.id !== id));
  };

  const visibleDrafts =
    filterCat === 'All' ? drafts : drafts.filter((d) => d.category === filterCat);

  return (
    <div>
      <PageHero
        eyebrow="Student Corner"
        title="Student Experiences & Reviews"
        subtitle="A static, honest review interface prepared for future moderated backend integration. Zero reviews are fabricated."
        breadcrumbs={[
          { label: 'Student Corner' },
          { label: 'Reviews & Feedback' },
        ]}
        badgeText="Static Phase · No Backend Connected"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Static Phase Banner */}
        <div className="rounded-xl border border-amber-200 bg-gold-50 p-5 flex items-start gap-3 text-sm text-amber-950">
          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
          <div>
            <strong>Static Development Phase:</strong> Public review submission, moderation, and storage are <em>not yet active</em>. No database or backend endpoint is connected in this release, and no fake success messages are shown. You may optionally save a <strong>local draft preview</strong> in your browser’s localStorage — it stays strictly on this device and is never published publicly.
          </div>
        </div>

        {/* Category Filter Strip */}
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

        {/* Published Reviews Empty State */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold text-navy-900">Published Reviews</h2>
            <span className="text-xs font-semibold text-slate-500">0 verified reviews published</span>
          </div>

          {published.length === 0 && (
            <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center">
              <MessageSquareText className="mx-auto h-9 w-9 text-slate-300" aria-hidden="true" />
              <p className="mt-4 font-display text-2xl font-medium text-navy-900">
                No student reviews have been published yet.
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
                Real feedback about Naandi Foundation, Mahindra Pride Classroom, PALS, programme trainers, teaching methodology, and overall event experience will appear here after backend moderation and student verification are activated.
              </p>
            </div>
          )}
        </section>

        {/* Local On-Device Drafts (only visible if user saved one) */}
        {visibleDrafts.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-semibold text-navy-900">
                  Your Local Draft Previews (This Device Only)
                </h2>
                <p className="text-xs text-slate-500">
                  Stored in browser localStorage — NOT submitted publicly or visible to other visitors.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  reviewService.clearLocalDrafts();
                  setDrafts([]);
                }}
                className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
              >
                Clear all local drafts
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {visibleDrafts.map((d) => (
                <article key={d.id} className="rounded-xl border border-amber-300 bg-amber-50/40 p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-navy-900">{d.displayName}</div>
                      <div className="text-xs text-slate-600">
                        {d.department} · {d.academicYear}
                      </div>
                    </div>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
                      Local Draft Only
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-navy-800 border border-slate-200">
                      {d.category}
                    </span>
                    <div className="flex items-center gap-0.5" aria-label={`Rated ${d.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`h-4 w-4 ${n <= d.rating ? 'fill-gold-500 text-gold-500' : 'text-slate-300'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">{d.feedback}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-amber-200/60 text-xs text-slate-500">
                    <span>{new Date(d.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteDraft(d.id)}
                      className="inline-flex items-center gap-1 font-semibold text-rose-700 hover:underline cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete draft
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Review Submission UI */}
        <section id="submit-feedback" className="grid gap-8 lg:grid-cols-12 scroll-mt-24">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-navy-900">
                Feedback Form Preview
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Local Preview Only
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              This form previews how students will submit feedback once the backend is activated. Saving below writes only to your browser’s local storage.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="flex items-center gap-2.5 rounded-lg bg-slate-50 p-3 border border-slate-200">
                <input
                  id="anonymous-toggle"
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-navy-900"
                />
                <label htmlFor="anonymous-toggle" className="text-sm font-medium text-navy-900 cursor-pointer">
                  Submit anonymously (hide my name on preview card)
                </label>
              </div>

              {!isAnonymous && (
                <div>
                  <label htmlFor="student-name" className="block text-sm font-semibold text-navy-900">
                    Display Name <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya R."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none"
                  />
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="student-dept" className="block text-sm font-semibold text-navy-900">
                    Department
                  </label>
                  <select
                    id="student-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none"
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
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none"
                  >
                    {['I Year', 'II Year', 'III Year', 'IV Year', 'PG / Alumni'].map((yr) => (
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
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none"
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
                      aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
                      onClick={() => setRating(n)}
                      className="rounded-md p-1 transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Star
                        className={`h-7 w-7 ${n <= rating ? 'fill-gold-500 text-gold-500' : 'text-slate-300'}`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm font-semibold text-navy-900">{rating} / 5</span>
                </div>
              </div>

              <div>
                <label htmlFor="review-feedback" className="block text-sm font-semibold text-navy-900">
                  Written Feedback
                </label>
                <textarea
                  id="review-feedback"
                  rows={4}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Share honest, constructive thoughts on what worked well and what could be improved..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-700 focus:outline-none"
                />
              </div>

              <div className="flex items-start gap-2.5">
                <input
                  id="consent-check"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-navy-900"
                />
                <label htmlFor="consent-check" className="text-xs leading-relaxed text-slate-600 cursor-pointer">
                  I understand this website is currently static: saving this form stores a local preview <strong>only on this device</strong> and does not submit or publish anything online.
                </label>
              </div>

              {formNotice && (
                <div
                  role="status"
                  className={`rounded-lg p-3.5 text-xs font-medium ${
                    formNotice.type === 'error'
                      ? 'bg-rose-50 text-rose-800 border border-rose-200'
                      : 'bg-amber-50 text-amber-950 border border-amber-300'
                  }`}
                >
                  {formNotice.text}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-800 cursor-pointer"
              >
                Save Local Draft Preview (Not Submitted Online)
              </button>
            </form>
          </div>

          {/* Future Backend Architecture Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-navy-900 p-7 text-white space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
                <Database className="h-4 w-4" aria-hidden="true" />
                Future Backend Architecture
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">Ready to Connect Later</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                All review calls are isolated behind <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-amber-200">src/services/reviewService.ts</code>. When ready, a backend using <strong>PostgreSQL, Supabase, Neon, or a REST API</strong> can replace the static adapter without rebuilding the UI.
              </p>
              <ul className="space-y-2 text-xs text-slate-200">
                {[
                  'Moderated student review submissions',
                  'Admin approval queue (pending → published)',
                  'Edit & delete workflows with audit history',
                  'Spam prevention & rate limiting',
                  'Verified student account option (college email)',
                  'Aggregated star-rating calculations',
                  'Category filtering, sorting & anonymous toggle',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-lg bg-white/5 p-3.5 text-[11px] leading-relaxed text-slate-300 ring-1 ring-white/10 flex gap-2">
                <Info className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                <span>
                  Security practice: No administrator credentials, API secrets, or database connection strings exist anywhere in frontend source code.
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
