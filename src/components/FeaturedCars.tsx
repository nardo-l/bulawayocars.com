import { Car as CarIcon, MessageCircle, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, type Car, type VehicleBodyType } from '../lib/vehicles';
import CarCard from './CarCard';
import type { SearchCriteria } from './SearchCard';

export type InventoryChipFilter =
  | 'All'
  | 'Used'
  | 'Imported'
  | 'Japan'
  | 'UK'
  | 'Thailand'
  | 'South Africa'
  | 'Under $10k';

interface FeaturedCarsProps {
  cars: Car[];
  loading: boolean;
  totalAvailableCount: number;
  clientWhatsapp?: string;
  activeChip: InventoryChipFilter;
  onChangeChip: (chip: InventoryChipFilter) => void;
  selectedBodyType: VehicleBodyType | null;
  selectedBrand: string | null;
  searchCriteria: SearchCriteria | null;
  onResetAllFilters: () => void;
  onViewDetails: (car: Car) => void;
  onOpenImportRequest: () => void;
}

const CHIPS: InventoryChipFilter[] = [
  'All',
  'Used',
  'Imported',
  'Japan',
  'UK',
  'Thailand',
  'South Africa',
  'Under $10k',
];

export default function FeaturedCars({
  cars,
  loading,
  totalAvailableCount,
  clientWhatsapp,
  activeChip,
  onChangeChip,
  selectedBodyType,
  selectedBrand,
  searchCriteria,
  onResetAllFilters,
  onViewDetails,
  onOpenImportRequest,
}: FeaturedCarsProps) {
  const hasSecondaryFilter = Boolean(
    selectedBodyType ||
      selectedBrand ||
      (searchCriteria &&
        (searchCriteria.make !== 'Any Makes' ||
          searchCriteria.model !== 'Model' ||
          searchCriteria.year !== 'Years' ||
          searchCriteria.maxPrice !== 'Any'))
  );

  const whatsappHref = buildWhatsAppUrl(
    "Hi BulawayoCarSales, I'd like to ask what vehicles are currently available.",
    clientWhatsapp
  );

  return (
    <section id="inventory" className="bg-[#F5F8FD] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h2 className="font-['Inter',sans-serif] text-[28px] font-medium leading-[1.1] tracking-[-0.02em] text-[#0B1B3A] md:text-[40px]">
            Featured Vehicles
          </h2>
          <p className="mx-auto mt-[12px] max-w-[560px] font-['Inter',sans-serif] text-[18px] font-normal leading-relaxed text-[#5B6B86]">
            Inspected stock in Bulawayo and verified direct imports priced transparently in USD.
          </p>

          {totalAvailableCount > 0 && (
            <div
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
              role="group"
              aria-label="Filter inventory"
            >
              {CHIPS.map((chip) => {
                const active = activeChip === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => onChangeChip(chip)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-xl px-4 py-2 font-['Inter',sans-serif] text-[14px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] ${
                      active
                        ? 'bg-[#4361EE] text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>

        {hasSecondaryFilter && (
          <div className="mt-8 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-sm">
            <p className="text-slate-600">
              Showing <span className="font-bold text-slate-900 tabular-nums">{cars.length}</span>{' '}
              {cars.length === 1 ? 'vehicle' : 'vehicles'}
              {selectedBodyType ? ` · Body: ${selectedBodyType}` : ''}
              {selectedBrand ? ` · Make: ${selectedBrand}` : ''}
              {searchCriteria?.make && searchCriteria.make !== 'Any Makes'
                ? ` · Search: ${searchCriteria.make}`
                : ''}
            </p>
            <button
              type="button"
              onClick={onResetAllFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-[#4361EE] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] rounded"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </div>
        )}

        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
              {[0, 1, 2].map((slot) => (
                <div
                  key={slot}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
                >
                  <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-slate-100" />
                  <div className="mt-5 h-5 w-2/3 animate-pulse rounded bg-slate-100" />
                  <div className="mt-3 h-3 w-1/2 animate-pulse rounded bg-slate-100" />
                  <div className="mt-6 h-10 w-full animate-pulse rounded-xl bg-slate-100" />
                </div>
              ))}
            </div>
          ) : cars.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cars.map((car) => (
                <CarCard key={car.id} car={car} onViewDetails={onViewDetails} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-[720px] rounded-[24px] border border-slate-200/80 bg-gradient-to-b from-[#FFFFFF] to-[#F4F7FF] px-6 py-[56px] text-center shadow-[0_14px_40px_-16px_rgba(11,27,58,0.08)] sm:px-10"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#E8EEFF] text-[#4361EE]">
                <CarIcon className="h-7 w-7" aria-hidden="true" />
              </div>

              <h3 className="font-['Inter',sans-serif] text-[24px] font-medium leading-snug text-[#0B1B3A]">
                New stock arriving soon
              </h3>

              <p className="mx-auto mt-3 max-w-[440px] font-['Inter',sans-serif] text-[16px] font-normal leading-relaxed text-[#5B6B86]">
                We&apos;re preparing our next batch of inspected local cars and verified imports. Message us to hear what&apos;s available or to request a specific car.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#4361EE] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#3451DB] whitespace-nowrap sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenImportRequest}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-[#0B1B3A] transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE]"
                >
                  Request an Import
                </button>
              </div>

              {(hasSecondaryFilter || activeChip !== 'All') && totalAvailableCount > 0 && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={onResetAllFilters}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4361EE] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] rounded"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset filters</span>
                  </button>
                </div>
              )}

              <p className="mt-4 text-[13px] text-[#5B6B86]/80">
                Usually replies within a few hours
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
