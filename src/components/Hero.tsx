import { useEffect, useState } from 'react';
import { Car as CarIcon, Fuel, Gauge, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import type { Car } from '../lib/vehicles';
import SearchCard, { type SearchCriteria } from './SearchCard';

interface HeroProps {
  vehicles: Car[];
  onSearch: (criteria: SearchCriteria) => void;
}

const FALLBACK_HERO_IMAGE = '/src/assets/images/hero_fortuner_profile_1796735971017.jpg';

export default function Hero({ vehicles, onSearch }: HeroProps) {
  const slides = vehicles.slice(0, 4);
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveSlide(0);
    setImgError(false);
  }, [vehicles.length]);

  const current = slides[activeSlide] ?? null;
  const displayImage = current?.image || FALLBACK_HERO_IMAGE;
  const displayAlt = current
    ? `${current.year} ${current.name}`
    : 'BulawayoCarSales showroom vehicle showcase';

  return (
    <section id="home" className="relative bg-white">
      <div
        className="relative overflow-hidden pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32"
        style={{
          background:
            'linear-gradient(180deg, #1E498D 0%, #2D5CA4 28%, #587EB9 54%, #B8CBE3 78%, #EDF2FA 93%, #F6F8FC 100%)',
        }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center text-[36px] font-normal leading-[1.12] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px]"
          >
            See Your Dream
            <br />
            Car In Bulawayo
          </motion.h1>

          <div className="relative mt-7 sm:mt-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[230px] text-left text-[13px] font-light leading-relaxed text-white/85 sm:text-sm lg:absolute lg:left-0 lg:top-8 lg:z-20"
            >
              Premium cars with transparent pricing and seamless buying.
            </motion.p>

            {current && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 flex justify-center sm:justify-end lg:absolute lg:right-0 lg:top-10 lg:z-20 lg:mt-0"
              >
                <div className="inline-flex flex-col gap-2 rounded-lg border border-white/25 bg-white/15 px-4 py-3 text-xs font-normal text-white backdrop-blur-md shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <Fuel className="h-3.5 w-3.5 text-white/90" aria-hidden="true" />
                    <span>{current.fuel}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Gauge className="h-3.5 w-3.5 text-white/90" aria-hidden="true" />
                    <span className="tabular-nums">{current.mileage}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-white/90" aria-hidden="true" />
                    <span>{current.transmission}</span>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto mt-4 max-w-3xl lg:mt-2"
            >
              {!imgError ? (
                <div
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 16%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 100%)',
                    maskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 16%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 100%)',
                  }}
                >
                  <div
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 100%)',
                      maskImage:
                        'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 100%)',
                    }}
                  >
                    <img
                      src={displayImage}
                      alt={displayAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="mx-auto aspect-[16/9] w-full object-cover object-center"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-2xl bg-white/15 text-white">
                  <CarIcon className="h-14 w-14 opacity-70" aria-hidden="true" />
                </div>
              )}
            </motion.div>

            {slides.length > 1 && (
              <div
                className="relative z-20 mt-2 flex items-center justify-center gap-1.5"
                role="tablist"
                aria-label="Hero vehicle showcase slides"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${slide.name}`}
                      onClick={() => {
                        setImgError(false);
                        setActiveSlide(idx);
                      }}
                      className={`h-1 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isActive
                          ? 'w-5 bg-white'
                          : 'w-2 bg-slate-400/50 hover:bg-slate-600/70'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto -mt-12 max-w-5xl px-4 sm:-mt-14 sm:px-6 lg:px-8">
        <SearchCard vehicles={vehicles} onSearch={onSearch} />
      </div>
    </section>
  );
}
