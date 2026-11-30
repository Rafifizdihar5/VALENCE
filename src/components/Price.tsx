import { Fragment } from "react";
import { highSchool, university, sessionsPacks, rp, type TransportRow } from "@/data/pricing";
import { BookingButton } from "./Booking";

const range = (a: number[]): [number, number] => [Math.min(...a), Math.max(...a)];
const R = ([a, b]: [number, number]) => `${rp(a)} – ${rp(b)}`;
const th = "p-2.5 text-left font-medium text-navy";
const td = "p-2.5 text-right tabular-nums";
const sub = (t: string) => <span className="block text-[11px] font-normal text-ink/70">{t}</span>;

/** Rentang harga (tombol) + popup harga lengkap. Memakai Popover API bawaan browser. */
export function ProgramPrice({ id, name, uni = false, dark = false }: { id: string; name: string; uni?: boolean; dark?: boolean }) {
  const rows = highSchool.filter((r) => r.name.startsWith(name));
  const g = uni ? range(university.flatMap((u) => [u.online, u.offline])) : range(rows.flatMap((r) => r.group));
  const p = uni ? range(university.map((u) => u.private)) : range(rows.flatMap((r) => r.private));
  const small = (t: string) => <span className="text-[11px] font-normal opacity-70"> {t}</span>;
  const notes = uni
    ? ["Dipesan per sesi (90 menit), tanpa paket 4/8/12 sesi.", "Harga group adalah per siswa.", "Kelas group minimal 2 siswa (online maksimal 5, offline maksimal 3).", "Kategori semester bersifat panduan; kompleksitas dan spesialisasi tutor dapat memerlukan konfirmasi admin.", "Harga sama untuk Matematika, Fisika, Kimia, Biologi, dan Statistika."]
    : ["Private: total harga paket.", "Group: per siswa per sesi, bukan total paket (total per siswa = tarif × jumlah sesi).", "Kelas group minimal 2 siswa (online maksimal 5, offline maksimal 3).", "Harga sama untuk online dan offline di Kota Malang."];
  return (
    <>
      <button type="button" {...({ popovertarget: id } as object)} className={`mt-3 flex w-full flex-col gap-1 rounded-xl border px-4 py-2.5 text-left text-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-center sm:justify-between ${dark ? "border-white/25 bg-white/10 hover:bg-white/20" : "border-teal/30 bg-white hover:border-teal"}`}>
        <span><b>Group</b> {R(g)}{small("/siswa/sesi")}</span>
        <span><b>Private</b> {R(p)}{small(uni ? "/sesi" : "/paket")}</span>
        <span className={`font-semibold ${dark ? "text-gold" : "text-teal"}`}>Rincian →</span>
      </button>
      <div id={id} className="price-pop text-left text-ink" {...({ popover: "auto" } as object)}>
        <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-navy/10 bg-white p-4">
          <div><p className="text-xs font-semibold uppercase tracking-wide text-teal">Harga lengkap</p><h3 className="font-display text-lg font-bold text-navy">{name}</h3></div>
          <button type="button" aria-label="Tutup" {...({ popovertarget: id, popovertargetaction: "hide" } as object)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy hover:bg-navy/10">✕</button>
        </div>
        <div className="p-4">
          <div className="overflow-x-auto rounded-xl border border-navy/10">
            {uni ? (
              <table className="w-full min-w-[380px] text-sm"><thead className="bg-teal-50"><tr><th className={th}>Kategori</th><th className={`${th} text-right`}>Private{sub("per sesi")}</th><th className={`${th} text-right`}>Group online{sub("per siswa / sesi")}</th><th className={`${th} text-right`}>Group offline{sub("per siswa / sesi")}</th></tr></thead>
                <tbody>{university.map((r) => <tr key={r.cat} className="border-t border-navy/10"><th scope="row" className={th}>{r.cat}{sub(r.sem)}</th><td className={td}>{rp(r.private)}</td><td className={td}>{rp(r.online)}</td><td className={td}>{rp(r.offline)}</td></tr>)}</tbody></table>
            ) : (
              <table className="w-full min-w-[380px] text-sm"><thead className="bg-teal-50"><tr><th className={th}>Paket</th>{sessionsPacks.map((n) => <th key={n} className={`${th} text-right`}>{n} sesi</th>)}</tr></thead>
                <tbody>{rows.map((r) => <Fragment key={r.name}>
                  {rows.length > 1 && <tr className="border-t border-navy/10 bg-mint-50"><th colSpan={4} className="p-2 text-left text-xs font-bold uppercase tracking-wide text-teal">{r.name.split(", ")[1]}</th></tr>}
                  <tr className="border-t border-navy/10"><th scope="row" className={th}>Private{sub("total paket")}</th>{r.private.map((v, i) => <td key={i} className={td}>{rp(v)}</td>)}</tr>
                  <tr className="border-t border-navy/10"><th scope="row" className={th}>Group{sub("per siswa / sesi")}</th>{r.group.map((v, i) => <td key={i} className={td}>{rp(v)}</td>)}</tr>
                </Fragment>)}</tbody></table>
            )}
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-ink/80">{notes.map((n) => <li key={n}>{n}</li>)}</ul>
          <div className="mt-4"><BookingButton /></div>
        </div>
      </div>
    </>
  );
}

/** Popup daftar wilayah per zona transport (Popover API bawaan browser). */
export function ZonePopup({ id, row }: { id: string; row: TransportRow }) {
  return (
    <div id={id} className="price-pop text-left text-ink" {...({ popover: "auto" } as object)}>
      <div className="flex items-start justify-between gap-3 border-b border-navy/10 p-4">
        <div><p className="text-xs font-semibold uppercase tracking-wide text-teal">{row.cost}</p><h3 className="font-display text-lg font-bold text-navy">{row.label.replace(" di luar Kota Malang", "")}</h3></div>
        <button type="button" aria-label="Tutup" {...({ popovertarget: id, popovertargetaction: "hide" } as object)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy hover:bg-navy/10">✕</button>
      </div>
      <div className="p-4">
        <p className="text-sm font-semibold text-navy">Wilayah cakupan awal</p>
        <ul className="mt-2 space-y-1.5 text-sm text-ink/85">{row.areas?.map((a) => <li key={a} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{a}</li>)}</ul>
        <p className="mt-4 text-xs text-ink/70">Zona final ditentukan admin berdasarkan link Google Maps lokasi belajar.</p>
      </div>
    </div>
  );
}
