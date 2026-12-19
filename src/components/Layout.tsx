import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ExternalLink, ShieldAlert, BookOpen } from 'lucide-react';
import { LAST_VERIFIED_DATE } from '../data/sources';

interface NavGroup {
  label: string;
  items: { label: string; to: string; desc?: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Institutions',
    items: [
      { label: 'Muthayammal Engineering College', to: '/institutions/muthayammal', desc: 'Primary host institution (MEC)' },
      { label: 'VIT Vellore', to: '/institutions/vit-vellore', desc: 'Independent university ecosystem' },
    ],
  },
  {
    label: 'Organisations',
    items: [
      { label: 'PALS', to: '/organisations/pals', desc: 'Pan IIT Alumni Leadership Series' },
      { label: 'Naandi Foundation', to: '/organisations/naandi', desc: 'Social development & employability' },
      { label: 'Mahindra Group', to: '/organisations/mahindra', desc: 'Corporate profile & CSR context' },
      { label: 'Mahindra Pride Classroom', to: '/programmes/mahindra-pride-classroom', desc: 'Employability programme model' },
    ],
  },
  {
    label: 'PALS Network',
    items: [
      { label: 'Partner Institutes (80)', to: '/pals/partner-institutes', desc: 'Searchable July 2026 official roster' },
      { label: 'Anchor Institutes (5)', to: '/pals/anchor-institutes', desc: 'Primary & regional IIT/NIT anchors' },
    ],
  },
  {
    label: 'Programme',
    items: [
      { label: '40-Hour Framework', to: '/framework', desc: 'All 20 FY 2027 lessons verbatim' },
      { label: 'Teaching Methodology', to: '/teaching-methodology', desc: 'Documented facilitation model' },
      { label: 'Student Benefits', to: '/student-benefits', desc: 'Why transferable skills matter' },
    ],
  },
  {
    label: 'Student Corner',
    items: [
      { label: 'Reviews', to: '/reviews', desc: 'Student experiences (static phase)' },
      { label: 'Feedback Form', to: '/reviews#submit-feedback', desc: 'Local draft preview only' },
    ],
  },
];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      {/* Subtle independent portal notice bar */}
      <div className="bg-navy-950 text-slate-300 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
            <span>
              Independent student information portal — not an official website of MEC, VIT, PALS, Naandi, or Mahindra.
            </span>
          </div>
          <span className="text-slate-400">Verified: {LAST_VERIFIED_DATE}</span>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-gold-400 shadow-xs transition-colors group-hover:bg-navy-800">
              <BookOpen className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-base font-bold tracking-tight text-navy-900">
                Engineering Beyond Academics
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                MEC Student Research Portal
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-navy-50 text-navy-900' : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              Home
            </NavLink>

            {NAV_GROUPS.map((group) => {
              const isOpen = openDropdown === group.label;
              const isGroupActive = group.items.some((i) => pathname === i.to.split('#')[0]);
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isGroupActive
                        ? 'bg-navy-50 text-navy-900'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                    }`}
                  >
                    {group.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full w-72 pt-1.5 z-50">
                      <div className="rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-navy-900/10">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-navy-50"
                          >
                            <div className="text-sm font-semibold text-navy-900">{item.label}</div>
                            {item.desc && <div className="mt-0.5 text-xs text-slate-500">{item.desc}</div>}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <NavLink
              to="/sources"
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-navy-50 text-navy-900' : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              Sources
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-navy-50 text-navy-900' : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              About
            </NavLink>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
          >
            <div className="space-y-4">
              <Link to="/" className="block rounded-lg bg-navy-50 px-3 py-2 text-sm font-semibold text-navy-900">
                Home
              </Link>
              {NAV_GROUPS.map((group) => (
                <div key={group.label}>
                  <div className="px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    {group.label}
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex gap-2 border-t border-slate-100 pt-3">
                <Link
                  to="/sources"
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-center text-sm font-semibold text-navy-900 hover:bg-slate-50"
                >
                  Sources
                </Link>
                <Link
                  to="/about"
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-center text-sm font-semibold text-navy-900 hover:bg-slate-50"
                >
                  About
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-navy-800 bg-navy-950 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <div className="font-display text-lg font-bold text-white">Engineering Beyond Academics</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                An independent educational research and orientation portal prepared for students of Muthayammal Engineering College, grounded in primary official sources and transparent verification.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-amber-200 ring-1 ring-white/10">
                Last verified: {LAST_VERIFIED_DATE}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-400">Portal Sections</h2>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/institutions/muthayammal" className="hover:text-white transition-colors">Muthayammal Engineering College</Link></li>
                <li><Link to="/institutions/vit-vellore" className="hover:text-white transition-colors">VIT Vellore</Link></li>
                <li><Link to="/organisations/pals" className="hover:text-white transition-colors">PALS</Link></li>
                <li><Link to="/organisations/naandi" className="hover:text-white transition-colors">Naandi Foundation</Link></li>
                <li><Link to="/organisations/mahindra" className="hover:text-white transition-colors">Mahindra Group</Link></li>
                <li><Link to="/programmes/mahindra-pride-classroom" className="hover:text-white transition-colors">Mahindra Pride Classroom</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-400">Network & Curriculum</h2>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/pals/partner-institutes" className="hover:text-white transition-colors">Partner Institutes (80)</Link></li>
                <li><Link to="/pals/anchor-institutes" className="hover:text-white transition-colors">Anchor Institutes (5)</Link></li>
                <li><Link to="/framework" className="hover:text-white transition-colors">40-Hour Framework (FY 2027)</Link></li>
                <li><Link to="/teaching-methodology" className="hover:text-white transition-colors">Teaching Methodology</Link></li>
                <li><Link to="/student-benefits" className="hover:text-white transition-colors">Student Benefits</Link></li>
                <li><Link to="/reviews" className="hover:text-white transition-colors">Student Reviews & Feedback</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-400">Official External Sites</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  { label: 'mec.edu.in (MEC)', href: 'https://mec.edu.in/' },
                  { label: 'vit.ac.in (VIT)', href: 'https://vit.ac.in/' },
                  { label: 'palspgm.org (PALS)', href: 'https://palspgm.org/' },
                  { label: 'naandi.org (Naandi)', href: 'https://naandi.org/' },
                  { label: 'mahindra.com (Mahindra)', href: 'https://www.mahindra.com/' },
                  { label: 'kcmet.org (KCMET)', href: 'https://kcmet.org/what-we-do-Livelihood-Training.aspx' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      {link.label}
                      <ExternalLink className="h-3 w-3 text-slate-500" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-400 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Disclaimer: This is an independent student information resource. It is not officially operated, endorsed, or administered by Muthayammal Engineering College, VIT Vellore, PALS, Naandi Foundation, Mahindra Group, or K. C. Mahindra Education Trust.
            </p>
            <div className="flex shrink-0 items-center gap-4">
              <Link to="/sources" className="hover:text-white transition-colors">Sources & Verification</Link>
              <Link to="/about" className="hover:text-white transition-colors">About Portal</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
