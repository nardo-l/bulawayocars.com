import { useState } from 'react';
import { ArrowUpRight, Car as CarIcon } from 'lucide-react';
import type { Car } from '../lib/vehicles';

interface CarCardProps {
  car: Car;
  onViewDetails: (car: Car) => void;
}

export default function CarCard({ car, onViewDetails }: CarCardProps) {
  const [imgError, setImgError] = useState(false);

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(car.price);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(15,23,42,0.14)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F8FD]">
        {!imgError ? (
          <img
            src={car.image}
            alt={`${car.year} ${car.name} — ${car.origin} vehicle`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EDF3FF] to-[#F5F8FD] p-6 text-center">
            <CarIcon className="h-10 w-10 text-[#3B5BFF]/50" aria-hidden="true" />
            <span className="mt-2 text-xs font-semibold text-slate-600">{car.name}</span>
          </div>
        )}

        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold tracking-tight backdrop-blur-sm ${
              car.origin === 'Imported'
                ? 'bg-[#3B5BFF]/90 text-white'
                : 'bg-white/92 text-slate-800 shadow-sm'
            }`}
          >
            {car.origin}
            {car.origin === 'Imported' && car.sourceCountry ? ` · ${car.sourceCountry}` : ''}
          </span>
          {car.hotDeal && (
            <span className="rounded-lg bg-[#DC2626] px-2.5 py-1 text-xs font-semibold tracking-tight text-white shadow-sm">
              Hot Deal
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-900">
          {car.name}
        </h3>

        <p className="mt-2 text-xs font-medium text-slate-500 tabular-nums">
          <span>{car.year}</span>
          <span aria-hidden="true" className="mx-1.5 text-slate-300">
            ·
          </span>
          <span>{car.mileage}</span>
          <span aria-hidden="true" className="mx-1.5 text-slate-300">
            ·
          </span>
          <span>{car.transmission}</span>
          <span aria-hidden="true" className="mx-1.5 text-slate-300">
            ·
          </span>
          <span>{car.fuel}</span>
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-slate-100 pt-4 mt-5">
          <div>
            <span className="block text-[11px] font-medium text-slate-400">Cash / Import USD</span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 tabular-nums">
              {formattedPrice}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(car)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#F5F8FD] px-4 py-2 text-sm font-semibold text-[#3B5BFF] transition-all duration-150 hover:bg-[#3B5BFF] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF] focus-visible:ring-offset-2"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
