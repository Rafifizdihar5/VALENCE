import Image from "next/image";
import { why, programs, subjects, formats, steps, founder, testimonials, gallery } from "@/data/content";
import { faq, terms, termsNote } from "@/data/faq";
import { site } from "@/config/site";
import { BookingButton } from "./Booking";

function Head({ id, title, lead, light }: { id: string; title: string; lead?: string; light?: boolean }) {
  return <div className="mb-10 max-w-2xl"><h2 id={id} className={`h2 ${light ? "!text-white" : ""}`}>{title}</h2><span aria-hidden className="mt-3 block h-1 w-14 rounded bg-gold" />{lead && <p className={`mt-4 ${light ? "text-white/85" : "text-ink/75"}`}>{lead}</p>}</div>;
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
          <li key={t} className={`group relative overflow-hidden rounded-card border p-6 pb-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none ${k.c}`}>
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
export function Programs() {
  const sma = programs.filter((p) => p.level === "sma"), uni = programs.filter((p) => p.level === "uni");
  return (
    <section id="program" aria-labelledby="t-prog" className="section bg-white"><div className="container-x">
      <Head id="t-prog" title="Program" lead="Pilih program sesuai jenjang dan kebutuhan akademikmu. Materi menyesuaikan kurikulum, silabus, dan ketersediaan tutor." />
      <div className="grid overflow-hidden rounded-[1.75rem] border border-navy/10 shadow-sm lg:grid-cols-2">
        <div className="bg-teal-50 p-6 sm:p-10">
          <p className="inline-block rounded-full bg-teal px-4 py-1 text-xs font-bold uppercase tracking-widest text-white">SMA</p>
          <h3 className="mt-3 font-display text-2xl font-bold text-navy">Program SMA</h3>
          <ul className="mt-6 space-y-3">
            {sma.map((p) => <li key={p.name} className="group rounded-2xl border border-transparent p-4 transition duration-300 hover:translate-x-1 hover:border-teal/30 hover:bg-white hover:shadow-md">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">{p.audience}</p>
              <h4 className="font-display text-lg font-bold text-navy">{p.name}</h4>
              <p className="mt-1 text-sm text-ink/80">{p.text}</p>
              <a href="#harga" className="mt-2 inline-block text-sm font-semibold text-teal underline-offset-4 hover:underline">Lihat harga<span className="sr-only"> {p.name}</span></a>
            </li>)}
          </ul>
        </div>
        <div className="relative flex flex-col bg-navy p-6 text-white sm:p-10">
          <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 text-mint/15" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="100" cy="100" rx="90" ry="34" transform="rotate(-30 100 100)" /><ellipse cx="100" cy="100" rx="90" ry="34" transform="rotate(30 100 100)" /><circle cx="100" cy="100" r="9" fill="rgb(220 163 52)" stroke="none" /></svg>
          <p className="inline-block self-start rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-widest text-navy">Mahasiswa</p>
          <h3 className="mt-3 font-display text-2xl font-bold">Program Mahasiswa</h3>
          {uni.map((p) => <div key={p.name} className="relative mt-6 rounded-2xl bg-white/10 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/15">
            <p className="text-xs font-semibold uppercase tracking-wide text-mint">{p.audience}</p>
            <h4 className="font-display text-xl font-bold">{p.name}</h4>
            <p className="mt-2 text-sm text-white/85">{p.text}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-white/70">Panduan kategori</p>
            <ul className="mt-2 flex flex-wrap gap-2">{["Basic · Semester 1–2", "Intermediate · Semester 3–4", "Advanced · Semester 5–6"].map((x) => <li key={x} className="rounded-full bg-white/15 px-3 py-1 text-xs">{x}</li>)}</ul>
            <a href="#harga" className="mt-4 inline-block text-sm font-semibold text-gold underline-offset-4 hover:underline">Lihat harga<span className="sr-only"> {p.name}</span></a>
          </div>)}
        </div>
      </div>
    </div></section>
  );
}
const sym: Record<string, string> = { Matematika: "π", Fisika: "λ", Kimia: "H₂O", Biologi: "DNA", Statistika: "σ" };
export function Subjects() {
  return (
    <section id="mata-pelajaran" aria-labelledby="t-sub" className="section"><div className="container-x">
      <Head id="t-sub" title="Mata Pelajaran" lead="Ikuti garisnya: setiap titik adalah mata pelajaran yang bisa kamu pilih." />
      <div className="grid gap-8 sm:grid-cols-2">
        {subjects.map((s) => (
          <div key={s.level}>
            <h3 className="inline-block rounded-full bg-navy px-5 py-1.5 font-display text-sm font-bold text-white">{s.level}</h3>
            <ol className="relative mt-4 space-y-5 py-6">
              <span aria-hidden className="absolute bottom-0 left-6 top-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-teal via-mint to-gold" />
              <span aria-hidden className="absolute left-6 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-teal" />
              <span aria-hidden className="absolute bottom-0 left-6 h-3 w-3 -translate-x-1/2 rounded-full bg-gold" />
              {s.list.map((x) => (
                <li key={x} className="group relative flex items-center gap-4">
                  <span aria-hidden className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-teal bg-white text-xs font-bold text-teal transition duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">{sym[x]}</span>
                  <span className="rounded-xl bg-white px-4 py-2 font-semibold text-navy shadow-sm ring-1 ring-navy/10 transition duration-300 group-hover:translate-x-2 group-hover:ring-gold">{x}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div></section>
  );
}
export function Formats() {
  return (
    <section id="format-belajar" aria-labelledby="t-fmt" className="section bg-teal-50"><div className="container-x">
      <Head id="t-fmt" title="Format Belajar" />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {formats.map(([a, b], i) => <li key={a} className={`rounded-card border-l-4 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${["border-teal", "border-mint", "border-gold", "border-navy", "border-teal"][i]}`}>
          <h3 className="font-display text-lg font-bold text-navy">{a}</h3><p className="mt-2 text-sm text-ink/80">{b}</p></li>)}
      </ul>
    </div></section>
  );
}
export function HowToBook() {
  return (
    <section id="cara-booking" aria-labelledby="t-how" className="section bg-navy text-white"><div className="container-x grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
      <div>
        <Head id="t-how" title="Cara Booking" light />
        <p className="rounded-xl bg-white/10 p-4 text-sm">Disarankan booking <strong>H-2</strong>. Permintaan H-1 boleh diajukan, tetapi ketersediaan tutor tidak dijamin dan diperlukan respons cepat.</p>
        <div className="mt-6"><BookingButton /></div>
      </div>
      <ol className="relative space-y-4">
        <span aria-hidden className="absolute bottom-4 left-4 top-4 w-0.5 -translate-x-1/2 bg-white/20" />
        {steps.map((s, i) => <li key={i} className="group relative flex items-start gap-4">
          <span aria-hidden className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy transition duration-300 group-hover:scale-125">{i + 1}</span>
          <span className="rounded-xl bg-white/5 px-4 py-2 text-white/90 transition duration-300 group-hover:translate-x-1 group-hover:bg-white/10">{s}</span></li>)}
      </ol>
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
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">{founder.achievements.map((a) => <li key={a} className="rounded-lg bg-gold-50 px-3 py-2 text-sm text-navy transition hover:-translate-y-0.5 hover:bg-gold/30">{a}</li>)}</ul>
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
export function Testimonials() {
  return (
    <section id="testimoni" aria-labelledby="t-tes" className="section bg-white"><div className="container-x">
      <Head id="t-tes" title="Cerita Belajar" lead="Kesan dari siswa dan mahasiswa yang pernah belajar bersama VALENCE." />
      <ul className="md:columns-2 md:gap-5 [&>li]:mb-5 [&>li]:break-inside-avoid">
        {testimonials.map((t, i) => { const k = qTone[i % 4]; return (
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
export function Terms() {
  return (
    <section id="ketentuan" aria-labelledby="t-tnc" className="section"><div className="container-x max-w-3xl">
      <Head id="t-tnc" title="Ketentuan Layanan" lead="Ringkasan ketentuan yang berlaku. Baca sebelum mengajukan booking." />
      <div className="space-y-3">{terms.map(([a, b]) => <details key={a} className="card group !p-0"><summary className="cursor-pointer list-none px-6 py-4 font-semibold text-navy marker:content-none">{a}<span className="float-right text-teal group-open:rotate-45" aria-hidden>+</span></summary><p className="px-6 pb-5 text-sm text-ink/80">{b}</p></details>)}</div>
      <p className="mt-4 text-sm text-ink/75">{termsNote}</p>
    </div></section>
  );
}
export function Faq() {
  return (
    <section id="faq" aria-labelledby="t-faq" className="section bg-white"><div className="container-x max-w-3xl">
      <Head id="t-faq" title="Pertanyaan yang Sering Diajukan" />
      <div className="space-y-3">{faq.map(([q, a]) => <details key={q} className="card group !p-0"><summary className="cursor-pointer list-none px-6 py-4 font-semibold text-navy marker:content-none">{q}<span className="float-right text-teal group-open:rotate-45" aria-hidden>+</span></summary><p className="px-6 pb-5 text-sm text-ink/80">{a}</p></details>)}</div>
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
      <nav aria-label="Footer"><ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm"><li><a href="#program">Program</a></li><li><a href="#harga">Harga</a></li><li><a href="#ketentuan">Ketentuan Layanan</a></li><li><a href="#faq">FAQ</a></li><li><a href="#kontak">Kontak</a></li></ul></nav>
      <p className="text-xs text-ink/70 sm:self-end">© {new Date().getFullYear()} VALENCE. Seluruh hak cipta dilindungi.</p>
    </div></footer>
  );
}
