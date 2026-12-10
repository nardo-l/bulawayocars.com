import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../lib/site-config';
import { buildWhatsAppUrl, type Car } from '../lib/vehicles';

export type InquiryMode = 'sell' | 'import' | 'test-drive' | null;

interface InquiryModalProps {
  mode: InquiryMode;
  vehicles: Car[];
  clientWhatsapp?: string;
  onClose: () => void;
}

export default function InquiryModal({
  mode,
  vehicles,
  clientWhatsapp,
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleDetails, setVehicleDetails] = useState('');
  const [sourceOrSaleType, setSourceOrSaleType] = useState<string>(SITE_CONFIG.importOrigins[0]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setSubmitted(false);
    setError('');
    setVehicleDetails('');
    if (mode === 'import') {
      setSourceOrSaleType(SITE_CONFIG.importOrigins[0]);
    } else if (mode === 'sell') {
      setSourceOrSaleType('Direct Cash Sale');
    } else if (mode === 'test-drive') {
      setSourceOrSaleType(
        vehicles[0] ? `${vehicles[0].year} ${vehicles[0].name}` : 'General Showroom Consultation'
      );
    }
  }, [mode, vehicles]);

  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  const isImport = mode === 'import';
  const isTestDrive = mode === 'test-drive';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !vehicleDetails.trim()) {
      setError('Please complete your name, phone number, and details.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappHref = buildWhatsAppUrl(
    isImport
      ? `Hi ${SITE_CONFIG.name}, my name is ${name || 'a customer'} (${phone}). I'd like an import quote from ${sourceOrSaleType} for: ${vehicleDetails}.`
      : isTestDrive
        ? `Hi ${SITE_CONFIG.name}, my name is ${name || 'a customer'} (${phone}). I'd like to book a test drive for ${sourceOrSaleType}. Preferred time: ${vehicleDetails}.`
        : `Hi ${SITE_CONFIG.name}, my name is ${name || 'a seller'} (${phone}). I'd like a ${sourceOrSaleType} valuation for: ${vehicleDetails}.`,
    clientWhatsapp
  );

  const title = isImport
    ? 'Request a Vehicle Import'
    : isTestDrive
      ? 'Book a Test Drive in Bulawayo'
      : 'Get a Quote for Your Car';

  const subtitle = isImport
    ? `Tell us what you are looking for from Japan, UK, Thailand, or South Africa and our ${SITE_CONFIG.name} team will prepare an itemized USD quote.`
    : isTestDrive
      ? `Pick the vehicle you would like to test drive at ${SITE_CONFIG.shortAddress} and tell us your preferred day and time.`
      : 'Share your vehicle details for a fast direct offer or commission sale valuation in Bulawayo.';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {!submitted ? (
          <>
            <h2
              id="inquiry-modal-title"
              className="pr-8 text-2xl font-bold tracking-tight text-slate-900"
            >
              {title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{subtitle}</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="inq-name" className="block text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-[#4361EE] focus:outline-none focus:ring-2 focus:ring-[#4361EE]/20"
                />
              </div>

              <div>
                <label htmlFor="inq-phone" className="block text-xs font-semibold text-slate-700">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="inq-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your WhatsApp or mobile number"
                  className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-[#4361EE] focus:outline-none focus:ring-2 focus:ring-[#4361EE]/20"
                />
              </div>

              <div>
                <label htmlFor="inq-option" className="block text-xs font-semibold text-slate-700">
                  {isImport
                    ? 'Preferred Import Source'
                    : isTestDrive
                      ? 'Select Vehicle'
                      : 'Preferred Selling Option'}
                </label>
                <select
                  id="inq-option"
                  value={sourceOrSaleType}
                  onChange={(e) => setSourceOrSaleType(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-[#4361EE] focus:outline-none focus:ring-2 focus:ring-[#4361EE]/20"
                >
                  {isImport ? (
                    SITE_CONFIG.importOrigins.map((origin) => (
                      <option key={origin} value={origin}>
                        {origin}
                      </option>
                    ))
                  ) : isTestDrive ? (
                    vehicles.length > 0 ? (
                      vehicles.map((car) => (
                        <option key={car.id} value={`${car.year} ${car.name}`}>
                          {car.year} {car.name} (${car.price.toLocaleString('en-US')})
                        </option>
                      ))
                    ) : (
                      <option value="General Showroom Consultation">
                        General Showroom Consultation
                      </option>
                    )
                  ) : (
                    <>
                      <option value="Direct Cash Sale">
                        Direct Cash Sale to {SITE_CONFIG.name}
                      </option>
                      <option value="Commission Sale">Commission-Based Sale</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="inq-details" className="block text-xs font-semibold text-slate-700">
                  {isImport
                    ? 'Car Make, Model, Year & Budget (USD)'
                    : isTestDrive
                      ? 'Preferred Date, Time & Notes'
                      : 'Car Make, Model, Year, Mileage & Asking Price'}
                </label>
                <textarea
                  id="inq-details"
                  rows={3}
                  value={vehicleDetails}
                  onChange={(e) => setVehicleDetails(e.target.value)}
                  placeholder={
                    isImport
                      ? 'Share your desired make, model, year, and USD budget'
                      : isTestDrive
                        ? 'Share your preferred date and time'
                        : 'Share your vehicle make, model, year, mileage, and asking price'
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 p-3.5 text-sm text-slate-900 focus:border-[#4361EE] focus:outline-none focus:ring-2 focus:ring-[#4361EE]/20"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-semibold text-[#DC2626]">
                  {error}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-xl bg-[#4361EE] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3451DB]"
                >
                  {isTestDrive ? 'Confirm Booking Request' : 'Prepare Request'}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF3FF] text-[#4361EE]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 id="inquiry-modal-title" className="text-xl font-bold text-slate-900">
              {isTestDrive ? 'Your Test Drive Request Is Ready' : 'Your Request Is Ready'}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Send your prefilled message directly to {SITE_CONFIG.name} on WhatsApp to confirm immediately.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4361EE] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#3451DB]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
