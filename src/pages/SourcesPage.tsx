import { useState } from 'react';
import { ExternalLink, AlertTriangle, ShieldCheck, FileText, EyeOff } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  LAST_VERIFIED_DATE,
  RESEARCH_SOURCES,
  ResearchSource,
} from '../data/sources';
import { DATA_DISCREPANCIES, UNVERIFIED_AND_OMITTED_ITEMS } from '../data/organisations';
import { usePageMeta } from '../components/usePageMeta';

const CATEGORIES: ('All' | ResearchSource['category'])[] = [
  'All',
  'Muthayammal Engineering College',
  'VIT Vellore',
  'PALS',
  'Naandi Foundation',
  'Mahindra & KCMET',
  'Framework Document',
];

export function SourcesPage() {
  usePageMeta(
    'Sources & Verification Ledger',
    'Complete traceable registry of primary official sources, publication dates, access dates, documented data discrepancies, and unverified/omitted items.'
  );

  const [category, setCategory] = useState<'All' | ResearchSource['category']>('All');

  const visible =
    category === 'All'
      ? RESEARCH_SOURCES
      : RESEARCH_SOURCES.filter((s) => s.category === category);

  return (
    <div>
      <PageHero
        eyebrow="Research Transparency"
        title="Sources & Verification Ledger"
        subtitle={`Every important claim across this portal links back to a primary official webpage or supplied source document. All URLs and roster figures were last verified on ${LAST_VERIFIED_DATE}.`}
        breadcrumbs={[{ label: 'Sources & References' }]}
        badgeText={`${RESEARCH_SOURCES.length} Traceable Sources`}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        {/* Category Filters */}
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-navy-900 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-600/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visible.map((src) => (
              <article
                key={src.id}
                id={src.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-navy-50 px-2.5 py-0.5 text-[11px] font-bold text-navy-800">
                      <ShieldCheck className="h-3 w-3 text-gold-600" aria-hidden="true" />
                      {src.category}
                    </span>
                    <h2 className="mt-2 font-display text-xl font-semibold text-navy-900">
                      {src.title}
                    </h2>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span><strong>Publisher:</strong> {src.publisher}</span>
                      {src.publicationDate && (
                        <span><strong>Published:</strong> {src.publicationDate}</span>
                      )}
                      <span><strong>Accessed:</strong> {src.accessDate}</span>
                    </div>
                  </div>

                  {src.url ? (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-paper px-3 py-2 text-xs font-bold text-navy-900 hover:bg-navy-50 transition-colors shrink-0"
                    >
                      Open Source <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 shrink-0">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      Supplied PDF
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-slate-700">
                  <strong>Supports:</strong> {src.supports}
                </p>

                {src.note && (
                  <div className="rounded-lg bg-gold-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 border border-amber-200">
                    <strong>Research note:</strong> {src.note}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Discrepancies */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Reconciled Source Differences
          </div>
          <h2 className="font-display text-3xl font-semibold text-navy-900">Documented Data Discrepancies</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {DATA_DISCREPANCIES.map((d) => (
              <div key={d.topic} className="rounded-xl border border-amber-200 bg-gold-50/70 p-5">
                <h3 className="font-display text-lg font-semibold text-amber-950">{d.topic}</h3>
                <p className="mt-2 text-xs leading-relaxed text-amber-900">{d.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Unverified & Intentionally Omitted */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            <EyeOff className="h-4 w-4" aria-hidden="true" />
            Transparency Ledger
          </div>
          <h2 className="font-display text-3xl font-semibold text-navy-900">Unverified &amp; Intentionally Omitted Information</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Item</th>
                  <th className="px-4 py-3">Verification Status</th>
                  <th className="px-4 py-3">Reason / Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {UNVERIFIED_AND_OMITTED_ITEMS.map((u) => (
                  <tr key={u.item}>
                    <td className="px-4 py-3 font-medium text-navy-900">{u.item}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {u.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-slate-600">{u.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
