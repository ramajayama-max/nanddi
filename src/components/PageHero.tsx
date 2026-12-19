import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { LAST_VERIFIED_DATE } from '../data/sources';
import { LogoBadge } from './LogoBadge';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  logo?: 'mec' | 'vit' | 'pals' | 'naandi' | 'mahindra';
  actions?: ReactNode;
  badgeText?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  logo,
  actions,
  badgeText,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          {breadcrumbs.map((bc, i) => (
            <span key={i} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              {bc.to ? (
                <Link to={bc.to} className="hover:text-white transition-colors">
                  {bc.label}
                </Link>
              ) : (
                <span className="font-medium text-amber-200">{bc.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-gold-400">
                {eyebrow}
              </span>
              {badgeText && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-100 ring-1 ring-white/15">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  {badgeText}
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {subtitle}
            </p>
            {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            {logo && <LogoBadge org={logo} size="lg" />}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/60 px-3 py-1 text-xs text-slate-300 ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Last verified: {LAST_VERIFIED_DATE}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
