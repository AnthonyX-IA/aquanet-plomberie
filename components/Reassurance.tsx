import { reassurance } from "@/content";
import { Icon } from "./Icons";
import { Container } from "./Primitives";
import { Reveal } from "./Reveal";

// Bandeau de réassurance — 4 arguments en pictos, juste sous le hero.
export function Reassurance() {
  return (
    <section className="border-b border-encre/5 bg-white py-12 sm:py-14">
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">
          {reassurance.map((item, i) => (
            <Reveal
              as="li"
              key={item.titre}
              delay={(i % 4) as 0 | 1 | 2 | 3}
              className="flex flex-col items-start gap-3"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-petrole/10 text-petrole">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-encre">
                  {item.titre}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-acier">
                  {item.texte}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
