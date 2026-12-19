import { useState } from 'react';
import {
  ChevronDown,
  Clock,
  BookOpen,
  FileText,
  X,
  Info,
  CheckCircle2,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import {
  FRAMEWORK_LESSONS,
  FRAMEWORK_META,
  FrameworkLesson,
} from '../data/framework';
import { usePageMeta } from '../components/usePageMeta';

type FilterMode = 'All' | 'Life Skills' | 'Career & Business Skills';

export function FrameworkPage() {
  usePageMeta(
    '40-Hour Transferable Skills Framework (FY 2027)',
    'Complete 20-lesson, 40-hour curriculum from Framework - PALS.pdf (Transferable Skills Framework_FY 2027) with verbatim official titles, hours, skill types, and expandable student learning guides.'
  );

  const [filter, setFilter] = useState<FilterMode>('All');
  const [expanded, setExpanded] = useState<number[]>([1, 7, 17]);
  const [showPdfImage, setShowPdfImage] = useState(false);

  const toggleLesson = (num: number) => {
    setExpanded((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const expandAll = () => setExpanded(FRAMEWORK_LESSONS.map((l) => l.number));
  const collapseAll = () => setExpanded([]);

  const visibleLessons = FRAMEWORK_LESSONS.filter((l) =>
    filter === 'All' ? true : l.skillType === filter
  );

  const groups: { title: FrameworkLesson['subGroup']; range: string; color: string }[] = [
    { title: 'Life Skills (Core Foundations)', range: 'Lessons 1–6 · 12 Hours', color: 'border-sky-400' },
    { title: 'Career & Business Skills', range: 'Lessons 7–16 · 20 Hours', color: 'border-gold-500' },
    { title: 'Additional Life Skills', range: 'Lessons 17–20 · 8 Hours', color: 'border-emerald-500' },
  ];

  return (
    <div>
      <PageHero
        eyebrow="Supplied Source Curriculum"
        title="40-Hour Transferable Skills Framework"
        subtitle={`Reproduced verbatim from the supplied one-page document "${FRAMEWORK_META.sourceFile}" (${FRAMEWORK_META.documentTitle}) — 20 lessons of 2 hours each, balanced evenly between Life Skills and Career & Business Skills.`}
        breadcrumbs={[
          { label: 'Programme' },
          { label: '40-Hour Framework' },
        ]}
        badgeText="20 Lessons · 40 Hours Total"
        actions={
          <button
            type="button"
            onClick={() => setShowPdfImage(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors cursor-pointer"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            View Original PDF Page
          </button>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        {/* Dashboard Stats */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Hours', value: `${FRAMEWORK_META.totalHours}`, sub: '2 hours per lesson' },
            { label: 'Total Lessons', value: `${FRAMEWORK_META.totalLessons}`, sub: 'Sequential FY 2027 plan' },
            { label: 'Life Skills', value: `${FRAMEWORK_META.lifeSkillsLessons} lessons`, sub: `${FRAMEWORK_META.lifeSkillsHours} hours (50%) · #1–6 & #17–20` },
            { label: 'Career & Business Skills', value: `${FRAMEWORK_META.careerSkillsLessons} lessons`, sub: `${FRAMEWORK_META.careerSkillsHours} hours (50%) · #7–16` },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{stat.label}</div>
              <div className="mt-1 font-display text-3xl font-semibold text-navy-900">{stat.value}</div>
              <div className="mt-1 text-xs text-slate-600">{stat.sub}</div>
            </div>
          ))}
        </section>

        {/* Visual Progress Timeline */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-semibold text-navy-900">40-Hour Curriculum Distribution Timeline</h2>
            <CitationBadge sourceId="src-framework-pdf" label="Framework - PALS.pdf" />
          </div>
          <div className="flex h-6 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="flex items-center justify-center bg-sky-600 text-[10px] font-bold text-white"
              style={{ width: '30%' }}
              title="Life Skills (1–6): 12 hours (30%)"
            >
              1–6 · 12h
            </div>
            <div
              className="flex items-center justify-center bg-gold-500 text-[10px] font-bold text-navy-950"
              style={{ width: '50%' }}
              title="Career & Business Skills (7–16): 20 hours (50%)"
            >
              7–16 · Career &amp; Business · 20h
            </div>
            <div
              className="flex items-center justify-center bg-emerald-600 text-[10px] font-bold text-white"
              style={{ width: '20%' }}
              title="Additional Life Skills (17–20): 8 hours (20%)"
            >
              17–20 · 8h
            </div>
          </div>

          <div className="flex flex-wrap gap-5 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-sky-600" />Life Skills Core (12 hrs · 30%)</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-gold-500" />Career &amp; Business Skills (20 hrs · 50%)</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />Additional Life Skills (8 hrs · 20%)</span>
          </div>
        </section>

        {/* Source Verbatim Transparency Notice */}
        <div className="rounded-xl border border-amber-200 bg-gold-50 p-5 flex items-start gap-3 text-sm leading-relaxed text-amber-950">
          <Info className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p>
              <strong>Editorial Attribution Notice:</strong> {FRAMEWORK_META.disclaimer}
            </p>
            <details className="text-xs">
              <summary className="cursor-pointer font-semibold underline underline-offset-2">
                View the 4 truncated introductory objective lines from the supplied PDF
              </summary>
              <ul className="mt-2 list-disc list-inside space-y-1 text-amber-900">
                {FRAMEWORK_META.truncatedIntroStatements.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-1.5 italic">
                Note: The right edge of the source PDF table clips these four lines; missing endings are intentionally left as ellipses rather than guessed.
              </p>
            </details>
          </div>
        </div>

        {/* Filter & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1">
            {(['All', 'Life Skills', 'Career & Business Skills'] as FilterMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilter(mode)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  filter === mode
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {mode === 'All' ? 'All Lessons (20)' : mode === 'Life Skills' ? 'Life Skills (10)' : 'Career & Business (10)'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold">
            <button type="button" onClick={expandAll} className="text-navy-800 hover:text-gold-600 cursor-pointer underline underline-offset-2">
              Expand all
            </button>
            <button type="button" onClick={collapseAll} className="text-slate-500 hover:text-navy-900 cursor-pointer underline underline-offset-2">
              Collapse all
            </button>
          </div>
        </div>

        {/* Grouped Expandable Lessons */}
        <div className="space-y-10">
          {groups.map((grp) => {
            const items = visibleLessons.filter((l) => l.subGroup === grp.title);
            if (items.length === 0) return null;

            return (
              <section key={grp.title} className="space-y-4">
                <div className={`border-l-4 pl-4 ${grp.color}`}>
                  <h2 className="font-display text-2xl font-semibold text-navy-900">{grp.title}</h2>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{grp.range}</p>
                </div>

                <div className="space-y-3">
                  {items.map((lesson) => {
                    const isOpen = expanded.includes(lesson.number);
                    return (
                      <article
                        key={lesson.number}
                        className="rounded-xl border border-slate-200 bg-white overflow-hidden transition-shadow hover:shadow-xs"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleLesson(lesson.number)}
                          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-gold-400">
                              {String(lesson.number).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-display text-lg font-semibold text-navy-900 truncate sm:whitespace-normal">
                                {lesson.title}
                              </h3>
                              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                <span
                                  className={`rounded-full px-2 py-0.5 font-semibold ${
                                    lesson.skillType === 'Life Skills'
                                      ? 'bg-sky-50 text-sky-800'
                                      : 'bg-amber-50 text-amber-900'
                                  }`}
                                >
                                  {lesson.skillType}
                                </span>
                                <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                                  <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                                  {lesson.hours} Hours
                                </span>
                              </div>
                            </div>
                          </div>

                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (
                          <div className="border-t border-slate-100 bg-paper/60 px-5 py-5 space-y-5">
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 ring-1 ring-slate-200">
                              <BookOpen className="h-3 w-3 text-gold-600" aria-hidden="true" />
                              Editorial interpretation &amp; suggested activity (not official trainer lesson plan)
                            </div>

                            <p className="text-sm leading-relaxed text-slate-700">{lesson.explanation}</p>

                            <div className="grid gap-4 md:grid-cols-3">
                              <div className="rounded-lg bg-white p-4 border border-slate-200/80">
                                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-800">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                                  Learning Objectives
                                </div>
                                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 list-disc list-inside">
                                  {lesson.objectives.map((obj) => (
                                    <li key={obj}>{obj}</li>
                                  ))}
                                </ul>
                              </div>

                              <div className="rounded-lg bg-white p-4 border border-slate-200/80">
                                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-800">
                                  <Lightbulb className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                                  Practical Example
                                </div>
                                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                                  {lesson.practicalExample}
                                </p>
                              </div>

                              <div className="rounded-lg bg-white p-4 border border-slate-200/80">
                                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-800">
                                  <Wrench className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                                  Suggested Activity
                                </div>
                                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                                  {lesson.suggestedActivity}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Modal: Original Supplied PDF Page */}
      {showPdfImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Original Transferable Skills Framework FY 2027 PDF page"
          onClick={() => setShowPdfImage(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-navy-900">
                  Original Supplied Document: {FRAMEWORK_META.sourceFile}
                </h2>
                <p className="text-xs text-slate-500">
                  Page 1 rendered verbatim — notice the 20 lessons, 2 hours each, and 40 total hours.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowPdfImage(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src="/images/framework-pals-fy2027.png"
              alt="Page 1 of supplied Framework - PALS.pdf showing Transferable Skills Framework FY 2027 with 20 lessons totalling 40 hours"
              className="mx-auto w-full max-w-2xl rounded-xl border border-slate-200"
            />
          </div>
        </div>
      )}
    </div>
  );
}
