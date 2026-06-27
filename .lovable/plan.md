# Plan — Site WOMMAT

Site marketing premium pour une plateforme e-Santé sénégalaise, niveau Stripe/Doctolib, construit sur la stack du projet (TanStack Start + React + Tailwind v4 + Motion). Le brief mentionne Next.js, mais on garde TanStack Start (équivalent fonctionnel, déjà en place) — dites-moi si vous voulez explicitement migrer.

## Stack et fondations

- TanStack Start (file-based routing dans `src/routes/`)
- Tailwind v4 via `src/styles.css` (tokens design dans `@theme`)
- Motion (framer-motion) pour animations
- Lucide pour icônes, shadcn/ui pour primitives (Button, Accordion, Card, Form…)
- Illustrations: SVG vectoriels custom + Lottie pour 2-3 moments clés (parcours patient, hero)
- Polices: paire premium type "Instrument Serif + Inter" ou "Sora + Inter" (à valider via prototypes)

## Design system

Tokens ajoutés dans `src/styles.css`:
- `--brand` `#0057D9`, `--brand-soft` (bleu très clair), `--brand-ink` (bleu profond)
- `--health` (vert santé), neutres gris clair, blanc dominant
- `--gradient-hero`, `--gradient-card`, `--shadow-soft`, `--shadow-glow`
- `--radius` généreux (1rem+)
- Mode clair uniquement par défaut (mode sombre optionnel plus tard)

Génération de 3 directions design via l'outil de directions, palette et typographie verrouillées sur la charte WOMMAT, puis vous choisissez la composition.

## Architecture des routes

Site one-page scrollable pour le storytelling (cohérent avec les sections du brief), + routes dédiées pour SEO et pages légales:

```
src/routes/
  __root.tsx           shell + header + footer + SEO defaults
  index.tsx            landing complète (toutes les sections 1→13)
  legal.mentions.tsx
  legal.privacy.tsx
  legal.terms.tsx
```

Header sticky avec ancres vers sections (#solution, #fonctionnalites, #faq…) + CTA "Télécharger".

## Sections de la landing (composants)

Un composant par section dans `src/components/sections/`:

1. `HeroSection` — titre, sous-titre, 2 CTAs, animation parcours patient (SVG animé Motion)
2. `PainPointsSection` — 7 problèmes en cartes illustrées, scroll-reveal
3. `SolutionFlowSection` — parcours interactif Patient → Suivi (étapes connectées, animation au scroll)
4. `FeaturesGrid` — 16 cartes fonctionnalités, hover scale, icônes illustrées
5. `HowItWorksTimeline` — timeline verticale animée (10 étapes patient)
6. `UsersSegmentsSection` — 4 cartes (Patients, Structures, Pharmacies, Pros)
7. `KeyNumbersSection` — compteurs animés (intersection observer)
8. `AppDemoSection` — mockup téléphone avec carrousel auto d'écrans
9. `ComparisonSection` — tableau "Sans / Avec WOMMAT"
10. `VisionSection` — vision Sénégal 2050, IA, inclusion
11. `PartnersCarousel` — défilement infini logos placeholder
12. `FaqSection` — Accordion shadcn animé
13. `ContactSection` — formulaire (validation Zod), coordonnées, liens WhatsApp/Facebook/LinkedIn, carte Google Maps (iframe)
14. `Footer` — logo, nav, légal, badges stores, réseaux

Composants partagés: `Header`, `Footer`, `SectionHeading`, `GradientOrb`, `PhoneMockup`, `AnimatedCounter`, `IllustrationXxx`.

## Animations

- Motion: fade-in/slide-up au scroll (`whileInView`), stagger sur grilles
- Parallax léger sur orbes de fond du hero
- Hover scale + glow sur cartes
- Compteurs animés (easing)
- Carrousel partenaires en CSS infinite scroll
- Lottie pour 1-2 moments forts (hero + section solution) — fichiers chargés via lovable-assets
- Respect `prefers-reduced-motion`

## Contenu et données

- Toutes les copies en français (textes du brief intégrés)
- Données structurées (features, FAQ, étapes, chiffres) dans `src/content/wommat.ts` pour faciliter l'édition
- Chiffres clés: valeurs statiques pour le MVP du site. Édition via interface admin = nécessite Lovable Cloud (DB + auth) — **à confirmer**, sinon les chiffres restent éditables dans le fichier de contenu

## SEO et performance

- `head()` par route: title, description, OG, Twitter Card, canonical relatif
- JSON-LD Organization + WebSite sur `__root.tsx`, FAQPage sur la landing
- Images en WebP via `vite-imagetools`, lazy loading natif, preload du hero
- `<link>` polices dans `__root.tsx` (jamais d'`@import` distant)
- `robots.txt` + `sitemap.xml` dans `public/`
- Lighthouse cible >95: pas de JS lourd inutile, animations CSS quand possible

## Accessibilité (WCAG 2.1 AA)

- Tokens contrastés (foreground vs bleu/blanc), focus-visible visible
- `aria-label` sur boutons icônes, `<main>` unique, hiérarchie h1→h3 correcte
- Formulaire avec labels associés et erreurs annoncées
- Carrousels accessibles clavier (pause au focus)

## Logo

Le logo n'est pas fourni. Deux options:
- (a) vous le téléversez et je l'intègre tel quel
- (b) je génère un wordmark "WOMMAT" propre en SVG comme placeholder (à remplacer)

## Formulaire contact

- Validation Zod côté client
- Pour l'envoi réel (email, stockage): nécessite Lovable Cloud + une fonction serveur (ou intégration Resend). **À confirmer** — sinon le bouton affiche un toast de confirmation sans envoi.

## Hors périmètre de cette première itération

- L'application mobile elle-même
- Back-office admin pour éditer les chiffres (nécessite Cloud)
- Envoi réel du formulaire (nécessite Cloud ou service tiers)
- Pages légales: structure créée, contenu juridique à fournir par vous

## Détails techniques

- Pas de `src/pages/`, tout dans `src/routes/`
- Pas de `tailwind.config.js` — tokens dans `@theme` de `src/styles.css`
- Couleurs uniquement via classes sémantiques (`bg-brand`, `text-foreground`), jamais hardcodées
- Composants <200 lignes, découpés par responsabilité
- Génération d'illustrations vectorielles via l'outil image (style flat médical, fond transparent)

## Plan d'exécution

1. Générer 3 directions design (palette/typo WOMMAT verrouillées) → vous choisissez
2. Poser les tokens design + header/footer + shell
3. Construire les sections 1→6 (storytelling principal)
4. Construire les sections 7→14 (preuves + conversion)
5. SEO, accessibilité, polish responsive
6. Pages légales (squelette) + sitemap/robots

## Questions à confirmer avant de construire

1. Logo: vous le fournissez, ou je génère un wordmark placeholder?
2. Lovable Cloud activé? (nécessaire pour: envoi formulaire contact + édition admin des chiffres clés)
3. Liens réels à câbler maintenant (Play Store, App Store, WhatsApp, réseaux sociaux, Google Maps)? Sinon je mets des placeholders `#`.
