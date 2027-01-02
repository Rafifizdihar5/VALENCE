"use client";
import { useEffect, useMemo, useState } from "react";
import type { Availability, FormConfig, Program } from "@/lib/types";
import { estimateCalc, rp, KELAS_SMA, SEMESTER, LEVEL_SD, SUBJECTS_SMA, SUBJECTS_MHS, SUBJECTS_SD } from "@/lib/price";
import { site } from "@/config/site";
import { slotsFor, PERIODS, periodOf, addMinutes, SESSION_MIN } from "@/lib/availability";

const WA_RX = /^(\+62|62|0)8[0-9]{8,12}$/;
const MAPS_RX = /^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)\/?.*$/i;
const STEPS = ["Data dan layanan", "Jadwal", "Format dan lokasi", "Tinjau dan kirim"];
const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const DOW = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const pad = (n: number) => String(n).padStart(2, "0");
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const tomorrow = () => new Date(Date.now() + 7 * 3600e3 + 864e5).toISOString().slice(0, 10); // besok menurut WIB
const parts = (s: string) => s.split("-").map(Number) as [number, number, number];
const addDays = (s: string, n: number) => { const [y, m, d] = parts(s); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
const dayName = (s: string) => { const [y, m, d] = parts(s); return DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]; };
const fmtLong = (s: string) => { const [y, m, d] = parts(s); return `${dayName(s)}, ${d} ${MONTHS[m - 1]} ${y}`; };
const fmtShort = (s: string) => { const [, m, d] = parts(s); return `${dayName(s).slice(0, 3)}, ${d} ${MONTHS[m - 1].slice(0, 3)}`; };
const MODE_LABEL: Record<string, string> = { online: "Online", offline_rumah: "Offline, tutor datang ke alamat siswa", offline_ub: "Offline, sekitar Perpustakaan UB" };

type Slot = { date: string; time: string };
const inp = "w-full rounded-lg border border-navy/25 bg-white px-3.5 py-3 text-[15px] text-ink outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/25";
const ok = (s: Slot) => !!(s.date && s.time);

function Ico({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}
const I = { cal: "M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6", pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", pen: "M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4", check: "M5 12.5l4.5 4.5L19 7.5", left: "M15 5l-7 7 7 7", right: "M9 5l7 7-7 7" };

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return <div><label className="block text-[15px] font-semibold text-navy">{label}</label>{hint && <p className="text-sm text-ink/65">{hint}</p>}<div className="mt-2">{children}</div>{error && <p role="alert" className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}</div>;
}
function Choice({ on, onClick, title, sub, type = "radio" }: { on: boolean; onClick: () => void; title: string; sub?: string; type?: "radio" | "checkbox" }) {
  return <button type="button" role={type} aria-checked={on} onClick={onClick} className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition ${on ? "border-teal bg-teal-50" : "border-navy/20 bg-white hover:border-teal/60"}`}>
    <span aria-hidden className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center border-2 ${type === "radio" ? "rounded-full" : "rounded"} ${on ? "border-teal bg-teal text-white" : "border-navy/30"}`}>{on && (type === "radio" ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : <Ico d={I.check} className="h-3 w-3" />)}</span>
    <span className="min-w-0"><span className="block text-[15px] font-semibold leading-snug text-navy">{title}</span>{sub && <span className="block text-sm text-ink/65">{sub}</span>}</span></button>;
}
function Card({ title, icon, onEdit, children, className = "" }: { title: string; icon: string; onEdit: () => void; children: React.ReactNode; className?: string }) {
  return (
    <section className={`overflow-hidden rounded-[1.75rem] border border-navy/10 bg-white ${className}`}>
      <header className="flex items-center justify-between gap-3 border-b border-navy/10 bg-teal-50/70 px-5 py-4">
        <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 text-teal"><Ico d={icon} /></span><h3 className="font-display text-lg font-bold text-navy">{title}</h3></div>
        <button type="button" onClick={onEdit} aria-label={`Ubah ${title}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition hover:border-teal hover:text-teal"><Ico d={I.pen} className="h-4 w-4" /></button>
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}
const KV = ({ k, v }: { k: string; v: React.ReactNode }) => <div><dt className="text-sm text-ink/60">{k}</dt><dd className="font-semibold text-navy">{v || "-"}</dd></div>;

/** Pemilih jadwal: daftar sesi, kalender, lalu jam mulai. Ketersediaan mengikuti pengaturan admin. */
function Schedule({ slots, setSlots, av, error }: { slots: Slot[]; setSlots: (s: Slot[]) => void; av: Availability; error?: string }) {
  const min = tomorrow();
  const [act, setAct] = useState(() => Math.max(0, slots.findIndex((s) => !ok(s))));
  const [note, setNote] = useState("");
  const [view, setView] = useState(() => { const [y, m] = parts(slots[act]?.date || min); return { y, m: m - 1 }; });
  const [minY, minM] = parts(min);
  const cur = slots[act] ?? { date: "", time: "" };
  const put = (p: Partial<Slot>) => { setNote(""); setSlots(slots.map((s, i) => (i === act ? { ...s, ...p } : s))); };
  const first = (new Date(Date.UTC(view.y, view.m, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const used = new Set(slots.filter((_, i) => i !== act).map((s) => s.date));
  const canPrev = view.y > minY || (view.y === minY && view.m + 1 > minM);
  const go = (d: number) => setView(({ y, m }) => { const t = new Date(Date.UTC(y, m + d, 1)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() }; });
  const times = cur.date ? slotsFor(cur.date, av) : [];
  const groups = PERIODS.map(([label]) => [label, times.filter((t) => periodOf(t) === label)] as const).filter(([, l]) => l.length);
  const pickDate = (date: string) => put({ date, time: slotsFor(date, av).includes(cur.time) ? cur.time : "" });
  const pickTime = (time: string) => {
    setNote(""); const next = slots.map((s, i) => (i === act ? { ...s, time } : s)); setSlots(next);
    const n = next.findIndex((s, i) => i > act && !ok(s)); if (n >= 0) setAct(n);
  };
  const weekly = () => {
    let miss = 0;
    setSlots(slots.map((s, i) => { if (i === 0) return s; const d = addDays(slots[0].date, 7 * i), okT = slotsFor(d, av).includes(slots[0].time); if (!okT) miss++; return { date: slotsFor(d, av).length ? d : "", time: okT ? slots[0].time : "" }; }));
    setNote(miss ? `${miss} sesi belum terisi karena jam atau tanggalnya tidak tersedia. Lengkapi sesi yang bertanda kosong secara manual.` : "Semua sesi sudah dijadwalkan setiap minggu.");
  };
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-[190px_1fr]">
        <ol className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible" aria-label="Daftar sesi">
          {slots.map((s, i) => (
            <li key={i} className="shrink-0 md:shrink">
              <button type="button" onClick={() => setAct(i)} aria-current={i === act} className={`flex w-full min-w-[140px] items-center gap-3 rounded-lg px-3 py-2.5 text-left transition ${i === act ? "bg-navy text-white" : "bg-white ring-1 ring-navy/15 hover:ring-teal/60"}`}>
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${ok(s) ? "bg-mint text-navy" : i === act ? "bg-white/20" : "bg-navy/10 text-navy"}`}>{ok(s) ? <Ico d={I.check} className="h-4 w-4" /> : i + 1}</span>
                <span className="min-w-0"><span className="block text-sm font-semibold">Sesi {i + 1}</span><span className={`block truncate text-xs ${i === act ? "text-white/75" : "text-ink/60"}`}>{ok(s) ? `${fmtShort(s.date)}, ${s.time}` : s.date ? `${fmtShort(s.date)}, pilih jam` : "Belum diatur"}</span></span>
              </button>
            </li>
          ))}
        </ol>
        <div className="min-w-0 space-y-7">
          <section aria-labelledby="pilih-tanggal">
            <h3 id="pilih-tanggal" className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-navy"><span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-xs text-white">1</span>Pilih tanggal Sesi {act + 1}</h3>
            <div className="rounded-2xl border border-navy/15 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-display text-xl font-extrabold text-navy" aria-live="polite">{MONTHS[view.m]} {view.y}</p>
                <div className="flex gap-1">
                  <button type="button" onClick={() => go(-1)} disabled={!canPrev} aria-label="Bulan sebelumnya" className="flex h-9 w-9 items-center justify-center rounded-full text-navy hover:bg-navy/5 disabled:opacity-30"><Ico d={I.left} className="h-4 w-4" /></button>
                  <button type="button" onClick={() => go(1)} aria-label="Bulan berikutnya" className="flex h-9 w-9 items-center justify-center rounded-full text-navy hover:bg-navy/5"><Ico d={I.right} className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="grid grid-cols-7 text-center text-xs font-medium text-ink/55">{DOW.map((d) => <span key={d} className="py-1">{d}</span>)}</div>
              <div className="grid grid-cols-7 gap-y-1">
                {Array.from({ length: first }, (_, i) => <span key={"b" + i} />)}
                {Array.from({ length: days }, (_, i) => {
                  const d = iso(view.y, view.m, i + 1), off = d < min || slotsFor(d, av).length === 0, sel = d === cur.date;
                  return <button key={d} type="button" disabled={off} onClick={() => pickDate(d)} aria-pressed={sel} aria-label={fmtLong(d)}
                    className={`relative mx-auto flex h-11 w-11 items-center justify-center rounded-full font-display text-[15px] font-semibold tabular-nums transition ${sel ? "bg-navy text-white" : off ? "text-ink/25" : "text-navy hover:bg-teal-50"}`}>
                    {i + 1}{used.has(d) && !sel && <span aria-hidden className="absolute bottom-1 h-1 w-1 rounded-full bg-gold" />}</button>;
                })}
              </div>
              <p className="mt-2 border-t border-navy/10 pt-2 text-xs text-ink/60">Tanggal abu-abu tidak bisa dipilih (sudah lewat atau tidak ada jadwal). Titik emas menandai tanggal yang dipakai sesi lain.</p>
            </div>
          </section>
          <section aria-labelledby="pilih-jam">
            <h3 id="pilih-jam" className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-navy"><span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-xs text-white">2</span>Pilih jam mulai Sesi {act + 1}</h3>
            {!cur.date ? <p className="rounded-xl border border-dashed border-navy/25 px-4 py-6 text-center text-sm text-ink/65">Pilih tanggal di kalender dulu. Jam yang tersedia akan muncul di sini.</p>
              : !groups.length ? <p role="status" className="rounded-xl bg-red-50 px-4 py-4 text-sm font-medium text-red-800">Tidak ada jam tersedia pada {fmtLong(cur.date)}. Pilih tanggal lain.</p>
              : <div className="space-y-4">
                {groups.map(([label, list]) => <div key={label}><p className="mb-1.5 text-sm font-semibold text-ink/70">{label}</p>
                  <div className="grid grid-cols-4 gap-2 sm:grid-cols-5" role="group" aria-label={`Jam ${label.toLowerCase()}`}>
                    {list.map((t) => <button key={t} type="button" onClick={() => pickTime(t)} aria-pressed={cur.time === t} className={`h-11 rounded-lg text-sm font-semibold tabular-nums transition ${cur.time === t ? "bg-navy text-white ring-2 ring-navy ring-offset-2" : "bg-white text-navy ring-1 ring-navy/20 hover:bg-teal-50 hover:ring-teal"}`}>{t}</button>)}</div></div>)}
              </div>}
            <p className={`mt-4 rounded-lg px-4 py-3 text-sm ${ok(cur) ? "bg-mint-50 font-medium text-navy" : "bg-navy/5 text-ink/65"}`} aria-live="polite">
              {ok(cur) ? `Sesi ${act + 1}: ${fmtLong(cur.date)}, pukul ${cur.time} sampai ${addMinutes(cur.time, SESSION_MIN)} (${SESSION_MIN} menit).` : `Sesi ${act + 1} belum dijadwalkan.`}</p>
          </section>
        </div>
      </div>
      {slots.length > 1 && ok(slots[0]) && <button type="button" onClick={weekly} className="mt-5 text-sm font-semibold text-teal underline underline-offset-4 hover:text-navy">Jadwalkan semua sesi setiap minggu pada hari dan jam yang sama dengan Sesi 1</button>}
      {note && <p role="status" className="mt-2 text-sm text-ink/75">{note}</p>}
      {error && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

export function BookingWizard({ programs, form, adminWa, preview = false }: { programs: Program[]; form: FormConfig; adminWa: string; preview?: boolean }) {
  const [step, setStep] = useState(0);
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ id: string } | null>(null);
  const [fail, setFail] = useState("");
  const [f, setF] = useState({ name: "", wa: "", school: "", programId: "", subjects: [] as string[], kelas: "", topic: "", sessions: 0, slots: [] as Slot[],
    format: "", groupSize: 2, mode: "", maps: "", address: "", notes: "", agree: {} as Record<string, boolean>, extra: {} as Record<string, string>, hp: "" });
  const set = (p: Partial<typeof f>) => setF((s) => ({ ...s, ...p }));
  const prog = programs.find((p) => p.id === f.programId);
  const uni = prog?.level === "mahasiswa";
  const sd = prog?.level === "sd";
  const subjOpts = uni ? SUBJECTS_MHS : sd ? SUBJECTS_SD : SUBJECTS_SMA;
  const kelasOpts = uni ? SEMESTER : sd ? LEVEL_SD : KELAS_SMA;
  const kelasLabel = uni ? "Semester" : sd ? "Level" : "Kelas";
  const levelLabel = uni ? "Mahasiswa" : sd ? "SD Cambridge" : "SMA";
  const sesiOpts = !prog ? [] : uni ? Array.from({ length: 12 }, (_, i) => i + 1) : [4, 8, 12];
  const modeKey = f.mode === "online" ? "online" : "offline";
  const est = useMemo(() => (prog ? estimateCalc(prog, f.kelas, f.format, f.sessions, modeKey) : null), [prog, f.kelas, f.format, f.sessions, modeKey]);
  const maxGroup = f.mode === "online" ? 5 : 3;
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [step]);

  const pickProgram = (id: string) => set({ programId: id, subjects: [], kelas: "", sessions: 0, slots: [] });
  const pickSessions = (n: number) => set({ sessions: n, slots: Array.from({ length: n }, (_, i) => f.slots[i] ?? { date: "", time: "" }) });
  const toggleSub = (s: string) => set({ subjects: f.subjects.includes(s) ? f.subjects.filter((x) => x !== s) : [...f.subjects, s] });

  const validate = (n: number) => {
    const e: Record<string, string> = {};
    if (n === 0) {
      if (f.name.trim().length < 2) e.name = "Isi nama lengkap.";
      if (!WA_RX.test(f.wa.replace(/[\s-]/g, ""))) e.wa = "Nomor WhatsApp belum sesuai. Tulis tanpa spasi, contoh 081234567890.";
      if (!prog) e.program = "Pilih salah satu program.";
      if (prog && !f.subjects.length) e.subjects = "Pilih minimal satu mata pelajaran.";
      if (prog && !f.kelas) e.kelas = `Pilih ${kelasLabel.toLowerCase()}.`;
      if (prog && !f.sessions) e.sessions = "Pilih jumlah sesi.";
    }
    if (n === 1) {
      const seen = new Set<string>();
      for (let i = 0; i < f.slots.length; i++) {
        const s = f.slots[i];
        if (!ok(s)) { e.schedule = `Sesi ${i + 1} belum lengkap. Pilih tanggal di kalender dan jam mulainya.`; break; }
        if (s.date < tomorrow()) { e.schedule = `Sesi ${i + 1} harus mulai paling cepat besok.`; break; }
        if (!slotsFor(s.date, form.availability).includes(s.time)) { e.schedule = `Sesi ${i + 1}: jam ${s.time} tidak tersedia pada tanggal itu. Pilih jam lain.`; break; }
        if (seen.has(s.date + s.time)) { e.schedule = `Sesi ${i + 1} memakai tanggal dan jam yang sama dengan sesi lain.`; break; }
        seen.add(s.date + s.time);
      }
    }
    if (n === 2) {
      if (!f.format) e.format = "Pilih Private atau Group.";
      if (!f.mode) e.mode = "Pilih mode dan lokasi belajar.";
      if (f.format === "group" && f.mode && (f.groupSize < 2 || f.groupSize > maxGroup)) e.groupSize = `Group minimal 2 siswa dan maksimal ${maxGroup} untuk kelas ${f.mode === "online" ? "online" : "offline"}.`;
      if (f.mode === "offline_rumah" && !MAPS_RX.test(f.maps.trim())) e.maps = "Tempel link Google Maps (maps.app.goo.gl atau google.com/maps).";
      form.questions.forEach((q) => { const a = (f.extra[q.id] ?? "").trim(); if (q.required && !a) e["x" + q.id] = "Pertanyaan ini wajib diisi."; });
    }
    if (n === 3 && form.consents.some((c) => !f.agree[c.id])) e.agree = "Centang semua pernyataan untuk mengirim permintaan.";
    setErr(e);
    return !Object.keys(e).length;
  };
  const next = () => { if (validate(step)) setStep(step + 1); };
  const edit = (s: number) => { setErr({}); setStep(s); };

  const submit = async () => {
    if (!validate(3)) return;
    if (preview) { setFail("Mode pratinjau: pengiriman dinonaktifkan. Setelah situs tersambung ke Supabase, tombol ini menyimpan booking."); return; }
    setBusy(true); setFail("");
    try {
      const r = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, wa: f.wa.replace(/[\s-]/g, ""), agree: Object.keys(f.agree).filter((k) => f.agree[k]) }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) setDone({ id: j.id }); else setFail(j.error || "Permintaan belum terkirim. Coba lagi, atau hubungi admin lewat WhatsApp.");
    } catch { setFail("Koneksi terputus. Coba lagi, atau hubungi admin lewat WhatsApp."); }
    setBusy(false);
  };

  const sidebar = (
    <aside className="bg-navy text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto">
      <div className="flex items-center justify-between gap-3 px-5 py-4 lg:block lg:px-8 lg:pt-8">
        <a href="/" aria-label="VALENCE, kembali ke beranda" className="inline-block rounded-xl bg-white px-3 py-2"><img src={site.images.logoHorizontal} alt="VALENCE" width={900} height={230} className="h-7 w-auto" /></a>
        <p className="text-sm text-white/80 lg:hidden">Langkah {Math.min(step + 1, 4)} dari 4: {STEPS[Math.min(step, 3)]}</p>
      </div>
      <div className="h-1 bg-white/10 lg:hidden"><div className="h-full bg-gold transition-all" style={{ width: `${((done ? 4 : step + 1) / 4) * 100}%` }} /></div>
      <div className="hidden px-8 pb-8 pt-10 lg:block">
        <h1 className="font-display text-3xl font-extrabold leading-tight">Booking sesi belajar</h1>
        <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-white/75">{form.settings.booking_intro}</p>
        <ol className="relative mt-9 space-y-5" aria-label="Langkah pengisian">
          <span aria-hidden className="absolute bottom-3 left-[13px] top-3 w-px bg-white/20" />
          {STEPS.map((s, i) => { const past = done || i < step, here = !done && i === step; return (
            <li key={s} aria-current={here ? "step" : undefined} className="relative flex items-center gap-4">
              <span className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${past ? "bg-mint text-navy" : here ? "bg-gold text-navy" : "bg-navy ring-1 ring-white/30 text-white/70"}`}>{past ? <Ico d={I.check} className="h-4 w-4" /> : i + 1}</span>
              <span className={`text-[15px] ${here ? "font-semibold text-white" : "text-white/70"}`}>{s}</span></li>); })}
        </ol>
        {prog && !done && <dl className="mt-10 space-y-3 border-t border-white/15 pt-6 text-sm">
          <div><dt className="text-white/60">Program</dt><dd className="font-semibold">{prog.name}</dd></div>
          {f.sessions > 0 && <div><dt className="text-white/60">Jumlah sesi</dt><dd className="font-semibold">{f.sessions} sesi, 90 menit per sesi</dd></div>}
          {est && <div><dt className="text-white/60">Estimasi {f.format === "group" ? "per siswa" : ""}</dt><dd className="font-display text-2xl font-extrabold text-gold">{rp(est.per)}</dd></div>}
        </dl>}
      </div>
    </aside>
  );

  if (done) {
    const code = done.id.slice(0, 8).toUpperCase();
    const msg = `Halo admin VALENCE, saya ${f.name} baru mengajukan booking ${prog?.name} (${f.sessions} sesi). Kode booking: ${code}`;
    return (
      <div className="min-h-screen lg:grid lg:grid-cols-[340px_1fr]">{sidebar}
        <main id="utama" className="bg-paper"><div className="mx-auto max-w-2xl px-5 py-10 sm:px-8 lg:py-16">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-navy"><Ico d={I.check} className="h-6 w-6" /></span>
          <h2 className="mt-5 font-display text-3xl font-extrabold text-navy">Permintaan booking sudah masuk</h2>
          <p className="mt-2 text-ink/75">Simpan kode booking kamu: <b className="font-display text-navy">{code}</b></p>
          <ol className="mt-6 space-y-3 text-[15px] text-ink/85">
            <li className="flex gap-3"><b className="text-teal">1</b>Admin memeriksa ketersediaan tutor, lalu mengusulkan tutor dan jadwal lewat WhatsApp.</li>
            <li className="flex gap-3"><b className="text-teal">2</b>Kamu menyetujui, lalu membayar melalui QRIS.</li>
            <li className="flex gap-3"><b className="text-teal">3</b>Admin memverifikasi pembayaran dan booking resmi dikonfirmasi.</li>
          </ol>
          <div className="mt-8 flex flex-wrap gap-3"><a className="btn-gold" href={`https://wa.me/${adminWa}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer">Kabari admin lewat WhatsApp</a><a href="/" className="btn-line">Kembali ke beranda</a></div>
        </div></main></div>
    );
  }

  const gsz = f.format === "group" ? f.groupSize : 1;
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[340px_1fr]">{sidebar}
      <main id="utama" className="bg-paper"><div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 lg:py-12">
        <input tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" value={f.hp} onChange={(e) => set({ hp: e.target.value })} name="website" />
        {step === 0 && <div className="space-y-8">
          <div><h2 className="font-display text-3xl font-extrabold text-navy">Data dan layanan</h2><p className="mt-1 text-ink/70">Mulai dari siapa kamu dan apa yang ingin dipelajari.</p></div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nama lengkap" error={err.name}><input className={inp} value={f.name} onChange={(e) => set({ name: e.target.value })} autoComplete="name" /></Field>
            <Field label="Nomor WhatsApp aktif" error={err.wa}><input className={inp} inputMode="tel" placeholder="081234567890" value={f.wa} onChange={(e) => set({ wa: e.target.value })} autoComplete="tel" /></Field>
          </div>
          <Field label="Asal sekolah atau kampus" hint="Boleh dikosongkan."><input className={inp} value={f.school} onChange={(e) => set({ school: e.target.value })} /></Field>
          <div className="border-t border-navy/10 pt-8"><Field label="Program" error={err.program}>
            <div className="space-y-4" role="radiogroup">
              {(["sd", "sma", "mahasiswa"] as const).map((lv) => programs.some((p) => p.level === lv) && <div key={lv}><p className="mb-2 text-sm font-semibold text-teal">{lv === "sd" ? "Untuk siswa SD kurikulum Cambridge" : lv === "sma" ? "Untuk siswa SMA" : "Untuk mahasiswa"}</p>
                <div className="grid gap-2 sm:grid-cols-2">{programs.filter((p) => p.level === lv).map((p) => <Choice key={p.id} on={f.programId === p.id} onClick={() => pickProgram(p.id)} title={p.name} sub={p.audience} />)}</div></div>)}
            </div></Field></div>
          {prog && <div className="space-y-6">
            <Field label="Mata pelajaran" hint={uni || sd ? undefined : "Statistika hanya untuk mahasiswa."} error={err.subjects}><div className="grid gap-2 sm:grid-cols-3">{subjOpts.map((s) => <Choice key={s} type="checkbox" on={f.subjects.includes(s)} onClick={() => toggleSub(s)} title={s} />)}</div></Field>
            <Field label={kelasLabel} error={err.kelas}><div className="grid gap-2 sm:grid-cols-2" role="radiogroup">{kelasOpts.map((k) => <Choice key={k} on={f.kelas === k} onClick={() => set({ kelas: k })} title={k} />)}</div></Field>
            <Field label="Materi atau mata kuliah yang ingin dipelajari" hint="Boleh dikosongkan. Contoh: Limit dan Turunan, Kimia Dasar."><input className={inp} value={f.topic} onChange={(e) => set({ topic: e.target.value })} /></Field>
            <Field label="Jumlah sesi" hint={uni ? "Mahasiswa dipesan per sesi, 1 sampai 12 sesi. Satu sesi 90 menit." : "Siswa SD dan SMA memakai paket 4, 8, atau 12 sesi. Satu sesi 90 menit."} error={err.sessions}>
              <div className="flex flex-wrap gap-2" role="radiogroup">{sesiOpts.map((n) => <button key={n} type="button" role="radio" aria-checked={f.sessions === n} onClick={() => pickSessions(n)} className={`min-h-[44px] min-w-[52px] rounded-lg border px-4 font-display font-bold tabular-nums transition ${f.sessions === n ? "border-navy bg-navy text-white" : "border-navy/20 bg-white text-navy hover:border-teal"}`}>{n}</button>)}</div>
            </Field></div>}
        </div>}
        {step === 1 && <div className="space-y-6">
          <div><h2 className="font-display text-3xl font-extrabold text-navy">Pilih jadwal {f.sessions} sesi</h2><p className="mt-1 text-ink/70">Pilih satu sesi di kiri, lalu tentukan tanggal dan jam mulainya. Jadwal ini usulan; jadwal final disepakati bersama admin dan tutor.</p></div>
          <Schedule slots={f.slots} setSlots={(slots) => set({ slots })} av={form.availability} error={err.schedule} />
        </div>}
        {step === 2 && <div className="space-y-7">
          <div><h2 className="font-display text-3xl font-extrabold text-navy">Format dan lokasi</h2><p className="mt-1 text-ink/70">Cara belajar yang kamu inginkan.</p></div>
          <Field label="Format belajar" error={err.format}><div className="grid gap-2 sm:grid-cols-2" role="radiogroup">
            <Choice on={f.format === "private"} onClick={() => set({ format: "private" })} title="Private" sub="Satu siswa dengan satu tutor" />
            <Choice on={f.format === "group"} onClick={() => set({ format: "group" })} title="Group" sub="Mendaftar bersama teman" /></div></Field>
          {f.format === "group" && <Field label="Jumlah siswa" hint="Minimal 2 siswa." error={err.groupSize}>
            <div className="inline-flex items-center rounded-lg border border-navy/25 bg-white">
              <button type="button" aria-label="Kurangi" onClick={() => set({ groupSize: Math.max(2, f.groupSize - 1) })} className="h-11 w-11 text-xl font-bold text-navy hover:bg-navy/5">−</button>
              <span className="w-12 text-center font-display text-lg font-bold tabular-nums text-navy" aria-live="polite">{f.groupSize}</span>
              <button type="button" aria-label="Tambah" onClick={() => set({ groupSize: Math.min(5, f.groupSize + 1) })} className="h-11 w-11 text-xl font-bold text-navy hover:bg-navy/5">+</button></div></Field>}
          <Field label="Mode dan lokasi belajar" hint="Offline di Kota Malang tanpa biaya transport. Di luar Kota Malang ada biaya per kedatangan tutor sesuai zona." error={err.mode}><div className="grid gap-2" role="radiogroup">
            <Choice on={f.mode === "online"} onClick={() => set({ mode: "online" })} title="Online" sub="Group maksimal 5 siswa" />
            <Choice on={f.mode === "offline_rumah"} onClick={() => set({ mode: "offline_rumah" })} title="Offline, tutor datang ke alamat saya" sub="Wajib melampirkan link Google Maps. Group maksimal 3 siswa." />
            <Choice on={f.mode === "offline_ub"} onClick={() => set({ mode: "offline_ub" })} title="Offline, belajar di sekitar Perpustakaan UB" sub="Untuk mahasiswa yang tinggal di kos. Group maksimal 3 siswa." /></div></Field>
          {f.mode === "offline_rumah" && <div className="space-y-5 rounded-xl bg-mint-50 p-5">
            <Field label="Link Google Maps lokasi belajar" hint="Buka Google Maps, pilih lokasi, tekan Bagikan, lalu salin link." error={err.maps}><input className={inp} inputMode="url" value={f.maps} onChange={(e) => set({ maps: e.target.value })} placeholder="https://maps.app.goo.gl/..." /></Field>
            <Field label="Patokan alamat" hint="Boleh dikosongkan."><input className={inp} value={f.address} onChange={(e) => set({ address: e.target.value })} /></Field></div>}
          {form.questions.map((q) => <Field key={q.id} label={q.label} hint={q.help || (q.required ? undefined : "Boleh dikosongkan.")} error={err["x" + q.id]}>
            {q.kind === "textarea" ? <textarea className={inp} rows={3} value={f.extra[q.id] ?? ""} onChange={(e) => set({ extra: { ...f.extra, [q.id]: e.target.value } })} />
              : q.kind === "select" ? <select className={inp} value={f.extra[q.id] ?? ""} onChange={(e) => set({ extra: { ...f.extra, [q.id]: e.target.value } })}><option value="">Pilih salah satu</option>{q.options.map((o) => <option key={o}>{o}</option>)}</select>
              : <input className={inp} value={f.extra[q.id] ?? ""} onChange={(e) => set({ extra: { ...f.extra, [q.id]: e.target.value } })} />}</Field>)}
        </div>}
        {step === 3 && <div className="space-y-6">
          <div><h2 className="font-display text-3xl font-extrabold text-navy">Tinjau pengajuan</h2><p className="mt-1 text-ink/70">Periksa kembali sebelum dikirim. Gunakan tombol pensil untuk memperbaiki bagian yang perlu diubah.</p></div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Card title="Program dan jadwal" icon={I.cal} onEdit={() => edit(1)}>
              <div className="flex items-center gap-4 rounded-2xl bg-mint-50 p-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><Ico d={I.cal} className="h-6 w-6" /></span>
                <div className="min-w-0"><p className="text-sm text-ink/65">Sesi pertama</p><p className="font-display text-lg font-extrabold leading-snug text-navy">{f.slots[0] && fmtLong(f.slots[0].date)}, {f.slots[0]?.time}</p></div>
              </div>
              {f.slots.length > 1 && <details className="mt-2 text-sm text-ink/75"><summary className="cursor-pointer py-1 font-medium text-teal">Lihat semua {f.slots.length} sesi</summary>
                <ol className="mt-1 grid gap-x-4 sm:grid-cols-2">{f.slots.map((s, i) => <li key={i} className="py-0.5">Sesi {i + 1}: {fmtShort(s.date)}, {s.time}</li>)}</ol></details>}
              <table className="mt-5 w-full text-left text-[15px]">
                <thead className="text-sm text-ink/60"><tr><th className="pb-2 font-medium">Program</th><th className="pb-2 text-right font-medium">Siswa</th><th className="pb-2 text-right font-medium">Estimasi</th></tr></thead>
                <tbody><tr className="border-t border-navy/10"><td className="py-3 pr-2 align-top"><span className="font-semibold text-navy">{prog?.name}</span><span className="block text-sm text-ink/65">{est?.desc ?? `${f.sessions} sesi`}</span></td><td className="py-3 text-right align-top tabular-nums">{gsz}</td><td className="py-3 text-right align-top tabular-nums">{est ? rp(est.per) : "Dikonfirmasi admin"}</td></tr></tbody>
                <tfoot><tr className="border-t-2 border-navy/15"><td className="pt-3 font-bold text-navy">Total</td><td className="pt-3 text-right font-bold tabular-nums text-navy">{gsz} siswa</td><td className="pt-3 text-right font-display text-lg font-extrabold tabular-nums text-teal">{est ? rp(est.per * gsz) : "-"}</td></tr></tfoot>
              </table>
              <p className="mt-3 text-sm text-ink/60">{form.settings.estimate_note}</p>
            </Card>
            <Card title="Data pemesan" icon={I.user} onEdit={() => edit(0)}>
              <p className="font-display text-2xl font-extrabold text-navy">{f.name}</p>
              <span className="mt-2 inline-block rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal">{levelLabel}, {f.kelas}</span>
              <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                <KV k="WhatsApp" v={f.wa} /><KV k="Asal sekolah atau kampus" v={f.school} />
                <div className="sm:col-span-2"><KV k="Mata pelajaran" v={f.subjects.join(", ")} /></div>
                <div className="sm:col-span-2"><KV k="Materi" v={f.topic} /></div>
              </dl>
            </Card>
          </div>
          <Card title="Format dan lokasi" icon={I.pin} onEdit={() => edit(2)}>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
              <KV k="Format" v={f.format === "group" ? `Group, ${f.groupSize} siswa` : "Private"} /><KV k="Mode" v={MODE_LABEL[f.mode]} />
              <KV k="Lokasi" v={f.mode === "offline_rumah" ? <a href={f.maps} target="_blank" rel="noopener noreferrer" className="break-all text-teal underline underline-offset-2">Buka di Google Maps</a> : f.mode === "online" ? "Online" : "Sekitar Perpustakaan UB"} />
              {f.address && <div className="sm:col-span-3"><KV k="Patokan alamat" v={f.address} /></div>}
              {form.questions.filter((q) => f.extra[q.id]).map((q) => <div key={q.id} className="sm:col-span-3"><KV k={q.label} v={f.extra[q.id]} /></div>)}
            </dl>
          </Card>
          <Field label="Catatan tambahan" hint="Boleh dikosongkan."><textarea className={inp} rows={2} value={f.notes} onChange={(e) => set({ notes: e.target.value })} /></Field>
          <Field label="Persetujuan" error={err.agree}><div className="space-y-2">{form.consents.map((c) => <Choice key={c.id} type="checkbox" on={!!f.agree[c.id]} onClick={() => set({ agree: { ...f.agree, [c.id]: !f.agree[c.id] } })} title={c.label} />)}</div></Field>
          {fail && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{fail}</p>}
        </div>}
        <div className="mt-10 flex items-center justify-between gap-3 border-t border-navy/10 pt-6">
          {step > 0 ? <button type="button" onClick={() => edit(step - 1)} className="btn-line">Kembali</button> : <a href="/" className="text-sm font-semibold text-teal underline-offset-4 hover:underline">Batal dan kembali ke beranda</a>}
          {step < 3 ? <button type="button" onClick={next} className="btn-gold">{["Lanjut ke jadwal", "Lanjut ke format dan lokasi", "Tinjau pengajuan"][step]}</button>
            : <button type="button" onClick={submit} disabled={busy} className="btn-gold disabled:opacity-60">{busy ? "Mengirim..." : "Kirim permintaan booking"}</button>}
        </div>
      </div></main>
    </div>
  );
}
