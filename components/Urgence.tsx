import { urgence, business } from "@/content";
import { CallButton } from "./Buttons";
import { Eyebrow, Container } from "./Primitives";

// SIGNATURE : le bloc urgence en « panneau de contrôle » sombre.
export function Urgence() {
  return (
    <section id="urgence" className="bg-encre py-16 text-white sm:py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-petrole to-encre p-7 ring-1 ring-petrole-clair/40 sm:p-12 lg:p-14">
          <div
            className="filet-cuivre absolute inset-x-0 top-0 h-1.5"
            aria-hidden="true"
          />
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            {/* Message */}
            <div>
              <Eyebrow tone="light">{urgence.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {urgence.titre}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                {urgence.texte}
              </p>
              <div className="mt-7 inline-flex items-baseline gap-3 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                <span className="font-mono text-3xl font-semibold text-cuivre-clair">
                  {urgence.delai}
                </span>
                <span className="max-w-[12rem] text-sm leading-snug text-white/70">
                  {urgence.delaiLabel}
                </span>
              </div>
            </div>

            {/* Carte d'appel direct */}
            <div className="rounded-2xl bg-encre/60 p-6 ring-1 ring-white/10">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-green-400" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
                </span>
                <span className="text-sm font-semibold text-white">
                  {urgence.disponibilite}
                </span>
              </div>

              <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-white/55">
                Appel direct — {business.artisan.prenom}
              </p>
              <a
                href={`tel:${business.telephone.lien}`}
                aria-label={`Appeler AquaNet Plomberie au ${business.telephone.affichage}`}
                className="mt-1 block font-mono text-3xl font-semibold tracking-tight text-white transition-colors hover:text-cuivre-clair focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre sm:text-4xl"
              >
                {business.telephone.affichage}
              </a>

              <CallButton label="Appeler maintenant" full className="mt-5" />
              <p className="mt-3 text-center text-xs text-white/55">
                7j/7 · jour &amp; nuit · Aulnay &amp; alentours
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
