import { useState } from 'react';
import { Car as CarIcon } from 'lucide-react';
import { motion } from 'motion/react';
import type { Car, VehicleBodyType } from '../lib/vehicles';

interface BrowseByTypeProps {
  vehicles: Car[];
  selectedType: VehicleBodyType | null;
  onSelectType: (type: VehicleBodyType | null) => void;
}

const BODY_TYPES: Array<{
  type: VehicleBodyType;
  subtitle: string;
  image: string;
  alt: string;
}> = [
  {
    type: 'Sedan',
    subtitle: 'Everyday comfort',
    image:
      'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/site-assets/file_00000000f774821096160b5874e9315d.png',
    alt: 'Sedan vehicle',
  },
  {
    type: 'SUV',
    subtitle: 'Family-ready versatility',
    image:
      'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/site-assets/file_00000000f9c082109aa3ca30a600a9f3.png',
    alt: 'SUV vehicle',
  },
  {
    type: 'Hatchback',
    subtitle: 'Compact and efficient',
    image:
      'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/site-assets/file_00000000098482109b694ceb368eb176.png',
    alt: 'Hatchback vehicle',
  },
  {
    type: 'Pickup',
    subtitle: 'Power and utility',
    image:
      'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/site-assets/file_0000000060788210b5cab1fdc61f8592.png',
    alt: 'Pickup vehicle',
  },
  {
    type: 'Coupe',
    subtitle: 'Sporty and refined',
    image:
      'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/site-assets/file_0000000055608210a3ad905a9d51dd39.png',
    alt: 'Coupe vehicle',
  },
];

export default function BrowseByType({
  vehicles,
  selectedType,
  onSelectType,
}: BrowseByTypeProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-2xl font-bold tracking-[-0.02em] text-slate-900 sm:text-3xl">
            Find your ideal body style
          </h2>
          <p className="mt-2 font-['Plus_Jakarta_Sans',sans-serif] text-sm font-normal text-slate-500 sm:text-base">
            Browse vehicles by shape, size, and purpose.
          </p>
          {selectedType && (
            <button
              type="button"
              onClick={() => onSelectType(null)}
              className="mt-3 inline-block text-sm font-semibold text-[#4361EE] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] rounded"
            >
              Show all body types
            </button>
          )}
        </motion.div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-4 pb-2 scroll-pl-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3 lg:grid-cols-5">
          {BODY_TYPES.map((item) => {
            const count = vehicles.filter((c) => c.type === item.type).length;
            const active = selectedType === item.type;
            const imgFailed = Boolean(failedImages[item.type]);

            return (
              <button
                key={item.type}
                type="button"
                onClick={() => onSelectType(active ? null : item.type)}
                aria-pressed={active}
                className={`group flex h-full w-[196px] shrink-0 snap-start flex-col items-center justify-between rounded-2xl border p-5 text-center transition-all duration-200 hover:-translate-y-1 sm:w-auto sm:shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] ${
                  active
                    ? 'border-[#4361EE] bg-[#EEF3FF] shadow-[0_14px_30px_-14px_rgba(67,97,238,0.35)]'
                    : 'border-slate-200/80 bg-white shadow-sm hover:border-[#4361EE]/40 hover:bg-[#F7F9FD] hover:shadow-md'
                }`}
              >
                <div className="mb-4 flex h-28 w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#F4F6FB] to-white p-3">
                  {!imgFailed ? (
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.type]: true }))
                      }
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <CarIcon
                      className={`h-10 w-10 ${
                        active ? 'text-[#4361EE]' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="mt-auto w-full text-center">
                  <span className="block text-base font-bold text-slate-900">
                    {item.type}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {item.subtitle}
                    {vehicles.length > 0 && (
                      <>
                        {' · '}
                        <span className="tabular-nums font-medium">{count}</span>
                      </>
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
