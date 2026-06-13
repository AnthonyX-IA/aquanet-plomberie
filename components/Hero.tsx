import { hero, photos } from "@/content";
import { CallButton, DevisButton } from "./Buttons";
import { SmartImage } from "./SmartImage";
import { Icon } from "./Icons";
import { Eyebrow, Container } from "./Primitives";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-encre text-white"
    >
      {/* Ambiance pétrole discrète + filet cuivre conducteur en bas. */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(120% 90% at 78% 0%, rgba(20,100,122,0.45) 0%, rgba(8,39,46,0) 55%)",
        }}
        aria-hidden="true"
      />
      <div className="filet-cuivre absolute inset-x-0 bottom-0 h-1" aria-hidden="true" />

      <Container className="relative pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* ── Colonne texte ── */}
          <div>
            <Eyebrow tone="light">{hero.eyebrow}</Eyebrow>

            <h1 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="block">{hero.titre[0]}</span>
              <span className="block">{hero.titre[1]}</span>
              <span className="block text-cuivre-clair">{hero.titre[2]}</span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">
              {hero.texte}
            </p>

            {/* Pastilles de réassurance */}
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {hero.chips.map((chip) => (
                <li
                  key={chip}
                  className="flex items-center gap-2 text-sm font-medium text-white/90"
                >
                  <Icon name="check" className="h-4 w-4 text-cuivre-clair" />
                  {chip}
                </li>
              ))}
            </ul>

            {/* CTA — appel (signature) + devis */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CallButton label="Appeler maintenant" full className="sm:w-auto" />
              <DevisButton tone="light" full className="sm:w-auto" />
            </div>

            {/* Preuves chiffrées (mono = « relevé ») */}
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {hero.preuves.map((p) => (
                <div key={p.label}>
                  <dt className="font-mono text-2xl font-semibold text-cuivre-clair">
                    {p.valeur}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-white/65">
                    {p.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ── Colonne photo ── */}
          <div className="relative">
            {/* Cadre cuivre décalé (signature) */}
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-cuivre/55"
              aria-hidden="true"
            />
            <SmartImage
              src={photos.hero.src}
              alt={photos.hero.alt}
              priority
              sizes="(max-width: 1024px) 100vw, 540px"
              className="aspect-[4/3] rounded-2xl ring-1 ring-white/10"
              imgClassName="object-[58%_center]"
            />
            {/* Badge disponibilité (pastille qui pulse) */}
            <div className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-xl bg-encre/85 px-3.5 py-2.5 backdrop-blur ring-1 ring-white/15">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-green-400" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>
              <span className="text-sm font-semibold text-white">
                Disponible maintenant
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
