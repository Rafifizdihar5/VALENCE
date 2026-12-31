import { site } from "@/config/site";

/** Tombol booking: semua CTA mengarah ke halaman form booking di website. */
export function BookingButton({ className = "btn-gold", label = site.bookingLabel }: { className?: string; label?: string }) {
  return <a href={site.bookingHref} className={className}>{label}</a>;
}
