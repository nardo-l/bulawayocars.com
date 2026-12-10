import { SITE_CONFIG } from './site-config';

export type VehicleBodyType = 'Sedan' | 'SUV' | 'Hatchback' | 'Pickup' | 'Coupe';
export type VehicleOrigin = 'Local' | 'Imported';

export interface Car {
  id: string;
  name: string;
  make: string;
  model: string;
  year: number;
  mileage: string;
  transmission: string;
  fuel: string;
  price: number;
  type: VehicleBodyType;
  origin: VehicleOrigin;
  image: string;
  featured?: boolean;
  hotDeal?: boolean;
  sourceCountry?: string;
}

export const WHATSAPP_NUMBER = SITE_CONFIG.whatsappNumber;

export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const cleanNumber =
    (phoneNumber || SITE_CONFIG.whatsappNumber).replace(/[^\d]/g, '') ||
    SITE_CONFIG.whatsappNumber;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
