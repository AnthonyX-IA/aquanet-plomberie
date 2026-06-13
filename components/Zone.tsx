import { zone } from "@/content";
import { Icon } from "./Icons";
import { Eyebrow, Container } from "./Primitives";
import { Reveal } from "./Reveal";

export function Zone() {
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${zone.carte.bbox}&layer=mapnik&marker=${zone.carte.marker}`;

  return (
    <section id="zone" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          {/* Texte + liste des villes */}
          <Reveal>
            <Eyebrow>Zone d’intervention</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-encre sm:text-5xl">
              {zone.titre}
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-acier">
              {zone.texte}
            </p>

            <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {zone.villes.map((ville) => (
                <li key={ville} className="flex items-center gap-2.5 text-encre">
                  <Icon name="pin" className="h-4 w-4 shrink-0 text-cuivre" />
                  <span className="text-[0.95rem] font-medium">{ville}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Carte OpenStreetMap (sans clé API) */}
          <Reveal delay={1}>
            <figure className="overflow-hidden rounded-2xl ring-1 ring-encre/10 shadow-carte">
              <iframe
                src={mapSrc}
                title="Carte de la zone d’intervention d’AquaNet Plomberie autour d’Aulnay-sous-Bois"
                loading="lazy"
                className="h-[320px] w-full border-0 sm:h-[400px]"
              />
              <figcaption className="flex items-center justify-between gap-3 bg-brume px-4 py-3 text-sm text-acier">
                <span>Aulnay-sous-Bois &amp; nord-est du 93</span>
                <a
                  href={zone.carte.lienExterne}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-petrole underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre"
                >
                  Voir en grand
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
