// Database harga resmi. Jangan ubah nilai tanpa persetujuan pemilik.
export const rp = (n: number) => "Rp" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const sessionsPacks = [4, 8, 12] as const;
// private = TOTAL paket (4/8/12 sesi); group = per siswa per sesi (paket 4/8/12 sesi)
export const highSchool = [
  { name: "Regular Subject Tutoring, Kelas 10", private: [320000, 610000, 910000], group: [70000, 60000, 50000] },
  { name: "Regular Subject Tutoring, Kelas 11", private: [350000, 670000, 920000], group: [75000, 70000, 60000] },
  { name: "Regular Subject Tutoring, Kelas 12", private: [375000, 700000, 980000], group: [85000, 80000, 70000] },
  { name: "TKA Preparation", private: [385000, 730000, 1115000], group: [87000, 80000, 75000] },
  { name: "UTBK Preparation", private: [400000, 760000, 1150000], group: [90000, 85000, 75000] },
  { name: "Science Olympiad Preparation", private: [450000, 900000, 1200000], group: [90000, 85000, 80000] },
];
// Mahasiswa: per sesi 90 menit (tanpa paket). Group = per siswa.
export const university = [
  { cat: "Basic", sem: "Semester 1–2", private: 100000, online: 85000, offline: 85000 },
  { cat: "Intermediate", sem: "Semester 3–4", private: 110000, online: 90000, offline: 90000 },
  { cat: "Advanced", sem: "Semester 5–6", private: 125000, online: 100000, offline: 100000 },
];
export type TransportRow = { label: string; cost: string; areas?: string[] };
export const transport: TransportRow[] = [
  { label: "Di dalam Kota Malang", cost: "Tanpa biaya transport tambahan" },
  { label: "Zona 1 di luar Kota Malang", cost: "Rp10.000 per kedatangan tutor", areas: ["Dau", "Karangploso", "Pakis", "Pakisaji", "Wagir", "Tajinan"] },
  { label: "Zona 2 di luar Kota Malang", cost: "Rp16.000 per kedatangan tutor", areas: ["Kota Batu (terutama pusat Kota Batu dan area yang masih terjangkau dari UB)", "Singosari", "Lawang"] },
  { label: "Di luar zona yang ditentukan", cost: "Disepakati secara individual dengan admin" },
];

// Primary Cambridge (SD). Private = total paket; group = per siswa per sesi (diskon 10% dari harga per sesi private).
export const cambridge = [
  { name: "Primary 1–3", private: [320000, 600000, 816000], group: [72000, 67500, 61200] },
  { name: "Primary 4–5", private: [360000, 680000, 900000], group: [81000, 76500, 67500] },
  { name: "Primary 6", private: [440000, 800000, 1080000], group: [99000, 90000, 81000] },
];
