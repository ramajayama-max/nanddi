import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, HeartHandshake, MapPin, ShieldAlert, Sprout, Users, GraduationCap } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import { usePageMeta } from '../components/usePageMeta';

export function NaandiPage() {
  usePageMeta(
    'Naandi Foundation',
    'Verified profile of Naandi Foundation (est. 1998): history, board leadership, mission, education, youth employability, regenerative agriculture, safe drinking water, Mahindra Pride & PALS collaborations, and organisation-wide impact.'
  );

  return (
    <div>
      <PageHero
        eyebrow="Social Development Organisation"
        title="Naandi Foundation"
        subtitle="An Indian non-profit founded in 1998 and headquartered in Hyderabad, partnering with communities, governments, and corporations across 438 districts in 21 states."
        breadcrumbs={[
          { label: 'Organisations' },
          { label: 'Naandi Foundation' },
        ]}
        logo="naandi"
        badgeText="Established 1998 · 21 States"
        actions={
          <a
            href="https://naandi.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
          >
            Visit naandi.org <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* 1, 2, 3: About, History, Mission & Vision */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-600">01 · About Naandi</div>
            <h2 className="mt-1 font-display text-xl font-semibold text-navy-900">Community-Driven Transformation</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Naandi Foundation operates across tribal, rural, and urban communities in India. Its model begins with listening to local cultures, histories, and ecologies to build trust-based frameworks across education, employability, agriculture, and public services. <CitationBadge sourceId="src-naandi-home" />
            </p>
            <div className="mt-4 flex items-start gap-2 text-xs text-slate-500">
              <MapPin className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>502, Trendset Towers, Road No 2, Banjara Hills, Hyderabad – 500 034, Telangana, India</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-600">02 · History &amp; Leadership</div>
            <h2 className="mt-1 font-display text-xl font-semibold text-navy-900">Founded in 1998</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Founded in <strong>1998</strong> with <strong>Dr. K. Anji Reddy (1941–2013)</strong> as Founding Chairman. Current documented Board leadership includes: <CitationBadge sourceId="src-naandi-board" />
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
              <li><strong>Anand Mahindra</strong> — Chairman &amp; Life Trustee</li>
              <li><strong>Senapathy “Kris” Gopalakrishnan</strong> — Life Trustee</li>
              <li><strong>Satish Reddy</strong> — Life Trustee</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-navy-900 p-6 text-white">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-400">03 · Vision &amp; Long-Term Aspiration</div>
            <h2 className="mt-1 font-display text-xl font-semibold text-white">“Trust begets Transformation”</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              Naandi states its core purpose as working in tribal, rural, and urban regions to eradicate poverty and build dignity, equality, and resilience. Its published aspiration is to support 10 million girls with schooling and employment and 100 million farmers with planting 1 billion trees. <CitationBadge sourceId="src-naandi-home" dark />
            </p>
          </div>
        </section>

        {/* 4, 5, 6, 7: Major Programmes */}
        <section className="space-y-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">04–07 · Core Programme Verticals</div>
            <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">Education, Employability, Agriculture &amp; Water</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: GraduationCap,
                label: '05 · Education Initiatives',
                title: 'Project Nanhi Kali & Ensuring Children Learn',
                body: 'Naandi reports over 700,000 girls supported under Project Nanhi Kali to complete a decade of schooling, alongside 34.2 million learning hours for 171,000 girls during 2023–24, foundational learning programmes, sports (Toofaan Games), and 1 billion nutritious midday meals served in over 10,000 government schools.',
                src: 'src-naandi-home',
              },
              {
                icon: Users,
                label: '06 · Youth Employability & 07 · Skill Development',
                title: 'Job Factory & 21st-Century Skilling',
                body: 'Naandi’s nationwide Job Factory employability ecosystem — partnered with corporates such as Mahindra & Mahindra, Titan Company, and L’Oréal — delivers sector-specific skills (retail, IT, hospitality, teaching, etc.) alongside a 40-hour Employability & Life-Skills model focused on confidence, spoken English, critical thinking, and workplace readiness.',
                src: 'src-naandi-jobfactory',
              },
              {
                icon: Sprout,
                label: '04 · Livelihoods & Regenerative Agriculture',
                title: 'Araku Coffee & Arakunomics™',
                body: 'Aggregated tribal coffee farmers in Araku Valley around regenerative agriculture, planted 47.5 million trees, trained 35,000 women farmers in chemical-free “Good Food Corners”, and earned Rockefeller’s 2050 Food Vision Award plus IFT’s 2024 Seeding the Future Grand Prize.',
                src: 'src-naandi-home',
              },
              {
                icon: HeartHandshake,
                label: '04 · Water, Sanitation & Social Development',
                title: 'Safe Drinking Water & Healthcare',
                body: 'Naandi reports 3 million rural lives improved through access to safe drinking water (including Naandi Community Water Services), plus 1 million women and children impacted through healthcare, education, and research.',
                src: 'src-naandi-home',
              },
            ].map(({ icon: Icon, label, title, body, src }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-600">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-navy-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <CitationBadge sourceId={src} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8 & 9: Collaborations */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-600">08 · Mahindra Pride Collaboration</div>
            <h3 className="mt-1 font-display text-2xl font-semibold text-navy-900">Implementing Partner for Mahindra Pride</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Within the Mahindra Pride CSR livelihood initiative (supported by Mahindra &amp; Mahindra and the K. C. Mahindra Education Trust), Naandi Foundation serves as the implementing partner — delivering both the short-duration <strong>Mahindra Pride Classroom</strong> employability modules and the intensive 90-day <strong>Mahindra Pride School</strong> training centres.
            </p>
            <div className="mt-4">
              <Link to="/programmes/mahindra-pride-classroom" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600">
                Compare MPC &amp; MPS programmes <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-600">09 · PALS Collaboration</div>
            <h3 className="mt-1 font-display text-2xl font-semibold text-navy-900">Engineering Campus Workshops &amp; FDPs</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Public records from PALS Partner Institutes and academic institutions document Naandi Foundation collaborating with PALS to bring employability/skilling workshops and educator development sessions to engineering campuses. The supplied one-page <em>Transferable Skills Framework_FY 2027</em> carries the Naandi header and lists 20 two-hour lessons (40 hours total). <CitationBadge sourceId="src-framework-pdf" />
            </p>
          </div>
        </section>

        {/* 10: Organisation-Wide Impact + Scope Disclaimer */}
        <section className="rounded-2xl border border-slate-200 bg-navy-50/70 p-7 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gold-600">10 · Reported Organisation-Wide Impact</div>
              <h2 className="mt-1 font-display text-2xl font-semibold text-navy-900">Scale Across All Naandi Programmes</h2>
            </div>
            <CitationBadge sourceId="src-naandi-home" label="naandi.org (Dec 2026)" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: '438 / 21', label: 'Districts / States across India' },
              { value: '220 + 10k+', label: 'Full-time staff + community team' },
              { value: '610,000*', label: 'Women job-ready (bullet summary)' },
              { value: '300,000*', label: 'Youth trained for job readiness (strip)' },
              { value: '18,019', label: 'Classrooms for module-based learning' },
              { value: '3,000+', label: 'Employer & institutional partners' },
              { value: '1 Billion', label: 'Nutritious school meals served' },
              { value: '47.5M', label: 'Trees planted (85% survival rate)' },
            ].map((m) => (
              <div key={m.label} className="rounded-xl bg-white p-4 border border-slate-200">
                <div className="font-display text-2xl font-semibold text-navy-900">{m.value}</div>
                <div className="mt-1 text-xs text-slate-600">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-gold-50 p-4 text-xs leading-relaxed text-amber-950">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Important Scope Note:</strong> All figures above are <em>organisation-wide</em> metrics published on naandi.org across Naandi’s entire 25+ year history and multi-state portfolio. They must <strong>not</strong> be mistaken for participant counts or outcomes of the individual programme at Muthayammal Engineering College. *Naandi’s homepage simultaneously displays 300,000 (top highlight strip) and 610,000 (bullet summary) with differing phrasing; both are recorded transparently.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
