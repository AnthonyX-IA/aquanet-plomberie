# AquaNet Plomberie — site vitrine (démonstration)

Site vitrine **one-page** pour un plombier-chauffagiste, pensé pour un seul
objectif : **déclencher l'appel téléphonique** d'un visiteur en situation
d'urgence. Le bouton d'appel (`tel:`) est accessible en 1 clic partout —
notamment via la **barre collée en bas d'écran sur mobile**.

> ⚠️ **Site de démonstration.** « AquaNet Plomberie », « Karim Benali » et
> toutes les coordonnées (téléphone, adresse, e-mail) sont **fictifs**.
> Réalisé par **Net & Clair** dans le cadre d'un portfolio.

---

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (système de tokens maison)
- `next/font` (Barlow Semi Condensed · IBM Plex Sans · IBM Plex Mono)
- `next/image` (photos Unsplash, libres de droits)
- Carte **OpenStreetMap** en `iframe` (aucune clé API, aucun service payant)
- Données structurées **JSON-LD `Plumber`** (SEO local)

Aucune base de données, aucun CMS, aucune dépendance payante.

---

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir **http://localhost:3000**.

Autres commandes :

```bash
npm run build   # build de production (doit passer sans erreur ni warning)
npm run start   # sert le build de production
npm run lint    # ESLint
```

---

## Personnaliser (réadapter à un vrai client)

**Tout le contenu éditable est dans un seul fichier : [`content.ts`](./content.ts).**
Nom, téléphone, services, avis, horaires, zone, SEO, mentions légales… rien
n'est codé en dur dans les composants.

Points d'entrée pour l'identité visuelle :

- **Couleurs & polices** : [`tailwind.config.ts`](./tailwind.config.ts) (tokens)
  et [`app/layout.tsx`](./app/layout.tsx) (polices `next/font`).
- **Photos** : `photos` dans `content.ts` (URLs Unsplash). Un repli couleur
  s'affiche si une image ne charge pas (voir `components/SmartImage.tsx`).
- **URL du site** (canoniques, OG, sitemap) : variable d'environnement
  `NEXT_PUBLIC_SITE_URL` (sinon valeur par défaut Vercel).

> 💡 Pour changer le numéro de téléphone : `business.telephone` dans
> `content.ts` — **deux formats** (`affichage` lisible + `lien` au format
> international `+33…` pour les liens `tel:` et le SEO).

---

## Direction artistique (résumé)

- **Bleu pétrole** (eau, fiabilité) + accent **cuivre** (le matériau du
  plombier) pour toutes les actions.
- Display *Barlow Semi Condensed* (lettrage « atelier »), corps *IBM Plex Sans*,
  données (n° de tel, délais, horaires) en *IBM Plex Mono*.
- **Signature** : le bloc Urgence en « panneau de contrôle » + boutons d'appel
  « plaque de cuivre ».
- **Contrastes vérifiés WCAG AA** — le texte des boutons d'action est en
  encre foncée sur cuivre (ratio 5.78 ; le blanc sur cuivre échouerait).

---

## Déployer gratuitement sur Vercel (GitHub → Vercel)

Le dépôt git est déjà initialisé (projet autonome). Étapes :

1. **Créer un dépôt GitHub** et y pousser le projet :
   ```bash
   git remote add origin https://github.com/<vous>/aquanet-plomberie.git
   git branch -M main
   git push -u origin main
   ```
   (Avec la CLI GitHub : `gh repo create aquanet-plomberie --public --source=. --push`.)

2. **Importer dans Vercel** : aller sur https://vercel.com/new, se connecter
   avec GitHub, choisir le dépôt `aquanet-plomberie`.

3. Vercel détecte **Next.js** automatiquement — aucun réglage à changer
   (Build : `next build`, Output : `.next`). Cliquer **Deploy**.

4. (Optionnel) Dans **Settings → Environment Variables**, ajouter
   `NEXT_PUBLIC_SITE_URL` = l'URL finale (ex. `https://aquanet-plomberie.vercel.app`)
   pour des balises canoniques / Open Graph exactes, puis redéployer.

Chaque `git push` sur `main` redéploie automatiquement.

---

## Accessibilité & SEO

- Un seul `<h1>`, hiérarchie de titres propre, `alt` descriptifs.
- Navigation clavier, focus visible, `prefers-reduced-motion` respecté.
- Formulaire de devis **désactivé proprement** (démo) avec labels corrects.
- `title`/`description` optimisés, Open Graph + image OG, `sitemap.xml`,
  `robots.txt`, JSON-LD `Plumber` (testable sur https://validator.schema.org/).

---

Crédits photos : [Unsplash](https://unsplash.com).
