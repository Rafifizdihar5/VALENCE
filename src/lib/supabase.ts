import { createClient } from "@supabase/supabase-js";
/** Ambil hanya alamat dasar proyek (tanpa /rest/v1 atau garis miring di akhir), agar salah salin URL tidak merusak koneksi. */
const norm = (u?: string) => { try { return u ? new URL(u.trim()).origin : undefined; } catch { return undefined; } };
const url = norm(process.env.NEXT_PUBLIC_SUPABASE_URL);
const pub = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const opt = { auth: { persistSession: false, autoRefreshToken: false } };
/** Klien baca-saja (kunci publik). Null jika belum dikonfigurasi. */
export const publicClient = () => (url && pub ? createClient(url, pub, opt) : null);
/** Klien server dengan hak penuh. HANYA dipakai di server (route handler). Jangan pernah diimpor di komponen klien. */
export const serviceClient = () => (url && process.env.SUPABASE_SERVICE_ROLE_KEY ? createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY, opt) : null);
