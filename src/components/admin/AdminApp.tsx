"use client";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { browserClient } from "@/lib/supabase-browser";
import { Crud, Head, Lbl, Msg, btnP, btnS, inp } from "./ui";
import { Availability, Bookings, Programs, Texts } from "./Modules";

const TABS: [string, string][] = [["booking", "Booking"], ["jadwal", "Ketersediaan"], ["program", "Program dan harga"], ["zona", "Zona transport"], ["testimoni", "Testimoni"], ["tutor", "Tutor"], ["form", "Pengaturan form"]];

export function AdminApp() {
  const sb = browserClient();
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState("booking");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [sb]);
  useEffect(() => {
    if (!sb || !session) { setIsAdmin(null); return; }
    sb.from("admin_users").select("user_id").maybeSingle().then(({ data }) => setIsAdmin(!!data));
  }, [sb, session]);

  if (!sb) return <main className="p-8"><p className="max-w-lg rounded-xl bg-gold-50 p-4 text-sm text-navy">Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (lihat .env.example).</p></main>;
  if (session === undefined) return <main className="p-8 text-sm text-ink/60">Memuat...</main>;
  if (!session) {
    const login = async (e: React.FormEvent) => { e.preventDefault(); setMsg(""); const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password: pw }); if (error) setMsg(/invalid login credentials/i.test(error.message) ? "Email atau password tidak sesuai." : `Gagal masuk: ${error.message}. Periksa pengaturan Supabase di Vercel (buka /api/health).`); };
    return (
      <main className="flex min-h-screen items-center justify-center bg-paper px-5">
        <form onSubmit={login} className="w-full max-w-sm space-y-4 rounded-2xl border border-navy/10 bg-white p-7">
          <h1 className="font-display text-2xl font-extrabold text-navy">Masuk admin</h1>
          <Lbl label="Email"><input type="email" autoComplete="username" className={inp} value={email} onChange={(e) => setEmail(e.target.value)} required /></Lbl>
          <Lbl label="Password"><input type="password" autoComplete="current-password" className={inp} value={pw} onChange={(e) => setPw(e.target.value)} required /></Lbl>
          <Msg m={msg} /><button className={`${btnP} w-full`} type="submit">Masuk</button>
          <p className="text-center text-xs text-ink/50">Terhubung ke {(() => { try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").host; } catch { return "-"; } })()}</p>
        </form>
      </main>
    );
  }
  if (isAdmin === null) return <main className="p-8 text-sm text-ink/60">Memeriksa akses...</main>;
  if (!isAdmin) return <main className="p-8"><p className="max-w-md rounded-xl bg-red-50 p-4 text-sm text-red-800">Akun {session.user.email} belum terdaftar sebagai admin.</p><button className={`${btnS} mt-4`} onClick={() => sb.auth.signOut()}>Keluar</button></main>;

  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[230px_1fr]">
      <aside className="bg-navy text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="px-5 py-4 lg:px-6 lg:pt-7"><p className="font-display text-xl font-extrabold">VALENCE</p><p className="text-xs text-white/60">Panel admin</p></div>
        <nav aria-label="Menu admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {TABS.map(([k, l]) => <button key={k} onClick={() => setTab(k)} aria-current={tab === k} className={`shrink-0 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition ${tab === k ? "bg-white text-navy" : "text-white/80 hover:bg-white/10"}`}>{l}</button>)}
        </nav>
        <div className="hidden border-t border-white/15 p-5 text-xs lg:block"><p className="truncate text-white/70">{session.user.email}</p><button onClick={() => sb.auth.signOut()} className="mt-2 font-semibold text-gold underline underline-offset-4">Keluar</button><a href="/" className="mt-2 block text-white/70 hover:text-white">Lihat website</a></div>
      </aside>
      <main className="min-w-0 px-5 py-7 sm:px-8 lg:py-10"><div className="mx-auto max-w-5xl">
        {tab === "booking" && <Bookings sb={sb} />}
        {tab === "jadwal" && <Availability sb={sb} />}
        {tab === "program" && <Programs sb={sb} />}
        {tab === "zona" && <Crud sb={sb} table="transport_zones" title="Zona transport" hint="Biaya transport kelas offline dan daftar wilayah tiap zona. Wilayah diisi satu per baris."
          order={[["sort_order", true]]} activeKey="is_active" defaults={{ label: "", cost_text: "", areas: "", sort_order: 0, is_active: true }}
          fields={[{ key: "label", label: "Nama zona", type: "text", required: true }, { key: "cost_text", label: "Biaya", type: "text", required: true, help: "Contoh: Rp10.000 per kedatangan tutor" }, { key: "areas", label: "Daftar wilayah (satu per baris)", type: "lines" }, { key: "sort_order", label: "Urutan", type: "number" }, { key: "is_active", label: "Tampilkan di website", type: "bool" }]}
          label={(r) => r.label} meta={(r) => r.cost_text} />}
        {tab === "testimoni" && <Crud sb={sb} table="testimonials" title="Testimoni" hint="Pastikan pemberi testimoni sudah mengizinkan kutipannya ditampilkan."
          order={[["sort_order", true]]} activeKey="is_published" defaults={{ name: "", role: "", body: "", sort_order: 0, is_published: true }}
          fields={[{ key: "name", label: "Nama", type: "text", required: true }, { key: "role", label: "Peran", type: "text", help: "Contoh: Mahasiswa, Siswa SMA" }, { key: "body", label: "Isi testimoni", type: "textarea", required: true }, { key: "sort_order", label: "Urutan", type: "number" }, { key: "is_published", label: "Tampilkan di website", type: "bool" }]}
          label={(r) => r.name} meta={(r) => r.role} />}
        {tab === "tutor" && <Crud sb={sb} table="tutors" title="Tutor" hint="Tampil singkat di bawah profil founder. Foto opsional (JPG, PNG, atau WebP, maksimal 2 MB)."
          order={[["sort_order", true]]} activeKey="is_published" folder="tutor" defaults={{ name: "", headline: "", bio: "", subjects: "", photo_url: "", sort_order: 0, is_published: true }}
          fields={[{ key: "name", label: "Nama", type: "text", required: true }, { key: "headline", label: "Keterangan singkat", type: "text", help: "Contoh: Tutor Kimia, Mahasiswa Kimia UB" }, { key: "bio", label: "Deskripsi singkat", type: "textarea" }, { key: "subjects", label: "Mata pelajaran (satu per baris)", type: "lines" }, { key: "photo_url", label: "Foto", type: "image" }, { key: "sort_order", label: "Urutan", type: "number" }, { key: "is_published", label: "Tampilkan di website", type: "bool" }]}
          label={(r) => r.name} meta={(r) => r.headline} />}
        {tab === "form" && <div className="space-y-10">
          <div><Head title="Pengaturan form booking" hint="Atur teks, pernyataan persetujuan, dan pertanyaan tambahan yang tampil di form booking." /><Texts sb={sb} /></div>
          <div><h3 className="mb-1 font-display text-xl font-extrabold text-navy">Pernyataan persetujuan</h3><p className="mb-3 text-sm text-ink/65">Semua pernyataan aktif wajib dicentang siswa sebelum mengirim.</p>
            <Crud sb={sb} table="form_consents" order={[["sort_order", true]]} activeKey="is_active" defaults={{ label: "", sort_order: 0, is_active: true }}
              fields={[{ key: "label", label: "Pernyataan", type: "textarea", required: true }, { key: "sort_order", label: "Urutan", type: "number" }, { key: "is_active", label: "Aktif", type: "bool" }]} label={(r) => r.label} /></div>
          <div><h3 className="mb-1 font-display text-xl font-extrabold text-navy">Pertanyaan tambahan</h3><p className="mb-3 text-sm text-ink/65">Tampil di langkah Format dan lokasi. Jawabannya tersimpan di booking dan ikut masuk ke spreadsheet.</p>
            <Crud sb={sb} table="form_questions" order={[["sort_order", true]]} activeKey="is_active" defaults={{ label: "", help: "", kind: "text", options: "", is_required: false, sort_order: 0, is_active: true }}
              fields={[{ key: "label", label: "Pertanyaan", type: "text", required: true }, { key: "help", label: "Petunjuk pengisian", type: "text" }, { key: "kind", label: "Jenis isian", type: "select", options: ["text", "textarea", "select"], help: "text: singkat, textarea: panjang, select: pilihan" }, { key: "options", label: "Pilihan jawaban (satu per baris, untuk jenis select)", type: "lines" }, { key: "is_required", label: "Wajib diisi", type: "bool" }, { key: "sort_order", label: "Urutan", type: "number" }, { key: "is_active", label: "Aktif", type: "bool" }]}
              label={(r) => r.label} meta={(r) => `${r.kind}${r.is_required ? ", wajib" : ""}`} /></div>
        </div>}
      </div></main>
    </div>
  );
}
