import { NextResponse } from "next/server";
import { publicClient, serviceClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

/** Pemeriksaan koneksi. Hanya menampilkan status (terisi atau tidak) dan hasil uji baca; tidak pernah menampilkan isi kunci. */
export async function GET() {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let host = "", path = "";
  try { if (raw) { const u = new URL(raw.trim()); host = u.host; path = u.pathname; } } catch { host = "URL TIDAK VALID (periksa tanda kutip atau spasi)"; }
  const out: Record<string, unknown> = {
    url_host: host || "KOSONG", url_path: path || "-",
    url_path_catatan: path && path !== "/" ? "Ada path tambahan. Kode membuangnya otomatis, tetapi sebaiknya isi hanya alamat dasar." : "sesuai",
    kunci_publik_terisi: !!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    kunci_rahasia_server_terisi: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    webhook_url_terisi: !!process.env.BOOKING_WEBHOOK_URL, webhook_rahasia_terisi: !!process.env.BOOKING_WEBHOOK_SECRET,
  };
  const pub = publicClient(), svc = serviceClient();
  if (!pub) out.baca_program = "TIDAK DICOBA: URL atau kunci publik belum terisi di build ini";
  else { const r = await pub.from("programs").select("id", { count: "exact", head: true }); out.baca_program = r.error ? "GAGAL: " + r.error.message.slice(0, 160) : `OK (${r.count} program)`; }
  if (!svc) out.server_akses_booking = "TIDAK DICOBA: kunci rahasia server belum terisi";
  else { const r = await svc.from("bookings").select("id", { count: "exact", head: true }); out.server_akses_booking = r.error ? "GAGAL: " + r.error.message.slice(0, 160) : "OK"; }
  return NextResponse.json(out, { headers: { "Cache-Control": "no-store" } });
}
