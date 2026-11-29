import { site } from "@/config/site";

/** Tombol booking: semua CTA memakai site.bookingFormUrl. Jika kosong -> placeholder, bukan tautan palsu. */
export function BookingButton({ className = "btn-gold", label = site.bookingLabel }: { className?: string; label?: string }) {
  if (!site.bookingFormUrl)
    return (
      <span role="link" aria-disabled="true" title="URL Google Form belum diisi (src/config/site.ts)" className={`${className} cursor-not-allowed opacity-80`}>
        {label} <span className="ml-2 rounded bg-navy/15 px-1.5 text-[10px] uppercase">placeholder</span>
      </span>
    );
  return <a href={site.bookingFormUrl} target="_blank" rel="noopener noreferrer" className={className}>{label}<span className="sr-only"> (membuka Google Form di tab baru)</span></a>;
}
export function DevBanner() {
  if (site.bookingFormUrl) return null;
  return <div className="bg-gold-50 px-4 py-2 text-center text-xs text-navy">Mode pengembangan: URL Google Form belum diisi. Edit <code>bookingFormUrl</code> di <code>src/config/site.ts</code>. Banner ini hilang otomatis setelah URL diisi.</div>;
}
