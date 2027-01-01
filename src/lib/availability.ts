import type { Availability } from "./types";

export const SESSION_MIN = 90;
export const defaultAvailability: Availability = {
  step: 30,
  rules: Array.from({ length: 7 }, (_, weekday) => ({ weekday, open: true, start: "07:00", end: "22:00" })),
  blackouts: [],
};
const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0); };
const hhmm = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
export const addMinutes = (t: string, d: number) => hhmm(mins(t) + d);
const weekdayOf = (date: string) => { const [y, m, d] = date.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };

/** Jam mulai yang tersedia pada tanggal tertentu, berdasarkan pengaturan admin. */
export function slotsFor(date: string, av: Availability): string[] {
  if (!date) return [];
  const rule = av.rules.find((r) => r.weekday === weekdayOf(date));
  if (!rule || !rule.open) return [];
  const blocks = av.blackouts.filter((b) => b.date === date);
  if (blocks.some((b) => !b.start || !b.end)) return [];
  const out: string[] = [];
  for (let s = mins(rule.start); s + SESSION_MIN <= mins(rule.end); s += av.step || 30) {
    if (blocks.some((b) => s < mins(b.end!) && s + SESSION_MIN > mins(b.start!))) continue;
    out.push(hhmm(s));
  }
  return out;
}
export const PERIODS: [string, number, number][] = [["Pagi", 0, 11 * 60], ["Siang", 11 * 60, 15 * 60], ["Sore", 15 * 60, 19 * 60], ["Malam", 19 * 60, 24 * 60]];
export const periodOf = (t: string) => PERIODS.find(([, a, b]) => mins(t) >= a && mins(t) < b)![0];
