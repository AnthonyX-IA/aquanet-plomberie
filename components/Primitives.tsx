import type { ReactNode } from "react";

// Eyebrow signature : libellé en mono capitales + tick cuivre.
// tone "dark" = sur fond clair ; tone "light" = sur fond sombre.
export function Eyebrow({
  children,
  tone = "dark",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] ${
        tone === "light" ? "text-cuivre-clair" : "text-petrole"
      }`}
    >
      <span className="h-0.5 w-6 rounded-full bg-cuivre" aria-hidden="true" />
      {children}
    </span>
  );
}

// Conteneur centré standard.
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-site px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}
