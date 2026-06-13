import { services, photos, type IconKey } from "@/content";
import { Icon } from "./Icons";
import { SmartImage } from "./SmartImage";
import { Eyebrow, Container } from "./Primitives";
import { Reveal } from "./Reveal";

type Service = (typeof services)[number];

function IconChip({ name }: { name: IconKey }) {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-xl bg-petrole text-white">
      <Icon name={name} className="h-6 w-6" />
    </span>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-carte ring-1 ring-encre/5 transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0">
      {/* Filet cuivre en tête (signature) */}
      <div className="filet-cuivre h-1" aria-hidden="true" />

      {/* Carte mise en avant : photo de rénovation */}
      {service.featured && (
        <SmartImage
          src={photos.salleDeBain.src}
          alt={photos.salleDeBain.alt}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="aspect-[16/10]"
        />
      )}

      <div className="flex flex-1 flex-col p-6">
        <IconChip name={service.icon} />
        <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-encre">
          {service.titre}
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-acier">
          {service.texte}
        </p>
      </div>
    </article>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-brume py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Nos prestations</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-encre sm:text-5xl">
            Tout ce qui touche à l’eau, chez vous
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-acier">
            Du dépannage en urgence à la rénovation complète : un seul artisan,
            un seul interlocuteur, du devis à la garantie.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal
              as="li"
              key={service.titre}
              delay={(i % 3) as 0 | 1 | 2}
              className="h-full"
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
