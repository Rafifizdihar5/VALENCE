import type { Program } from "./types";
export const rp = (n: number) => "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const range = (a: number[]): [number, number] => [Math.min(...a), Math.max(...a)];
export const KELAS_SMA = ["Kelas 10", "Kelas 11", "Kelas 12"];
export const SEMESTER = ["Semester 1–2 (Basic)", "Semester 3–4 (Intermediate)", "Semester 5–6 (Advanced)", "Semester 7 ke atas (dikonfirmasi admin)"];
export const LEVEL_SD = ["Primary 1–3", "Primary 4–5", "Primary 6"];
export const SUBJECTS_SD = ["English", "Mathematics", "Science"];
export const SUBJECTS_SMA = ["Matematika", "Fisika", "Kimia", "Biologi"];
export const SUBJECTS_MHS = [...SUBJECTS_SMA, "Statistika"];

/** Estimasi per siswa (angka + keterangan). Null jika perlu konfirmasi admin. Tidak termasuk biaya transport. */
export function estimateCalc(p: Program, kelas: string, format: string, n: number, mode: string): { per: number; desc: string } | null {
  if (!p || !n) return null;
  let row = p.prices[0];
  if (p.prices.length > 1) {
    const i = p.level === "mahasiswa" ? SEMESTER.indexOf(kelas) : p.prices.findIndex((r) => r.label === kelas);
    row = p.prices[i] ?? (undefined as never);
  }
  if (!row) return null;
  if (p.model === "paket") {
    const i = [4, 8, 12].indexOf(n);
    if (i < 0) return null;
    if (format === "private" && row.private) return { per: row.private[i], desc: `Private, total paket ${n} sesi` };
    if (format === "group" && row.group) return { per: row.group[i] * n, desc: `Group, ${rp(row.group[i])} per sesi × ${n} sesi` };
    return null;
  }
  if (!row.session) return null;
  if (format === "private") return { per: row.session.private * n, desc: `Private, ${rp(row.session.private)} per sesi × ${n} sesi` };
  const g = mode === "online" ? row.session.online : row.session.offline;
  return { per: g * n, desc: `Group, ${rp(g)} per sesi × ${n} sesi` };
}
export function estimate(p: Program, kelas: string, format: string, n: number, mode: string): string | null {
  const e = estimateCalc(p, kelas, format, n, mode);
  return e ? `${e.desc}: ${rp(e.per)} per siswa` : null;
}
