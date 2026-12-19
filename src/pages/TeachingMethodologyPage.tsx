import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, ShieldCheck, Users, RefreshCw, AlertCircle, Target } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import { usePageMeta } from '../components/usePageMeta';

export function TeachingMethodologyPage() {
  usePageMeta(
    'Teaching Methodology',
    'How Naandi Foundation documents the delivery of its 40-hour Employability & Life-Skills classrooms — conversational learning, psychological safety, trained facilitators, and practical exercises.'
  );

  return (
    <div>
      <PageHero
        eyebrow="Programme Delivery"
        title="Teaching Methodology"
        subtitle="Drawing strictly on Naandi Foundation’s December 2025 Job Factory publication and KCMET’s Mahindra Pride Classroom documentation — clearly distinguishing documented pedagogy from unconfirmed local logistics."
        breadcrumbs={[
          { label: 'Programme' },
          { label: 'Teaching Methodology' },
        ]}
        badgeText="Primary Source: Naandi (Dec 2025)"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-3xl font-semibold text-navy-900">Replacing Fear With Confidence</h2>
            <CitationBadge sourceId="src-naandi-jobfactory" label="Naandi Job Factory (Dec 2025)" />
          </div>
          <p className="text-base leading-relaxed text-slate-700">
            In its December 2025 report <em>“Where Fear ends and the Future Begins: Naandi’s Job Factory”</em>, Naandi Foundation explains that many first-generation and rural learners carry hesitation — lowered eyes, soft voices, and fear of speaking up — even when they possess strong academic potential. Rather than delivering one-way lectures, Naandi’s employability classrooms are intentionally designed as <strong>conversational, psychologically safe spaces</strong> where mistakes become raw material for improvement.
          </p>
          <blockquote className="rounded-xl border-l-4 border-gold-500 bg-gold-50 px-5 py-4 text-sm italic text-navy-900">
            “Students don’t walk into our classroom for skills alone. They come carrying fear. And every day, our job is to replace that fear with confidence.” — Documented trainer reflection published by Naandi Foundation (15 December 2025)
          </blockquote>
        </section>

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              title: 'Conversational Over Monotonous',
              body: 'Sessions are structured as guided dialogues, debates, and reflections rather than passive slide reading — inviting quiet students to participate step by step.',
            },
            {
              icon: ShieldCheck,
              title: 'Safe Space for Mistakes',
              body: 'A paused thought or fumbled English sentence is reframed as a normal learning step rather than embarrassment, steadily loosening speaking anxiety.',
            },
            {
              icon: Target,
              title: 'Self-Assessment & Reflection',
              body: 'Learners map out personal domains affecting employability — intellect, education, career, health, support systems, finances, and social responsibility.',
            },
            {
              icon: Users,
              title: 'Role Plays, GDs & Mock Interviews',
              body: 'Core competencies are practised through peer group discussions, mock interviews, presentations, and structured feedback rather than theory memorisation.',
            },
            {
              icon: RefreshCw,
              title: 'Trained Facilitators',
              body: 'Naandi notes that its Job Factory equips facilitators with both technical/curriculum knowledge and interpersonal sensitivity to coach learners constructively.',
            },
            {
              icon: AlertCircle,
              title: 'Assessment & Feedback Loops',
              body: 'KCMET documents assessments built into Mahindra Pride Classrooms, while the 40-hour FY 2027 framework pairs preparation modules (#8–#9) directly with practice (#10).',
            },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-navy-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-amber-200 bg-gold-50 p-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-amber-950">
            <strong>Local Delivery Confirmation Required:</strong> Specific trainer names, daily timings, room allocations, language medium, and assessment format for Muthayammal Engineering College’s cohort are <em>not publicly verified</em> — confirm them with your department or Placement Cell coordinator.
          </div>
          <Link to="/framework" className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors">
            See 20 Lessons <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
