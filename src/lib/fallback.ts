import { programs as P, testimonials as T } from "@/data/content";
import { highSchool, university, transport, cambridge } from "@/data/pricing";
import type { SiteData, FormConfig } from "./types";
import { defaultAvailability } from "./availability";

/** Data cadangan (dipakai bila Supabase belum dikonfigurasi, misalnya saat pratinjau). */
export const fallbackData: SiteData = {
  live: false,
  programs: P.map((p, i) => p.level === "sd"
    ? { id: `fb-${i}`, name: p.name, level: "sd" as const, audience: p.audience, description: p.text, model: "paket" as const,
        prices: cambridge.map((r) => ({ label: r.name, private: r.private, group: r.group })) }
    : p.level === "uni"
    ? { id: `fb-${i}`, name: p.name, level: "mahasiswa" as const, audience: p.audience, description: p.text, model: "per_sesi" as const,
        prices: university.map((u) => ({ label: `${u.cat} · ${u.sem}`, session: { private: u.private, online: u.online, offline: u.offline } })) }
    : { id: `fb-${i}`, name: p.name, level: "sma" as const, audience: p.audience, description: p.text, model: "paket" as const,
        prices: highSchool.filter((r) => r.name.startsWith(p.name)).map((r) => ({ label: r.name.includes(", ") ? r.name.split(", ")[1] : "", private: r.private, group: r.group })) }),
  zones: transport.map((t) => ({ label: t.label, cost: t.cost, areas: t.areas ?? [] })),
  testimonials: T.map((t) => ({ name: t.name, role: t.role, text: t.text })),
  tutors: [],
};

export const fallbackForm: FormConfig = {
  availability: defaultAvailability,
  consents: [
    { id: "c1", label: "Saya sudah membaca dan memahami Panduan Ketentuan Layanan (TNC) VALENCE." },
    { id: "c2", label: "Saya memahami ini adalah permintaan booking, bukan konfirmasi. Booking resmi setelah tutor dan jadwal saya setujui dan pembayaran terverifikasi admin." },
    { id: "c3", label: "Saya memahami pembayaran (QRIS) dilakukan setelah tutor dan jadwal disepakati, bukan sebelumnya." },
  ],
  questions: [],
  settings: {
    booking_intro: "Ini adalah permintaan booking. Admin akan mengusulkan tutor dan jadwal; bayar via QRIS setelah kamu setuju. Disarankan H-2.",
    estimate_note: "Estimasi harga program saja, belum termasuk biaya transport (jika di luar Kota Malang). Harga final dikonfirmasi admin.",
    tnc_url: "",
  },
};
