import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, MessageSquare, Presentation, Shield, Users, Compass, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { usePageMeta } from '../components/usePageMeta';

export function StudentBenefitsPage() {
  usePageMeta(
    'Student Benefits — Engineering Beyond Academics',
    'How the 40-hour Transferable Skills Framework connects directly to campus recruitment, interviews, project presentations, teamwork, and long-term career adaptability for engineering students.'
  );

  const benefits = [
    {
      icon: Briefcase,
      title: 'Campus Recruitment Readiness',
      lessons: 'Lessons 7, 11, 12',
      points: [
        'Clean, verifiable resumes that showcase engineering projects clearly.',
        'Better awareness of role types, eligibility rules, and career pathways.',
        'Structured, respectful participation in timed group discussions.',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Technical & HR Interview Clarity',
      lessons: 'Lessons 1, 2, 8, 9, 10',
      points: [
        'Honest, confident self-introductions backed by real project examples.',
        'Ability to walk interviewers through debugging trade-offs and limitations.',
        'Composed posture, eye contact, and active listening during panel Q&A.',
      ],
    },
    {
      icon: Presentation,
      title: 'Project Presentations & Reports',
      lessons: 'Lessons 5, 6, 15, 16',
      points: [
        'Presenting final-year and mini-projects with clear problem–method–result flow.',
        'Writing concise Minutes of Meeting (MOM) and factual project reports.',
        'Polished email communication with guides, mentors, and recruiters.',
      ],
    },
    {
      icon: Users,
      title: 'Workplace Collaboration & Ethics',
      lessons: 'Lessons 3, 13, 14, 20',
      points: [
        'Professional greetings and networking ease during industry interactions.',
        'Integrity around credit, safety, punctuality, and confidentiality.',
        'Constructive conflict resolution inside diverse project teams.',
      ],
    },
    {
      icon: Compass,
      title: 'Structured Thinking & Decision-Making',
      lessons: 'Lessons 18, 19',
      points: [
        'Breaking complex bottlenecks down to verifiable root causes.',
        'Checking sources and evidence before accepting claims or assumptions.',
        'Comparing trade-offs calmly instead of guessing under pressure.',
      ],
    },
    {
      icon: Shield,
      title: 'Personal Planning & Financial Literacy',
      lessons: 'Lessons 4, 17',
      points: [
        'Balancing semester labs, placements, and personal milestones realistically.',
        'Understanding budgeting, savings, and CTC vs. in-hand pay before relocating.',
        'Developing steady habits that carry beyond college into early career life.',
      ],
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow="Engineering Career Readiness"
        title="Student Benefits"
        subtitle="Mapping each module of the 40-hour FY 2027 framework directly to the real situations engineering students face during placements, final-year reviews, and early workplace life."
        breadcrumbs={[
          { label: 'Programme' },
          { label: 'Student Benefits' },
        ]}
        badgeText="No Guaranteed Placement Claims"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, lessons, points }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[11px] font-bold text-navy-800">
                  {lessons}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-navy-900">{title}</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="rounded-2xl bg-navy-900 p-8 text-white flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-400">Honest Expectations</div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">Skill building complements — never replaces — core engineering</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Transferable skills workshops help students communicate their capabilities clearly, but they do not substitute for technical mastery or guarantee employment offers. Pair these 40 hours with strong domain fundamentals, hands-on projects, and MEC’s Training &amp; Placement Cell practice.
            </p>
          </div>
          <Link to="/reviews" className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors">
            Student Reviews &amp; Feedback <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
