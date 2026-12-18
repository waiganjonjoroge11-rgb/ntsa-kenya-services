import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://lrjiipbidkparxpfqrge.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_5kByGb54YX-5RPfP-5ycmw_AvInZZsh';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});