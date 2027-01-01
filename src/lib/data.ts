import { publicClient } from "./supabase";
import { fallbackData, fallbackForm } from "./fallback";
import type { SiteData, Program, PriceRow, FormConfig } from "./types";

const trio = (a?: number | null, b?: number | null, c?: number | null) => (a != null && b != null && c != null ? [a, b, c] : undefined);

/** Ambil konten dari Supabase; jika belum dikonfigurasi atau gagal, pakai data cadangan. */
export async function getSiteData(): Promise<SiteData> {
  const sb = publicClient();
  if (!sb) return fallbackData;
  try {
    const [pr, zn, ts, tu] = await Promise.all([
      sb.from("programs").select("*, program_prices(*)").eq("is_active", true).order("sort_order"),
      sb.from("transport_zones").select("*").eq("is_active", true).order("sort_order"),
      sb.from("testimonials").select("*").eq("is_published", true).order("sort_order"),
      sb.from("tutors").select("*").eq("is_published", true).order("sort_order"),
    ]);
    if (pr.error || zn.error || ts.error || tu.error || !pr.data?.length) return fallbackData;
    const programs: Program[] = pr.data.map((p: any) => ({
      id: p.id, name: p.name, level: p.level, audience: p.audience, description: p.description, model: p.pricing_model,
      prices: [...(p.program_prices ?? [])].sort((a: any, b: any) => a.sort_order - b.sort_order).map((r: any): PriceRow => ({
        label: r.variant_label,
        private: trio(r.private_4, r.private_8, r.private_12), group: trio(r.group_4, r.group_8, r.group_12),
        session: r.private_session != null && r.group_online_session != null && r.group_offline_session != null
          ? { private: r.private_session, online: r.group_online_session, offline: r.group_offline_session } : undefined,
      })),
    }));
    return {
      live: true, programs,
      zones: zn.data.map((z: any) => ({ label: z.label, cost: z.cost_text, areas: z.areas ?? [] })),
      testimonials: ts.data.map((t: any) => ({ name: t.name, role: t.role, text: t.body })),
      tutors: tu.data.map((t: any) => ({ id: t.id, name: t.name, headline: t.headline, bio: t.bio, subjects: t.subjects ?? [], photo_url: t.photo_url })),
    };
  } catch {
    return fallbackData;
  }
}

/** Konfigurasi form booking (persetujuan, pertanyaan tambahan, teks) yang dikelola admin. */
export async function getFormConfig(): Promise<FormConfig> {
  const sb = publicClient();
  if (!sb) return fallbackForm;
  try {
    const [c, q, st, ar, ab] = await Promise.all([
      sb.from("form_consents").select("*").eq("is_active", true).order("sort_order"),
      sb.from("form_questions").select("*").eq("is_active", true).order("sort_order"),
      sb.from("form_settings").select("*"),
      sb.from("availability_rules").select("*").order("weekday"),
      sb.from("availability_blackouts").select("*").gte("date", new Date().toISOString().slice(0, 10)).order("date"),
    ]);
    if (c.error || q.error || st.error || ar.error || ab.error) return fallbackForm;
    const settings = { ...fallbackForm.settings, ...Object.fromEntries(st.data.map((x: any) => [x.key, x.value])) };
    const t5 = (t: string | null) => (t ? t.slice(0, 5) : undefined);
    return {
      consents: c.data.map((x: any) => ({ id: x.id, label: x.label })),
      questions: q.data.map((x: any) => ({ id: x.id, label: x.label, help: x.help, kind: x.kind, options: x.options ?? [], required: x.is_required })),
      settings,
      availability: {
        step: Number(settings.slot_step_min) || 30,
        rules: ar.data.length === 7 ? ar.data.map((r: any) => ({ weekday: r.weekday, open: r.is_open, start: t5(r.start_time)!, end: t5(r.end_time)! })) : fallbackForm.availability.rules,
        blackouts: ab.data.map((x: any) => ({ date: x.date, start: t5(x.start_time), end: t5(x.end_time), reason: x.reason })),
      },
    };
  } catch {
    return fallbackForm;
  }
}
