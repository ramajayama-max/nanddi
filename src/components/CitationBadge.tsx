import { Link } from 'react-router-dom';
import { SOURCE_BY_ID } from '../data/sources';

interface CitationBadgeProps {
  sourceId: string;
  label?: string;
  dark?: boolean;
}

export function CitationBadge({ sourceId, label, dark = false }: CitationBadgeProps) {
  const src = SOURCE_BY_ID[sourceId];
  if (!src) return null;

  return (
    <Link
      to={`/sources#${src.id}`}
      title={`Source: ${src.title} (${src.publisher}, verified ${src.accessDate})`}
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-tight align-baseline transition-colors ${
        dark
          ? 'bg-white/10 text-amber-200 hover:bg-white/20 ring-1 ring-white/15'
          : 'bg-navy-50 text-navy-700 hover:bg-navy-100 ring-1 ring-navy-100'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
      {label ?? 'Source'}
    </Link>
  );
}
