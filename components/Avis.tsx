import { avis } from "@/content";
import { Stars } from "./Icons";
import { Eyebrow, Container } from "./Primitives";
import { Reveal } from "./Reveal";

function initiales(nom: string) {
  return nom
    .split(" ")
    .map((m) => m[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Avis() {
  return (
    <section id="avis" className="bg-brume py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Avis clients</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-encre sm:text-5xl">
            Ce qu’en disent les voisins
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-acier">
            Des interventions réelles, racontées par celles et ceux qui ont
            appelé. Ponctualité, propreté et prix tenu.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {avis.map((a, i) => (
            <Reveal
              as="li"
              key={a.nom}
              delay={(i % 3) as 0 | 1 | 2}
              className="h-full"
            >
              <figure className="flex h-full flex-col rounded-xl bg-white p-6 shadow-carte ring-1 ring-encre/5">
                <span
                  className="font-display text-5xl leading-none text-cuivre/40"
                  aria-hidden="true"
                >
                  “
                </span>
                <Stars note={a.note} className="-mt-3" />
                <span className="sr-only">Note : {a.note} sur 5.</span>

                <blockquote className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-encre/85">
                  {a.texte}
                </blockquote>

                <figcaption className="mt-5 flex items-center gap-3 border-t border-encre/10 pt-4">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-full bg-petrole/10 font-mono text-sm font-semibold text-petrole"
                    aria-hidden="true"
                  >
                    {initiales(a.nom)}
                  </span>
                  <span>
                    <span className="block font-semibold text-encre">
                      {a.nom}
                    </span>
                    <span className="block text-sm text-acier">{a.ville}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
