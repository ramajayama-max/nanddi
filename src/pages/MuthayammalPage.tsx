import { Link } from 'react-router-dom';
import {
  Award,
  Building2,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Phone,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import { usePageMeta } from '../components/usePageMeta';

const UG_BE = [
  'Biomedical Engineering',
  'Civil Engineering',
  'Computer Science and Engineering',
  'Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
  'Computer Science and Engineering (Cyber Security)',
  'Electronics and Communication Engineering',
  'Electrical and Electronics Engineering',
  'Mechatronics Engineering',
  'Mechanical Engineering',
];

const UG_BTECH = [
  'Bio Technology',
  'Artificial Intelligence and Data Science',
  'Information Technology',
];

const PG_PROGRAMMES = [
  'M.E. — CAD/CAM',
  'M.E. — Computer Science and Engineering',
  'M.E. — Power Systems Engineering',
  'M.E. — VLSI Design',
  'Master of Business Administration (MBA)',
  'Master of Computer Applications (MCA)',
];

const PHD_PROGRAMMES = [
  'Computer Science and Engineering',
  'Electronics and Communication Engineering',
  'Electrical and Electronics Engineering',
  'Mechanical Engineering',
];

export function MuthayammalPage() {
  usePageMeta(
    'Muthayammal Engineering College',
    'Verified institutional profile of Muthayammal Engineering College (Autonomous), Rasipuram — history, accreditations, departments, placement training, PALS partner verification, and student benefits.'
  );

  return (
    <div>
      <PageHero
        eyebrow="Primary Institution"
        title="Muthayammal Engineering College"
        subtitle="An Autonomous Institution affiliated to Anna University, Chennai — established in 2000 in Rasipuram, Namakkal District, Tamil Nadu, with the motto 'Rural upliftment through Technical Education.'"
        breadcrumbs={[
          { label: 'Institutions' },
          { label: 'Muthayammal Engineering College' },
        ]}
        logo="mec"
        badgeText="TNEA Code 2610 · Confirmed PALS Partner"
        actions={
          <a
            href="https://mec.edu.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
          >
            Visit mec.edu.in <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        {/* Quick Facts */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Established', value: '2000', sub: 'Muthayammal Educational Trust & Research Foundation', src: 'src-mec-glance' },
            { label: 'Status', value: 'Autonomous', sub: 'UGC extension Lr. F.22-1/2022(AC), June 2022', src: 'src-mec-accred' },
            { label: 'NAAC Accreditation', value: '‘A’ Grade', sub: '2nd Cycle (5 years), dated 18 October 2022', src: 'src-mec-accred' },
            { label: 'PALS Network Status', value: 'Partner Institute', sub: 'Listed on Slide 3, July 2026 official roster', src: 'src-pals-partners' },
          ].map((f) => (
            <div key={f.label} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{f.label}</span>
                <CitationBadge sourceId={f.src} />
              </div>
              <div className="mt-2 font-display text-2xl font-semibold text-navy-900">{f.value}</div>
              <div className="mt-1 text-xs leading-relaxed text-slate-600">{f.sub}</div>
            </div>
          ))}
        </section>

        {/* Overview, History & Vision */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl font-semibold text-navy-900">History &amp; Institutional Profile</h2>
            <p className="text-base leading-relaxed text-slate-700">
              Muthayammal Engineering College (MEC) was established in <strong>2000</strong> under the aegis of the Muthayammal Educational Trust and Research Foundation with the motto <em>“Rural upliftment through Technical Education.”</em> Over 25+ years, the institution has grown into an autonomous engineering college offering undergraduate, postgraduate, and doctoral programmes. <CitationBadge sourceId="src-mec-glance" />
            </p>
            <p className="text-base leading-relaxed text-slate-700">
              Academic and student-development features highlighted by the college include industry-linked laboratories, an Entrepreneurship Development Cell (EDC), Technology Learning Centres, a Technology Learning Group (TLeG) focused on emerging technologies, dedicated cells for Higher Studies, Women Empowerment and Yoga, and active professional societies such as ACM, BMESI, and ISVE. <CitationBadge sourceId="src-mec-home" />
            </p>

            {/* Clear PALS distinction box */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-700" aria-hidden="true" />
                Verified PALS Status — Clearly Distinguished
              </div>
              <ul className="mt-3 space-y-2 text-sm text-emerald-950">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
                  <span><strong>PALS Partner Institute:</strong> <em>Independently verified.</em> Muthayammal Engineering College appears by name and logo on Slide 3 of the official July 2026 PALS Partner Institutes roster. <CitationBadge sourceId="src-pals-partners" /></span>
                </li>
                <li className="flex gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                  <span><strong>Hosting / Event-Specific Terms:</strong> While MEC is a confirmed PALS Partner Institute, specific dates, trainer rosters, attendance rules, fees, and certificate-issuance terms for any individual PALS–Naandi cohort at MEC must be confirmed directly with college coordinators.</span>
                </li>
                <li className="flex gap-2">
                  <Building2 className="h-4 w-4 shrink-0 text-slate-600 mt-0.5" aria-hidden="true" />
                  <span><strong>Not an Anchor Institute:</strong> PALS lists 5 Anchor Institutes (IIT Madras, IIT Hyderabad, NIT Trichy, PSG College of Technology, IIT Palakkad). Partner Institutes participate in and host programmes; they are not Anchor Institutes.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-navy-900 p-6 text-white">
              <div className="text-xs font-bold uppercase tracking-wider text-gold-400">Official Vision &amp; Mission</div>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">Vision</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                “To be a Centre of Excellence in Engineering, Technology and Management on par with International Standards.”
              </p>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">Mission</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-200 list-disc list-inside">
                <li>To prepare the students with high professional skills and ethical values</li>
                <li>To impart knowledge through best practices</li>
                <li>To instill a spirit of innovation through Training, Research and Development</li>
                <li>To undertake continuous assessment and remedial measures</li>
                <li>To achieve academic excellence through intellectual, emotional and social stimulation</li>
              </ul>
              <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-xs text-amber-200">
                <span>Motto: Rural upliftment through Technical Education.</span>
                <CitationBadge sourceId="src-mec-vision" dark />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-navy-900">Official Contact</h3>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <MapPin className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Kakkaveri, Rasipuram, Namakkal District, Tamil Nadu – 637 408, India</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-700">
                <Phone className="h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                <span>+91 94422 26737 (Office) · 99409 67537 / 95661 47121 (Corporate Relations)</span>
              </div>
              <a
                href="https://mec.edu.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-gold-600"
              >
                https://mec.edu.in/ <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Accreditations & Approvals */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">Official Verifications</div>
              <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">Accreditations, Autonomy &amp; Approvals</h2>
            </div>
            <CitationBadge sourceId="src-mec-accred" label="Official Accreditation Page" />
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Body / Recognition</th>
                  <th className="px-4 py-3">Status / Programmes Covered</th>
                  <th className="px-4 py-3">Official Reference &amp; Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">NAAC</td>
                  <td className="px-4 py-3 text-slate-700">Accredited (2nd Cycle) with <strong>‘A’ Grade</strong> for five years</td>
                  <td className="px-4 py-3 text-slate-600">Dated 18 October 2022</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">NBA (Batch 1)</td>
                  <td className="px-4 py-3 text-slate-700">B.E. CSE, ECE, EEE, Mechanical Engineering</td>
                  <td className="px-4 py-3 text-slate-600">F.No.33-10/2010-NBA · 09 June 2017</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">NBA (Batch 2)</td>
                  <td className="px-4 py-3 text-slate-700">B.E. Civil Engineering, Biomedical Engineering &amp; Information Technology</td>
                  <td className="px-4 py-3 text-slate-600">F.No.33-10/2010-NBA · 15 April 2025</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">UGC Autonomy</td>
                  <td className="px-4 py-3 text-slate-700">Extension of Autonomous status conferred</td>
                  <td className="px-4 py-3 text-slate-600">Lr. No. F.22-1/2022(AC) · June 2022</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">AICTE</td>
                  <td className="px-4 py-3 text-slate-700">Approved by All India Council for Technical Education, New Delhi</td>
                  <td className="px-4 py-3 text-slate-600">F.No. Southern/1-38678063919/2023/EOA · 02 June 2023</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">Anna University</td>
                  <td className="px-4 py-3 text-slate-700">Affiliated; Permanent Affiliation granted for CSE, ECE, EEE, IT, Mechanical, MBA, M.E. (CSE, VLSI, CAD/CAM, Power Systems)</td>
                  <td className="px-4 py-3 text-slate-600">Affiliation 25 July 2023; Permanent Affln. letters 2014–2020</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">Industry Recruitment</td>
                  <td className="px-4 py-3 text-slate-700">Accredited by TCS and Wipro Technologies for campus recruitment processes</td>
                  <td className="px-4 py-3 text-slate-600">Listed on official MEC accreditation page</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Academic Programmes */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">Academics</div>
              <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">Programmes Offered</h2>
            </div>
            <CitationBadge sourceId="src-mec-home" label="MEC Programmes Menu" />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-navy-900">
                <GraduationCap className="h-5 w-5 text-gold-600" aria-hidden="true" />
                B.E. Programmes (9)
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {UG_BE.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-700" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-navy-900">
                  <GraduationCap className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  B.Tech. Programmes (3)
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {UG_BTECH.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-display text-lg font-semibold text-navy-900">Ph.D. Programmes (4)</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                  {PHD_PROGRAMMES.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-navy-900">
                <Award className="h-5 w-5 text-gold-600" aria-hidden="true" />
                PG Programmes (6)
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {PG_PROGRAMMES.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-700" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Training & Placement Cell */}
        <section className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">Career Readiness Infrastructure</div>
              <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">Training &amp; Placement Cell</h2>
            </div>
            <CitationBadge sourceId="src-mec-placement" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            MEC’s Training and Placement Cell operates dedicated interview desk areas and group discussion corridors, delivering staged preparation across all four years of undergraduate study (note: this portal intentionally omits third-party placement salary claims that are not published with verifiable methodology on MEC’s primary overview page).
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { yr: 'First Year', desc: 'Soft skills, goal setting, confidence building, team building, spoken English, pronunciation drills, applied grammar.' },
              { yr: 'Second Year', desc: 'Verbal ability, grammar fundamentals, quantitative aptitude, puzzles, logical & non-verbal reasoning.' },
              { yr: 'Third Year', desc: 'Self introduction, resume preparation, group discussion, organisational communication, aptitude assessments, C & Java.' },
              { yr: 'Final Year', desc: 'Interview readiness, personal grooming, mock interviews, mock GDs, company-specific practice, Full Stack & Advanced Java.' },
            ].map((stage) => (
              <div key={stage.yr} className="rounded-xl bg-paper p-4 ring-1 ring-slate-200">
                <div className="text-xs font-bold uppercase tracking-wider text-navy-700">{stage.yr}</div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{stage.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dedicated Subsection: Why This Programme Matters */}
        <section className="rounded-2xl bg-navy-900 p-8 text-white">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-400">Student Perspective</div>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white">
            Why This Programme Matters to Muthayammal Students
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
            For engineering learners preparing to transition from campus to diverse corporate and industrial workplaces, the 40-hour Transferable Skills Framework complements MEC’s own Placement Cell training across seven concrete situations:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Campus Recruitment', body: 'Structured resumes (Lesson 7), job-opportunity mapping (Lesson 12), and group discussion poise (Lesson 11) directly support screening rounds.' },
              { title: 'Technical Interviews', body: 'Clear thinking aloud, project trade-off explanations (Lesson 16), and structured problem solving (Lesson 18) help reviewers follow your reasoning.' },
              { title: 'HR Interviews', body: 'Self awareness (Lesson 1), STAR behavioural stories (Lessons 8–10), and composed body language (Lesson 2) strengthen personal authenticity.' },
              { title: 'Professional Communication', body: 'Spoken clarity (Lesson 5), polite email/written communication (Lesson 6), and greetings/small talk (Lesson 3) bridge everyday English to workplace norms.' },
              { title: 'Industry Interaction', body: 'Workplace ethics (Lesson 13), meeting participation (Lesson 14), and MOM/report writing (Lesson 15) mirror daily corporate and engineering workflows.' },
              { title: 'Collaboration & Projects', body: 'Conflict management (Lesson 20), critical thinking (Lesson 19), and goal setting (Lesson 4) strengthen capstone teamwork and deadline reliability.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
                <h3 className="font-display text-lg font-semibold text-amber-200">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link to="/framework" className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors">
              Explore all 20 lessons <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
