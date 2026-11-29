"use client";
import { useState } from "react";
import { highSchool, university, transport, sessionsPacks, rp } from "@/data/pricing";
import { BookingButton } from "./Booking";

const tab = (on: boolean) => `btn ${on ? "bg-navy text-white" : "border border-navy/25 text-navy hover:bg-navy/5"}`;
export function Pricing() {
  const [lvl, setLvl] = useState<"sma" | "uni">("sma");
  const [fmt, setFmt] = useState<"private" | "group">("private");
  return (
    <section id="harga" aria-labelledby="t-hrg" className="section"><div className="container-x">
      <h2 id="t-hrg" className="h2">Harga</h2>
      <p className="mt-3 max-w-2xl text-ink/75">Semua sesi berdurasi 90 menit. Harga sama untuk online dan offline di Kota Malang.</p>
      <div role="group" aria-label="Pilih jenjang" className="mt-6 flex flex-wrap gap-2">
        <button className={tab(lvl === "sma")} aria-pressed={lvl === "sma"} onClick={() => setLvl("sma")}>SMA</button>
        <button className={tab(lvl === "uni")} aria-pressed={lvl === "uni"} onClick={() => setLvl("uni")}>Mahasiswa</button>
      </div>
      {lvl === "sma" ? (
        <div className="mt-6">
          <div role="group" aria-label="Pilih format" className="mb-4 flex flex-wrap gap-2">
            <button className={tab(fmt === "private")} aria-pressed={fmt === "private"} onClick={() => setFmt("private")}>Private</button>
            <button className={tab(fmt === "group")} aria-pressed={fmt === "group"} onClick={() => setFmt("group")}>Group</button>
          </div>
          <p className="mb-3 rounded-lg bg-gold-50 p-3 text-sm text-navy">
            {fmt === "private" ? <><strong>Harga private adalah total harga paket</strong> untuk seluruh sesi (4, 8, atau 12 sesi).</> : <><strong>Harga group adalah per siswa per sesi</strong>, bukan total paket. Total paket per siswa = tarif × jumlah sesi. Online dan offline sama di Kota Malang. <strong>Kelas group minimal 2 siswa</strong> (online maksimal 5, offline maksimal 3).</>}
          </p>
          <div className="overflow-x-auto rounded-card border border-navy/10 bg-white">
            <table className="w-full min-w-[420px] text-left text-sm">
              <caption className="sr-only">Harga {fmt} jenjang SMA</caption>
              <thead className="bg-teal-50 text-navy"><tr><th scope="col" className="p-3">Program</th>{sessionsPacks.map((n) => <th key={n} scope="col" className="p-3 text-right">Paket {n} sesi<span className="block text-[11px] font-normal text-ink/70">{fmt === "private" ? "total paket" : "per siswa / sesi"}</span></th>)}</tr></thead>
              <tbody>{highSchool.map((r) => <tr key={r.name} className="border-t border-navy/10"><th scope="row" className="p-3 font-medium text-navy">{r.name}</th>{r[fmt].map((v, i) => <td key={i} className="p-3 text-right tabular-nums">{rp(v)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-6">
          <div className="mb-3 rounded-lg bg-gold-50 p-3 text-sm text-navy"><ul className="list-disc space-y-1 pl-5"><li>Dipesan <strong>per sesi (90 menit)</strong>, tanpa paket 4/8/12 sesi.</li><li>Harga group adalah <strong>per siswa</strong>.</li><li><strong>Kelas group minimal 2 siswa</strong> (online maksimal 5, offline maksimal 3).</li><li>Kategori semester bersifat panduan; kompleksitas dan spesialisasi tutor dapat memerlukan konfirmasi admin.</li><li>Harga sama untuk Matematika, Fisika, Kimia, Biologi, dan Statistika.</li></ul></div>
          <div className="overflow-x-auto rounded-card border border-navy/10 bg-white">
            <table className="w-full min-w-[460px] text-left text-sm">
              <caption className="sr-only">Harga per sesi 90 menit jenjang mahasiswa</caption>
              <thead className="bg-teal-50 text-navy"><tr><th scope="col" className="p-3">Kategori</th><th scope="col" className="p-3 text-right">Private<span className="block text-[11px] font-normal">per sesi</span></th><th scope="col" className="p-3 text-right">Group online<span className="block text-[11px] font-normal">per siswa / sesi</span></th><th scope="col" className="p-3 text-right">Group offline<span className="block text-[11px] font-normal">per siswa / sesi</span></th></tr></thead>
              <tbody>{university.map((r) => <tr key={r.cat} className="border-t border-navy/10"><th scope="row" className="p-3 font-medium text-navy">{r.cat}<span className="block text-xs font-normal text-ink/70">{r.sem}</span></th><td className="p-3 text-right tabular-nums">{rp(r.private)}</td><td className="p-3 text-right tabular-nums">{rp(r.online)}</td><td className="p-3 text-right tabular-nums">{rp(r.offline)}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}
      <h3 className="mt-12 font-display text-xl font-semibold text-navy">Biaya transport (kelas offline)</h3>
      <div className="mt-3 overflow-x-auto rounded-card border border-navy/10 bg-white"><table className="w-full text-left text-sm"><caption className="sr-only">Biaya transport kelas offline</caption><thead className="bg-teal-50 text-navy"><tr><th scope="col" className="p-3">Lokasi</th><th scope="col" className="p-3">Biaya</th></tr></thead><tbody>{transport.map(([a, b]) => <tr key={a} className="border-t border-navy/10"><th scope="row" className="p-3 font-medium text-navy">{a}</th><td className="p-3">{b}</td></tr>)}</tbody></table></div>
      <p className="mt-3 text-sm text-ink/75">Zona ditentukan admin berdasarkan alamat. Pembagian biaya transport untuk group offline dikonfirmasi admin.</p>
      <div className="mt-8"><BookingButton /></div>
    </div></section>
  );
}
