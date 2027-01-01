import { createClient, type SupabaseClient } from "@supabase/supabase-js";
let client: SupabaseClient | null = null;
/** Klien browser untuk halaman admin. Akses dibatasi oleh RLS: hanya akun di tabel admin_users yang bisa mengubah data. */
export const browserClient = () => {
  if (client) return client;
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  let url: string | undefined;
  try { url = raw ? new URL(raw.trim()).origin : undefined; } catch { url = undefined; } // buang /rest/v1 jika salah salin
  if (!url || !key) return null;
  client = createClient(url, key);
  return client;
};
