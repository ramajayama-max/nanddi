import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { LAST_VERIFIED_DATE, RESEARCH_SOURCES } from '../data/sources';
import { usePageMeta } from '../components/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'About This Portal',
    'Purpose, editorial verification rules, independence disclaimer, and technical architecture of the Engineering Beyond Academics student research portal.'
  );

  return (
    <div>
      <PageHero
        eyebrow="About the Project"
        title="About This Information Portal"
        subtitle="An independent, fact-checked educational resource designed to help Muthayammal Engineering College students understand the organisations, networks, and curriculum connected to transferable skills training."
        breadcrumbs={[{ label: 'About' }]}
        badgeText={`Verified ${LAST_VERIFIED_DATE}`}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-600">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Editorial Standards
            </div>
            <h2 className="font-display text-2xl font-semibold text-navy-900">Why Factual Restraint Matters</h2>
            <p className="text-sm leading-relaxed text-slate-700">
              Educational event pages frequently copy outdated partner counts, conflate separate programmes, or present organisation-wide CSR metrics as if they belonged to a single college workshop. This portal follows strict verification rules:
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              {[
                'Primary official sources checked directly before publication.',
                'All 80 PALS Partner Institutes extracted directly from the July 2026 official slides.',
                'Zero fabricated statistics, trainer names, event dates, or student reviews.',
                'Source discrepancies recorded openly rather than hidden silently.',
                'Verbatim preservation of all 20 lessons from Framework - PALS.pdf.',
              ].map((rule) => (
                <li key={rule} className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-navy-900 p-7 text-white space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Independence &amp; Architecture
            </div>
            <h2 className="font-display text-2xl font-semibold text-white">Not an Official Website</h2>
            <p className="text-sm leading-relaxed text-slate-200">
              <strong>Engineering Beyond Academics</strong> is an independent student information portal. It is <em>not</em> owned, operated, endorsed, or officially maintained by Muthayammal Engineering College, VIT Vellore, PALS, Naandi Foundation, Mahindra Group, or the K. C. Mahindra Education Trust.
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              Built as a static React + TypeScript + Vite + Tailwind CSS application with research datasets cleanly separated under <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-amber-200">src/data/</code> and a backend-ready review abstraction under <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-amber-200">src/services/reviewService.ts</code>.
            </p>
            <div className="pt-2 text-xs text-amber-200">
              Total traceable sources indexed: <strong>{RESEARCH_SOURCES.length}</strong> · Last verified: <strong>{LAST_VERIFIED_DATE}</strong>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <BookOpen className="h-6 w-6 shrink-0 text-gold-600 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-xl font-semibold text-navy-900">Ready to verify any fact yourself?</h3>
              <p className="text-sm text-slate-600">Inspect every official URL, publication note, and discrepancy in our Sources Ledger.</p>
            </div>
          </div>
          <Link to="/sources" className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors">
            Open Sources Ledger <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
