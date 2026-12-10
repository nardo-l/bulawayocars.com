import './server-env.ts';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { supabase } from './src/lib/supabase.ts';
import type { Car, VehicleBodyType } from './src/lib/vehicles.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface ClientCheckResult {
  id: string;
  name: string;
  whatsapp: string;
}

const VALID_BODY_TYPES: VehicleBodyType[] = ['Sedan', 'SUV', 'Hatchback', 'Pickup', 'Coupe'];

function mapVehicleRow(row: Record<string, unknown>): Car {
  const make = String(row.make ?? '').trim();
  const model = String(row.model ?? '').trim();
  const title = String(row.title ?? row.name ?? '').trim();
  const name = title || [make, model].filter(Boolean).join(' ') || 'Vehicle';

  const rawMileage = row.mileage;
  const mileage =
    typeof rawMileage === 'number'
      ? `${rawMileage.toLocaleString('en-US')} km`
      : String(rawMileage ?? '').trim() || '—';

  const rawOrigin = String(row.origin ?? row.import_origin ?? '').toLowerCase();
  const sourceCountry = row.source_country
    ? String(row.source_country)
    : row.import_country
      ? String(row.import_country)
      : undefined;

  const origin: 'Local' | 'Imported' =
    rawOrigin.includes('import') || Boolean(sourceCountry) ? 'Imported' : 'Local';

  const rawType = String(row.body_type ?? row.type ?? 'Sedan');
  const matchedType =
    VALID_BODY_TYPES.find((t) => t.toLowerCase() === rawType.toLowerCase()) ?? 'Sedan';

  return {
    id: String(row.id ?? ''),
    name,
    make: make || name.split(' ')[0] || '',
    model: model || name.split(' ').slice(1).join(' ') || '',
    year: Number(row.year ?? 0),
    mileage,
    transmission: String(row.transmission ?? 'Automatic'),
    fuel: String(row.fuel_type ?? row.fuel ?? 'Petrol'),
    price: Number(row.price ?? 0),
    type: matchedType,
    origin,
    image: String(row.image_url ?? row.image ?? ''),
    featured: Boolean(row.featured),
    hotDeal: Boolean(row.hot_deal ?? row.hotDeal),
    sourceCountry,
  };
}

async function fetchClientBySlug(slug: string): Promise<ClientCheckResult | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('clients')
    .select('id, name, whatsapp')
    .eq('slug', slug)
    .maybeSingle();

  if (error || !data) return null;
  return {
    id: String(data.id ?? ''),
    name: String(data.name ?? ''),
    whatsapp: String(data.whatsapp ?? ''),
  };
}

export async function getBulawayoClient(): Promise<{
  client: ClientCheckResult | null;
  error: string | null;
}> {
  if (!supabase) {
    return { client: null, error: 'Supabase environment variables are not configured.' };
  }

  const primary = await fetchClientBySlug('bulawayocarsales');
  if (primary) {
    return { client: primary, error: null };
  }

  return { client: null, error: 'Client record not found for bulawayocarsales.' };
}

export async function getDealershipVehicles(): Promise<{
  vehicles: Car[];
  error: string | null;
}> {
  if (!supabase) {
    return { vehicles: [], error: 'Supabase environment variables are not configured.' };
  }

  const client =
    (await fetchClientBySlug('bulawayocarsales')) ??
    (await fetchClientBySlug('bulawayocars'));

  if (!client?.id) {
    return { vehicles: [], error: 'Client record not found.' };
  }

  const { data, error } = await supabase
    .from('dealership_vehicles')
    .select('*')
    .eq('client_id', client.id)
    .eq('status', 'available');

  if (error || !Array.isArray(data)) {
    return { vehicles: [], error: 'Unable to fetch dealership vehicles.' };
  }

  return {
    vehicles: data.map((row) => mapVehicleRow(row as Record<string, unknown>)),
    error: null,
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.get('/api/client-check', async (_req: Request, res: Response) => {
    try {
      const result = await getBulawayoClient();
      res.json({
        client: result.client
          ? { name: result.client.name, whatsapp: result.client.whatsapp }
          : null,
        error: result.error,
      });
    } catch {
      res.status(500).json({ client: null, error: 'Server error checking client record.' });
    }
  });

  app.get('/api/vehicles', async (_req: Request, res: Response) => {
    try {
      const result = await getDealershipVehicles();
      res.json(result);
    } catch {
      res.status(500).json({ vehicles: [], error: 'Server error fetching vehicles.' });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`BulawayoCarSales server running on http://0.0.0.0:${port}`);
  });
}

startServer();
