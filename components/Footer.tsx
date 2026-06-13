import Link from "next/link";
import { business, nav, agence } from "@/content";
import { LogoMark, Icon } from "./Icons";

export function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer className="bg-encre text-white/75">
      <div className="mx-auto grid max-w-site gap-10 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-3">
        {/* Marque */}
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-9 w-9" />
            <span className="leading-none">
              <span className="block font-display text-lg font-bold uppercase tracking-wide text-white">
                AquaNet
              </span>
              <span className="mt-0.5 block font-mono text-[0.6rem] font-medium uppercase tracking-[0.22em] text-cuivre-clair">
                Plomberie
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            {business.baseline}. Dépannage, recherche de fuite, chauffe-eau et
            rénovation — devis gratuit, travail garanti.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`tel:${business.telephone.lien}`}
                className="inline-flex items-center gap-2.5 font-mono text-base text-white transition-colors hover:text-cuivre-clair focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre"
              >
                <Icon name="phone" className="h-4 w-4 text-cuivre-clair" />
                {business.telephone.affichage}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Icon name="mail" className="h-4 w-4 text-cuivre-clair" />
              <a
                href={`mailto:${business.email}`}
                className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre"
              >
                {business.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-cuivre-clair" />
              <span>
                {business.adresse.rue}
                <br />
                {business.adresse.codePostal} {business.adresse.ville}
              </span>
            </li>
          </ul>
        </div>

        {/* Navigation */}
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
            Le site
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={`/${item.href}`}
                  className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/mentions-legales"
                className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre"
              >
                Mentions légales
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Barre du bas — copyright + mention « démo » discrète */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-site flex-col gap-2 px-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {annee} {business.nom} — Plombier à {business.adresse.ville}.
          </p>
          <p>{agence.mentionDemo}</p>
        </div>
      </div>
    </footer>
  );
}
