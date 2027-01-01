# VALENCE Website

Website informasi dan pintu masuk booking layanan belajar VALENCE (Next.js 14 + Tailwind CSS). Bukan LMS: tanpa login, dashboard, backend, database, atau payment gateway. QRIS ditangani manual oleh admin di luar website.

## Menjalankan di komputer (VS Code)
Prasyarat: Node.js 18.18+ (disarankan 20/22).
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # cek build produksi
npm start        # jalankan hasil build
```

## Mana yang diedit
| Kebutuhan | Lokasi |
|---|---|
| **URL Google Form** (satu-satunya) | `src/config/site.ts` -> `bookingFormUrl`, atau env `NEXT_PUBLIC_BOOKING_FORM_URL` di Vercel |
| Nomor admin, label tombol, menu | `src/config/site.ts` |
| Logo (ganti file, nama sama) | `public/images/valence-logo-horizontal.png`, `valence-logo-icon.png`; favicon: `src/app/icon.png` |
| Foto founder | `public/images/founder-photo.jpg` |
| Foto dokumentasi | `public/images/doc-*.jpg` dan daftar di `src/data/content.ts` (`gallery`) |
| **Palet warna** | `src/app/globals.css` (blok `:root`, format "R G B") |
| Program, nilai, alur, founder, testimoni | `src/data/content.ts` |
| Harga & transport | `src/data/pricing.ts` |
| FAQ & Ketentuan Layanan | `src/data/faq.ts` |

URL Google Form sudah terisi di `src/config/site.ts`. Jika suatu saat dikosongkan, tombol booking kembali menjadi placeholder dan banner pengembangan muncul.

## Deploy ke Vercel
1. Push proyek ke GitHub/GitLab/Bitbucket (`git init && git add . && git commit -m "VALENCE v1"`).
2. Di vercel.com: **Add New -> Project**, impor repositori. Framework terdeteksi otomatis sebagai Next.js (tanpa setting build khusus).
3. (Opsional) Tambah Environment Variables: `NEXT_PUBLIC_BOOKING_FORM_URL`, `NEXT_PUBLIC_SITE_URL` (domain final, untuk metadata Open Graph).
4. Klik **Deploy**. Domain kustom: Project -> Settings -> Domains.
Alternatif CLI: `npm i -g vercel && vercel --prod`.

## Belum final / menunggu
- URL Google Form; domain; gambar Open Graph (opsional).
- Kebijakan T&C yang belum diputuskan (pembatalan siswa, refund, dsb.) sengaja tidak ditulis; privacy policy belum ada (tidak ada tautannya).
- Foto kelas dan tangkapan layar sesi online beresolusi rendah; ganti dengan file asli bila ada.

## Booking di website (Supabase)
- Form ada di `/booking`; data tersimpan di Supabase dan diteruskan ke Google Sheets + Calendar lewat `valence-booking-webhook.gs`.
- Salin `.env.example` menjadi `.env.local` (lokal) atau isi sebagai Environment Variables di Vercel. `SUPABASE_SERVICE_ROLE_KEY` bersifat rahasia dan hanya dipakai di server.
- Persetujuan, pertanyaan tambahan, dan teks form disimpan di tabel `form_consents`, `form_questions`, `form_settings` (akan dikelola dari halaman admin).

## Halaman admin (`/admin`)
- Login memakai akun Supabase Auth yang terdaftar di tabel `admin_users`. Akses data dijaga oleh RLS di database, bukan hanya oleh tampilan.
- Menu: Booking (ubah status, tutor, catatan), Ketersediaan (jam operasional per hari, tanggal libur, jam diblokir), Program dan harga, Zona transport, Testimoni, Tutor (dengan foto), Pengaturan form (teks, persetujuan, pertanyaan tambahan).
- Perubahan konten tampil di website maksimal sekitar 1 menit (revalidasi halaman).
- Menambah admin lain: buat user di Supabase (Authentication, Users), lalu jalankan di SQL Editor:
  `insert into public.admin_users (user_id) select id from auth.users where email = 'email-admin@contoh.com';`
