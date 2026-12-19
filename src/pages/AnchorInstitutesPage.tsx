import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MapPin, Landmark, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import { ANCHOR_INSTITUTES } from '../data/partnerInstitutes';
import { usePageMeta } from '../components/usePageMeta';

export function AnchorInstitutesPage() {
  usePageMeta(
    'PALS Anchor Institutes (5 Verified)',
    'Official list of PALS Primary and Regional Anchor Institutes — IIT Madras, IIT Hyderabad, NIT Trichy, PSG College of Technology, and IIT Palakkad — and how they differ from Partner Institutes.'
  );

  return (
    <div>
      <PageHero
        eyebrow="PALS Network Architecture"
        title="PALS Anchor Institutes"
        subtitle="Leading engineering and research institutions that officially support PALS with venues, infrastructure, faculty expertise, and technical guidance."
        breadcrumbs={[
          { label: 'PALS Network' },
          { label: 'Anchor Institutes' },
        ]}
        badgeText="2 Primary · 3 Regional Anchors"
        actions={
          <>
            <Link
              to="/pals/partner-institutes"
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
            >
              Browse 80 Partner Institutes <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://palspgm.org/anchor-institutes/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
            >
              Official PALS Page <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* Category Distinction Table */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">Terminology Guide</div>
              <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">
                Anchor vs. Partner vs. Single-Event Participation
              </h2>
            </div>
            <CitationBadge sourceId="src-pals-anchors" />
          </div>
          <p className="text-sm leading-relaxed text-slate-600 max-w-3xl">
            These three institutional categories are <strong>not interchangeable</strong>. Using them accurately prevents misrepresenting a college’s official status.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Official Count</th>
                  <th className="px-5 py-3">Role in PALS</th>
                  <th className="px-5 py-3">Examples</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-5 py-4 font-semibold text-navy-900">Anchor Institutes (Primary &amp; Regional)</td>
                  <td className="px-5 py-4 font-bold text-navy-900">5</td>
                  <td className="px-5 py-4 text-slate-700">Provide venues, infrastructure, faculty support, technical guidance, research-park/TLC linkages, and regional hubs.</td>
                  <td className="px-5 py-4 text-slate-700">IIT Madras, IIT Hyderabad, NIT Trichy, PSG Tech, IIT Palakkad</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-navy-900">Partner Institutes (PIs)</td>
                  <td className="px-5 py-4 font-bold text-navy-900">80</td>
                  <td className="px-5 py-4 text-slate-700">Engineering institutions formally listed in PALS’ year-long network for student, faculty, and leadership engagements.</td>
                  <td className="px-5 py-4 text-slate-700">Muthayammal Engineering College, TCE Madurai, BMSIT Bengaluru, FISAT, etc.</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-navy-900">Single-Event Participating Colleges</td>
                  <td className="px-5 py-4 text-slate-500">Varies</td>
                  <td className="px-5 py-4 text-slate-700">Colleges that attend or host one individual lecture, workshop, or competition — this alone does <em>not</em> make them a Partner or Anchor Institute.</td>
                  <td className="px-5 py-4 text-slate-500">Not listed as PIs solely from one event notice</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Primary & Regional Anchor Cards */}
        <section className="space-y-6">
          <h2 className="font-display text-3xl font-semibold text-navy-900">Verified Anchor Institutes</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {ANCHOR_INSTITUTES.map((anchor) => {
              const isPrimary = anchor.role === 'Primary Anchor Institute';
              return (
                <article
                  key={anchor.id}
                  className={`rounded-2xl border p-7 flex flex-col justify-between ${
                    isPrimary ? 'border-navy-900/20 bg-navy-900 text-white' : 'border-slate-200 bg-white text-navy-900'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                          isPrimary ? 'bg-gold-500 text-navy-950' : 'bg-navy-50 text-navy-800 ring-1 ring-navy-100'
                        }`}
                      >
                        <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                        {anchor.role}
                      </span>
                      <CitationBadge sourceId="src-pals-anchors" dark={isPrimary} />
                    </div>
                    <h3 className={`mt-4 font-display text-2xl font-semibold ${isPrimary ? 'text-white' : 'text-navy-900'}`}>
                      {anchor.name}
                    </h3>
                    <div className={`mt-1.5 flex items-center gap-1.5 text-sm ${isPrimary ? 'text-amber-200' : 'text-slate-600'}`}>
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {anchor.location}
                    </div>
                    <p className={`mt-4 text-sm leading-relaxed ${isPrimary ? 'text-slate-200' : 'text-slate-600'}`}>
                      {anchor.supportSummary}
                    </p>
                  </div>

                  <div className={`mt-6 pt-4 border-t ${isPrimary ? 'border-white/10' : 'border-slate-100'}`}>
                    <a
                      href={anchor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                        isPrimary ? 'text-amber-200 hover:text-white' : 'text-navy-800 hover:text-gold-600'
                      }`}
                    >
                      Visit Official Website <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Note on VIT */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex items-start gap-3 text-sm text-slate-700">
          <ShieldCheck className="h-5 w-5 shrink-0 text-navy-700 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Note on VIT Vellore:</strong> VIT Vellore is <em>not</em> listed among PALS’ 5 Anchor Institutes or 80 Partner Institutes on palspgm.org as of December 2026. <Link to="/institutions/vit-vellore" className="font-semibold text-navy-800 underline underline-offset-2">Read the VIT verification note →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
