import { useEffect, useState } from 'react';
import { Car as CarIcon, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, type Car } from '../lib/vehicles';

interface VehicleModalProps {
  car: Car | null;
  clientWhatsapp?: string;
  onClose: () => void;
}

export default function VehicleModal({ car, clientWhatsapp, onClose }: VehicleModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [car?.id]);

  useEffect(() => {
    if (!car) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [car, onClose]);

  if (!car) return null;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(car.price);

  const whatsappHref = buildWhatsAppUrl(
    `Hi BulawayoCarSales, I'm interested in the ${car.year} ${car.name} listed at ${formattedPrice}. Is it available for viewing or import?`,
    clientWhatsapp
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-sm transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="aspect-[16/10] w-full overflow-hidden bg-[#F5F8FD]">
          {!imgError ? (
            <img
              src={car.image}
              alt={`${car.year} ${car.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#EDF3FF]">
              <CarIcon className="h-12 w-12 text-[#3B5BFF]/50" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                car.origin === 'Imported'
                  ? 'bg-[#3B5BFF] text-white'
                  : 'bg-[#F5F8FD] text-slate-700'
              }`}
            >
              {car.origin}
              {car.sourceCountry ? ` · ${car.sourceCountry}` : ''}
            </span>
            {car.hotDeal && (
              <span className="rounded-lg bg-[#DC2626] px-2.5 py-1 text-xs font-semibold text-white">
                Hot Deal
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="vehicle-modal-title"
              className="text-2xl font-extrabold tracking-tight text-slate-900"
            >
              {car.name}
            </h2>
            <p className="text-2xl font-extrabold text-[#3B5BFF] tabular-nums">
              {formattedPrice}
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-[#F5F8FD] p-5 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-slate-500">Year</dt>
              <dd className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums">{car.year}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Mileage</dt>
              <dd className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums">{car.mileage}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Transmission</dt>
              <dd className="mt-0.5 text-sm font-bold text-slate-900">{car.transmission}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Fuel</dt>
              <dd className="mt-0.5 text-sm font-bold text-slate-900">{car.fuel}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Body Type</dt>
              <dd className="mt-0.5 text-sm font-bold text-slate-900">{car.type}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Origin</dt>
              <dd className="mt-0.5 text-sm font-bold text-slate-900">
                {car.sourceCountry ?? 'Zimbabwe Local'}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF]"
            >
              Close
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#3B5BFF] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2C4AE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF] focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
