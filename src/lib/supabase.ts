import { createClient, SupabaseClient } from "@supabase/supabase-js";

let _supabase: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key || url === "your-supabase-url-here") {
      throw new Error("Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
    }

    _supabase = createClient(url, key);
  }
  return _supabase;
}

export type Appointment = {
  id?: string;
  full_name: string;
  email: string;
  phone?: string;
  garment: string;
  cloth: string;
  arena: string;
  city: string;
  created_at?: string;
};

export type NewsletterSubscriber = {
  id?: string;
  email: string;
  created_at?: string;
};
