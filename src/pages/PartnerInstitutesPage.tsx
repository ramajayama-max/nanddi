import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ExternalLink,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  Image as ImageIcon,
  X,
  ArrowRight,
  Info,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import {
  PARTNER_INSTITUTES,
  PALS_ROSTER_META,
  RegionGroup,
} from '../data/partnerInstitutes';
import { usePageMeta } from '../components/usePageMeta';

const STATE_FILTERS: ('All' | RegionGroup)[] = [
  'All',
  'Tamil Nadu',
  'Puducherry',
  'Karnataka',
  'Kerala',
  'Telangana',
  'Andhra Pradesh',
  'Nepal',
];

const REGION_FILTERS: ('All' | 'South India' | 'International (Nepal)')[] = [
  'All',
  'South India',
  'International (Nepal)',
];

export function PartnerInstitutesPage() {
  usePageMeta(
    'PALS Partner Institutes Directory (80 Verified)',
    'Complete searchable directory of all 80 PALS Partner Institutes extracted directly from the official July 2026 PALS roster slides on palspgm.org/partner-institutes/.'
  );

  const [query, setQuery] = useState('');
  const [selectedState, setSelectedState] = useState<'All' | RegionGroup>('All');
  const [selectedRegion, setSelectedRegion] = useState<'All' | 'South India' | 'International (Nepal)'>('All');
  const [showMapModal, setShowMapModal] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PARTNER_INSTITUTES.filter((inst) => {
      if (selectedState !== 'All' && inst.state !== selectedState) return false;
      if (selectedRegion !== 'All' && inst.region !== selectedRegion) return false;
      if (!q) return true;
      return (
        inst.name.toLowerCase().includes(q) ||
        inst.city.toLowerCase().includes(q) ||
        inst.shortCode.toLowerCase().includes(q) ||
        inst.state.toLowerCase().includes(q)
      );
    });
  }, [query, selectedState, selectedRegion]);

  return (
    <div>
      <PageHero
        eyebrow="PALS Network Directory"
        title="PALS Partner Institutes"
        subtitle="Complete official roster of all 80 engineering institutions extracted directly from the July 2026 slides published on palspgm.org/partner-institutes/ — searchable by name, city, code, state, and region."
        breadcrumbs={[
          { label: 'PALS Network' },
          { label: 'Partner Institutes (80)' },
        ]}
        badgeText="80 / 80 Extracted & Verified"
        actions={
          <>
            <button
              type="button"
              onClick={() => setShowMapModal(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors cursor-pointer"
            >
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
              View Official July 2026 PALS Map
            </button>
            <a
              href={PALS_ROSTER_META.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
            >
              palspgm.org source <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        {/* Discrepancy & Category Distinction */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-amber-200 bg-gold-50 p-4 flex items-start gap-3 text-xs leading-relaxed text-amber-950">
            <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
            <div>
              <strong>Homepage vs. Official Roster Note:</strong> {PALS_ROSTER_META.homepageDiscrepancyNote} Additionally, two colleges grouped under “TAMIL NADU” in PALS’ slides (MVIT &amp; SMVEC) are physically located in the Union Territory of <strong>Puducherry</strong>; both facts are preserved cleanly.
            </div>
          </div>
          <div className="rounded-xl border border-navy-100 bg-navy-50/70 p-4 flex items-start justify-between gap-3 text-xs leading-relaxed text-navy-900">
            <div className="flex items-start gap-3">
              <Info className="h-4.5 w-4.5 shrink-0 text-navy-700 mt-0.5" aria-hidden="true" />
              <div>
                <strong>Not Interchangeable Categories:</strong> <em>Partner Institutes</em> (80) collaborate year-long; <em>Anchor Institutes</em> (5) provide premier venues and resources (IITM, IITH, NITT, PSG Tech, IIT Palakkad); colleges attending a single event are neither.
              </div>
            </div>
            <Link to="/pals/anchor-institutes" className="shrink-0 font-bold text-navy-800 underline underline-offset-2 whitespace-nowrap">
              Anchor list →
            </Link>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Total Verified', val: 80, active: selectedState === 'All' && selectedRegion === 'All' },
            { label: 'Tamil Nadu', val: 38, state: 'Tamil Nadu' as RegionGroup },
            { label: 'Karnataka', val: 17, state: 'Karnataka' as RegionGroup },
            { label: 'Kerala', val: 12, state: 'Kerala' as RegionGroup },
            { label: 'AP / Telangana', val: 10 },
            { label: 'Puducherry + Nepal', val: '2 + 1' },
          ].map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                if (s.label === 'Total Verified') {
                  setSelectedState('All');
                  setSelectedRegion('All');
                } else if (s.state) {
                  setSelectedState(s.state);
                  setSelectedRegion('All');
                }
              }}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                s.state || s.label === 'Total Verified' ? 'cursor-pointer hover:border-navy-600' : 'cursor-default'
              } ${
                s.active || (s.state && selectedState === s.state)
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-200 bg-white text-navy-900'
              }`}
            >
              <div className="font-display text-2xl font-semibold">{s.val}</div>
              <div className={`text-[11px] font-medium ${s.active || (s.state && selectedState === s.state) ? 'text-amber-200' : 'text-slate-500'}`}>
                {s.label}
              </div>
            </button>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="md:col-span-6 relative">
              <label htmlFor="partner-search" className="sr-only">
                Search partner institutes
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                id="partner-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by institution name, city, or short code (e.g. Muthayammal, MEC, Mysuru)..."
                className="w-full rounded-lg border border-slate-300 bg-paper py-2.5 pl-10 pr-4 text-sm text-navy-900 placeholder:text-slate-400 focus:border-navy-700 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="state-filter" className="sr-only">Filter by state or country</label>
              <select
                id="state-filter"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value as 'All' | RegionGroup)}
                className="w-full rounded-lg border border-slate-300 bg-paper px-3 py-2.5 text-sm font-medium text-navy-900 focus:border-navy-700 focus:bg-white focus:outline-none"
              >
                {STATE_FILTERS.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'All States / Countries (80)' : st}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="region-filter" className="sr-only">Filter by region</label>
              <select
                id="region-filter"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value as 'All' | 'South India' | 'International (Nepal)')}
                className="w-full rounded-lg border border-slate-300 bg-paper px-3 py-2.5 text-sm font-medium text-navy-900 focus:border-navy-700 focus:bg-white focus:outline-none"
              >
                {REGION_FILTERS.map((rg) => (
                  <option key={rg} value={rg}>
                    {rg === 'All' ? 'All Regions' : rg}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Showing <strong className="text-navy-900">{filtered.length}</strong> of <strong>{PARTNER_INSTITUTES.length}</strong> verified PALS Partner Institutes
            </span>
            {(query || selectedState !== 'All' || selectedRegion !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedState('All');
                  setSelectedRegion('All');
                }}
                className="font-semibold text-navy-800 underline underline-offset-2 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Directory Cards Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="font-display text-xl text-navy-900">No matching partner institutes found.</p>
            <p className="mt-1 text-sm text-slate-600">Try clearing your search term or switching state/region filters.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((inst) => {
              const isMec = inst.shortCode === 'MEC';
              return (
                <article
                  key={inst.id}
                  className={`rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                    isMec
                      ? 'border-emerald-400 bg-emerald-50/40 ring-1 ring-emerald-200'
                      : 'border-slate-200 bg-white hover:border-navy-600/40'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex rounded-md bg-navy-900 px-2 py-0.5 text-[10px] font-bold tracking-wider text-gold-400">
                        #{String(inst.id).padStart(2, '0')} · {inst.shortCode}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          isMec
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-navy-50 text-navy-700'
                        }`}
                      >
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        {isMec ? 'Primary · Verified' : 'Roster Verified'}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-navy-900">
                      {inst.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-600" aria-hidden="true" />
                      <span>
                        {inst.city}, <strong>{inst.state}</strong>
                      </span>
                    </div>

                    {inst.note && (
                      <p className="mt-2.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] leading-relaxed text-slate-600 border border-slate-200/80">
                        {inst.note}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    {inst.website ? (
                      <a
                        href={inst.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-navy-800 hover:text-gold-600 transition-colors"
                        title={
                          inst.websiteStatus === 'waf-protected'
                            ? 'Official site (behind bot protection / WAF)'
                            : inst.websiteStatus === 'search-confirmed'
                            ? 'Official domain confirmed via institutional search'
                            : 'Official website verified HTTP 200'
                        }
                      >
                        Official Website
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-slate-400">Official website not verified</span>
                    )}

                    <a
                      href={PALS_ROSTER_META.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-navy-900 underline underline-offset-2"
                    >
                      {inst.slideSource.match(/Slide \d+/)?.[0] ?? 'Source'}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Source Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
          <div className="flex items-center gap-2">
            <span>Primary extraction source: {PALS_ROSTER_META.sourceDate}.</span>
            <CitationBadge sourceId="src-pals-partners" />
          </div>
          <Link to="/pals/anchor-institutes" className="inline-flex items-center gap-1.5 font-bold text-navy-900 hover:text-gold-600">
            View 5 Anchor Institutes <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Modal: Official PALS Footprint Image */}
      {showMapModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Official PALS July 2026 Footprint Map"
          onClick={() => setShowMapModal(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-navy-900">
                  Official PALS Partner Footprint (July 2026)
                </h2>
                <p className="text-xs text-slate-500">
                  Reproduced directly from palspgm.org/wp-content/uploads/2026/07/PALSFOOTPRINT.pptx.png
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowMapModal(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src="/images/pals-footprint-2026.png"
              alt="Official PALS 80 Partner Institutes footprint map uploaded July 2026 showing TN 40, AP/TG 10, KL 12, KA 17, and Nepal 1"
              className="w-full rounded-xl border border-slate-200"
            />
          </div>
        </div>
      )}
    </div>
  );
}
