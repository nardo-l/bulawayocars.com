import { motion } from 'motion/react';

const STEPS = [
  {
    number: '1',
    title: 'Choose or Request',
    description:
      'Pick a vehicle from our Bulawayo stock or tell us the exact model you want sourced from Japan, UK, Thailand, or South Africa.',
  },
  {
    number: '2',
    title: 'Inspect',
    description:
      'Review full mechanical reports, mileage verification, and high-resolution photos—or inspect local stock in person.',
  },
  {
    number: '3',
    title: 'Pay Securely',
    description:
      'Lock in transparent USD pricing with itemized clearing, duty, and service figures—no hidden surprises.',
  },
  {
    number: '4',
    title: 'Drive Away',
    description:
      'Collect your vehicle with paperwork, registration support, and handover completed right here in Bulawayo.',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#F5F8FD] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            How It Works
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            From selecting your car to driving off in Bulawayo, every step is straightforward.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-slate-300/80 lg:block"
          />

          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-start text-left lg:items-center lg:text-center"
            >
              <div className="relative z-10 mb-5 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#F5F8FD] bg-[#3B5BFF] text-base font-extrabold text-white shadow-sm tabular-nums">
                {step.number}
              </div>
              <h3 className="text-lg font-bold tracking-tight text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
