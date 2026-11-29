"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, site } from "@/config/site";
import { BookingButton } from "./Booking";

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-label="VALENCE, ke atas halaman"><Image src={site.images.logoHorizontal} alt="VALENCE" width={900} height={230} priority className="h-9 w-auto" /></a>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => <a key={n.href} href={n.href} className="text-sm font-medium text-navy/80 hover:text-teal">{n.label}</a>)}
        </nav>
        <div className="hidden lg:block"><BookingButton /></div>
        <button className="btn-line lg:hidden" aria-expanded={open} aria-controls="menu-mobile" onClick={() => setOpen(!open)}>{open ? "Tutup" : "Menu"}</button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Navigasi seluler" className="border-t border-navy/10 bg-white lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {nav.map((n) => <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-navy">{n.label}</a></li>)}
            <li className="pt-2" onClick={() => setOpen(false)}><BookingButton className="btn-gold w-full" /></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
