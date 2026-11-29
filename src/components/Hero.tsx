import { site } from "@/config/site";
import { BookingButton } from "./Booking";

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
  const stats = [["90 menit", "per sesi"], ["Private & Group", "pilih sesuai kebutuhan"], ["Online & Offline", "sesuai program & tutor"], ["SMA & Mahasiswa", "satu layanan"]];
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-teal-50 to-paper">
      <div className="container-x section relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-6xl">Belajar yang terarah, personal, dan terjangkau.</h1>
            <p className="mt-6 max-w-xl text-lg text-ink/80">Pendampingan akademik untuk siswa SMA dan mahasiswa, mulai dari penguatan konsep hingga persiapan TKA, UTBK, dan Olimpiade Sains.</p>
            <div className="mt-8 flex flex-wrap gap-3"><BookingButton /><a href="#program" className="btn-line">Lihat Program</a></div>
          </div>
          <TaglineMolecule />
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(([a, b]) => <div key={a} className="card !p-4 transition hover:-translate-y-1 hover:shadow-md"><dt className="font-display text-lg font-bold text-navy">{a}</dt><dd className="text-sm text-ink/70">{b}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
