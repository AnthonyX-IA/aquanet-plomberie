import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Primitives";
import { Icon } from "@/components/Icons";
import { legal } from "@/content";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site de démonstration AquaNet Plomberie (réalisé par Net & Clair).",
  robots: { index: false, follow: true },
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <>
      <Header />
      <main id="contenu" className="bg-white">
        <Container className="py-14 sm:py-20">
          <div className="max-w-3xl">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-petrole underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre"
            >
              <Icon name="arrow" className="h-4 w-4 rotate-180" />
              Retour à l’accueil
            </Link>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase tracking-tight text-encre sm:text-5xl">
              {legal.titre}
            </h1>
            <p className="mt-2 font-mono text-sm text-acier">
              Dernière mise à jour : {legal.miseAJour}
            </p>

            <div
              role="note"
              className="mt-6 flex items-start gap-3 rounded-lg border border-cuivre/40 bg-cuivre/10 px-4 py-3 text-sm leading-relaxed text-encre"
            >
              <span className="mt-0.5 shrink-0 rounded bg-cuivre px-1.5 py-0.5 font-mono text-[0.65rem] font-bold uppercase tracking-wide text-encre">
                Démo
              </span>
              <span>{legal.avertissement}</span>
            </div>

            <div className="mt-10 space-y-9">
              {legal.sections.map((section) => (
                <section key={section.titre}>
                  <h2 className="font-display text-xl font-bold uppercase tracking-wide text-encre">
                    {section.titre}
                  </h2>
                  {section.paragraphes.map((p, i) => (
                    <p key={i} className="mt-2 leading-relaxed text-acier">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
