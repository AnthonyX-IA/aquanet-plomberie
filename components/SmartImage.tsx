"use client";

import Image from "next/image";
import { useState } from "react";

// Image avec repli couleur : le conteneur est déjà en pétrole (visible pendant
// le chargement) et, si l'image échoue, on affiche un dégradé de marque + goutte.
export function SmartImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-petrole ${className}`}>
      {failed ? (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-petrole to-encre">
          <svg viewBox="0 0 24 24" className="h-12 w-12 text-cuivre/60" aria-hidden="true">
            <path
              d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={`object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
