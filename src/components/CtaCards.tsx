import { ArrowRight, Globe2, Search, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../lib/site-config';

interface CtaCardsProps {
  onBrowseInventory: () => void;
  onOpenSellQuote: () => void;
  onOpenImportRequest: () => void;
}

export default function CtaCards({
  onBrowseInventory,
  onOpenSellQuote,
  onOpenImportRequest,
}: CtaCardsProps) {
  return (
    <section id="services" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F5F8FD] p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-10"
          >
            <div>
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#3B5BFF] shadow-sm">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Looking for a car?
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                Explore clean, road-tested sedans, SUVs, hatchbacks, and double cabs in Bulawayo with clear history and honest pricing.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onBrowseInventory}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#3B5BFF] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#2C4AE8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF] focus-visible:ring-offset-2"
              >
                <span>Browse Inventory</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-10"
          >
            <div>
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF3FF] text-[#3B5BFF]">
                <Tag className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Want to sell your car?
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                Sell outright to {SITE_CONFIG.name} for fast payment, or list through our trusted commission-based sales service.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenSellQuote}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#3B5BFF] bg-white px-6 py-3 text-sm font-semibold text-[#3B5BFF] transition-all duration-150 hover:bg-[#3B5BFF] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF] focus-visible:ring-offset-2"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#EDF3FF] via-[#F5F8FD] to-[#E6EEFF] p-8 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[#3B5BFF]">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.importOrigins.join(' · ')}</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Want a car imported from Japan, UK, Thailand or South Africa?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              We source verified vehicles to your budget and specification, manage clearing and transit, and hand over the keys in Bulawayo.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenImportRequest}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#3B5BFF] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#2C4AE8] hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF] focus-visible:ring-offset-2"
            >
              <span>Request an Import</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
