import { business } from "@/content";
import { Icon } from "./Icons";

// ÉLÉMENT MOBILE CRITIQUE : barre d'appel collée en bas, MOBILE UNIQUEMENT
// (cachée à partir de md). Appel en 1 clic, toujours visible. Le padding bas
// du <body> (pb-24 md:pb-0) réserve la place pour ne rien masquer.
export function StickyCallBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-petrole-clair/40 bg-encre/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex max-w-site items-stretch gap-2 p-2.5">
        <a
          href={`tel:${business.telephone.lien}`}
          aria-label={`Appeler AquaNet Plomberie au ${business.telephone.affichage}`}
          className="flex flex-[2] items-center justify-center gap-2 rounded-plaque bg-cuivre py-3.5 font-display text-lg font-bold uppercase tracking-wide text-encre shadow-plaque transition-transform active:translate-y-0.5 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre"
        >
          <Icon name="phone" className="h-5 w-5" />
          Appeler
        </a>
        <a
          href="/#contact"
          className="flex flex-1 items-center justify-center rounded-plaque border-2 border-white/35 py-3.5 font-display text-base font-semibold uppercase tracking-wide text-white transition-colors active:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Devis
        </a>
      </div>
    </div>
  );
}
