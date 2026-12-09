import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/vehicles';

interface NavbarProps {
  onBookTestDrive: () => void;
}

const MENU_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Inventory', href: '#inventory' },
  { label: 'Import a Car', href: '#services' },
  { label: 'Sell Your Car', href: '#services' },
  { label: 'About', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookTestDrive }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    "Hello BulawayoCars.com, I'd like to enquire about booking a test drive or viewing your vehicles."
  );

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-white/15 bg-[#1F4A8E]/92 backdrop-blur-md shadow-sm'
          : 'border-b border-white/15 bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Desktop left: Menu with 2-line hamburger icon */}
        <div className="hidden md:flex md:flex-1 md:items-center">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="site-nav-drawer"
            className="inline-flex min-h-[40px] items-center gap-2.5 rounded-md px-1.5 py-1 text-xs font-normal tracking-wide text-white/95 transition-opacity hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <svg
                viewBox="0 0 20 14"
                className="h-3.5 w-4.5 stroke-current"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="1" y1="3.5" x2="19" y2="3.5" />
                <line x1="1" y1="10.5" x2="19" y2="10.5" />
              </svg>
            )}
            <span>Menu</span>
          </button>
        </div>

        {/* Center wordmark on desktop, left wordmark on mobile */}
        <a
          href="#home"
          className="text-sm font-semibold uppercase tracking-[0.22em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded md:text-[15px]"
        >
          BulawayoCars
        </a>

        {/* Desktop right: white rectangular "Book a Test Drive" button */}
        <div className="hidden md:flex md:flex-1 md:items-center md:justify-end">
          <button
            type="button"
            onClick={onBookTestDrive}
            className="inline-flex min-h-[38px] items-center justify-center rounded-[4px] bg-white px-4 py-2 text-xs font-medium text-slate-900 shadow-xs transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Book a Test Drive
          </button>
        </div>

        {/* Mobile right: hamburger icon only */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="site-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-end text-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <svg
              viewBox="0 0 22 14"
              className="h-3.5 w-5 stroke-current"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="1" y1="3.5" x2="21" y2="3.5" />
              <line x1="1" y1="10.5" x2="21" y2="10.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Expandable navigation menu for desktop & mobile */}
      {menuOpen && (
        <div
          id="site-nav-drawer"
          className="border-t border-white/15 bg-[#1B3E78]/98 px-5 py-5 backdrop-blur-md shadow-xl"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between sm:px-3">
            <nav aria-label="Site navigation" className="flex flex-col gap-1 md:flex-row md:gap-7">
              {MENU_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[40px] items-center text-sm font-normal text-white/85 transition-colors hover:text-white whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5 pt-2 border-t border-white/15 md:border-t-0 md:pt-0 md:flex-row md:items-center">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onBookTestDrive();
                }}
                className="inline-flex min-h-[42px] items-center justify-center rounded-[4px] bg-white px-4 py-2 text-xs font-medium text-slate-900 hover:bg-slate-100 md:hidden"
              >
                Book a Test Drive
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[4px] border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp 0713056220</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
