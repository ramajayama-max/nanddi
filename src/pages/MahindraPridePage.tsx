import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, AlertCircle, BookOpen, Award, Users } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import { usePageMeta } from '../components/usePageMeta';

export function MahindraPridePage() {
  usePageMeta(
    'Mahindra Pride Classroom (MPC)',
    'Detailed verified overview of Mahindra Pride Classroom: objectives, implementation model, Naandi and Mahindra roles, teaching methodology, certification, and distinction from Mahindra Pride Schools.'
  );

  return (
    <div>
      <PageHero
        eyebrow="Employability Programme"
        title="Mahindra Pride Classroom"
        subtitle="Short-duration, modular employability and life-skills training implemented by Naandi Foundation with support from Mahindra & Mahindra and the K. C. Mahindra Education Trust (KCMET)."
        breadcrumbs={[
          { label: 'Organisations' },
          { label: 'Mahindra Pride Classroom' },
        ]}
        badgeText="Distinct from Mahindra Pride Schools"
        actions={
          <>
            <Link
              to="/framework"
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
            >
              View 40-Hour FY 2027 Framework <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://kcmet.org/what-we-do-Livelihood-Training.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
            >
              KCMET Source <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* Core Summary */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-7 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-navy-900">What is Mahindra Pride Classroom (MPC)?</h2>
            <p className="text-sm leading-relaxed text-slate-700">
              According to the K. C. Mahindra Education Trust (KCMET), <strong>Mahindra Pride Classrooms (MPC)</strong> deliver <strong>40–120 hour</strong> employability training modules led by expert trainers inside existing educational institutions — complementing technical and academic degrees with life skills, digital literacy, spoken English, communication, and workplace readiness. <CitationBadge sourceId="src-kcmet-mpc" />
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              <strong>Roles in the ecosystem:</strong> Mahindra &amp; Mahindra and KCMET provide CSR funding and strategic stewardship; <strong>Naandi Foundation</strong> implements the training model, designs curricula, and trains facilitators. <CitationBadge sourceId="src-naandi-jobfactory" />
            </p>
            <div className="rounded-xl border border-amber-200 bg-gold-50 p-4 text-xs leading-relaxed text-amber-950 flex gap-2.5">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
              <div>
                <strong>Important Cohort Distinction:</strong> KCMET’s public webpage states MPC was launched as an inclusive youth-skilling initiative and later evolved into an all-women programme targeting final-year female students in Government and Government-aided colleges, ITIs, and polytechnics. Separately, PALS–Naandi workshops have run at private partner engineering colleges. Always confirm exact eligibility, duration, certificate issuer, and batch format locally with MEC coordinators.
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-navy-900 p-7 text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gold-400">Official KCMET Cumulative Metric</div>
              <div className="mt-3 font-display text-4xl font-semibold text-white">8,98,846</div>
              <p className="mt-1 text-sm text-amber-200 font-medium">Youth empowered since inception</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Reported on kcmet.org/what-we-do-Livelihood-Training.aspx (accessed December 2026; exact cutoff date not printed on page). Covers programme-wide reach across India — <em>not</em> an individual college event metric.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <CitationBadge sourceId="src-kcmet-mpc" label="Verify on kcmet.org" dark />
            </div>
          </div>
        </section>

        {/* MPC vs MPS Comparison */}
        <section className="space-y-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">Critical Distinction</div>
            <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">
              Mahindra Pride Classroom vs. Mahindra Pride School
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Both initiatives fall under the Mahindra Pride livelihood umbrella, but they are <strong>two distinct programmes</strong> and should not be conflated. <CitationBadge sourceId="src-kcmet-mpc" />
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-5 py-3">Aspect</th>
                  <th className="px-5 py-3">Mahindra Pride Classroom (MPC)</th>
                  <th className="px-5 py-3">Mahindra Pride School (MPS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-navy-900">Delivery Setting</td>
                  <td className="px-5 py-3.5 text-slate-700">Delivered on-campus inside colleges, ITIs, and polytechnics</td>
                  <td className="px-5 py-3.5 text-slate-700">Dedicated standalone livelihood training centres</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-navy-900">Typical Duration</td>
                  <td className="px-5 py-3.5 text-slate-700">Short-duration modular (40–120 hours per KCMET; 40 hrs in supplied FY 2027 PDF)</td>
                  <td className="px-5 py-3.5 text-slate-700">Intensive 90-day vocational training programme</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-navy-900">Core Curriculum Focus</td>
                  <td className="px-5 py-3.5 text-slate-700">Life skills, soft skills, communication, interview prep, digital literacy</td>
                  <td className="px-5 py-3.5 text-slate-700">Sector-specific vocational skills (ITES, retail, hospitality, auto, etc.)</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-navy-900">Assessments &amp; Certification</td>
                  <td className="px-5 py-3.5 text-slate-700">KCMET documents assessments and certification upon successful completion</td>
                  <td className="px-5 py-3.5 text-slate-700">Vocational completion certification &amp; sector placement linkages</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-navy-900">Relevance to MEC</td>
                  <td className="px-5 py-3.5 text-emerald-800 font-medium">Matches the on-campus transferable skills model in Framework - PALS.pdf</td>
                  <td className="px-5 py-3.5 text-slate-600">Separate standalone centre model (not the 40-hour campus PDF)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Skills, Assessment & Methodology Cards */}
        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <BookOpen className="h-5 w-5 text-gold-600" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl font-semibold text-navy-900">Confirmed Skill Domains</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {[
                'Life skills & self-awareness',
                'Soft skills & workplace etiquette',
                'Spoken English & professional communication',
                'Resume preparation & group discussions',
                'Interview preparation & mock practice',
                'Digital literacy (per KCMET)',
              ].map((s) => (
                <li key={s} className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 text-[11px] text-slate-500">
              Note: Quantitative aptitude is listed in some MPC broad summaries, but is <em>not</em> a standalone lesson in the supplied 40-hour FY 2027 engineering PDF.
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <Users className="h-5 w-5 text-gold-600" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl font-semibold text-navy-900">Teaching Methodology</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Naandi’s official Job Factory report (December 2025) describes conversational classrooms replacing monotonous lectures, safe spaces where mistakes become learning material, role plays, self-assessment exercises, presentations, and empathetic trained facilitators. <CitationBadge sourceId="src-naandi-jobfactory" />
            </p>
            <div className="mt-4">
              <Link to="/teaching-methodology" className="text-sm font-semibold text-navy-800 hover:text-gold-600">
                Read full pedagogy guide →
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <Award className="h-5 w-5 text-gold-600" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl font-semibold text-navy-900">Certificates &amp; Placement Support</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              KCMET explicitly confirms <strong>assessments and certification</strong> are built into MPC’s design. Placement-fair (“Job Utsav”) linkages are documented in some state/college MPC partnerships, but <strong>guaranteed placements are not claimed</strong> and local MEC certificate/placement-assistance terms must be confirmed with the college.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
