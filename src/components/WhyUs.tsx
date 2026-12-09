import { BadgeDollarSign, Globe, Headphones, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Verified Vehicles',
    description:
      'Every local and imported car undergoes VIN, mileage, and mechanical checks.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Transparent Pricing',
    description:
      'Clear USD quotes upfront covering freight, clearing, and our service fee.',
  },
  {
    icon: Globe,
    title: 'Import Specialists',
    description:
      'Direct sourcing corridors from trusted dealers in the UK, Japan, and SA.',
  },
  {
    icon: Headphones,
    title: 'After-Sales Support',
    description:
      'Bulawayo-based guidance on registration, servicing, and reliable spares.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Why Drivers Choose BulawayoCars.com"
          subtitle="Backed by Vee's Automotive Services, we take the guesswork out of buying, selling and importing cars in Zimbabwe."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center rounded-[20px] border border-slate-200/80 bg-white p-7 text-center shadow-[0_8px_28px_-12px_rgba(11,27,58,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(11,27,58,0.12)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEFF] text-[#4361EE]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-['Inter',sans-serif] text-[18px] font-medium tracking-[-0.01em] text-[#0B1B3A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B6B86]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
