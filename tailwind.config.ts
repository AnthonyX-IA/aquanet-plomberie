import type { Config } from "tailwindcss";

/**
 * Système de tokens — « L'artisan fiable ».
 * Palette : bleu pétrole (eau / fiabilité) + accent cuivre (le matériau du plombier).
 * Tous les couples texte/fond utilisés passent WCAG AA (vérifié — voir README).
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content.ts",
  ],
  theme: {
    extend: {
      colors: {
        encre: "#08272E", // pétrole très sombre — hero / urgence / footer, titres sur clair
        petrole: {
          DEFAULT: "#0E4A57", // bleu pétrole de marque
          clair: "#14647A", // bordures / hovers sur fond sombre
        },
        cuivre: {
          DEFAULT: "#E8841F", // accent cuivre — boutons d'appel (texte encre dessus = AA 5.78)
          clair: "#F0A24E", // texte cuivre sur fond sombre (eyebrows, labels)
          fonce: "#CB7212", // hover des boutons
        },
        brume: "#ECF2F3", // gris-bleu clair — fonds de sections (PAS de crème)
        acier: "#3A565E", // texte secondaire — AA partout (7.86 sur blanc)
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        // « plaque estampée » des boutons d'appel (signature)
        plaque: "0 1px 0 0 rgba(255,255,255,0.25) inset, 0 3px 0 0 #9A560E, 0 6px 16px -4px rgba(8,39,46,0.45)",
        "plaque-press": "0 1px 0 0 rgba(255,255,255,0.2) inset, 0 1px 0 0 #9A560E, 0 3px 8px -4px rgba(8,39,46,0.45)",
        carte: "0 1px 2px rgba(8,39,46,0.06), 0 8px 24px -16px rgba(8,39,46,0.25)",
      },
      borderRadius: {
        plaque: "0.6rem",
      },
      maxWidth: {
        site: "76rem",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.82)" },
        },
        "reveal-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
