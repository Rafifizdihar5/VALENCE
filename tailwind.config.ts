import type { Config } from "tailwindcss";
// Warna dibaca dari CSS variable di src/app/globals.css (satu tempat untuk mengganti palet).
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { navy: c("navy"), teal: c("teal"), mint: c("mint"), gold: c("gold"), ink: c("ink"), paper: c("paper"), "teal-50": c("teal-50"), "mint-50": c("mint-50"), "gold-50": c("gold-50") },
      fontFamily: { sans: ["var(--font-sans)"], display: ["var(--font-display)"] },
      borderRadius: { card: "var(--radius-card)" },
    },
  },
  plugins: [],
} satisfies Config;
