import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

export const SUPABASE_URL = "https://hrezhxgfgyscjnovhwfa.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhyZXpoeGdmZ3lzY2pub3Zod2ZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4ODc3NDUsImV4cCI6MjA5MzQ2Mzc0NX0.BzrD-fUr0ahd95YyfUTFgi1VFsQ6zmumOxIIC2wyGCw";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});