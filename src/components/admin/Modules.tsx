"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Crud, Head, Lbl, Msg, btnD, btnP, btnS, inp } from "./ui";

const STATUS: Record<string, string> = { baru: "Baru", tutor_diusulkan: "Tutor diusulkan", disetujui: "Disetujui siswa", lunas_terverifikasi: "Lunas terverifikasi", batal: "Batal" };
const TONE: Record<string, string> = { baru: "bg-gold/25 text-navy", tutor_diusulkan: "bg-teal-50 text-teal", disetujui: "bg-mint/40 text-navy", lunas_terverifikasi: "bg-navy text-white", batal: "bg-red-50 text-red-800" };
const fmt = (s: string) => new Date(s).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
const waLink = (w: string) => "https://wa.me/" + w.replace(/^\+?62|^0/, "62");
const MODE: Record<string, string> = { online: "Online", offline_rumah: "Offline, ke alamat siswa", offline_ub: "Offline, sekitar Perpustakaan UB" };

export function Bookings({ sb }: { sb: SupabaseClient }) {
  const [rows, setRows] = useState<any[]>([]);
  const [filter, setFilter] = useState("semua");
  const [open, setOpen] = useState<any | null>(null);
  const [msg, setMsg] = useState("");
  const load = async () => {
    const { data, error } = await sb.from("bookings").select("*, booking_sessions(*)").order("created_at", { ascending: false }).limit(300);
    if (error) setMsg("Gagal memuat: " + error.message); else setRows(data ?? []);
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);
  const shown = rows.filter((r) => filter === "semua" || r.status === filter);
  const save = async () => {
    const { error } = await sb.from("bookings").update({ status: open.status, tutor_name: open.tutor_name || null, admin_notes: open.admin_notes || null, updated_at: new Date().toISOString() }).eq("id", open.id);
    setMsg(error ? "Gagal menyimpan: " + error.message : "Tersimpan."); if (!error) { setOpen(null); load(); }
  };
  const del = async () => { if (!confirm("Hapus booking ini beserta jadwalnya?")) return; const { error } = await sb.from("bookings").delete().eq("id", open.id); setMsg(error ? "Gagal menghapus: " + error.message : "Terhapus."); if (!error) { setOpen(null); load(); } };
  const KV = ({ k, v }: { k: string; v: any }) => <div><dt className="text-xs text-ink/55">{k}</dt><dd className="text-sm font-medium text-navy">{v || "-"}</dd></div>;
  return (
    <div>
      <Head title="Booking" hint="Permintaan booking dari website. Ubah status mengikuti alur: tutor diusulkan, disetujui siswa, lalu lunas setelah pembayaran QRIS kamu verifikasi." />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {["semua", ...Object.keys(STATUS)].map((s) => <button key={s} onClick={() => setFilter(s)} aria-pressed={filter === s} className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${filter === s ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-navy/20 hover:ring-teal"}`}>{s === "semua" ? `Semua (${rows.length})` : `${STATUS[s]} (${rows.filter((r) => r.status === s).length})`}</button>)}
        <button className={btnS} onClick={load}>Muat ulang</button><Msg m={msg} />
      </div>
      {open && (
        <div className="mb-5 space-y-4 rounded-xl border border-teal/40 bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-ink/55">Kode {open.id.slice(0, 8).toUpperCase()}, masuk {fmt(open.created_at)}</p><h3 className="font-display text-xl font-extrabold text-navy">{open.name}</h3></div><button className={btnS} onClick={() => setOpen(null)}>Tutup</button></div>
          <dl className="grid gap-4 sm:grid-cols-3">
            <KV k="WhatsApp" v={<a className="text-teal underline" href={waLink(open.wa)} target="_blank" rel="noopener noreferrer">{open.wa}</a>} /><KV k="Asal" v={open.school} /><KV k="Jenjang" v={({ sd: "SD Cambridge", sma: "SMA", mahasiswa: "Mahasiswa" } as Record<string, string>)[open.level]} />
            <KV k="Program" v={open.program_name} /><KV k="Kelas atau semester" v={open.class_semester} /><KV k="Mata pelajaran" v={open.subjects?.join(", ")} />
            <KV k="Format" v={open.format === "group" ? `Group, ${open.group_size} siswa` : "Private"} /><KV k="Mode" v={MODE[open.mode]} />
            <KV k="Lokasi" v={open.maps_url ? <a className="break-all text-teal underline" href={open.maps_url} target="_blank" rel="noopener noreferrer">Buka Google Maps</a> : open.mode === "online" ? "Online" : "Sekitar Perpustakaan UB"} />
            <KV k="Materi" v={open.topic} /><KV k="Patokan alamat" v={open.address_note} /><KV k="Estimasi" v={open.price_snapshot?.estimate} />
            <div className="sm:col-span-3"><KV k="Catatan siswa" v={open.notes} /></div>
            {open.extra_answers?.map((x: any) => <div key={x.q} className="sm:col-span-3"><KV k={x.q} v={x.a} /></div>)}
          </dl>
          <div><p className="mb-1 text-sm font-semibold text-navy">Jadwal yang diusulkan ({open.sessions_count} sesi)</p>
            <ol className="grid gap-x-6 text-sm sm:grid-cols-2">{[...open.booking_sessions].sort((a: any, b: any) => a.session_no - b.session_no).map((s: any) => <li key={s.id}>Sesi {s.session_no}: {fmt(s.starts_at)}</li>)}</ol></div>
          <p className="text-sm text-ink/65">Sinkron ke Sheets dan Calendar: {open.synced_at ? `berhasil (${fmt(open.synced_at)})` : <span className="font-semibold text-red-700">belum. {open.sync_error}</span>}</p>
          <div className="grid gap-4 border-t border-navy/10 pt-4 sm:grid-cols-3">
            <Lbl label="Status"><select className={inp} value={open.status} onChange={(e) => setOpen({ ...open, status: e.target.value })}>{Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Lbl>
            <Lbl label="Tutor yang ditugaskan"><input className={inp} value={open.tutor_name ?? ""} onChange={(e) => setOpen({ ...open, tutor_name: e.target.value })} /></Lbl>
            <div className="sm:col-span-3"><Lbl label="Catatan admin (internal)"><textarea rows={2} className={inp} value={open.admin_notes ?? ""} onChange={(e) => setOpen({ ...open, admin_notes: e.target.value })} /></Lbl></div>
          </div>
          <div className="flex gap-2"><button className={btnP} onClick={save}>Simpan</button><button className={btnD} onClick={del}>Hapus booking</button></div>
        </div>)}
      <div className="overflow-x-auto rounded-xl border border-navy/10 bg-white">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-teal-50 text-navy"><tr><th className="p-3">Masuk</th><th className="p-3">Nama</th><th className="p-3">Program</th><th className="p-3 text-right">Sesi</th><th className="p-3">Status</th><th className="p-3">Sinkron</th></tr></thead>
          <tbody>{shown.length === 0 && <tr><td colSpan={6} className="p-5 text-ink/60">Belum ada booking.</td></tr>}
            {shown.map((r) => <tr key={r.id} onClick={() => { setOpen(r); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer border-t border-navy/10 hover:bg-teal-50/50">
              <td className="p-3 whitespace-nowrap">{new Date(r.created_at).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short" })}</td>
              <td className="p-3 font-semibold text-navy">{r.name}</td><td className="p-3">{r.program_name}</td><td className="p-3 text-right tabular-nums">{r.sessions_count}</td>
              <td className="p-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${TONE[r.status]}`}>{STATUS[r.status]}</span></td>
              <td className="p-3">{r.synced_at ? "Ya" : <span className="font-semibold text-red-700">Belum</span>}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

const DAYS: [number, string][] = [[1, "Senin"], [2, "Selasa"], [3, "Rabu"], [4, "Kamis"], [5, "Jumat"], [6, "Sabtu"], [0, "Minggu"]];
export function Availability({ sb }: { sb: SupabaseClient }) {
  const [rules, setRules] = useState<any[]>([]);
  const [step, setStep] = useState("30");
  const [msg, setMsg] = useState("");
  useEffect(() => { (async () => {
    const [a, b] = await Promise.all([sb.from("availability_rules").select("*"), sb.from("form_settings").select("*").eq("key", "slot_step_min")]);
    if (a.error) setMsg("Gagal memuat: " + a.error.message);
    setRules((a.data ?? []).map((r: any) => ({ ...r, start_time: r.start_time.slice(0, 5), end_time: r.end_time.slice(0, 5) })));
    if (b.data?.[0]) setStep(b.data[0].value);
  })(); }, [sb]);
  const upd = (w: number, p: any) => setRules(rules.map((r) => (r.weekday === w ? { ...r, ...p } : r)));
  const save = async () => {
    const bad = rules.find((r) => r.is_open && r.end_time <= r.start_time);
    if (bad) { setMsg(`Jam selesai harus setelah jam mulai (${DAYS.find((d) => d[0] === bad.weekday)![1]}).`); return; }
    const [a, b] = await Promise.all([sb.from("availability_rules").upsert(rules), sb.from("form_settings").upsert({ key: "slot_step_min", value: step })]);
    setMsg(a.error || b.error ? "Gagal menyimpan: " + (a.error ?? b.error)!.message : "Tersimpan. Pilihan jam di form mengikuti pengaturan ini dalam sekitar 1 menit.");
  };
  return (
    <div className="space-y-8">
      <div>
        <Head title="Ketersediaan" hint="Atur hari dan jam yang bisa dipilih siswa di form booking. Satu sesi 90 menit, jadi jam mulai terakhir adalah jam selesai dikurangi 90 menit." />
        <div className="overflow-x-auto rounded-xl border border-navy/10 bg-white">
          <table className="w-full min-w-[480px] text-left text-sm"><thead className="bg-teal-50 text-navy"><tr><th className="p-3">Hari</th><th className="p-3">Buka</th><th className="p-3">Jam mulai paling awal</th><th className="p-3">Jam selesai paling akhir</th></tr></thead>
            <tbody>{DAYS.map(([w, n]) => { const r = rules.find((x) => x.weekday === w); if (!r) return null; return (
              <tr key={w} className="border-t border-navy/10"><th className="p-3 font-semibold text-navy">{n}</th>
                <td className="p-3"><input type="checkbox" aria-label={`${n} buka`} checked={r.is_open} onChange={(e) => upd(w, { is_open: e.target.checked })} className="h-4 w-4 accent-teal" /></td>
                <td className="p-3"><input type="time" disabled={!r.is_open} className={`${inp} max-w-[9rem]`} value={r.start_time} onChange={(e) => upd(w, { start_time: e.target.value })} /></td>
                <td className="p-3"><input type="time" disabled={!r.is_open} className={`${inp} max-w-[9rem]`} value={r.end_time} onChange={(e) => upd(w, { end_time: e.target.value })} /></td></tr>); })}</tbody></table>
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-4"><Lbl label="Selang jam mulai"><select className={inp} value={step} onChange={(e) => setStep(e.target.value)}><option value="30">Setiap 30 menit</option><option value="60">Setiap 60 menit</option></select></Lbl><button className={btnP} onClick={save}>Simpan jam operasional</button><Msg m={msg} /></div>
      </div>
      <div>
        <h3 className="font-display text-xl font-extrabold text-navy">Tanggal libur dan jam diblokir</h3>
        <p className="mb-3 mt-1 max-w-2xl text-sm text-ink/65">Kosongkan jam mulai dan jam selesai untuk menutup satu hari penuh. Isi keduanya untuk memblokir sebagian jam saja.</p>
        <Crud sb={sb} table="availability_blackouts" order={[["date", true]]} defaults={{ date: "", start_time: "", end_time: "", reason: "" }}
          fields={[{ key: "date", label: "Tanggal", type: "date", required: true }, { key: "reason", label: "Keterangan", type: "text" }, { key: "start_time", label: "Mulai diblokir (opsional)", type: "time" }, { key: "end_time", label: "Selesai diblokir (opsional)", type: "time" }]}
          label={(r) => new Date(r.date + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          meta={(r) => (r.start_time ? `Jam ${r.start_time.slice(0, 5)} sampai ${r.end_time.slice(0, 5)}` : "Satu hari penuh") + (r.reason ? `, ${r.reason}` : "")} />
      </div>
    </div>
  );
}

const PK = ["private_4", "private_8", "private_12", "group_4", "group_8", "group_12"], SK = ["private_session", "group_online_session", "group_offline_session"];
const PL: Record<string, string> = { private_4: "Private 4 sesi (total)", private_8: "Private 8 sesi (total)", private_12: "Private 12 sesi (total)", group_4: "Group 4 sesi (per siswa/sesi)", group_8: "Group 8 sesi (per siswa/sesi)", group_12: "Group 12 sesi (per siswa/sesi)", private_session: "Private per sesi", group_online_session: "Group online per siswa/sesi", group_offline_session: "Group offline per siswa/sesi" };
export function Programs({ sb }: { sb: SupabaseClient }) {
  const [list, setList] = useState<any[]>([]);
  const [cur, setCur] = useState<any | null>(null);
  const [prices, setPrices] = useState<any[]>([]);
  const [gone, setGone] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const load = async (keep?: string) => {
    const { data, error } = await sb.from("programs").select("*, program_prices(*)").order("sort_order");
    if (error) { setMsg("Gagal memuat: " + error.message); return; }
    setList(data ?? []);
    const p = (data ?? []).find((x: any) => x.id === keep); if (p) pick(p);
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);
  const pick = (p: any) => { setCur({ ...p }); setPrices([...(p.program_prices ?? [])].sort((a: any, b: any) => a.sort_order - b.sort_order)); setGone([]); setMsg(""); };
  const fresh = () => { setCur({ id: null, name: "", level: "sma", audience: "", description: "", pricing_model: "paket", sort_order: list.length + 1, is_active: true }); setPrices([]); setGone([]); setMsg(""); };
  const cols = cur?.pricing_model === "per_sesi" ? SK : PK;
  const save = async () => {
    if (!cur.name.trim()) { setMsg("Nama program wajib diisi."); return; }
    const base = { name: cur.name.trim(), level: cur.level, audience: cur.audience, description: cur.description, pricing_model: cur.pricing_model, sort_order: Number(cur.sort_order) || 0, is_active: !!cur.is_active };
    let id = cur.id;
    if (id) { const { error } = await sb.from("programs").update(base).eq("id", id); if (error) { setMsg("Gagal menyimpan: " + error.message); return; } }
    else { const { data, error } = await sb.from("programs").insert(base).select().single(); if (error) { setMsg("Gagal menyimpan: " + error.message); return; } id = data.id; }
    if (gone.length) await sb.from("program_prices").delete().in("id", gone);
    for (const [i, r] of prices.entries()) {
      const row: any = { program_id: id, variant_label: r.variant_label ?? "", sort_order: i + 1 };
      [...PK, ...SK].forEach((k) => { row[k] = cols.includes(k) && r[k] !== "" && r[k] != null ? Number(r[k]) : null; });
      const { error } = r.id ? await sb.from("program_prices").update(row).eq("id", r.id) : await sb.from("program_prices").insert(row);
      if (error) { setMsg("Gagal menyimpan harga: " + error.message); return; }
    }
    setMsg("Tersimpan. Perubahan tampil di website dalam sekitar 1 menit."); load(id);
  };
  const del = async () => { if (!cur.id || !confirm(`Hapus program "${cur.name}" beserta harganya? Sebaiknya gunakan "Tampilkan di website" dimatikan.`)) return; const { error } = await sb.from("programs").delete().eq("id", cur.id); setMsg(error ? "Gagal menghapus: " + error.message : "Terhapus."); if (!error) { setCur(null); load(); } };
  return (
    <div>
      <Head title="Program dan harga" hint="Tambah atau ubah program, lalu isi harga per kelas atau semester. Angka diisi tanpa titik, misalnya 320000." />
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <div className="space-y-2">
          <button className={`${btnP} w-full`} onClick={fresh}>Tambah program</button>
          <ul className="space-y-1">{list.map((p) => <li key={p.id}><button onClick={() => pick(p)} aria-current={cur?.id === p.id} className={`w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${cur?.id === p.id ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-navy/15 hover:ring-teal"}`}>{p.name}<span className={`block text-xs font-normal ${cur?.id === p.id ? "text-white/70" : "text-ink/55"}`}>{({ sd: "SD Cambridge", sma: "SMA", mahasiswa: "Mahasiswa" } as Record<string, string>)[p.level]}{p.is_active ? "" : ", disembunyikan"}</span></button></li>)}</ul>
        </div>
        {cur ? (
          <div className="space-y-5 rounded-xl border border-navy/10 bg-white p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Lbl label="Nama program *"><input className={inp} value={cur.name} onChange={(e) => setCur({ ...cur, name: e.target.value })} /></Lbl>
              <Lbl label="Keterangan singkat"><input className={inp} value={cur.audience} onChange={(e) => setCur({ ...cur, audience: e.target.value })} /></Lbl>
              <Lbl label="Jenjang"><select className={inp} value={cur.level} onChange={(e) => setCur({ ...cur, level: e.target.value })}><option value="sd">SD (Cambridge)</option><option value="sma">SMA</option><option value="mahasiswa">Mahasiswa</option></select></Lbl>
              <Lbl label="Model harga" help="Paket: 4/8/12 sesi. Per sesi: harga satuan."><select className={inp} value={cur.pricing_model} disabled={!!cur.id} onChange={(e) => setCur({ ...cur, pricing_model: e.target.value })}><option value="paket">Paket (SMA)</option><option value="per_sesi">Per sesi (mahasiswa)</option></select></Lbl>
              <div className="sm:col-span-2"><Lbl label="Deskripsi"><textarea rows={3} className={inp} value={cur.description} onChange={(e) => setCur({ ...cur, description: e.target.value })} /></Lbl></div>
              <Lbl label="Urutan"><input type="number" className={inp} value={cur.sort_order} onChange={(e) => setCur({ ...cur, sort_order: e.target.value })} /></Lbl>
              <label className="flex items-center gap-2 self-end pb-2.5 text-sm font-semibold text-navy"><input type="checkbox" className="h-4 w-4 accent-teal" checked={cur.is_active} onChange={(e) => setCur({ ...cur, is_active: e.target.checked })} />Tampilkan di website</label>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-navy">Harga (Rp)</h3>
              <div className="mt-2 space-y-3">
                {prices.map((r, i) => <div key={r.id ?? "n" + i} className="rounded-lg bg-teal-50/60 p-3">
                  <div className="flex items-end gap-2"><div className="flex-1"><Lbl label="Kelas atau semester" help="Kosongkan jika program hanya punya satu harga."><input className={inp} value={r.variant_label ?? ""} onChange={(e) => setPrices(prices.map((x, j) => (j === i ? { ...x, variant_label: e.target.value } : x)))} /></Lbl></div>
                    <button className={btnD} onClick={() => { if (r.id) setGone([...gone, r.id]); setPrices(prices.filter((_, j) => j !== i)); }}>Hapus baris</button></div>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">{cols.map((k) => <Lbl key={k} label={PL[k]}><input type="number" min={0} className={inp} value={r[k] ?? ""} onChange={(e) => setPrices(prices.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} /></Lbl>)}</div>
                </div>)}
                <button className={btnS} onClick={() => setPrices([...prices, { variant_label: "" }])}>Tambah baris harga</button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2"><button className={btnP} onClick={save}>Simpan program dan harga</button>{cur.id && <button className={btnD} onClick={del}>Hapus program</button>}<Msg m={msg} /></div>
          </div>) : <p className="rounded-xl border border-dashed border-navy/25 p-8 text-center text-sm text-ink/60">Pilih program di kiri, atau tambah program baru.<Msg m={msg} /></p>}
      </div>
    </div>
  );
}

export function Texts({ sb }: { sb: SupabaseClient }) {
  const KEYS: [string, string, string][] = [["booking_intro", "Teks pengantar form booking", "Tampil di panel kiri halaman booking."], ["estimate_note", "Catatan di bawah estimasi harga", "Tampil di ringkasan sebelum siswa mengirim."]];
  const [v, setV] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  useEffect(() => { sb.from("form_settings").select("*").then(({ data }) => setV(Object.fromEntries((data ?? []).map((x: any) => [x.key, x.value])))); }, [sb]);
  const save = async () => { const { error } = await sb.from("form_settings").upsert(KEYS.map(([k]) => ({ key: k, value: v[k] ?? "" }))); setMsg(error ? "Gagal menyimpan: " + error.message : "Tersimpan."); };
  return <div className="space-y-4">{KEYS.map(([k, l, h]) => <Lbl key={k} label={l} help={h}><textarea rows={3} className={inp} value={v[k] ?? ""} onChange={(e) => setV({ ...v, [k]: e.target.value })} /></Lbl>)}<div className="flex items-center gap-3"><button className={btnP} onClick={save}>Simpan teks</button><Msg m={msg} /></div></div>;
}
