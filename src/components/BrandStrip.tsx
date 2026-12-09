interface BrandStripProps {
  onSelectBrand?: (brand: string) => void;
}

const BRANDS = [
  'Toyota',
  'Audi',
  'Aston Martin',
  'Lamborghini',
  'BMW',
  'Kia',
  'Chery',
  'Honda',
  'Ford',
  'Mazda',
  'Mercedes',
  'Mitsubishi',
] as const;

type BrandName = (typeof BRANDS)[number];

function BrandMark({ name }: { name: BrandName }) {
  switch (name) {
    case 'Toyota':
      return (
        <svg viewBox="0 0 64 42" className="h-10 w-14 text-slate-600" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <ellipse cx="32" cy="21" rx="26" ry="16" />
          <ellipse cx="32" cy="21" rx="7.5" ry="15.5" />
          <ellipse cx="32" cy="14" rx="16" ry="6" />
        </svg>
      );
    case 'Audi':
      return (
        <svg viewBox="0 0 88 32" className="h-7 w-20 text-slate-900" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
          <circle cx="17" cy="16" r="10.5" />
          <circle cx="34" cy="16" r="10.5" />
          <circle cx="51" cy="16" r="10.5" />
          <circle cx="68" cy="16" r="10.5" />
        </svg>
      );
    case 'Aston Martin':
      return (
        <svg viewBox="0 0 88 32" className="h-7 w-20" fill="none" aria-hidden="true">
          <path d="M4 13h80l-10 6H14L4 13z" fill="#3B6E5C" />
          <path d="M12 13h64M18 16h52" stroke="#E2E8F0" strokeWidth="1.2" />
          <rect x="30" y="12.5" width="28" height="7" rx="1.5" fill="#1E293B" />
          <text x="44" y="17.5" textAnchor="middle" fill="#FFFFFF" fontSize="4.6" fontWeight="700" letterSpacing="0.8">
            ASTON
          </text>
        </svg>
      );
    case 'Lamborghini':
      return (
        <svg viewBox="0 0 44 50" className="h-11 w-10" fill="none" aria-hidden="true">
          <path d="M6 8l16-4 16 4v18c0 10.5-7 17-16 21C13 43 6 36.5 6 26V8z" fill="#111827" stroke="#D4AF37" strokeWidth="2.5" />
          <path d="M16 29c2-4 5-7 9-7 3 0 5 2 4 5-2 1-4 4-6 6l-7-4z" fill="#D4AF37" />
        </svg>
      );
    case 'BMW':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="13" fill="#FFFFFF" />
          <path d="M24 11a13 13 0 0 1 13 13H24V11z" fill="#1D70B8" />
          <path d="M11 24a13 13 0 0 0 13 13V24H11z" fill="#1D70B8" />
          <circle cx="24" cy="24" r="13" stroke="#1E293B" strokeWidth="1.2" />
        </svg>
      );
    case 'Kia':
      return (
        <svg viewBox="0 0 84 28" className="h-6 w-18 text-[#BB162B]" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
          <path d="M10 21V7M10 14l11-7M14 12l9 9" />
          <path d="M36 7v14" />
          <path d="M50 21L60 7l10 14" />
        </svg>
      );
    case 'Chery':
      return (
        <svg viewBox="0 0 64 42" className="h-9 w-14 text-[#C8102E]" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
          <ellipse cx="32" cy="21" rx="24" ry="14" />
          <path d="M20 29l12-20 12 20" strokeLinejoin="round" />
          <path d="M24 23h16" />
        </svg>
      );
    case 'Honda':
      return (
        <svg viewBox="0 0 52 44" className="h-10 w-12 text-slate-600" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <rect x="6" y="6" width="40" height="32" rx="7" />
          <path d="M17 12l2.5 20M35 12l-2.5 20M19 23h14" strokeLinecap="round" />
        </svg>
      );
    case 'Ford':
      return (
        <svg viewBox="0 0 76 34" className="h-8 w-16" fill="none" aria-hidden="true">
          <ellipse cx="38" cy="17" rx="34" ry="14" fill="#1E4D8C" stroke="#CBD5E1" strokeWidth="1.5" />
          <text
            x="38"
            y="21.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontStyle="italic"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            Ford
          </text>
        </svg>
      );
    case 'Mazda':
      return (
        <svg viewBox="0 0 56 44" className="h-10 w-12 text-slate-600" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <ellipse cx="28" cy="22" rx="22" ry="17" />
          <path d="M9 17c7 3 13 6 19 12 6-6 12-9 19-12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Mercedes':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="24" cy="24" r="19" />
          <path d="M24 5v19m0 0L8.5 33.5M24 24l15.5 9.5" strokeLinecap="round" />
        </svg>
      );
    case 'Mitsubishi':
      return (
        <svg viewBox="0 0 48 44" className="h-10 w-11 text-[#E60012]" fill="currentColor" aria-hidden="true">
          <path d="M24 5l6 10.5L24 26l-6-10.5L24 5z" />
          <path d="M12 26h12l-6 10.5H6L12 26z" />
          <path d="M24 26h12l6 10.5H30L24 26z" />
        </svg>
      );
  }
}

export default function BrandStrip({ onSelectBrand }: BrandStripProps) {
  return (
    <section
      aria-label="Automotive brands"
      className="bg-white pb-16 pt-16 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-6 md:gap-x-6 md:gap-y-10">
          {BRANDS.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => onSelectBrand?.(brand)}
              aria-label={`Filter by ${brand}`}
              title={brand}
              className="group flex aspect-[4/3] w-full items-center justify-center rounded-sm bg-transparent p-4 transition-colors duration-150 hover:bg-[#F1F2F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE]"
            >
              <BrandMark name={brand} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
