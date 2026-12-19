import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ExternalLink, HeartHandshake, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CitationBadge } from '../components/CitationBadge';
import { usePageMeta } from '../components/usePageMeta';

export function MahindraPage() {
  usePageMeta(
    'Mahindra Group — Corporate Profile & CSR Initiatives',
    'Verified overview of the Mahindra Group, its Rise philosophy, corporate social responsibility ecosystem, K. C. Mahindra Education Trust, and partnership with Naandi Foundation.'
  );

  return (
    <div>
      <PageHero
        eyebrow="Corporate CSR Sponsor"
        title="Mahindra Group"
        subtitle="A global federation of companies headquartered in Mumbai, guided by its core 'Rise' philosophy — distinct from, yet supporting, its CSR education and livelihood programmes."
        breadcrumbs={[
          { label: 'Organisations' },
          { label: 'Mahindra Group' },
        ]}
        logo="mahindra"
        badgeText="Core Business ≠ CSR Programme"
        actions={
          <a
            href="https://www.mahindra.com/about-us"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
          >
            Visit mahindra.com <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* Separating Business from CSR */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-700">
              <Building2 className="h-4 w-4 text-gold-600" aria-hidden="true" />
              Commercial Business Profile
            </div>
            <h2 className="font-display text-2xl font-semibold text-navy-900">Mahindra &amp; Mahindra Ltd.</h2>
            <p className="text-sm leading-relaxed text-slate-700">
              Founded in <strong>1945</strong> by J. C. Mahindra and K. C. Mahindra (originally Mahindra &amp; Mohammed, renamed Mahindra &amp; Mahindra in 1948), the Mahindra Group operates as a diversified multinational federation headquartered in Mumbai. Its official About page highlights its core values — <em>Bold, Agile, Collaborative</em> — alongside leadership initiatives such as Mahindra Leadership University and Mahindra Digital Engine, plus its public <strong>Annual Report 2025–2026</strong> and Sustainability Reports. <CitationBadge sourceId="src-mahindra-about" />
            </p>
            <p className="text-xs text-slate-500">
              Commercial business units (automotive, farm equipment, IT services, financial services, etc.) are legally and operationally separate from educational non-profit initiatives hosted at engineering colleges.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-navy-900 p-7 text-white space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              CSR &amp; Philanthropy Ecosystem
            </div>
            <h2 className="font-display text-2xl font-semibold text-white">Education &amp; Livelihood CSR</h2>
            <p className="text-sm leading-relaxed text-slate-200">
              Under its “Rise” philosophy, Mahindra supports major education and livelihood programmes through Corporate Social Responsibility and the <strong>K. C. Mahindra Education Trust (KCMET)</strong>:
            </p>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li className="flex gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                <span><strong>Mahindra Pride Classrooms (MPC):</strong> Short-duration employability &amp; life-skills training in partnership with Naandi Foundation.</span>
              </li>
              <li className="flex gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                <span><strong>Mahindra Pride Schools (MPS):</strong> Intensive 90-day vocational training centres implemented with Naandi Foundation.</span>
              </li>
              <li className="flex gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" aria-hidden="true" />
                <span><strong>Project Nanhi Kali:</strong> Girls’ schooling and empowerment programme co-managed with KCMET and Naandi Foundation.</span>
              </li>
            </ul>
            <div className="pt-2">
              <CitationBadge sourceId="src-kcmet-mpc" label="KCMET Official Page" dark />
            </div>
          </div>
        </section>

        {/* Governance Link Clarification */}
        <section className="rounded-2xl border border-slate-200 bg-white p-7 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-navy-900">How Mahindra Connects to Naandi, PALS &amp; Students</h2>
          <div className="grid gap-4 md:grid-cols-3 text-sm">
            <div className="rounded-xl bg-paper p-5 ring-1 ring-slate-200">
              <div className="font-bold text-navy-900">1. Mahindra ↔ KCMET ↔ Naandi</div>
              <p className="mt-2 text-slate-600 leading-relaxed">
                Mahindra &amp; Mahindra funds Mahindra Pride CSR programmes; KCMET partners in governance and livelihood initiatives; <strong>Anand Mahindra</strong> serves as Chairman &amp; Life Trustee of Naandi Foundation and Trustee of KCMET. <CitationBadge sourceId="src-naandi-board" />
              </p>
            </div>
            <div className="rounded-xl bg-paper p-5 ring-1 ring-slate-200">
              <div className="font-bold text-navy-900">2. Separate from PALS Governance</div>
              <p className="mt-2 text-slate-600 leading-relaxed">
                Mahindra Group does <strong>not</strong> own or administer PALS or Muthayammal Engineering College. PALS collaborates with Naandi Foundation to bring employability workshops to engineering campuses.
              </p>
            </div>
            <div className="rounded-xl bg-paper p-5 ring-1 ring-slate-200">
              <div className="font-bold text-navy-900">3. Not a Job Guarantee</div>
              <p className="mt-2 text-slate-600 leading-relaxed">
                Participation in a Mahindra Pride Classroom or Naandi employability workshop builds job readiness; it does <strong>not</strong> guarantee employment at Mahindra Group or any other company.
              </p>
            </div>
          </div>
          <div className="pt-2">
            <Link to="/programmes/mahindra-pride-classroom" className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors">
              Explore Mahindra Pride Classroom <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
