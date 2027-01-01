import { createClient, type SupabaseClient } from "@supabase/supabase-js";
let client: SupabaseClient | null = null;
/** Klien browser untuk halaman admin. Akses dibatasi oleh RLS: hanya akun di tabel admin_users yang bisa mengubah data. */
export const browserClient = () => {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  client = createClient(url, key);
  return client;
};
