import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
  MessageSquareText,
  FileSearch,
  ExternalLink,
} from 'lucide-react';
import { usePageMeta } from '../components/usePageMeta';
import { LogoBadge } from '../components/LogoBadge';
import { CitationBadge } from '../components/CitationBadge';
import { RelationshipMap } from '../components/RelationshipMap';
import { LAST_VERIFIED_DATE, RESEARCH_SOURCES } from '../data/sources';
import { PALS_ROSTER_META } from '../data/partnerInstitutes';
import { FRAMEWORK_META } from '../data/framework';

export function HomePage() {
  usePageMeta(
    'Engineering Beyond Academics',
    'An independent student research portal covering Muthayammal Engineering College, VIT Vellore, PALS, Naandi Foundation, Mahindra Group, Mahindra Pride Classroom, and the 40-hour Transferable Skills Framework.'
  );

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-xl sm:rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200 ring-1 ring-white/15">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                Independent Student Research Portal · Verified {LAST_VERIFIED_DATE}
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.7rem]">
                Engineering Beyond Academics
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
                Understanding the institutions, initiatives and transferable skills shaping professional opportunities for engineering students.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">
                Built primarily for students of <strong className="text-white">Muthayammal Engineering College (Autonomous), Rasipuram</strong>. Every institutional fact, partner count, and curriculum module on this portal is traced to primary official sources — with unverified claims explicitly omitted or flagged.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/framework"
                  className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 shadow-sm transition-colors hover:bg-gold-400"
                >
                  Explore 40-Hour Framework
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/pals/partner-institutes"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  Browse 80 PALS Institutes
                </Link>
              </div>
            </div>

            {/* Primary Institution Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-navy-950/75 p-6 shadow-2xl">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-400">
                  <span>Primary Institutional Context</span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-300 ring-1 ring-emerald-400/20">
                    PALS Partner Roster
                  </span>
                </div>
                <div className="mt-4">
                  <LogoBadge org="mec" size="lg" className="w-full justify-center" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-white">
                  Muthayammal Engineering College
                </h2>
                <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                  Kakkaveri, Rasipuram, Namakkal District, Tamil Nadu – 637 408
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg bg-white/5 p-3 ring-1 ring-white/10">
                    <div className="text-slate-400">Established</div>
                    <div className="mt-0.5 text-base font-bold text-white">2000</div>
                  </div>
                  <div className="rounded-lg bg-white/5 p-3 ring-1 ring-white/10">
                    <div className="text-slate-400">TNEA Code</div>
                    <div className="mt-0.5 text-base font-bold text-white">2610</div>
                  </div>
                  <div className="rounded-lg bg-white/5 p-3 ring-1 ring-white/10">
                    <div className="text-slate-400">NAAC (2nd Cycle)</div>
                    <div className="mt-0.5 text-base font-bold text-white">‘A’ Grade</div>
                  </div>
                  <div className="rounded-lg bg-white/5 p-3 ring-1 ring-white/10">
                    <div className="text-slate-400">Status</div>
                    <div className="mt-0.5 text-base font-bold text-white">Autonomous</div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <Link
                    to="/institutions/muthayammal"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-200 hover:text-white transition-colors"
                  >
                    Read full MEC profile
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <CitationBadge sourceId="src-mec-accred" dark />
                </div>
              </div>
            </div>
          </div>

          {/* Verified Key Metrics Strip */}
          <div className="mt-14 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: `${PALS_ROSTER_META.verifiedCount}`, label: 'PALS Partner Institutes', sub: 'Official July 2026 roster', src: 'src-pals-partners' },
              { value: '5', label: 'PALS Anchor Institutes', sub: '2 primary · 3 regional', src: 'src-pals-anchors' },
              { value: `${FRAMEWORK_META.totalHours} hrs`, label: 'Transferable Skills Framework', sub: '20 lessons × 2 hours (FY 2027)', src: 'src-framework-pdf' },
              { value: `${RESEARCH_SOURCES.length}`, label: 'Traceable Primary Sources', sub: `Verified ${LAST_VERIFIED_DATE}`, src: 'src-pals-home' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-3xl font-semibold text-white">{stat.value}</span>
                  <CitationBadge sourceId={stat.src} label="Ref" dark />
                </div>
                <div className="mt-1 text-sm font-semibold text-amber-200">{stat.label}</div>
                <div className="mt-0.5 text-xs text-slate-400">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIX DEDICATED ORGANISATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">
            Institutions, Organisations &amp; Programmes
          </div>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Six distinct entities, researched separately
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Each institution and organisation below serves a distinct role in higher education, social development, corporate social responsibility, or employability training — with its own dedicated page.
          </p>
        </div>

        {/* Prominent pair: MEC & VIT Vellore */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="card-hover flex flex-col justify-between rounded-2xl border-2 border-navy-900/15 bg-white p-7 shadow-xs">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <LogoBadge org="mec" size="sm" />
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                  Primary Institution · PALS Partner
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-navy-900">
                Muthayammal Engineering College
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Established in 2000 in Rasipuram, Namakkal District, Tamil Nadu. Autonomous institution affiliated to Anna University, Chennai; NAAC ‘A’ Grade (2nd Cycle, Oct 2022) with NBA-accredited programmes and a structured Training &amp; Placement Cell. Confirmed on Slide 3 of the July 2026 PALS Partner Institutes roster.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <Link
                to="/institutions/muthayammal"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600 transition-colors"
              >
                Explore MEC Profile <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <CitationBadge sourceId="src-mec-glance" />
            </div>
          </article>

          <article className="card-hover flex flex-col justify-between rounded-2xl border-2 border-navy-900/15 bg-white p-7 shadow-xs">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <LogoBadge org="vit" size="sm" />
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                  Independent University Ecosystem
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-navy-900">
                VIT Vellore
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Founded in 1984 as Vellore Engineering College and conferred Deemed-to-be-University status in 2001 under Section 3 of the UGC Act, 1956. Covered here as a major engineering education reference — <strong className="text-navy-900">not</strong> verified as a PALS Partner, Anchor Institute, or organiser of the MEC–Naandi event.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <Link
                to="/institutions/vit-vellore"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600 transition-colors"
              >
                Explore VIT Profile <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <CitationBadge sourceId="src-vit-about" />
            </div>
          </article>
        </div>

        {/* Remaining four: PALS, Naandi, Mahindra Group, MPC */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              logo: 'pals' as const,
              tag: 'Academic Network',
              title: 'PALS',
              desc: 'Pan IIT Alumni Leadership Series — volunteer-led IIT alumni initiative (15th year in 2026–27) connecting 80 partner institutes with Anchor Institutes and industry.',
              to: '/organisations/pals',
              src: 'src-pals-home',
            },
            {
              logo: 'naandi' as const,
              tag: 'Non-Profit Partner',
              title: 'Naandi Foundation',
              desc: 'Established in 1998 in Hyderabad, working across 438 districts in 21 states in education, youth employability, regenerative agriculture, and safe drinking water.',
              to: '/organisations/naandi',
              src: 'src-naandi-home',
            },
            {
              logo: 'mahindra' as const,
              tag: 'Corporate CSR',
              title: 'Mahindra Group',
              desc: 'Global federation guided by the "Rise" philosophy. Distinguishes core business activities from CSR education and livelihood initiatives with KCMET and Naandi.',
              to: '/organisations/mahindra',
              src: 'src-mahindra-about',
            },
            {
              logo: null,
              tag: 'Employability Programme',
              title: 'Mahindra Pride Classroom',
              desc: 'Short-duration employability, life skills, communication, and interview-readiness programme implemented by Naandi — distinct from 90-day Mahindra Pride Schools.',
              to: '/programmes/mahindra-pride-classroom',
              src: 'src-kcmet-mpc',
            },
          ].map((org) => (
            <article key={org.title} className="card-hover flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
              <div>
                <div className="h-12 flex items-center">
                  {org.logo ? (
                    <LogoBadge org={org.logo} size="sm" />
                  ) : (
                    <div className="inline-flex h-12 items-center gap-2 rounded-xl bg-gold-50 px-3 text-gold-600 ring-1 ring-amber-200">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-900">MPC Programme</span>
                    </div>
                  )}
                </div>
                <div className="mt-4 text-[11px] font-bold uppercase tracking-wider text-gold-600">{org.tag}</div>
                <h3 className="mt-1 font-display text-xl font-semibold text-navy-900">{org.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{org.desc}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <Link to={org.to} className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800 hover:text-gold-600">
                  View section <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <CitationBadge sourceId={org.src} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PALS & NAANDI COLLABORATION + 40-HOUR FRAMEWORK PREVIEW */}
      <section className="border-y border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">
                Supplied Curriculum · FY 2027
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                40-Hour Transferable Skills Framework
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Directly extracted verbatim from the supplied one-page document <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm font-medium text-navy-900">Framework - PALS.pdf</code> (titled <em>Transferable Skills Framework_FY 2027</em>). Balanced evenly across 20 two-hour modules.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-paper p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-navy-700">Life Skills</div>
                  <div className="mt-1 font-display text-3xl font-semibold text-navy-900">10 Lessons</div>
                  <div className="text-sm text-slate-600">20 hours (50%) · Lessons 1–6 &amp; 17–20</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-paper p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-gold-600">Career &amp; Business Skills</div>
                  <div className="mt-1 font-display text-3xl font-semibold text-navy-900">10 Lessons</div>
                  <div className="text-sm text-slate-600">20 hours (50%) · Lessons 7–16</div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/framework"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  Open Full Curriculum Dashboard
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/teaching-methodology"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
                >
                  Teaching Methodology
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-navy-900 p-6 text-white shadow-lg">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gold-400">
                  <span>Framework Structure Overview</span>
                  <span className="text-slate-300">20 × 2 hrs = 40 hrs</span>
                </div>
                <div className="mt-5 space-y-4">
                  {[
                    {
                      title: '1. Life Skills — Core Foundations',
                      range: 'Lessons 1–6 · 12 Hours',
                      items: 'Self Awareness · Body Language & Grooming · Greetings & Small Talks · Goal Setting · Art of speaking · Professional Communication',
                      color: 'bg-sky-400',
                      width: '30%',
                    },
                    {
                      title: '2. Career & Business Skills',
                      range: 'Lessons 7–16 · 20 Hours',
                      items: 'Resume Preparation · Interviews I & II · Practice · Group Discussion · Job Opportunity · Workplace Ethics · Meetings · MOM & Report Writing · Presenting a Project',
                      color: 'bg-gold-400',
                      width: '50%',
                    },
                    {
                      title: '3. Additional Life Skills',
                      range: 'Lessons 17–20 · 8 Hours',
                      items: 'Money Management · Problem Solving · Critical Thinking · Conflict Management',
                      color: 'bg-emerald-400',
                      width: '20%',
                    },
                  ].map((band) => (
                    <div key={band.title} className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{band.title}</span>
                        <span className="text-xs font-medium text-amber-200">{band.range}</span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div className={`h-full rounded-full ${band.color}`} style={{ width: band.width }} />
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{band.items}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ORGANISATIONAL RELATIONSHIP MAP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl mb-8">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">
            Verified Relationship Architecture
          </div>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            How these organisations connect
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Select any node below to inspect its documented role and primary source. Collaboration does not mean ownership — and VIT Vellore is shown separately because no verified PALS–MEC event link was established.
          </p>
        </div>
        <RelationshipMap />
      </section>

      {/* PARTNER NETWORK + STUDENT BENEFITS */}
      <section className="border-t border-slate-200 bg-navy-50/50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* PALS Partner Snapshot */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-600">
                <Network className="h-4 w-4" aria-hidden="true" />
                Verified PALS Network Snapshot
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-navy-900">
                80 Partner Institutes &amp; 5 Anchor Institutes
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Extracted directly from the July 2026 official slides published on <a href="https://palspgm.org/partner-institutes/" target="_blank" rel="noopener noreferrer" className="font-medium text-navy-800 underline underline-offset-2">palspgm.org/partner-institutes</a>. Note that the PALS homepage animated counter still displays “75+”.
              </p>

              <div className="mt-5 space-y-2.5">
                {PALS_ROSTER_META.groupBreakdown.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-slate-700">{row.label}</span>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="hidden sm:block h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-navy-800" style={{ width: `${(row.count / 40) * 100}%` }} />
                      </div>
                      <span className="w-6 text-right font-bold text-navy-900">{row.count}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <Link to="/pals/partner-institutes" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600">
                  Search all 80 institutes <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/pals/anchor-institutes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-navy-900">
                  View Anchor Institutes
                </Link>
              </div>
            </div>

            {/* Why It Matters to MEC Students */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-600">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Student Relevance
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-navy-900">
                Why Transferable Skills Matter at MEC
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Engineering grades prove technical grounding. Structured transferable skills help students convert that knowledge into workplace readiness across every stage of their career launch.
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Building2, text: 'Campus recruitment & assessments' },
                  { icon: Users, text: 'Technical & HR interviews' },
                  { icon: BookOpen, text: 'Professional written & verbal communication' },
                  { icon: Sparkles, text: 'Project presentations & viva clarity' },
                  { icon: CheckCircle2, text: 'Workplace ethics & team collaboration' },
                  { icon: ExternalLink, text: 'Industry exposure & opportunity mapping' },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-2.5 rounded-lg bg-paper p-3 text-sm font-medium text-slate-800 ring-1 ring-slate-200/70">
                    <Icon className="h-4 w-4 shrink-0 text-gold-600 mt-0.5" aria-hidden="true" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <Link to="/student-benefits" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600">
                  Read complete Student Benefits guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH TRANSPARENCY + REVIEWS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-700">
              <FileSearch className="h-4 w-4 text-gold-600" aria-hidden="true" />
              Source Verification Ledger
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy-900">
              Transparent Research &amp; Freshness
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              This portal records {RESEARCH_SOURCES.length} traceable primary sources, documents data discrepancies transparently (such as PALS’ 75+ counter vs. 80-institute roster), and explicitly flags event-specific details that must be confirmed locally with MEC.
            </p>
            <div className="mt-5 rounded-xl bg-gold-50 p-4 text-sm text-amber-950 ring-1 ring-amber-200">
              <strong>Last verified: {LAST_VERIFIED_DATE}.</strong> No invented statistics, no fake testimonials, no unverified institutional claims.
            </div>
            <div className="mt-5">
              <Link to="/sources" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600">
                Inspect all sources &amp; discrepancies <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-700">
              <MessageSquareText className="h-4 w-4 text-gold-600" aria-hidden="true" />
              Student Corner
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy-900">
              Student Experiences &amp; Reviews
            </h2>
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <p className="font-display text-lg font-medium text-navy-900">
                No student reviews have been published yet.
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                This portal is currently in its static phase. You can test the review form with local on-device draft preview until the moderated backend is connected.
              </p>
            </div>
            <div className="mt-5">
              <Link to="/reviews" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600">
                Open Student Reviews &amp; Feedback Form <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
