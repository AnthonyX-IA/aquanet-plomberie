import type { IconKey } from "@/content";

// Icônes SVG inline (aucune librairie — léger, stylable via currentColor).
const PATHS: Record<IconKey, React.ReactNode> = {
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  drop: <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </>
  ),
  flame: (
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  ),
  bath: (
    <>
      <path d="M2 12h20" />
      <path d="M5 12V6a2 2 0 0 1 2-2h2.4" />
      <path d="M4 12v3a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3" />
      <path d="M7 19l-1.2 2.2" />
      <path d="M17 19l1.2 2.2" />
    </>
  ),
  faucet: (
    <>
      <path d="M3 9.5h7.5v3.5a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 13z" />
      <path d="M7 9.5V6.5a1.5 1.5 0 0 1 1.5-1.5H11" />
      <path d="M10.5 11h5a3 3 0 0 1 3 3v1.2" />
      <path d="M18.5 15.2V18" />
      <path d="M18.5 21a1.6 1.6 0 0 0 0-3.2" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 11.5l2 2 4-4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  tag: (
    <>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <circle cx="7" cy="7" r="1.3" />
    </>
  ),
  check: <path d="M20 6L9 17l-5-5" />,
  pin: (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </>
  ),
  star: (
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  ),
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </>
  ),
};

// Icônes pleines (étoiles d'avis) vs. contour (le reste).
const FILLED: Partial<Record<IconKey, boolean>> = { star: true };

export function Icon({
  name,
  className = "h-6 w-6",
  title,
}: {
  name: IconKey;
  className?: string;
  title?: string;
}) {
  const filled = FILLED[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      {PATHS[name]}
    </svg>
  );
}

/** Rangée d'étoiles (note sur 5) — décorative, la note est donnée en texte. */
export function Stars({ note, className = "" }: { note: number; className?: string }) {
  return (
    <div className={`flex gap-0.5 text-cuivre ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="star" className={i < note ? "h-4 w-4" : "h-4 w-4 opacity-25"} />
      ))}
    </div>
  );
}

/** Marque AquaNet — goutte cuivre + canalisation. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#0E4A57" />
      <path
        d="M18 8.5l5.2 5.2a7.35 7.35 0 1 1-10.4 0z"
        fill="none"
        stroke="#F0A24E"
        strokeWidth="2.1"
      />
      <path d="M18 17.5v4.2" stroke="#F0A24E" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}
