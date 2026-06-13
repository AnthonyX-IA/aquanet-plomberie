import { business } from "@/content";
import { Icon } from "./Icons";

// ─── Bouton d'appel — SIGNATURE « plaque de cuivre estampée » ────────────────
// Texte encre sur cuivre = contraste AA (5.78). Anneau de focus foncé (visible
// sur le cuivre). Le relief s'enfonce au clic ; désactivé si reduced-motion.
export function CallButton({
  label = "Appeler",
  withNumber = false,
  full = false,
  size = "md",
  className = "",
}: {
  label?: string;
  withNumber?: boolean;
  full?: boolean;
  size?: "sm" | "md";
  className?: string;
}) {
  const sizeClasses =
    size === "sm" ? "px-4 py-2.5 text-base gap-2" : "px-6 py-4 text-lg gap-2.5";
  return (
    <a
      href={`tel:${business.telephone.lien}`}
      aria-label={`Appeler AquaNet Plomberie au ${business.telephone.affichage}`}
      className={[
        "group inline-flex items-center justify-center whitespace-nowrap rounded-plaque",
        "bg-cuivre font-display font-bold uppercase tracking-wide text-encre",
        "shadow-plaque transition-all duration-150",
        "hover:-translate-y-0.5 hover:bg-cuivre-fonce active:translate-y-0.5 active:shadow-plaque-press",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre",
        sizeClasses,
        full ? "w-full" : "",
        className,
      ].join(" ")}
    >
      <Icon name="phone" className={size === "sm" ? "h-4 w-4 shrink-0" : "h-5 w-5 shrink-0"} />
      <span>{label}</span>
      {withNumber && (
        <span className="font-mono text-[0.95em] font-semibold tracking-normal">
          {business.telephone.affichage}
        </span>
      )}
    </a>
  );
}

// ─── Bouton secondaire « Demander un devis » (ancre vers #contact) ───────────
export function DevisButton({
  label = "Demander un devis",
  tone = "dark",
  full = false,
  className = "",
}: {
  label?: string;
  tone?: "dark" | "light";
  full?: boolean;
  className?: string;
}) {
  const toneClasses =
    tone === "light"
      ? "border-white/35 text-white hover:bg-white/10 focus-visible:outline-white"
      : "border-encre/25 text-encre hover:bg-encre/5 focus-visible:outline-encre";
  return (
    <a
      href="/#contact"
      className={[
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-plaque border-2 px-6 py-4",
        "font-display text-lg font-semibold uppercase tracking-wide",
        "transition-colors duration-150",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        toneClasses,
        full ? "w-full" : "",
        className,
      ].join(" ")}
    >
      {label}
    </a>
  );
}
