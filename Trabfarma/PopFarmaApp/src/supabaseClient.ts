// src/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://xfevueceqrmuordfaqfc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhmZXZ1ZWNlcXJtdW9yZGZhcWZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1MTQ0NzksImV4cCI6MjA3OTA5MDQ3OX0.V10XwO6ELg6K4L2Uq8JUvrbF53whQieW_NrJWGeh_rE';

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn('⚠️ SUPABASE_URL ou SUPABASE_ANON_KEY não configurados em src/supabaseClient.ts');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
