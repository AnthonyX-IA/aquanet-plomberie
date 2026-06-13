import { nav, business } from "@/content";
import { LogoMark, Icon } from "./Icons";
import { CallButton } from "./Buttons";

// En-tête collé en haut, fond pétrole sombre (cohérent avec le hero, se
// détache nettement au-dessus des sections claires). Server component (zéro JS).
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-petrole-clair/40 bg-encre/95 backdrop-blur supports-[backdrop-filter]:bg-encre/90">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo → retour en haut */}
        <a
          href="/#top"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre"
          aria-label="AquaNet Plomberie — accueil"
        >
          <LogoMark className="h-9 w-9" />
          <span className="leading-none">
            <span className="block font-display text-lg font-bold uppercase tracking-wide text-white">
              AquaNet
            </span>
            <span className="mt-0.5 block font-mono text-[0.6rem] font-medium uppercase tracking-[0.22em] text-cuivre-clair">
              Plomberie
            </span>
          </span>
        </a>

        {/* Navigation par ancres — desktop */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Navigation principale"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              className="font-display text-sm font-semibold uppercase tracking-wide text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cuivre"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Appel — bouton complet (≥ sm) / icône compacte (mobile) */}
        <CallButton
          label="Appeler"
          withNumber
          size="sm"
          className="hidden sm:inline-flex"
        />
        <a
          href={`tel:${business.telephone.lien}`}
          aria-label={`Appeler AquaNet au ${business.telephone.affichage}`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-plaque bg-cuivre text-encre shadow-plaque active:translate-y-0.5 sm:hidden"
        >
          <Icon name="phone" className="h-5 w-5" />
        </a>
      </div>
    </header>
  );
}
