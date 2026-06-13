import { business, seo, zone, photos } from "@/content";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aquanet-plomberie.vercel.app";

// Données structurées Schema.org « Plumber » (LocalBusiness) — SEO local.
// Testable sur https://validator.schema.org/
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": `${SITE_URL}/#business`,
    name: business.nom,
    description: seo.description,
    image: photos.hero.src,
    url: SITE_URL,
    telephone: business.telephone.lien,
    priceRange: "€€",
    currenciesAccepted: "EUR",
    paymentAccepted: "Espèces, Carte bancaire, Virement, Chèque",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.adresse.rue,
      postalCode: business.adresse.codePostal,
      addressLocality: business.adresse.ville,
      addressCountry: business.adresse.paysCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    areaServed: zone.villes.map((v) => ({ "@type": "City", name: v })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "07:00",
        closes: "20:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: business.artisan.nom,
      jobTitle: business.artisan.metier,
    },
    knowsLanguage: "fr-FR",
  };

  return (
    <script
      type="application/ld+json"
      // JSON sérialisé : pas d'entrée utilisateur, contenu statique.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
