"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

export const inp = "w-full rounded-lg border border-navy/25 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-teal focus:ring-2 focus:ring-teal/25";
export const btnP = "inline-flex min-h-[40px] items-center justify-center rounded-lg bg-navy px-4 text-sm font-semibold text-white transition hover:bg-navy/90 disabled:opacity-50";
export const btnS = "inline-flex min-h-[40px] items-center justify-center rounded-lg border border-navy/25 bg-white px-4 text-sm font-semibold text-navy transition hover:bg-navy/5 disabled:opacity-50";
export const btnD = "inline-flex min-h-[40px] items-center justify-center rounded-lg border border-red-300 bg-white px-4 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50";

export function Msg({ m }: { m: string }) {
  if (!m) return null;
  const bad = /gagal|error|wajib|tidak|violates|denied|invalid/i.test(m);
  return <p role="status" className={`rounded-lg px-3 py-2 text-sm font-medium ${bad ? "bg-red-50 text-red-800" : "bg-mint-50 text-navy"}`}>{m}</p>;
}
export function Lbl({ label, help, children }: { label: string; help?: string; children: React.ReactNode }) {
  return <label className="block"><span className="block text-sm font-semibold text-navy">{label}</span>{help && <span className="block text-xs text-ink/60">{help}</span>}<span className="mt-1 block">{children}</span></label>;
}
export function Head({ title, hint }: { title: string; hint?: string }) {
  return <div className="mb-5"><h2 className="font-display text-2xl font-extrabold text-navy">{title}</h2>{hint && <p className="mt-1 max-w-2xl text-sm text-ink/65">{hint}</p>}</div>;
}

export type F = { key: string; label: string; type: "text" | "textarea" | "number" | "bool" | "select" | "lines" | "image" | "date" | "time"; options?: string[]; required?: boolean; nullable?: boolean; help?: string };

/** Pengelola data generik: daftar, tambah, ubah, hapus, tampil/sembunyi. */
export function Crud({ sb, table, title, hint, fields, order, defaults, label, meta, activeKey, folder }: {
  sb: SupabaseClient; table: string; title?: string; hint?: string; fields: F[]; order: [string, boolean][]; defaults: Record<string, any>;
  label: (r: any) => string; meta?: (r: any) => string; activeKey?: string; folder?: string;
}) {
  const [rows, setRows] = useState<any[]>([]);
  const [edit, setEdit] = useState<any | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const load = async () => {
    let q: any = sb.from(table).select("*");
    order.forEach(([c, a]) => { q = q.order(c, { ascending: a }); });
    const { data, error } = await q;
    if (error) setMsg("Gagal memuat: " + error.message); else setRows(data ?? []);
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [table]);
  const open = (r: any | null) => {
    setMsg("");
    if (!r) { setIsNew(true); setEdit({ ...defaults }); return; }
    setIsNew(false);
    setEdit(Object.fromEntries(fields.map((f) => [f.key, f.type === "lines" ? (r[f.key] ?? []).join("\n") : r[f.key] ?? (f.type === "bool" ? false : "")]).concat([["id", r.id]])));
  };
  const save = async () => {
    const p: any = {};
    for (const f of fields) {
      let v = edit[f.key];
      if (f.type === "number") v = v === "" || v == null ? (f.nullable ? null : 0) : Number(v);
      else if (f.type === "lines") v = String(v || "").split("\n").map((s) => s.trim()).filter(Boolean);
      else if (f.type === "bool") v = !!v;
      else if (f.type === "date" || f.type === "time" || f.type === "image") v = v || null;
      else v = typeof v === "string" ? v.trim() : v;
      if (f.required && (v === "" || v == null)) { setMsg(`${f.label} wajib diisi.`); return; }
      p[f.key] = v;
    }
    setBusy(true);
    const { error } = isNew ? await sb.from(table).insert(p) : await sb.from(table).update(p).eq("id", edit.id);
    setBusy(false);
    if (error) { setMsg("Gagal menyimpan: " + error.message); return; }
    setEdit(null); setMsg("Tersimpan. Perubahan tampil di website dalam sekitar 1 menit."); load();
  };
  const del = async (r: any) => {
    if (!confirm(`Hapus "${label(r)}"? Tindakan ini tidak bisa dibatalkan.`)) return;
    const { error } = await sb.from(table).delete().eq("id", r.id);
    setMsg(error ? "Gagal menghapus: " + error.message : "Terhapus."); load();
  };
  const toggle = async (r: any) => { const { error } = await sb.from(table).update({ [activeKey!]: !r[activeKey!] }).eq("id", r.id); if (error) setMsg("Gagal: " + error.message); load(); };
  const upload = async (key: string, file: File) => {
    setBusy(true);
    const path = `${folder ?? table}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error } = await sb.storage.from("site-images").upload(path, file, { contentType: file.type });
    setBusy(false);
    if (error) { setMsg("Gagal mengunggah (maks. 2 MB, JPG/PNG/WebP): " + error.message); return; }
    setEdit({ ...edit, [key]: sb.storage.from("site-images").getPublicUrl(path).data.publicUrl });
  };
  return (
    <div className="space-y-4">
      {title && <Head title={title} hint={hint} />}
      <div className="flex flex-wrap items-center gap-3"><button className={btnP} onClick={() => open(null)}>Tambah baru</button><Msg m={msg} /></div>
      {edit && (
        <div className="space-y-4 rounded-xl border border-teal/40 bg-white p-5">
          <h3 className="font-display text-lg font-bold text-navy">{isNew ? "Tambah baru" : "Ubah data"}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.key} className={f.type === "textarea" || f.type === "lines" || f.type === "image" ? "sm:col-span-2" : ""}>
                {f.type === "bool" ? <label className="flex items-center gap-2 text-sm font-semibold text-navy"><input type="checkbox" checked={!!edit[f.key]} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.checked })} className="h-4 w-4 accent-teal" />{f.label}</label>
                  : <Lbl label={f.label + (f.required ? " *" : "")} help={f.help}>
                    {f.type === "textarea" || f.type === "lines" ? <textarea rows={f.type === "lines" ? 4 : 3} className={inp} value={edit[f.key] ?? ""} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })} />
                      : f.type === "select" ? <select className={inp} value={edit[f.key] ?? ""} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })}>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
                      : f.type === "image" ? <div className="flex items-center gap-3">{edit[f.key] && <img src={edit[f.key]} alt="Pratinjau" className="h-16 w-16 rounded-full object-cover" />}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => e.target.files?.[0] && upload(f.key, e.target.files[0])} className="text-sm" />{edit[f.key] && <button type="button" className={btnS} onClick={() => setEdit({ ...edit, [f.key]: "" })}>Hapus foto</button>}</div>
                      : <input className={inp} type={f.type === "number" ? "number" : f.type === "date" ? "date" : f.type === "time" ? "time" : "text"} value={edit[f.key] ?? ""} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })} />}
                  </Lbl>}
              </div>))}
          </div>
          <div className="flex gap-2"><button className={btnP} onClick={save} disabled={busy}>{busy ? "Menyimpan..." : "Simpan"}</button><button className={btnS} onClick={() => setEdit(null)}>Batal</button></div>
        </div>)}
      <ul className="divide-y divide-navy/10 rounded-xl border border-navy/10 bg-white">
        {rows.length === 0 && <li className="p-5 text-sm text-ink/60">Belum ada data.</li>}
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0"><p className="font-semibold text-navy">{label(r)}{activeKey && !r[activeKey] && <span className="ml-2 rounded bg-navy/10 px-1.5 py-0.5 text-xs font-medium text-ink/70">Disembunyikan</span>}</p>{meta && <p className="truncate text-sm text-ink/60">{meta(r)}</p>}</div>
            <div className="flex gap-2"><button className={btnS} onClick={() => open(r)}>Ubah</button>{activeKey && <button className={btnS} onClick={() => toggle(r)}>{r[activeKey] ? "Sembunyikan" : "Tampilkan"}</button>}<button className={btnD} onClick={() => del(r)}>Hapus</button></div>
          </li>))}
      </ul>
    </div>
  );
}
