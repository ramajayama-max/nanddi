import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Award, Lightbulb, Users, Briefcase, Building2, BookOpen, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import { ANCHOR_INSTITUTES, PALS_ROSTER_META } from '../data/partnerInstitutes';
import { usePageMeta } from '../components/usePageMeta';

export function PalsPage() {
  usePageMeta(
    'PALS — Pan IIT Alumni Leadership Series',
    'Comprehensive verified guide to PALS: origin, leadership, IITMACT & PET support, Anchor Institutes, 80 Partner Institutes, student programmes, FDPs, innoWAH!, and collaboration with Naandi Foundation.'
  );

  return (
    <div>
      <PageHero
        eyebrow="Academic Network"
        title="PALS — Pan IIT Alumni Leadership Series"
        subtitle="A volunteer-led educational initiative by alumni of various IITs — supported by PALS Educational Trust (PET) and rooted in the IIT-M Alumni Charitable Trust (IITMACT) — bridging the industry–academia gap across engineering institutions."
        breadcrumbs={[
          { label: 'Organisations' },
          { label: 'PALS' },
        ]}
        logo="pals"
        badgeText="15th Year in 2026–27 · 80 Partner Institutes"
        actions={
          <>
            <Link
              to="/pals/partner-institutes"
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
            >
              View 80 Partner Institutes <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://palspgm.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
            >
              palspgm.org <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* 1. What is PALS & 2. History */}
        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-600">01 · What is PALS?</div>
            <h2 className="font-display text-2xl font-semibold text-navy-900">Bridging Engineering Academia &amp; Industry</h2>
            <p className="text-sm leading-relaxed text-slate-700">
              PALS (Pan IIT Alumni Leadership Series) is an educational initiative driven by volunteers from the alumni fraternity of various IITs to enhance engineering education and help partner colleges produce industry-ready graduates and inspired entrepreneurs / intrapreneurs. <CitationBadge sourceId="src-pals-home" />
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              PALS is <strong>not itself an IIT or a degree-granting university</strong>. It is a collaborative, year-long mentoring and programme platform connecting engineering institutions with IIT faculty, alumni, research parks, incubation cells, Teaching Learning Centres (TLC), RuTAG, and industry practitioners.
            </p>
            <blockquote className="mt-3 rounded-lg border-l-4 border-gold-500 bg-gold-50 px-4 py-3 text-sm italic text-navy-900">
              “To provide a unique experience in the sphere of engineering education to all its partner institutes, nurturing a holistic evolution of their teaching fraternity and student community.” — PALS Vision <CitationBadge sourceId="src-pals-home" />
            </blockquote>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-600">02 · History &amp; Background</div>
            <h2 className="font-display text-2xl font-semibold text-navy-900">15 Years of Engineering Outreach</h2>
            <p className="text-sm leading-relaxed text-slate-700">
              PALS identifies the <strong>2026–27</strong> cycle as its <strong>15th year</strong>. Originally launched as an educational initiative of IIT alumni under the <strong>IIT-M Alumni Charitable Trust (IITMACT)</strong> and supported by the <strong>IIT Alumni Industry Interaction Centre (IITAIIC)</strong>, it began with selected engineering colleges in Tamil Nadu before expanding into Karnataka, Kerala, Andhra Pradesh/Telangana (including the PALSH regional hub anchored with IIT Hyderabad), and Kathmandu, Nepal. <CitationBadge sourceId="src-pals-anchors" />
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-paper p-3 ring-1 ring-slate-200">
                <div className="text-slate-500">Homepage Counter*</div>
                <div className="mt-0.5 text-base font-bold text-navy-900">150,000+ Students</div>
              </div>
              <div className="rounded-lg bg-paper p-3 ring-1 ring-slate-200">
                <div className="text-slate-500">Homepage Counter*</div>
                <div className="mt-0.5 text-base font-bold text-navy-900">20,000+ Faculty</div>
              </div>
              <div className="rounded-lg bg-paper p-3 ring-1 ring-slate-200">
                <div className="text-slate-500">Homepage Counter*</div>
                <div className="mt-0.5 text-base font-bold text-navy-900">30+ Industry Partners</div>
              </div>
              <div className="rounded-lg bg-paper p-3 ring-1 ring-slate-200">
                <div className="text-slate-500">2024–25 Annual Day</div>
                <div className="mt-0.5 text-base font-bold text-navy-900">79 Events Reported</div>
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              *Source: palspgm.org animated counters (access date Dec 2026) and Annual Day 2024–25 report summary. Note that the homepage counter still reads 75+ Partner Institutes whereas the dedicated July 2026 roster reports and lists 80. <CitationBadge sourceId="src-pals-news" />
            </p>
          </div>
        </section>

        {/* 3. Leadership & Organisational Ecosystem */}
        <section className="rounded-2xl border border-slate-200 bg-white p-7 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gold-600">03 · Leadership &amp; Supporting Entities</div>
              <h2 className="mt-1 font-display text-2xl font-semibold text-navy-900">Volunteer Governance &amp; Champion Team</h2>
            </div>
            <CitationBadge sourceId="src-pals-coreteam" label="Official Core Team" />
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            PALS is supported by the <strong>PALS Educational Trust (PET)</strong> alongside IITMACT and IITAIIC, and led by volunteer IIT alumni and industry executives listed on PALS’ official Core Team page:
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'C N Chandrasekaran', role: 'Chairperson (since 2024–25)', note: 'IIT Madras 1977 batch; 40 years in IT services leadership.' },
              { name: 'Vijayalakshmi Sankar', role: 'Co-Chairperson (since 2024–25)', note: 'IIT Madras 1985 batch; 30 years in IT industry; Operations Head at Shree Renga Polymers.' },
              { name: 'N Alamelu', role: 'Co-Founder & First Chairperson', note: 'IIT Madras alumna; Secretary of IIT Madras Alumni Charitable Trust (IITMACT).' },
              { name: 'Mohan Narayanan', role: 'Core Team Leader', note: 'IIT Madras M.Tech alumnus; Founder & CEO, KUBOS; volunteer leader.' },
            ].map((leader) => (
              <div key={leader.name} className="rounded-xl bg-paper p-4 ring-1 ring-slate-200">
                <div className="font-display text-base font-semibold text-navy-900">{leader.name}</div>
                <div className="mt-0.5 text-xs font-semibold text-gold-600">{leader.role}</div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{leader.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4 & 5: Anchor Institutes & Partner Institutes */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gold-600">04 · Anchor Institutes (5)</div>
              <h2 className="mt-1 font-display text-2xl font-semibold text-navy-900">Premier Host &amp; Resource Anchors</h2>
              <p className="mt-2 text-sm text-slate-600">
                Anchor Institutes provide infrastructure, faculty expertise, technical guidance, and event venues. <CitationBadge sourceId="src-pals-anchors" />
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {ANCHOR_INSTITUTES.map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-2 rounded-lg bg-paper px-3 py-2 ring-1 ring-slate-200/80">
                    <span className="font-medium text-navy-900">{a.name}</span>
                    <span className="shrink-0 rounded-full bg-navy-50 px-2 py-0.5 text-[10px] font-bold uppercase text-navy-700">
                      {a.role.includes('Primary') ? 'Primary' : 'Regional'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100">
              <Link to="/pals/anchor-institutes" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600">
                Compare Anchor vs. Partner roles <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gold-600">05 · Partner Institutes ({PALS_ROSTER_META.verifiedCount})</div>
              <h2 className="mt-1 font-display text-2xl font-semibold text-navy-900">Collaborating Engineering Network</h2>
              <p className="mt-2 text-sm text-slate-600">
                Engineering institutions collaborating with PALS for year-long student, faculty, and leadership programmes. Muthayammal Engineering College is confirmed on Slide 3. <CitationBadge sourceId="src-pals-partners" />
              </p>
              <div className="mt-4 space-y-2">
                {PALS_ROSTER_META.groupBreakdown.map((g) => (
                  <div key={g.label} className="flex items-center justify-between text-sm rounded-lg bg-paper px-3 py-2 ring-1 ring-slate-200/80">
                    <span className="text-slate-700">{g.label}</span>
                    <span className="font-bold text-navy-900">{g.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100">
              <Link to="/pals/partner-institutes" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600">
                Search complete 80-institute directory <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6, 7, 8, 9: Activity Pillars */}
        <section className="grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Users,
              num: '06',
              title: 'Student Activities',
              body: 'General and technical lecture series (Theory to Practice), workshops, seminars, student bootcamps, GATE outreach, and inter-college knowledge engagements hosted across Anchor and Partner campuses.',
              src: 'src-pals-home',
            },
            {
              icon: BookOpen,
              num: '07',
              title: 'Faculty Development (FDPs)',
              body: 'Faculty Development Programmes and academic leadership events such as the Leadership Conclave 2025 at IIT Madras (13 March 2025 — 40 partner institutions, 80 senior leaders) and regional CII IWN FDP Salem (98 participants).',
              src: 'src-pals-other-events',
            },
            {
              icon: Briefcase,
              num: '08',
              title: 'Industry Collaboration',
              body: 'Industry Partners (IPs) provide projects, internships, industrial visits, campus lecture speakers, and mentors/judges for student innovation challenges, closing the gap between classroom theory and industry practice.',
              src: 'src-pals-industry',
            },
            {
              icon: Lightbulb,
              num: '09',
              title: 'Innovation & Entrepreneurship (innoWAH! & Hackathons)',
              body: 'Flagship annual innovation challenge innoWAH! (2026–27 edition announced on palspgm.org), plus themed competitions like the inaugural ACDC Hackathon (Aquatic Cleanup Drone Challenge finals, 8 April 2025 at IITM Discovery Campus).',
              src: 'src-pals-other-events',
            },
          ].map(({ icon: Icon, num, title, body, src }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-600">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {num} · Programme Pillar
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-navy-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <CitationBadge sourceId={src} />
              </div>
            </div>
          ))}
        </section>

        {/* 10: PALS & Naandi Collaboration */}
        <section className="rounded-2xl border border-navy-200 bg-navy-900 p-8 text-white">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gold-400">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            10 · Documented Collaboration
          </div>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white">PALS &amp; Naandi Foundation Collaboration</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200">
            Public institutional records from multiple PALS Partner Institutes and Anchor/academic institutions document PALS collaborating with the <strong>Naandi Foundation</strong> to bring employability/skilling workshops (including communication, life skills, and workplace readiness) and educator Faculty Development Programmes involving Naandi trainers into the engineering-college ecosystem. <CitationBadge sourceId="src-pals-naandi-doc" dark />
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3 text-sm">
            <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
              <Award className="h-4 w-4 text-gold-400 mb-2" aria-hidden="true" />
              <div className="font-semibold text-white">Annual Reports Archive</div>
              <p className="mt-1 text-xs text-slate-300">PALS publishes public annual reports covering 2021–22 through 2025–26 on palspgm.org/annual-report/.</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
              <Building2 className="h-4 w-4 text-gold-400 mb-2" aria-hidden="true" />
              <div className="font-semibold text-white">Institutional Distinction</div>
              <p className="mt-1 text-xs text-slate-300">PALS does not own Naandi Foundation or Mahindra Pride Classroom; each operates independently and collaborates on aligned programmes.</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
              <ArrowRight className="h-4 w-4 text-gold-400 mb-2" aria-hidden="true" />
              <div className="font-semibold text-white">Explore Naandi Next</div>
              <p className="mt-1 text-xs text-slate-300">
                <Link to="/organisations/naandi" className="text-amber-200 underline underline-offset-2 hover:text-white">
                  Read Naandi Foundation’s full profile →
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
