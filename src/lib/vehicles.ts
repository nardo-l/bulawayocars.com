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

export const WHATSAPP_NUMBER = '263713056220';

export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const cleanNumber = (phoneNumber || WHATSAPP_NUMBER).replace(/[^\d]/g, '') || WHATSAPP_NUMBER;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
