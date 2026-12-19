import { AlertTriangle, Building2, ExternalLink, FlaskConical, Globe, GraduationCap, Landmark, Briefcase } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import { usePageMeta } from '../components/usePageMeta';

export function VitVellorePage() {
  usePageMeta(
    'VIT Vellore — Engineering Education & Institutional Ecosystem',
    'Verified profile of Vellore Institute of Technology (VIT), its history, academic research ecosystem, placement structure, and clarification of its independent status relative to PALS and MEC.'
  );

  return (
    <div>
      <PageHero
        eyebrow="University Reference Profile"
        title="VIT Vellore – Engineering Education and Institutional Ecosystem"
        subtitle="Founded in 1984 as Vellore Engineering College and conferred Deemed-to-be-University status in 2001 under Section 3 of the UGC Act, 1956."
        breadcrumbs={[
          { label: 'Institutions' },
          { label: 'VIT Vellore' },
        ]}
        logo="vit"
        badgeText="Separate from PALS–Naandi–MEC Event"
        actions={
          <a
            href="https://vit.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
          >
            Visit vit.ac.in <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* MANDATORY FACT-CHECK CLARIFICATION */}
        <section className="rounded-2xl border-2 border-amber-300 bg-gold-50 p-6 sm:p-7">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl font-semibold text-amber-950">
                Verification Notice: Relationship with PALS, Naandi &amp; Muthayammal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-amber-950/90">
                Students frequently ask whether VIT Vellore organises, funds, or administers the PALS–Naandi transferable skills programme at Muthayammal Engineering College. Based on our independent review of official primary sources as of December 2026:
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-amber-950/90 list-disc list-inside">
                <li><strong>Not in PALS Anchor Institutes (5):</strong> Official PALS Anchor Institutes are IIT Madras, IIT Hyderabad, NIT Trichy, PSG College of Technology, and IIT Palakkad. <CitationBadge sourceId="src-pals-anchors" /></li>
                <li><strong>Not in PALS Partner Institutes (80):</strong> VIT Vellore does not appear on the official July 2026 PALS Partner Institutes roster (Slides 1–9). <CitationBadge sourceId="src-pals-partners" /></li>
                <li><strong>No verified event-specific role established:</strong> Reviewed public sources do <em>not</em> establish VIT Vellore as an organiser, funder, or delivery partner for the Muthayammal Engineering College event.</li>
              </ul>
              <p className="mt-3 text-xs font-medium text-amber-900">
                Accordingly, this page presents VIT Vellore strictly as an independent engineering university ecosystem — separate from event-specific programme delivery at MEC.
              </p>
            </div>
          </div>
        </section>

        {/* History & Leadership */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-navy-900">History &amp; Establishment</h2>
            <p className="text-base leading-relaxed text-slate-700">
              Vellore Institute of Technology (VIT) was founded in <strong>1984</strong> as a self-financing institution called <strong>Vellore Engineering College</strong>. In <strong>2001</strong>, the Union Ministry of Human Resource Development conferred Deemed-to-be-University status under <strong>Section 3 of the UGC Act, 1956</strong>. <CitationBadge sourceId="src-vit-about" />
            </p>
            <p className="text-base leading-relaxed text-slate-700">
              According to VIT’s official About page (last updated June 2025), the university is headed by Founder and Chancellor <strong>Dr. G. Viswanathan</strong>. Dr. Sankar Viswanathan, Dr. Sekar Viswanathan, and Dr. G. V. Selvam serve as Vice-Presidents; <strong>Dr. V. S. Kanchana Bhaaskaran</strong> serves as Vice-Chancellor; and <strong>Dr. Partha Sharathi Mallick</strong> serves as Pro-Vice Chancellor. <CitationBadge sourceId="src-vit-about" />
            </p>
            <p className="text-base leading-relaxed text-slate-700">
              Beyond its main Vellore campus, VIT’s official Career Development Centre portal lists unified internship and placement coordination across <strong>four Indian campuses</strong>: Vellore, Chennai, Andhra Pradesh (AP), and Bhopal. <CitationBadge sourceId="src-vit-placement" />
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gold-600">Official University Snapshot</div>
              <div className="divide-y divide-slate-100 text-sm">
                {[
                  { k: 'Founded', v: '1984 (as Vellore Engineering College)' },
                  { k: 'University Status', v: '2001 (UGC Act 1956, Section 3)' },
                  { k: 'Official Domain', v: 'https://vit.ac.in/' },
                  { k: 'NIRF Portal Categories', v: 'Overall, Innovation, Engineering, Law, SDG Institution (2024–2026)' },
                  { k: 'CDC Coverage', v: 'Vellore, Chennai, AP & Bhopal campuses' },
                ].map((row) => (
                  <div key={row.k} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="font-medium text-slate-500">{row.k}</span>
                    <span className="font-semibold text-navy-900 sm:text-right">{row.v}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <CitationBadge sourceId="src-vit-about" label="About VIT" />
                <CitationBadge sourceId="src-vit-nirf" label="NIRF Portal" />
                <CitationBadge sourceId="src-vit-placement" label="CDC Portal" />
              </div>
            </div>
          </div>
        </section>

        {/* Academic, Research, Innovation & Placement Pillars */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: GraduationCap,
              title: 'Academic Ecosystem',
              body: 'Offers undergraduate, postgraduate, integrated, online (VITOL), and doctoral programmes across specialised engineering and interdisciplinary schools, featuring VIT’s Fully Flexible Credit System (FFCS) and structured academic regulations.',
              src: 'src-vit-home',
            },
            {
              icon: FlaskConical,
              title: 'Research Facilities & Office',
              body: 'The Office of Academic Research coordinates doctoral programmes (including Ph.D. Deep Tech and Ph.D. Industry tracks), sponsored research, industrial consultancy, undergraduate research culture, and dedicated research centres.',
              src: 'src-vit-research',
            },
            {
              icon: Landmark,
              title: 'Innovation & Technology Transfer',
              body: 'Public institutional navigation documents an IPR and Technology Transfer Cell, Technology Business Incubator (VIT-TBI), Teaching Learning Centre of Excellence (TLCE), and student innovation project funding initiatives.',
              src: 'src-vit-home',
            },
            {
              icon: Briefcase,
              title: 'Placement Ecosystem (CDC)',
              body: 'The Career Development Centre (CDC) coordinates internships and campus placements across VIT’s four campuses. Note: Specific year-by-year median salary or offer totals are omitted unless tied to an auditable primary NIRF PDF.',
              src: 'src-vit-placement',
            },
            {
              icon: Globe,
              title: 'Internationalisation',
              body: 'International Transfer Programmes (ITP), Semester Abroad Programmes (SAP), inbound exchange programmes, and joint research Memoranda of Understanding with partner universities globally.',
              src: 'src-vit-about',
            },
            {
              icon: Building2,
              title: 'Student Support & Governance',
              body: 'Official committees listed on vit.ac.in include the Student Grievance Redressal Committee (SGRC), Internal Complaints Committee (ICC), Equity/Diversity/Inclusivity committee, Sustainability initiatives, and Disability Support.',
              src: 'src-vit-about',
            },
          ].map(({ icon: Icon, title, body, src }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-navy-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <CitationBadge sourceId={src} />
              </div>
            </div>
          ))}
        </section>

        {/* Note on Rankings & Security */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2 text-sm text-slate-700">
          <h3 className="font-display text-lg font-semibold text-navy-900">Data Accuracy Note on NIRF &amp; Official URLs</h3>
          <p>
            VIT’s official NIRF page (<a href="https://vit.ac.in/national-institutional-ranking-framework-nirf" target="_blank" rel="noopener noreferrer" className="font-medium text-navy-800 underline underline-offset-2">vit.ac.in/national-institutional-ranking-framework-nirf</a>) publishes category-wise submissions for 2024, 2025, and 2026 across Overall, Innovation, Engineering, Law, and SDG Institution. Individual numeric rank positions from secondary blogs are intentionally omitted here until directly cross-checked against the official MoE NIRF release tables. VIT also explicitly warns students to verify all admissions and official notices solely on <strong>https://vit.ac.in/</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
