import Image from "next/image";
import { why, formats, steps, founder, gallery } from "@/data/content";
import type { Program, Zone, Testi, Tutor } from "@/lib/types";
import { ProgramPrice, ZonePopup } from "./Price";
import { faq, terms, termsNote } from "@/data/faq";
import { site } from "@/config/site";
import { BookingButton } from "./Booking";

function Head({ id, title, lead, light }: { id: string; title: string; lead?: string; light?: boolean }) {
  return <div className="mb-6 max-w-2xl"><h2 id={id} className={`h2 ${light ? "!text-white" : ""}`}>{title}</h2><span aria-hidden className="mt-3 block h-1 w-14 rounded bg-gold" />{lead && <p className={`mt-4 ${light ? "text-white/85" : "text-ink/75"}`}>{lead}</p>}</div>;
}
/** Sorot kata kunci: tulis **kata** di data, tampil sebagai highlight. */
function Rich({ t }: { t: string }) {
  return <>{t.split("**").map((s, i) => i % 2 ? <mark key={i} className="rounded bg-gold/30 px-1 font-semibold text-navy">{s}</mark> : s)}</>;
}
const P: Record<string, React.ReactNode> = {
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></>,
  bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" />,
  steps: <path d="M3 20h5v-5h5v-5h5V5h3" />,
  sliders: <><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></>,
  coin: <><circle cx="12" cy="12" r="9" /><path d="M14.5 9.5c-.5-1-1.5-1.5-2.7-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.7 2 2.7.8 2.7 2-1 2-2.7 2c-1.2 0-2.3-.5-2.8-1.5M12 6v2M12 16v2" /></>,
  trend: <path d="M4 16l5-5 4 4 7-8M15 7h5v5" />,
  book: <path d="M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0 0 4h13" />,
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8" />,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .7 3 2.3 3 5" /></>,
};
function Ico({ n, className = "h-6 w-6" }: { n: string; className?: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{P[n]}</svg>;
}

const tones = [
  { c: "bg-mint-50 border-mint/40", b: "bg-white text-teal", h: "text-navy", p: "text-ink/80" },
  { c: "bg-navy border-navy", b: "bg-white/10 text-mint", h: "text-white", p: "text-white/80" },
  { c: "bg-white border-navy/10", b: "bg-teal-50 text-teal", h: "text-navy", p: "text-ink/80" },
  { c: "bg-white border-navy/10", b: "bg-gold-50 text-navy", h: "text-navy", p: "text-ink/80" },
  { c: "bg-gold-50 border-gold/40", b: "bg-white text-navy", h: "text-navy", p: "text-ink/80" },
  { c: "bg-teal border-teal", b: "bg-white/15 text-white", h: "text-white", p: "text-white/90" },
];
const whyIcons = ["target", "bulb", "steps", "sliders", "coin", "trend"];
export function Why() {
  return (
    <section id="mengapa-valence" aria-labelledby="t-why" className="section"><div className="container-x">
      <Head id="t-why" title="Mengapa Belajar di VALENCE?" />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {why.map(([t, d], i) => { const k = tones[i]; return (
          <li key={t} className={`group relative overflow-hidden rounded-card border p-5 pb-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none ${k.c}`}>
            <span aria-hidden className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold/20 transition-transform duration-500 group-hover:scale-[2.4] motion-reduce:transition-none" />
            <span aria-hidden className={`absolute right-5 top-4 font-display text-5xl font-extrabold opacity-20 ${k.h}`}>{String(i + 1).padStart(2, "0")}</span>
            <span className={`relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl transition duration-300 group-hover:rotate-12 group-hover:scale-110 ${k.b}`}><Ico n={whyIcons[i]} className="h-7 w-7" /></span>
            <h3 className={`relative font-display text-xl font-bold ${k.h}`}>{t}</h3>
            <p className={`relative mt-2 text-sm ${k.p}`}>{d}</p>
            <span aria-hidden className="absolute bottom-0 left-0 h-1 w-0 bg-gold transition-all duration-500 group-hover:w-full" />
          </li>); })}
      </ul>
    </div></section>
  );
}
export function Programs({ programs, zones }: { programs: Program[]; zones: Zone[] }) {
  const sd = programs.filter((p) => p.level === "sd"), sma = programs.filter((p) => p.level === "sma"), uni = programs.filter((p) => p.level === "mahasiswa");
  return (
    <section id="program" aria-labelledby="t-prog" className="section bg-white"><div className="container-x">
      <Head id="t-prog" title="Program & Harga" lead="Pilih program sesuai jenjangmu. Klik rentang harga untuk melihat rincian lengkap." />
      {sd.map((p, i) => <div key={p.name} className="mb-5 grid gap-4 rounded-[1.5rem] border border-mint/60 bg-mint-50 p-5 sm:p-7 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-8">
        <div>
          <p className="inline-block rounded-full bg-mint px-4 py-1 text-xs font-bold uppercase tracking-widest text-navy">SD Cambridge</p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-teal">{p.audience}</p>
          <h3 className="font-display text-2xl font-bold text-navy">{p.name}</h3>
          <p className="mt-1 text-sm text-ink/80">{p.description}</p>
          <ul className="mt-3 flex flex-wrap gap-2">{p.prices.map((r) => <li key={r.label} className="rounded-full bg-white px-3 py-1 text-sm font-medium text-navy ring-1 ring-navy/15">{r.label}</li>)}</ul>
        </div>
        <div><ProgramPrice id={`harga-sd-${i}`} program={p} /></div>
      </div>)}
      <div className="grid overflow-hidden rounded-[1.5rem] border border-navy/10 shadow-sm lg:grid-cols-2">
        <div className="bg-teal-50 p-5 sm:p-7">
          <p className="inline-block rounded-full bg-teal px-4 py-1 text-xs font-bold uppercase tracking-widest text-white">SMA</p>
          <ul className="mt-3 space-y-2">
            {sma.map((p, i) => <li key={p.name} className="rounded-2xl border border-transparent p-3 transition duration-300 hover:border-teal/30 hover:bg-white/70">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">{p.audience}</p>
              <h3 className="font-display text-lg font-bold text-navy">{p.name}</h3>
              <p className="mt-1 text-sm text-ink/80">{p.description}</p>
              <ProgramPrice id={`harga-sma-${i}`} program={p} />
            </li>)}
          </ul>
        </div>
        <div className="relative flex flex-col bg-navy p-5 text-white sm:p-7">
          <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 text-mint/15" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="100" cy="100" rx="90" ry="34" transform="rotate(-30 100 100)" /><ellipse cx="100" cy="100" rx="90" ry="34" transform="rotate(30 100 100)" /><circle cx="100" cy="100" r="9" fill="rgb(220 163 52)" stroke="none" /></svg>
          <p className="relative inline-block self-start rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-widest text-navy">Mahasiswa</p>
          {uni.map((p, i) => <div key={p.name} className="relative mt-3 rounded-2xl bg-white/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-mint">{p.audience}</p>
            <h3 className="font-display text-xl font-bold">{p.name}</h3>
            <p className="mt-2 text-sm text-white/85">{p.description}</p>
            <ul className="mt-3 flex flex-wrap gap-2">{["Basic · Sem 1–2", "Intermediate · Sem 3–4", "Advanced · Sem 5–6"].map((x) => <li key={x} className="rounded-full bg-white/15 px-3 py-1 text-xs">{x}</li>)}</ul>
            <ProgramPrice id={`harga-uni-${i}`} program={p} dark />
          </div>)}
          <div className="relative mt-3 rounded-2xl bg-white/10 p-4">
            <h3 className="font-display font-bold">Biaya transport kelas offline</h3>
            <dl className="mt-2 divide-y divide-white/15 text-sm">{zones.map((t, i) => <div key={t.label} className="flex items-center justify-between gap-3 py-1.5"><dt className="text-white/85">{t.label}</dt><dd className="text-right font-medium">{t.cost}{t.areas.length > 0 && <button type="button" {...({ popovertarget: `zona-${i}` } as object)} className="ml-2 rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold text-navy transition hover:bg-gold/85">Lihat wilayah</button>}</dd></div>)}</dl>
            {zones.map((t, i) => t.areas.length > 0 ? <ZonePopup key={t.label} id={`zona-${i}`} row={t} /> : null)}
            <p className="mt-2 text-xs text-white/70">Zona ditentukan admin berdasarkan alamat. Pembagian biaya transport group offline dikonfirmasi admin.</p>
          </div>
        </div>
      </div>
    </div></section>
  );
}

export function Formats() {
  return (
    <section id="format-belajar" aria-labelledby="t-fmt" className="section bg-teal-50"><div className="container-x">
      <Head id="t-fmt" title="Format Belajar" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {formats.map(([a, b], i) => <li key={a} className={`rounded-card border-t-4 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:last:col-span-2 lg:last:col-span-1 ${["border-teal", "border-mint", "border-gold", "border-navy", "border-teal"][i]}`}>
          <h3 className="font-display font-bold text-navy">{a}</h3><p className="mt-1 text-sm text-ink/80">{b}</p></li>)}
      </ul>
    </div></section>
  );
}

export function HowToBook() {
  return (
    <section id="cara-booking" aria-labelledby="t-how" className="section bg-navy text-white"><div className="container-x">
      <div className="flex flex-wrap items-end justify-between gap-4"><Head id="t-how" title="Cara Booking" light /><div className="mb-6"><BookingButton /></div></div>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => <li key={i} className="group rounded-xl bg-white/10 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/15">
          <span aria-hidden className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy transition group-hover:scale-110">{i + 1}</span>
          <p className="text-sm text-white/90">{s}</p></li>)}
      </ol>
      <p className="mt-4 rounded-xl bg-white/10 p-3 text-sm">Disarankan booking <strong>H-2</strong>. Permintaan H-1 boleh diajukan, tetapi ketersediaan tutor tidak dijamin dan diperlukan respons cepat.</p>
    </div></section>
  );
}

export function Founder() {
  return (
    <section id="founder" aria-labelledby="t-fnd" className="section"><div className="container-x grid items-start gap-10 lg:grid-cols-[320px_1fr]">
      <div className="mx-auto w-full max-w-xs overflow-hidden rounded-card bg-white shadow-md ring-1 ring-navy/10">
        <Image src={site.images.founder} alt={`Foto ${founder.name}, ${founder.role} VALENCE`} width={900} height={1342} className="h-auto w-full" />
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal">Founder</p>
        <h2 id="t-fnd" className="h2 mt-1">{founder.name}</h2>
        <p className="mt-1 font-medium text-ink/80">{founder.role} · {founder.identity} · IPK {founder.gpa}</p>
        <p className="mt-5 border-l-4 border-gold pl-4 text-lg font-medium text-navy">{founder.vision}</p>
        <ul className="mt-6 space-y-3">{founder.facts.map(([a, ic, b]) => <li key={a} className="group flex gap-4 rounded-card border border-navy/10 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-md">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal transition group-hover:rotate-6 group-hover:bg-teal group-hover:text-white"><Ico n={ic} /></span>
          <div><h3 className="font-display font-bold text-navy">{a}</h3><p className="mt-1 text-sm leading-relaxed text-ink/80"><Rich t={b} /></p></div></li>)}</ul>
        <h3 className="mt-6 font-display font-bold text-navy">Pencapaian terpilih</h3>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">{founder.achievements.map((a) => <li key={a} className="rounded-lg border border-teal/20 bg-teal-50 px-3 py-2 text-sm text-navy transition hover:-translate-y-0.5 hover:bg-mint-50">{a}</li>)}</ul>
      </div>
    </div></section>
  );
}
const qTone = [
  { c: "bg-white border-navy/10", q: "text-teal/25", t: "text-ink/85", n: "text-navy", r: "text-ink/70" },
  { c: "bg-navy border-navy", q: "text-mint/30", t: "text-white/90", n: "text-white", r: "text-mint" },
  { c: "bg-mint-50 border-mint/40", q: "text-teal/25", t: "text-ink/85", n: "text-navy", r: "text-ink/70" },
  { c: "bg-gold-50 border-gold/40", q: "text-gold/50", t: "text-ink/85", n: "text-navy", r: "text-ink/70" },
];
const rot = ["-rotate-3", "rotate-2", "-rotate-1"];
export function Tutors({ tutors }: { tutors: Tutor[] }) {
  if (!tutors.length) return null;
  return (
    <section id="tutor" aria-labelledby="t-tutor" className="section pt-0"><div className="container-x">
      <Head id="t-tutor" title="Tim Tutor" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tutors.map((t) => <li key={t.id} className="group flex gap-3 rounded-card border border-navy/10 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
          {t.photo_url ? <img src={t.photo_url} alt={`Foto ${t.name}`} width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-mint/50" />
            : <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-50 font-display text-xl font-bold text-teal">{t.name[0]}</span>}
          <div className="min-w-0">
            <h3 className="font-display font-bold text-navy">{t.name}</h3>
            <p className="text-xs font-medium text-teal">{t.headline}</p>
            {t.bio && <p className="mt-1 text-sm text-ink/80">{t.bio}</p>}
            {t.subjects.length > 0 && <ul className="mt-2 flex flex-wrap gap-1">{t.subjects.map((s) => <li key={s} className="rounded-full bg-mint-50 px-2 py-0.5 text-[11px] font-medium text-teal">{s}</li>)}</ul>}
          </div>
        </li>)}
      </ul>
    </div></section>
  );
}

export function Testimonials({ items }: { items: Testi[] }) {
  return (
    <section id="testimoni" aria-labelledby="t-tes" className="section bg-white"><div className="container-x">
      <Head id="t-tes" title="Cerita Belajar" lead="Kesan dari siswa dan mahasiswa yang pernah belajar bersama VALENCE." />
      <ul className="md:columns-2 md:gap-5 [&>li]:mb-5 [&>li]:break-inside-avoid">
        {items.map((t, i) => { const k = qTone[i % 4]; return (
          <li key={t.name} className={`group relative overflow-hidden rounded-card border p-6 pt-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:rotate-[-0.6deg] hover:shadow-xl ${k.c}`}>
            <span aria-hidden className={`absolute right-4 top-0 font-display text-8xl font-extrabold leading-none ${k.q}`}>”</span>
            <blockquote className={`relative text-sm leading-relaxed ${k.t}`}>“{t.text}”</blockquote>
            <div className="mt-5 flex items-center gap-3"><span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display font-bold text-navy transition group-hover:scale-110">{t.name[0]}</span>
              <div><p className={`font-display font-bold ${k.n}`}>{t.name}</p><p className={`text-xs ${k.r}`}>{t.role}</p></div></div>
          </li>); })}
      </ul>
      <h3 className="mb-6 mt-12 font-display text-xl font-bold text-navy">Dokumentasi</h3>
      <ul className="flex flex-wrap items-end gap-6">
        {gallery.map((g, i) => <li key={g.src}><figure className={`${rot[i % 3]} rounded-sm bg-white p-2 pb-3 shadow-lg ring-1 ring-navy/10 transition duration-300 hover:z-10 hover:rotate-0 hover:scale-105`}><Image src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" className="h-44 w-auto object-cover sm:h-52" /><figcaption className="mt-2 text-center text-xs font-medium text-ink/70">{g.cap}</figcaption></figure></li>)}
      </ul>
    </div></section>
  );
}
export function TermsFaq() {
  return (
    <section id="ketentuan" aria-labelledby="t-tnc" className="section bg-white"><div className="container-x grid gap-8 lg:grid-cols-2">
      <div>
        <Head id="t-tnc" title="Ketentuan Layanan" lead="Baca sebelum mengajukan booking." />
        <div className="space-y-2">{terms.map(([a, b]) => <details key={a} className="card group !p-0"><summary className="cursor-pointer list-none px-5 py-3 text-sm font-semibold text-navy marker:content-none">{a}<span className="float-right text-teal group-open:rotate-45" aria-hidden>+</span></summary><p className="px-5 pb-4 text-sm text-ink/80">{b}</p></details>)}</div>
        <p className="mt-3 text-xs text-ink/75">{termsNote}</p>
      </div>
      <div id="faq">
        <Head id="t-faq" title="FAQ" lead="Pertanyaan yang paling sering diajukan." />
        <div className="space-y-2">{faq.map(([a, b]) => <details key={a} className="card group !p-0"><summary className="cursor-pointer list-none px-5 py-3 text-sm font-semibold text-navy marker:content-none">{a}<span className="float-right text-teal group-open:rotate-45" aria-hidden>+</span></summary><p className="px-5 pb-4 text-sm text-ink/80">{b}</p></details>)}</div>
      </div>
    </div></section>
  );
}

export function Contact() {
  return (
    <section id="kontak" aria-labelledby="t-ktk" className="section"><div className="container-x">
      <div className="rounded-card bg-navy p-8 text-white sm:p-12">
        <h2 id="t-ktk" className="font-display text-3xl font-extrabold">Siap mulai belajar?</h2>
        <p className="mt-3 max-w-xl text-white/85">Ajukan booking lewat Google Form, atau hubungi admin kami untuk bertanya terlebih dahulu.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {site.admins.map((a) => <li key={a.name} className="rounded-xl bg-white/10 p-4 transition hover:bg-white/15"><p className="text-sm text-mint">Admin {a.name}</p><a href={`https://wa.me/${a.wa}`} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold underline-offset-4 hover:underline">{a.display}<span className="sr-only"> (WhatsApp, tab baru)</span></a></li>)}
        </ul>
        <div className="mt-6"><BookingButton /></div>
      </div>
    </div></section>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-mint-50"><div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:justify-between">
      <div><Image src={site.images.logoHorizontal} alt="VALENCE" width={900} height={230} className="h-9 w-auto" /><p className="mt-3 max-w-xs text-sm text-ink/75">{site.tagline}</p></div>
      <nav aria-label="Footer"><ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm"><li><a href="#program">Program</a></li><li><a href="#program">Harga</a></li><li><a href="#ketentuan">Ketentuan Layanan</a></li><li><a href="#faq">FAQ</a></li><li><a href="#kontak">Kontak</a></li></ul></nav>
      <p className="text-xs text-ink/70 sm:self-end">© {new Date().getFullYear()} VALENCE. Seluruh hak cipta dilindungi.</p>
    </div></footer>
  );
}
