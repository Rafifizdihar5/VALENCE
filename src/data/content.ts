// Konten utama (program, mata pelajaran, nilai, alur, founder, testimoni). Edit teks di sini.
export const why = [
  ["Pembelajaran Personal", "Materi dan metode belajar disesuaikan dengan tingkat pemahaman, kebutuhan, dan target akademik setiap siswa."],
  ["Pembelajaran Berbasis Konsep", "Mengutamakan pemahaman konsep dan logika di balik materi, bukan sekadar menghafal rumus atau jawaban."],
  ["Pendampingan Lintas Jenjang", "Pendampingan akademik dari jenjang sekolah hingga perguruan tinggi, termasuk persiapan TKA, UTBK, dan Olimpiade Sains."],
  ["Pengalaman Belajar Fleksibel", "Pilihan private atau group, serta online atau offline sesuai program dan ketersediaan tutor."],
  ["Pendidikan Berkualitas yang Terjangkau", "Pilihan program dan paket dengan harga yang dirancang tetap terjangkau."],
  ["Belajar yang Membangun Kepercayaan Diri", "Mendukung kemandirian belajar, keberanian bertanya, dan kepercayaan diri dalam menghadapi tantangan akademik."],
] as const;

export const programs = [
  { level: "sd", name: "Primary Cambridge", audience: "SD International Curriculum", text: "Pendampingan belajar untuk siswa SD kurikulum internasional Cambridge: penguatan konsep English, Mathematics, dan Science, latihan soal, serta evaluasi pemahaman sesuai level Primary. Materi disesuaikan dengan kebutuhan dan capaian belajar anak." },
  { level: "sma", name: "Regular Subject Tutoring", audience: "SMA kelas 10, 11, 12", text: "Pendampingan materi sekolah, penguatan konsep, latihan soal, dan evaluasi pemahaman sesuai kurikulum serta kebutuhan siswa. Tujuannya membantu siswa memahami materi dan lebih siap menghadapi pembelajaran serta ujian sekolah." },
  { level: "sma", name: "TKA Preparation", audience: "Persiapan Tes Kemampuan Akademik", text: "Penguatan materi yang relevan, latihan soal, pembahasan strategi, dan evaluasi area yang perlu ditingkatkan. Fokus pada pemahaman, analisis, dan kesiapan asesmen." },
  { level: "sma", name: "UTBK Preparation", audience: "Persiapan UTBK", text: "Penguatan konsep, latihan penalaran dan soal, pembahasan kesalahan, strategi pengerjaan, serta latihan pengelolaan waktu." },
  { level: "sma", name: "Science Olympiad Preparation", audience: "Pembinaan Olimpiade Sains", text: "Pendalaman konsep di luar pembelajaran reguler, analisis masalah, penalaran ilmiah, dan latihan soal kompetisi. Materi mengikuti bidang Olimpiade yang dipilih dan ketersediaan tutor." },
  { level: "uni", name: "University Subject Tutoring", audience: "Mahasiswa", text: "Pendampingan untuk memahami materi perkuliahan, konsep kompleks, tugas/latihan akademik, dan persiapan ujian. Materi disesuaikan dengan mata kuliah, silabus, referensi, dan kebutuhan mahasiswa." },
];

export const subjects = [
  { name: "Matematika", sym: "π", note: "SMA & Mahasiswa" },
  { name: "Fisika", sym: "λ", note: "SMA & Mahasiswa" },
  { name: "Kimia", sym: "H₂O", note: "SMA & Mahasiswa" },
  { name: "Biologi", sym: "DNA", note: "SMA & Mahasiswa" },
  { name: "Statistika", sym: "σ", note: "Khusus mahasiswa" },
];

export const formats = [
  ["Private", "Satu siswa dengan satu tutor; pendampingan lebih fokus dan disesuaikan dengan kebutuhan belajar individu."],
  ["Group", "Siswa mendaftar bersama teman. VALENCE tidak membentuk kelompok dengan mencocokkan siswa secara individual."],
  ["Durasi", "90 menit per sesi."],
  ["Kapasitas group", "Online: minimal 2, maksimal 5 siswa. Offline: minimal 2, maksimal 3 siswa."],
  ["Online atau offline", "Dipilih sesuai program dan ketersediaan tutor. Offline di Kota Malang tanpa biaya transport tambahan."],
] as const;

export const steps = [
  "Klik Booking Sesi dan isi Google Form. Ini adalah permintaan booking, bukan konfirmasi instan.",
  "Admin memeriksa ketersediaan tutor, lalu mengusulkan tutor dan jadwal kepada kamu.",
  "Setujui tutor dan jadwal, lalu bayar melalui QRIS.",
  "Admin memverifikasi pembayaran. Setelah itu booking resmi dikonfirmasi.",
];

export const founder = {
  name: "Rafif Izdihar Dinta",
  role: "Founder & Academic Lead",
  identity: "Mahasiswa Kimia, Universitas Brawijaya",
  gpa: "3,98",
  vision: "Menghadirkan pendidikan berkualitas dan terjangkau yang membantu siswa dan mahasiswa memahami konsep secara mendalam, menghubungkan ilmu pengetahuan dengan kehidupan nyata, serta mengembangkan potensi akademik melalui pembelajaran yang terarah dan personal.",
  facts: [
    ["Pengalaman mengajar", "book", "Lebih dari **1 tahun 8 bulan** mengajar jenjang SMP, SMA, hingga mahasiswa: Kimia, Matematika, dan Bahasa Inggris, dari Kurikulum Nasional hingga Kurikulum Cambridge."],
    ["Keahlian Kimia", "flask", "**Kimia Analitik, Anorganik, dan Organik**. Pengalaman mentoring mencakup Kimia Analitik, Kimia Fisik, dan Kimia Anorganik."],
    ["Pendampingan", "users", "Mentor Olimpiade Kimia di MAN 2 Kota Malang; mendampingi lebih dari **15 siswa** dan membantu menghasilkan lebih dari **5 capaian prestasi tingkat nasional**."],
  ],
  achievements: ["Beasiswa Unggulan 2025", "Juara 1 ON-MIPA Kimia tingkat universitas 2026", "Google Student Ambassador 2026", "Pendanaan Program Wirausaha Mahasiswa (PMW) Universitas Brawijaya 2026"],
};

export const testimonials = [
  { name: "Nela", role: "Mahasiswa", text: "Belajar sama VALENCE tuh menyenangkan banget! Suasananya santai dan nggak bikin tegang, tapi tetap serius dan materi yang aku bingungin bisa dijelasin sampai paham. Waktu belajarnya juga fleksibel, jadi sangat membantu di tengah jadwal kuliah yang kadang padat. Selain belajar materi, aku juga banyak dapat insight baru tentang organisasi, lomba, dan hal-hal lainnya. Pokoknya, belajar jadi lebih seru dan nggak terasa membosankan. So fun to learn with VALENCE!" },
  { name: "Erina", role: "Mahasiswa", text: "Selama belajar sama VALENCE, penjelasan materinya mudah dipahami dan aku jadi lebih ngerti materi yang sebelumnya masih membingungkan. Aku juga jadi lebih bisa mengikuti penjelasan dosen di kelas. Belajarnya nggak cuma mendengarkan penjelasan, tetapi juga diskusi dan mengerjakan latihan soal bareng. Menurutku, cara belajar seperti ini bikin materi lebih mudah dipahami dan diingat." },
  { name: "Taraka", role: "Siswa SMA, Persiapan Olimpiade", text: "Belajar sama VALENCE sangat membantu Taraka dalam memahami materi, terutama kalau ada konsep baru yang masih perlu dipahami lebih dalam. Kalau Taraka belum bisa mengerjakan soal, VALENCE biasanya memberikan clue supaya Taraka bisa menemukan langkah selanjutnya sendiri. Jadi, nggak langsung diberi jawaban, tetapi dibantu sampai tahu cara menyelesaikannya. Menurut Taraka, cara seperti ini bikin lebih mudah memahami alur pengerjaan dan mengingatnya. Overall, Taraka merasa sangat terbantu dan bisa memahami materi yang diajarkan dengan baik." },
  { name: "Ali", role: "Siswa SMA Internasional", text: "Of course! VALENCE has been a very patient and supportive Chemistry tutor. The explanations are clear and easy to follow, which has helped me understand Chemistry better. I really appreciate how the tutor takes the time to explain difficult concepts and makes learning Chemistry feel less challenging." },
];

export const gallery = [
  { src: "/images/doc-kelas.jpg", w: 308, h: 410, alt: "Dokumentasi kelas: tutor VALENCE bersama sekelompok siswa di depan papan tulis proyektor", cap: "Dokumentasi kelas" },
  { src: "/images/doc-sesi-online.jpg", w: 338, h: 210, alt: "Tangkapan layar sesi belajar online melalui Google Meet dengan materi di layar", cap: "Sesi belajar online" },
  { src: "/images/doc-tatap-muka.jpg", w: 1200, h: 900, alt: "Tutor VALENCE dan Erina berfoto bersama di area kampus saat sesi belajar", cap: "Sesi belajar tatap muka" },
];

export const subjectsSd = [
  { name: "English", sym: "Aa" },
  { name: "Mathematics", sym: "x²" },
  { name: "Science", sym: "Sc" },
];
