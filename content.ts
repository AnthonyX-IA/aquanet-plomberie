// ============================================================================
//  content.ts — SOURCE UNIQUE DE CONTENU
//  Site vitrine de DÉMONSTRATION — AquaNet Plomberie (client fictif)
//  Réalisé par Net & Clair (micro-entreprise — fictive dans le cadre de la démo)
// ----------------------------------------------------------------------------
//  ⚙️  POUR RÉADAPTER À UN VRAI CLIENT : ne modifiez QUE ce fichier.
//      Aucune donnée n'est codée en dur dans les composants.
//      - Téléphone : changez `business.telephone` (les deux formats).
//      - Couleurs / polices : voir tailwind.config.ts + app/layout.tsx.
// ============================================================================

/** Clés d'icônes disponibles (voir components/Icons.tsx). */
export type IconKey =
  | "drop"
  | "search"
  | "flame"
  | "bath"
  | "faucet"
  | "wrench"
  | "shield"
  | "clock"
  | "tag"
  | "check"
  | "phone"
  | "pin"
  | "mail"
  | "star"
  | "arrow";

// ─── Identité de l'entreprise ───────────────────────────────────────────────
export const business = {
  nom: "AquaNet Plomberie",
  baseline: "Plombier-chauffagiste à Aulnay-sous-Bois",
  artisan: {
    prenom: "Karim",
    nom: "Karim Benali",
    metier: "Plombier-chauffagiste",
    experienceAnnees: 12,
  },
  // Téléphone — DEUX formats : affichage humain + E.164 pour les liens tel: et le SEO.
  telephone: {
    affichage: "06 12 34 56 78",
    lien: "+33612345678",
  },
  email: "contact@aquanet-plomberie.fr", // adresse fictive (démo)
  adresse: {
    rue: "14 avenue de Nonneville",
    codePostal: "93600",
    ville: "Aulnay-sous-Bois",
    pays: "France",
    paysCode: "FR",
  },
  // Coordonnées géographiques (centre d'Aulnay-sous-Bois) — pour le JSON-LD et la carte.
  geo: { lat: 48.9386, lng: 2.4934 },
  zone: {
    principale: "Aulnay-sous-Bois",
    secteur: "nord-est de la Seine-Saint-Denis (93)",
    rayonKm: 15,
  },
} as const;

// ─── Navigation (ancres de la page unique) ──────────────────────────────────
export const nav: { label: string; href: string }[] = [
  { label: "Services", href: "#services" },
  { label: "Urgence", href: "#urgence" },
  { label: "Zone", href: "#zone" },
  { label: "Avis", href: "#avis" },
  { label: "Contact", href: "#contact" },
];

// ─── Hero ────────────────────────────────────────────────────────────────────
export const hero = {
  eyebrow: "Plombier-chauffagiste · Aulnay-sous-Bois (93)",
  titre: ["Une fuite ?", "On intervient", "aujourd’hui."],
  // Phrase rassurante, concrète, sans superlatif creux.
  texte:
    "Karim, artisan plombier depuis 12 ans, intervient vite et proprement chez vous. Devis annoncé avant de commencer, travail garanti.",
  chips: ["Devis gratuit", "Intervention 7j/7", "Aulnay & alentours"],
  preuves: [
    { valeur: "12 ans", label: "de métier" },
    { valeur: "30–45 min", label: "sur place en urgence" },
    { valeur: "7j/7", label: "pour les urgences" },
  ],
};

// ─── Bandeau réassurance ─────────────────────────────────────────────────────
export const reassurance: { icon: IconKey; titre: string; texte: string }[] = [
  {
    icon: "tag",
    titre: "Devis gratuit",
    texte: "Déplacement et devis offerts, sans engagement.",
  },
  {
    icon: "clock",
    titre: "Intervention rapide",
    texte: "Sur place en 30 à 45 min pour les urgences.",
  },
  {
    icon: "shield",
    titre: "Artisan assuré",
    texte: "Travail garanti et assurance décennale.",
  },
  {
    icon: "check",
    titre: "Prix transparents",
    texte: "Tarif annoncé avant l’intervention, sans surprise.",
  },
];

// ─── Services ─────────────────────────────────────────────────────────────────
// `featured` = carte mise en avant (avec photo) — une seule recommandée.
export const services: {
  icon: IconKey;
  titre: string;
  texte: string;
  featured?: boolean;
}[] = [
  {
    icon: "drop",
    titre: "Dépannage d’urgence",
    texte:
      "Fuite, dégât des eaux, canalisation bouchée : on intervient sans attendre, 7j/7.",
  },
  {
    icon: "search",
    titre: "Recherche de fuite",
    texte:
      "Détection précise, sans tout casser, pour stopper la fuite et limiter les dégâts.",
  },
  {
    icon: "flame",
    titre: "Chauffe-eau & chaudière",
    texte:
      "Installation, dépannage et entretien de votre eau chaude et de votre chauffage.",
  },
  {
    icon: "bath",
    titre: "Rénovation salle de bain",
    texte:
      "De la dépose à la pose : douche, baignoire, carrelage et robinetterie.",
    featured: true,
  },
  {
    icon: "faucet",
    titre: "Robinetterie & sanitaires",
    texte:
      "Remplacement de robinets, WC et éviers, avec des raccords qui durent.",
  },
  {
    icon: "wrench",
    titre: "Entretien & contrats",
    texte:
      "Visites d’entretien régulières pour éviter la panne avant qu’elle arrive.",
  },
];

// ─── Bloc Urgence (cœur fonctionnel du site) ─────────────────────────────────
export const urgence = {
  eyebrow: "Urgence 7j/7",
  titre: "Une fuite, une panne ? On ne vous laisse pas sans eau.",
  texte:
    "Un dégât des eaux ne peut pas attendre. Appelez Karim directement : intervention en 30 à 45 minutes sur Aulnay et les communes voisines, de jour comme de nuit.",
  delai: "30–45 min",
  delaiLabel: "délai moyen d’arrivée en urgence",
  disponibilite: "Disponible maintenant",
};

// ─── Zone d'intervention ──────────────────────────────────────────────────────
export const zone = {
  titre: "Aulnay et tout le nord-est du 93",
  texte:
    "Basé à Aulnay-sous-Bois, j’interviens dans un rayon d’environ 15 km sur le nord-est du 93.",
  villes: [
    "Aulnay-sous-Bois",
    "Le Blanc-Mesnil",
    "Sevran",
    "Villepinte",
    "Tremblay-en-France",
    "Livry-Gargan",
    "Drancy",
    "Bondy",
    "Le Bourget",
    "Dugny",
    "Vaujours",
    "Gagny",
  ],
  // Carte OpenStreetMap (iframe, sans clé API). bbox = minLon,minLat,maxLon,maxLat.
  carte: {
    bbox: "2.4150,48.9050,2.5750,48.9720",
    marker: "48.9386,2.4934",
    lienExterne:
      "https://www.openstreetmap.org/?mlat=48.9386&mlon=2.4934#map=13/48.9386/2.4934",
  },
};

// ─── Avis clients (fictifs, sobres et crédibles) ─────────────────────────────
export const avis: { nom: string; ville: string; note: number; texte: string }[] =
  [
    {
      nom: "Sophie M.",
      ville: "Aulnay-sous-Bois",
      note: 5,
      texte:
        "Fuite sous l’évier un dimanche soir. Karim est venu en 40 minutes, c’était propre et efficace, et le prix annoncé a été tenu au centime près.",
    },
    {
      nom: "Thomas R.",
      ville: "Sevran",
      note: 5,
      texte:
        "Remplacement du chauffe-eau en une matinée. Ponctuel, il a tout expliqué et nettoyé en partant. Je recommande sans hésiter.",
    },
    {
      nom: "Nadia B.",
      ville: "Le Blanc-Mesnil",
      note: 5,
      texte:
        "Rénovation complète de notre salle de bain : travail soigné, délais respectés et devis clair dès le départ. Un artisan de confiance.",
    },
  ];

// ─── Horaires ─────────────────────────────────────────────────────────────────
export const horaires: { jour: string; heures: string; urgence?: boolean }[] = [
  { jour: "Lundi – Vendredi", heures: "7h00 – 20h00" },
  { jour: "Samedi", heures: "7h00 – 20h00" },
  { jour: "Dimanche", heures: "Urgences uniquement" },
];

export const contact = {
  titre: "Appelez, on vous répond",
  texte:
    "Pour une urgence, le plus simple reste l’appel : vous parlez directement à Karim. Sinon, laissez vos coordonnées et le motif de votre demande.",
  // Le formulaire est volontairement NON fonctionnel (démo).
  formulaire: {
    avertissement:
      "Formulaire de démonstration — il n’envoie aucune donnée. Pour une demande réelle, appelez le 06 12 34 56 78.",
    champs: {
      nom: "Nom",
      telephone: "Téléphone",
      description: "Décrivez votre besoin (fuite, panne, projet…)",
    },
    bouton: "Envoi désactivé (démo)",
  },
};

// ─── SEO ──────────────────────────────────────────────────────────────────────
export const seo = {
  title: "Plombier à Aulnay-sous-Bois — AquaNet · Dépannage 7j/7",
  description:
    "Plombier-chauffagiste à Aulnay-sous-Bois (93). Dépannage d’urgence 7j/7, recherche de fuite, chauffe-eau, rénovation salle de bain. Devis gratuit, intervention rapide. ☎ 06 12 34 56 78.",
  keywords: [
    "plombier Aulnay-sous-Bois",
    "dépannage plomberie 93",
    "plombier urgence Aulnay",
    "recherche de fuite",
    "chauffe-eau Aulnay-sous-Bois",
    "rénovation salle de bain 93",
  ],
};

// ─── Photos (Unsplash — libres de droits, vérifiées) ─────────────────────────
// URLs CDN avec paramètres de taille raisonnables ; next/image ré-optimise.
export const photos = {
  hero: {
    src: "https://images.unsplash.com/photo-1676210134188-4c05dd172f89?auto=format&fit=crop&w=1500&q=70",
    alt: "Plombier AquaNet en intervention sous un évier sur des canalisations",
  },
  salleDeBain: {
    src: "https://images.unsplash.com/photo-1754574741164-a41418029cfb?auto=format&fit=crop&w=1100&q=70",
    alt: "Salle de bain rénovée avec baignoire îlot et finitions soignées",
  },
};

// ─── Agence / mentions « démo » ───────────────────────────────────────────────
export const agence = {
  nom: "Net & Clair",
  mentionDemo:
    "Site de démonstration réalisé par Net & Clair — entreprise fictive.",
};

// ─── Mentions légales (gabarit standard FR — contenu de démonstration) ───────
export const legal = {
  titre: "Mentions légales",
  miseAJour: "Juin 2026",
  avertissement:
    "Ce site est une démonstration. AquaNet Plomberie, « Karim Benali » et l’ensemble des coordonnées (téléphone, adresse, e-mail) sont fictifs et ne désignent aucune personne ni entreprise réelle.",
  sections: [
    {
      titre: "Éditeur du site",
      paragraphes: [
        "AquaNet Plomberie (entreprise fictive) — Karim Benali, artisan plombier-chauffagiste.",
        "Adresse : 14 avenue de Nonneville, 93600 Aulnay-sous-Bois.",
        "Téléphone : 06 12 34 56 78 — E-mail : contact@aquanet-plomberie.fr.",
        "SIREN : 000 000 000 (fictif) — TVA non applicable (donnée de démonstration).",
      ],
    },
    {
      titre: "Hébergement",
      paragraphes: [
        "Ce site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis — vercel.com.",
      ],
    },
    {
      titre: "Réalisation",
      paragraphes: [
        "Conception et réalisation : Net & Clair, micro-entreprise (fictive dans le cadre de cette démonstration de portfolio).",
      ],
    },
    {
      titre: "Propriété intellectuelle",
      paragraphes: [
        "L’ensemble des contenus (textes, mise en page, code) est fourni à titre d’exemple. Les photographies proviennent d’Unsplash et sont libres de droits.",
      ],
    },
    {
      titre: "Données personnelles",
      paragraphes: [
        "Ce site ne collecte aucune donnée personnelle. Le formulaire de demande de devis est désactivé : il n’enregistre ni n’envoie aucune information.",
        "Aucun cookie ni traceur n’est déposé sur votre appareil.",
      ],
    },
    {
      titre: "Crédits",
      paragraphes: ["Photographies : Unsplash (unsplash.com)."],
    },
  ],
};
