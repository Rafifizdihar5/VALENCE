import { site } from "@/config/site";
import { BookingButton } from "./Booking";
import { subjects, subjectsSd } from "@/data/content";

/** Tagline sebagai molekul: "Knowledge" dan "Potential" terikat (bonds with). */
function TaglineMolecule() {
  return (
    <svg viewBox="0 0 420 380" role="img" aria-label={site.tagline} className="mx-auto h-auto w-full max-w-md overflow-visible">
      <ellipse cx="210" cy="190" rx="195" ry="72" transform="rotate(-20 210 190)" fill="none" stroke="rgb(22 121 125)" strokeOpacity=".28" strokeWidth="1.5" strokeDasharray="3 7" />
      <ellipse cx="210" cy="190" rx="195" ry="72" transform="rotate(35 210 190)" fill="none" stroke="rgb(91 194 168)" strokeOpacity=".35" strokeWidth="1.5" />
      <g aria-hidden>
        <text x="36" y="70" fontSize="22" fontWeight="700" fill="rgb(22 121 125)" letterSpacing="3">WHERE</text>
        <line x1="36" y1="82" x2="110" y2="82" stroke="rgb(220 163 52)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="352" cy="306" r="7" fill="rgb(220 163 52)" /><circle cx="64" cy="140" r="5" fill="rgb(91 194 168)" /><circle cx="372" cy="78" r="4" fill="rgb(22 121 125)" />
        <line x1="190" y1="207" x2="246" y2="170" stroke="rgb(220 163 52)" strokeWidth="7" strokeLinecap="round" />
        <circle cx="218" cy="189" r="9" fill="rgb(255 255 255)" stroke="rgb(220 163 52)" strokeWidth="3" />
        <text x="222" y="252" fontSize="22" fontWeight="700" fill="rgb(22 121 125)" letterSpacing="3">BONDS WITH</text>
        <line x1="222" y1="264" x2="300" y2="264" stroke="rgb(220 163 52)" strokeWidth="3" strokeLinecap="round" />
        <g className="atom"><circle cx="125" cy="250" r="78" fill="rgb(22 121 125)" /><text x="125" y="257" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff">Knowledge</text></g>
        <g className="atom" style={{ animationDelay: "-2.5s" }}><circle cx="300" cy="135" r="64" fill="rgb(91 194 168)" /><text x="300" y="141" textAnchor="middle" fontSize="19" fontWeight="800" fill="rgb(12 35 64)">Potential.</text></g>
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-teal-50 to-paper">
      <div className="container-x section relative">
        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">Belajar yang terarah, personal, dan terjangkau.</h1>
            <p className="mt-5 max-w-xl text-lg text-ink/80">Pendampingan akademik untuk siswa SD Cambridge, SMA, dan mahasiswa, mulai dari penguatan konsep hingga persiapan TKA, UTBK, dan Olimpiade Sains.</p>
            <div className="mt-6 flex flex-wrap gap-3"><BookingButton /><a href="#program" className="btn-line">Lihat Program & Harga</a></div>
          </div>
          <TaglineMolecule />
        </div>
        <div id="mata-pelajaran" className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-teal">Mata pelajaran</h2>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {subjects.map((s) => <li key={s.name} className="group flex items-center gap-3 rounded-2xl border border-navy/10 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md">
              <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-teal text-xs font-bold text-teal transition duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">{s.sym}</span>
              <span><span className="block font-display font-bold text-navy">{s.name}</span><span className="block text-xs text-ink/70">{s.note}</span></span>
            </li>)}
          </ul>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm"><span className="font-semibold text-teal">Primary Cambridge (SD):</span>
            {subjectsSd.map((s) => <span key={s.name} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-medium text-navy ring-1 ring-navy/15"><span aria-hidden className="font-display text-xs font-bold text-teal">{s.sym}</span>{s.name}</span>)}</p>
        </div>
      </div>
    </section>
  );
}
