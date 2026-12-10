import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../lib/site-config';
import { buildWhatsAppUrl } from '../lib/vehicles';

interface FooterProps {
  clientName?: string;
  clientWhatsapp?: string;
  onOpenSellQuote: () => void;
  onOpenImportRequest: () => void;
}

export default function Footer({
  clientName,
  clientWhatsapp,
  onOpenSellQuote,
  onOpenImportRequest,
}: FooterProps) {
  const activeName = clientName || SITE_CONFIG.name;
  const activeWhatsapp = clientWhatsapp || SITE_CONFIG.whatsappNumber;
  const displayPhone =
    activeWhatsapp === SITE_CONFIG.whatsappNumber
      ? SITE_CONFIG.phoneDisplay
      : activeWhatsapp;

  const whatsappHref = buildWhatsAppUrl(
    `Hi ${activeName}, I'd like to enquire about your vehicles and services.`,
    activeWhatsapp
  );

  return (
    <footer id="contact" className="bg-[#0B1220] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:pr-6">
            <a
              href="#home"
              className="inline-block text-lg font-extrabold uppercase tracking-[0.14em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF] rounded"
            >
              {SITE_CONFIG.wordmark}
            </a>
            <p className="mt-3 text-sm leading-relaxed tracking-wide text-slate-400">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-slate-400 transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#inventory" className="text-slate-400 transition-colors hover:text-white">
                  Inventory
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-slate-400 transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenImportRequest}
                  className="text-left text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF] rounded"
                >
                  Import a Car
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSellQuote}
                  className="text-left text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BFF] rounded"
                >
                  Sell Your Car
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>Local &amp; Used Car Sales</li>
              <li>Japan, UK, Thailand &amp; SA Imports</li>
              <li>Commission-Based Vehicle Sales</li>
              <li>Direct Seller Vehicle Purchases</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">Contact Details</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5 text-slate-300">
                <Phone className="h-4 w-4 shrink-0 text-[#6C84FF]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {displayPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#6C84FF]" aria-hidden="true" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp: {displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6C84FF]" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.showroomMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6C84FF] transition-colors hover:text-white"
                >
                  <span>Visit Our Showroom</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={SITE_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#6C84FF]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>TikTok {SITE_CONFIG.tiktokHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/90 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {activeName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.shortAddress}</p>
        </div>
      </div>
    </footer>
  );
}
