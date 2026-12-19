import { useState } from 'react';
import { ArrowDown, ArrowRight, Info, ShieldCheck } from 'lucide-react';
import { DOCUMENTED_RELATIONSHIPS } from '../data/organisations';
import { CitationBadge } from './CitationBadge';

interface NodeDetail {
  id: string;
  title: string;
  role: string;
  summary: string;
  sourceId: string;
  group: 'csr' | 'delivery' | 'academic' | 'student' | 'separate';
}

const NODE_DETAILS: Record<string, NodeDetail> = {
  mahindra: {
    id: 'mahindra',
    title: 'Mahindra Group (& KCMET)',
    role: 'CSR Funding & Sponsorship Ecosystem',
    summary:
      'Supports the Mahindra Pride Programme — including Mahindra Pride Classroom and Mahindra Pride Schools — through its CSR ecosystem alongside the K. C. Mahindra Education Trust (KCMET). Does not own or administer MEC or PALS.',
    sourceId: 'src-kcmet-mpc',
    group: 'csr',
  },
  naandi: {
    id: 'naandi',
    title: 'Naandi Foundation',
    role: 'Programme Implementation Partner',
    summary:
      'Non-profit founded in 1998 that designs curricula, deploys trained facilitators, and implements Mahindra Pride Classroom / Job Factory employability and life-skills programmes.',
    sourceId: 'src-naandi-jobfactory',
    group: 'delivery',
  },
  mpc: {
    id: 'mpc',
    title: 'Mahindra Pride Classroom (MPC)',
    role: 'Flagship Employability Programme',
    summary:
      'Short-duration (40–120 hr broadly; 40 hr in the supplied FY 2027 engineering framework) employability, life skills, communication, and interview-readiness programme.',
    sourceId: 'src-kcmet-mpc',
    group: 'delivery',
  },
  pals: {
    id: 'pals',
    title: 'PALS (Pan IIT Alumni Leadership Series)',
    role: 'Academic Network & Institutional Collaborator',
    summary:
      'IIT-alumni-driven initiative (supported by PET & IITMACT) that collaborates with Naandi Foundation to bring employability workshops and educator FDPs to engineering partner institutes.',
    sourceId: 'src-pals-naandi-doc',
    group: 'academic',
  },
  partners: {
    id: 'partners',
    title: 'PALS Partner Institutes (80 Listed)',
    role: 'Year-Long Collaborating Colleges',
    summary:
      '80 engineering institutions documented on PALS’ official July 2026 roster across Tamil Nadu (incl. 2 in Puducherry), Karnataka, Kerala, Andhra Pradesh, Telangana, and Nepal.',
    sourceId: 'src-pals-partners',
    group: 'academic',
  },
  mec: {
    id: 'mec',
    title: 'Muthayammal Engineering College',
    role: 'Primary Institution & Confirmed PALS Partner',
    summary:
      'Autonomous engineering college (est. 2000, Rasipuram) listed on Slide 3 of the official July 2026 PALS Partner Institutes roster. Hosts campus learning and career preparation for its students.',
    sourceId: 'src-pals-partners',
    group: 'academic',
  },
  students: {
    id: 'students',
    title: 'Engineering Students',
    role: 'Programme Beneficiaries',
    summary:
      'Students building transferable life skills, professional communication, career readiness, critical thinking, and workplace ethics alongside their engineering degrees.',
    sourceId: 'src-framework-pdf',
    group: 'student',
  },
  vit: {
    id: 'vit',
    title: 'VIT Vellore (Independent University)',
    role: 'Separate Institutional Context',
    summary:
      'Reviewed official sources do NOT list VIT Vellore as a PALS Anchor Institute (5), a PALS Partner Institute (80), or as the organiser, funder, or administrator of the PALS–Naandi event at Muthayammal.',
    sourceId: 'src-vit-about',
    group: 'separate',
  },
};

export function RelationshipMap() {
  const [selectedId, setSelectedId] = useState<string>('pals');
  const active = NODE_DETAILS[selectedId];

  const cardStyle = (id: string, accent: string) => {
    const isSelected = selectedId === id;
    return `w-full rounded-xl border p-4 text-left transition-all cursor-pointer ${
      isSelected
        ? `${accent} ring-2 ring-gold-500 shadow-md`
        : 'border-slate-200 bg-white hover:border-navy-600/40 hover:shadow-xs'
    }`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Primary Programme Flow */}
          <div className="lg:col-span-9 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy-700">
              <ShieldCheck className="h-4 w-4 text-gold-600" aria-hidden="true" />
              Documented Programme Ecosystem (Select any node to inspect evidence)
            </div>

            {/* Row 1: Support & Implementation */}
            <div className="grid gap-3 md:grid-cols-3 md:items-center">
              <button type="button" onClick={() => setSelectedId('mahindra')} className={cardStyle('mahindra', 'border-rose-200 bg-rose-50/40')}>
                <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700">CSR Support</div>
                <div className="mt-1 font-display text-base font-semibold text-navy-900">Mahindra Group</div>
                <div className="mt-0.5 text-xs text-slate-600">&amp; K. C. Mahindra Education Trust</div>
              </button>

              <div className="flex flex-col items-center justify-center gap-1 py-1 md:py-0">
                <div className="hidden md:flex items-center gap-1 text-[11px] font-medium text-slate-500">
                  <span>supports</span>
                  <ArrowRight className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                </div>
                <ArrowDown className="h-4 w-4 text-gold-600 md:hidden" aria-hidden="true" />
                <button type="button" onClick={() => setSelectedId('mpc')} className={cardStyle('mpc', 'border-amber-200 bg-amber-50/50')}>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Employability Programme</div>
                  <div className="mt-1 font-display text-base font-semibold text-navy-900">Mahindra Pride Classroom</div>
                  <div className="mt-0.5 text-xs text-slate-600">Transferable &amp; soft skills</div>
                </button>
              </div>

              <button type="button" onClick={() => setSelectedId('naandi')} className={cardStyle('naandi', 'border-orange-200 bg-orange-50/40')}>
                <div className="text-[10px] font-bold uppercase tracking-wider text-orange-800">Implementation</div>
                <div className="mt-1 font-display text-base font-semibold text-navy-900">Naandi Foundation</div>
                <div className="mt-0.5 text-xs text-slate-600">Curriculum &amp; facilitators</div>
              </button>
            </div>

            {/* Connector */}
            <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">
                <ArrowDown className="h-3.5 w-3.5 text-navy-700" aria-hidden="true" />
                Institutional collaboration (workshops &amp; FDPs)
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Row 2: PALS -> Partner Institutes -> MEC */}
            <div className="grid gap-3 md:grid-cols-3 md:items-center">
              <button type="button" onClick={() => setSelectedId('pals')} className={cardStyle('pals', 'border-navy-600/40 bg-navy-50/70')}>
                <div className="text-[10px] font-bold uppercase tracking-wider text-navy-700">Academic Network</div>
                <div className="mt-1 font-display text-base font-semibold text-navy-900">PALS</div>
                <div className="mt-0.5 text-xs text-slate-600">IIT Alumni Initiative (15th year)</div>
              </button>

              <button type="button" onClick={() => setSelectedId('partners')} className={cardStyle('partners', 'border-navy-600/40 bg-navy-50/70')}>
                <div className="text-[10px] font-bold uppercase tracking-wider text-navy-700">Official July 2026 Roster</div>
                <div className="mt-1 font-display text-base font-semibold text-navy-900">PALS Partner Institutes</div>
                <div className="mt-0.5 text-xs text-slate-600">80 engineering institutions</div>
              </button>

              <button type="button" onClick={() => setSelectedId('mec')} className={cardStyle('mec', 'border-emerald-300 bg-emerald-50/50')}>
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Primary Institution</div>
                <div className="mt-1 font-display text-base font-semibold text-navy-900">Muthayammal Engg. College</div>
                <div className="mt-0.5 text-xs text-slate-600">Confirmed Partner (Slide 3)</div>
              </button>
            </div>

            {/* Connector to Students */}
            <div className="flex flex-col items-center">
              <ArrowDown className="h-5 w-5 text-emerald-700 my-1" aria-hidden="true" />
              <div className="w-full max-w-md">
                <button type="button" onClick={() => setSelectedId('students')} className={cardStyle('students', 'border-sky-300 bg-sky-50/60 text-center')}>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sky-800">Programme Beneficiaries</div>
                  <div className="mt-1 font-display text-base font-semibold text-navy-900">Engineering Students at MEC</div>
                  <div className="mt-0.5 text-xs text-slate-600">40-hour Transferable Skills Framework (FY 2027)</div>
                </button>
              </div>
            </div>
          </div>

          {/* Separate Box: VIT Vellore */}
          <div className="lg:col-span-3 lg:border-l lg:border-dashed lg:border-slate-300 lg:pl-6">
            <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
              Separate Ecosystem Context
            </div>
            <button
              type="button"
              onClick={() => setSelectedId('vit')}
              className={`w-full rounded-xl border-2 border-dashed p-4 text-left transition-all cursor-pointer ${
                selectedId === 'vit'
                  ? 'border-navy-700 bg-navy-50 ring-2 ring-gold-500'
                  : 'border-slate-300 bg-white/80 hover:border-navy-600/60'
              }`}
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                No Verified PALS–MEC Link
              </div>
              <div className="mt-1 font-display text-base font-semibold text-navy-900">VIT Vellore</div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Displayed separately because reviewed public sources do not establish VIT as a PALS Anchor, Partner Institute, or organiser of the MEC–Naandi event.
              </p>
            </button>
          </div>
        </div>

        {/* Active Node Inspector */}
        <div className="mt-6 rounded-xl border border-navy-100 bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-600">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                {active.role}
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold text-navy-900">{active.title}</h3>
            </div>
            <CitationBadge sourceId={active.sourceId} label="Verify source" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{active.summary}</p>
        </div>
      </div>

      {/* Edge Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-4 py-3">From</th>
              <th className="px-4 py-3">To</th>
              <th className="px-4 py-3">Relationship Type</th>
              <th className="px-4 py-3">Documented Basis</th>
              <th className="px-4 py-3">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {DOCUMENTED_RELATIONSHIPS.map((rel, i) => (
              <tr key={i} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 font-semibold text-navy-900 whitespace-nowrap">{rel.from}</td>
                <td className="px-4 py-3 font-semibold text-navy-900 whitespace-nowrap">{rel.to}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-medium text-navy-800">
                    {rel.label}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600 leading-relaxed">{rel.description}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <CitationBadge sourceId={rel.sourceId} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mandatory Disclaimer */}
      <div className="rounded-xl border border-amber-200 bg-gold-50 px-4 py-3 text-sm text-amber-950">
        <strong>Relationship Disclaimer:</strong> This diagram represents documented programme relationships and does not imply legal ownership or institutional control.
      </div>
    </div>
  );
}
