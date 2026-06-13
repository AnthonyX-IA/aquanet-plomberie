import type { Metadata, Viewport } from "next";
import {
  Barlow_Semi_Condensed,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { business, seo } from "@/content";
import { StickyCallBar } from "@/components/StickyCallBar";
import { JsonLd } from "@/components/JsonLd";

// ─── Polices (next/font — auto-hébergées, sous-ensemble latin) ───────────────
// Display : Barlow Semi Condensed (lettrage « atelier / fourgon d'artisan »).
const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});
// Corps : IBM Plex Sans (très lisible).
const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
// Données : IBM Plex Mono (n° de tel, délais, horaires — effet « relevé »).
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aquanet-plomberie.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: seo.title,
    template: "%s · AquaNet Plomberie",
  },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: business.nom,
  authors: [{ name: "Net & Clair" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: business.nom,
    title: seo.title,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: { index: true, follow: true },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#08272e",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="bg-white pb-24 font-sans text-encre antialiased md:pb-0">
        {/* Sans JavaScript, on force l'affichage des éléments « reveal ». */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        {/* Lien d'évitement (navigation clavier). */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-encre focus:px-4 focus:py-2 focus:font-medium focus:text-white"
        >
          Aller au contenu
        </a>

        {children}

        {/* Barre d'appel collée en bas — mobile uniquement. */}
        <StickyCallBar />

        {/* Données structurées (SEO local). */}
        <JsonLd />
      </body>
    </html>
  );
}
