import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/supabase";
import { getSiteData, getFormConfig } from "@/lib/data";
import { slotsFor } from "@/lib/availability";
import { estimate, KELAS_SMA, SEMESTER, LEVEL_SD, SUBJECTS_SMA, SUBJECTS_MHS, SUBJECTS_SD } from "@/lib/price";

export const runtime = "nodejs";
export const maxDuration = 30;

const WA_RX = /^(\+62|62|0)8[0-9]{8,12}$/;
const MAPS_RX = /^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)\/?.*$/i;
const MODES = ["online", "offline_rumah", "offline_ub"];
const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const tomorrowWib = () => new Date(Date.now() + 7 * 3600e3 + 864e5).toISOString().slice(0, 10);

export async function POST(req: Request) {
  let b: any;
  try { b = await req.json(); } catch { return bad("Data tidak valid."); }
  if (b?.hp) return NextResponse.json({ ok: true, id: "00000000-0000" }); // honeypot: bot dibuat seolah berhasil

  const sb = serviceClient();
  if (!sb) return bad("Layanan booking belum aktif. Hubungi admin.", 503);

  // ---- validasi ----
  const name = str(b.name, 80), wa = str(b.wa, 20).replace(/[\s-]/g, "");
  if (name.length < 2) return bad("Nama wajib diisi.");
  if (!WA_RX.test(wa)) return bad("Nomor WhatsApp tidak valid.");
  const [{ programs }, cfg] = await Promise.all([getSiteData(), getFormConfig()]);
  const prog = programs.find((p) => p.id === b.programId);
  if (!prog) return bad("Program tidak ditemukan. Muat ulang halaman.");
  const uni = prog.level === "mahasiswa";
  const subjects: string[] = Array.isArray(b.subjects) ? b.subjects.filter((s: unknown) => (uni ? SUBJECTS_MHS : prog.level === "sd" ? SUBJECTS_SD : SUBJECTS_SMA).includes(s as string)) : [];
  if (!subjects.length) return bad("Pilih mata pelajaran yang sesuai.");
  const kelas = str(b.kelas, 60);
  if (!(uni ? SEMESTER : prog.level === "sd" ? LEVEL_SD : KELAS_SMA).includes(kelas)) return bad("Kelas atau semester tidak valid.");
  const n = Number(b.sessions);
  if (!Number.isInteger(n) || (uni ? n < 1 || n > 12 : ![4, 8, 12].includes(n))) return bad("Jumlah sesi tidak valid.");
  const slots = Array.isArray(b.slots) ? b.slots : [];
  if (slots.length !== n) return bad("Jumlah jadwal harus sama dengan jumlah sesi.");
  const min = tomorrowWib(), seen = new Set<string>(), sessions: { no: number; starts_at: string; duration_min: number }[] = [];
  for (let i = 0; i < n; i++) {
    const d = str(slots[i]?.date, 10), t = str(slots[i]?.time, 5);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !/^\d{2}:\d{2}$/.test(t)) return bad(`Jadwal sesi ${i + 1} tidak valid.`);
    if (d < min) return bad(`Jadwal sesi ${i + 1} minimal mulai besok.`);
    if (!slotsFor(d, cfg.availability).includes(t)) return bad(`Jam sesi ${i + 1} tidak tersedia. Pilih jam lain.`);
    const dt = new Date(`${d}T${t}:00+07:00`);
    if (isNaN(dt.getTime()) || seen.has(dt.toISOString())) return bad(`Jadwal sesi ${i + 1} tidak valid atau duplikat.`);
    seen.add(dt.toISOString());
    sessions.push({ no: i + 1, starts_at: dt.toISOString(), duration_min: 90 });
  }
  const format = b.format === "group" ? "group" : b.format === "private" ? "private" : "";
  if (!format) return bad("Pilih format belajar.");
  const mode = MODES.includes(b.mode) ? (b.mode as string) : "";
  if (!mode) return bad("Pilih mode belajar.");
  const maps = str(b.maps, 500);
  if (mode === "offline_rumah" && !MAPS_RX.test(maps)) return bad("Link Google Maps wajib untuk kelas ke alamat.");
  let groupSize: number | null = null;
  if (format === "group") {
    groupSize = Number(b.groupSize);
    if (!Number.isInteger(groupSize) || groupSize < 2 || groupSize > (mode === "online" ? 5 : 3)) return bad(`Group minimal 2 siswa, maksimal ${mode === "online" ? 5 : 3}.`);
  }
  const agreed: string[] = Array.isArray(b.agree) ? b.agree : [];
  if (!cfg.consents.every((c) => agreed.includes(c.id))) return bad("Semua persetujuan wajib dicentang.");
  const extra: { q: string; a: string }[] = [];
  for (const q of cfg.questions) {
    const a = str(b.extra?.[q.id], 500);
    if (q.required && !a) return bad(`Pertanyaan "${q.label}" wajib diisi.`);
    if (a && q.kind === "select" && !q.options.includes(a)) return bad(`Jawaban "${q.label}" tidak valid.`);
    if (a) extra.push({ q: q.label, a });
  }

  // ---- batasi spam: maksimal 3 permintaan per nomor per jam ----
  const since = new Date(Date.now() - 3600e3).toISOString();
  const { count } = await sb.from("bookings").select("id", { count: "exact", head: true }).eq("wa", wa).gte("created_at", since);
  if ((count ?? 0) >= 3) return bad("Terlalu banyak permintaan. Coba lagi nanti atau hubungi admin.", 429);

  // ---- simpan ----
  const est = estimate(prog, kelas, format, n, mode === "online" ? "online" : "offline");
  const row = {
    name, wa, school: str(b.school, 120) || null, program_id: prog.id, program_name: prog.name, level: prog.level, subjects, class_semester: kelas,
    topic: str(b.topic, 200) || null, format, group_size: groupSize, group_members: null,
    mode, maps_url: mode === "offline_rumah" ? maps : null, address_note: mode === "offline_rumah" ? str(b.address, 300) || null : null,
    sessions_count: n, notes: str(b.notes, 600) || null, consent_at: new Date().toISOString(), price_snapshot: { estimate: est }, extra_answers: extra.length ? extra : null,
    consents_accepted: cfg.consents.map((c) => c.label),
  };
  const { data: booking, error } = await sb.from("bookings").insert(row).select().single();
  if (error || !booking) return bad("Gagal menyimpan booking. Coba lagi.", 500);
  const { error: e2 } = await sb.from("booking_sessions").insert(sessions.map((s) => ({ booking_id: booking.id, session_no: s.no, starts_at: s.starts_at, duration_min: s.duration_min })));
  if (e2) { await sb.from("bookings").delete().eq("id", booking.id); return bad("Gagal menyimpan jadwal. Coba lagi.", 500); }

  // ---- teruskan ke Google Sheets + Calendar (jika gagal, booking tetap tersimpan) ----
  const url = process.env.BOOKING_WEBHOOK_URL, secret = process.env.BOOKING_WEBHOOK_SECRET;
  if (!url || !secret) await sb.from("bookings").update({ sync_error: "Webhook belum dikonfigurasi" }).eq("id", booking.id);
  else {
    try {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, signal: ctl.signal,
        body: JSON.stringify({ secret, booking: { ...booking, estimate_text: est ?? "Dikonfirmasi admin" }, sessions }) });
      clearTimeout(timer);
      const j = await r.json();
      if (j.ok) {
        await sb.from("bookings").update({ synced_at: new Date().toISOString(), sync_error: null }).eq("id", booking.id);
        for (const ev of j.eventIds ?? []) await sb.from("booking_sessions").update({ calendar_event_id: ev.id }).eq("booking_id", booking.id).eq("session_no", ev.no);
      } else await sb.from("bookings").update({ sync_error: String(j.error ?? "gagal").slice(0, 300) }).eq("id", booking.id);
    } catch (err) {
      await sb.from("bookings").update({ sync_error: String(err).slice(0, 300) }).eq("id", booking.id);
    }
  }
  return NextResponse.json({ ok: true, id: booking.id });
}
