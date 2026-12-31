export type PriceRow = { label: string; private?: number[]; group?: number[]; session?: { private: number; online: number; offline: number } };
export type Program = { id: string; name: string; level: "sma" | "mahasiswa"; audience: string; description: string; model: "paket" | "per_sesi"; prices: PriceRow[] };
export type Zone = { label: string; cost: string; areas: string[] };
export type Testi = { name: string; role: string; text: string };
export type Tutor = { id: string; name: string; headline: string; bio: string; subjects: string[]; photo_url: string | null };
export type SiteData = { programs: Program[]; zones: Zone[]; testimonials: Testi[]; tutors: Tutor[]; live: boolean };
export type FormQuestion = { id: string; label: string; help: string; kind: "text" | "textarea" | "select"; options: string[]; required: boolean };
export type FormConfig = { consents: { id: string; label: string }[]; questions: FormQuestion[]; settings: Record<string, string> };
