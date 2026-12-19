interface LogoBadgeProps {
  org: 'mec' | 'vit' | 'pals' | 'naandi' | 'mahindra';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LOGOS = {
  mec: {
    src: '/logos/mec-logo.png',
    alt: 'Muthayammal Engineering College official logo',
    surface: 'bg-white border border-slate-200',
    imgClass: 'object-contain',
  },
  pals: {
    src: '/logos/pals-logo.png',
    alt: 'PALS (Enhancing Engineering Education) official logo',
    surface: 'bg-white border border-slate-200',
    imgClass: 'object-contain',
  },
  mahindra: {
    src: '/logos/mahindra-logo.png',
    alt: 'Mahindra Rise official logo',
    surface: 'bg-white border border-slate-200',
    imgClass: 'object-contain',
  },
  vit: {
    src: '/logos/vit-logo.webp',
    alt: 'Vellore Institute of Technology official logo',
    surface: 'bg-navy-950 border border-navy-800',
    imgClass: 'object-contain',
  },
  naandi: {
    src: '/logos/naandi-logo.png',
    alt: 'Naandi Foundation official logo',
    surface: 'bg-navy-950 border border-navy-800',
    imgClass: 'object-contain',
  },
};

const SIZE_CLASSES = {
  sm: 'h-12 px-3 py-2',
  md: 'h-16 px-4 py-2.5',
  lg: 'h-20 px-5 py-3',
};

export function LogoBadge({ org, size = 'md', className = '' }: LogoBadgeProps) {
  const info = LOGOS[org];
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl shadow-xs ${info.surface} ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={info.src}
        alt={info.alt}
        loading="lazy"
        className={`h-full w-auto max-w-full ${info.imgClass}`}
      />
    </div>
  );
}
