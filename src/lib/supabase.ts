import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl =
  (typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_SUPABASE_URL : undefined) ||
  (typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.NEXT_PUBLIC_SUPABASE_URL
    : undefined);

const supabaseAnonKey =
  (typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY : undefined) ||
  (typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    : undefined);

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;
