// ===== KONFIGURASI UTAMA (edit di sini) =====
export const site = {
  name: "VALENCE",
  tagline: "Where Knowledge Bonds with Potential.",
  description:
    "VALENCE: layanan pembelajaran akademik yang personal dan terjangkau untuk siswa SD Cambridge, SMA, dan mahasiswa. Private atau group, online atau offline, termasuk persiapan TKA, UTBK, dan Olimpiade Sains.",
  // Semua tombol booking membuka form booking di website (halaman /booking).
  bookingHref: "/booking",
  bookingLabel: "Booking Sesi",
  // Domain belum ditentukan. Isi lewat env NEXT_PUBLIC_SITE_URL setelah ada.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  admins: [
    { name: "Rafif", display: "081252039429", wa: "6281252039429" },
    { name: "Indira", display: "081357145845", wa: "6281357145845" },
  ],
  // Aset (ganti file di public/images/ dengan nama yang sama, tanpa mengubah kode)
  images: {
    logoHorizontal: "/images/valence-logo-horizontal.png",
    logoIcon: "/images/valence-logo-icon.png",
    founder: "/images/founder-photo.jpg",
  },
};
export const nav = [
  { href: "#program", label: "Program & Harga" },
  { href: "#mata-pelajaran", label: "Mata Pelajaran" },
  { href: "#mengapa-valence", label: "Mengapa VALENCE" },
  { href: "#founder", label: "Founder" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontak", label: "Kontak" },
];
