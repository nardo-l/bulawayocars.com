import { MessageCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../lib/vehicles';
import SectionHeader from './SectionHeader';

export interface TestimonialItem {
  id: string;
  name: string;
  vehicle: string;
  quote: string;
  rating?: number;
}

interface TestimonialsProps {
  testimonials?: TestimonialItem[];
  clientWhatsapp?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'BC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Testimonials({
  testimonials = [],
  clientWhatsapp,
}: TestimonialsProps) {
  const whatsappHref = buildWhatsAppUrl(
    "Hello BulawayoCars.com, I'd like to share a review or ask about your vehicles.",
    clientWhatsapp
  );

  return (
    <section className="bg-[#F5F8FD] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Trusted by Bulawayo Drivers"
          subtitle="Verified feedback from customers who buy, sell and import vehicles through Vee's Automotive Services."
        />

        {testimonials.length > 0 ? (
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 scroll-pl-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {testimonials.map((item, index) => {
              const starCount = item.rating ?? 5;
              return (
                <motion.figure
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-7 shadow-[0_8px_28px_-12px_rgba(11,27,58,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(11,27,58,0.12)] md:w-auto md:max-w-none md:shrink"
                >
                  <div>
                    <div
                      className="mb-4 flex items-center gap-1"
                      aria-label={`${starCount} out of 5 stars`}
                    >
                      {Array.from({ length: starCount }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[#4361EE] text-[#4361EE]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <blockquote className="font-['Inter',sans-serif] text-[16px] font-normal leading-relaxed text-[#0B1B3A]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8EEFF] text-xs font-semibold text-[#4361EE]"
                    >
                      {getInitials(item.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#0B1B3A]">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-[#5B6B86]">
                        {item.vehicle}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-[600px] rounded-[20px] border border-slate-200/80 bg-white px-6 py-12 text-center shadow-[0_8px_28px_-12px_rgba(11,27,58,0.08)] sm:px-10"
          >
            <p className="font-['Inter',sans-serif] text-[16px] font-normal leading-relaxed text-[#0B1B3A]">
              Be one of our first reviews. Message us on WhatsApp
            </p>
            <div className="mt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4361EE] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#3451DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
