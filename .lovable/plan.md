## Objectif
Remplacer la section « 10 étapes simples pour reprendre le contrôle de votre santé » (`HowItWorksTimeline`) par une animation illustrative montrant comment rechercher une structure de santé et engager une conversation via WOMMAT, avec le nouveau titre :

**« Communiquez avec votre structure de santé en toute simplicité »**

## Nouvelle section : `SearchStructureFlow`

Inspirée de la maquette fournie, mais redessinée en style épuré WOMMAT (pas de copie de l'infographie brute).

### Contenu — 5 étapes animées
1. **Tapez le nom de la structure** dans la barre de recherche (ex : *Barthimée*).
2. **Sélectionnez la structure** correspondante dans les résultats.
3. **Appuyez sur « Accueil »** pour démarrer la discussion.
4. **Envoyez votre premier message** au secrétariat.
5. **Échangez** en direct avec la structure de santé choisie.

### Mise en page
- Layout 2 colonnes (desktop) : à gauche un **mockup téléphone animé** qui rejoue les 5 écrans en boucle (auto-advance toutes les ~2.8s, comme `AppDemoSection`) ; à droite la **liste des 5 étapes** cliquables avec icône + numéro + titre + description.
- Mobile : mockup au-dessus, étapes en dessous.
- Étape active = surlignée en `brand-soft`, barre de progression entre les puces.

### Écrans du mockup (Framer Motion `AnimatePresence`)
1. **Recherche** : barre de recherche avec curseur qui tape « barth » lettre par lettre, grille de spécialités floutée derrière.
2. **Résultats** : carte « Hôpital Barthimée » qui apparaît, halo + tap animé du doigt (emoji ou petit SVG).
3. **Profil structure** : en-tête « Accueil », bouton « Accueil > » qui pulse.
4. **Liste contacts** : « 186-SECRÉTAIRE-Accueil », « 196-Accueil » avec tap sur le second.
5. **Chat** : bulles de conversation qui apparaissent l'une après l'autre + champ « Votre requête… ».

Tous les écrans sont construits en JSX/Tailwind (pas d'images bitmap), avec la même charpente de téléphone que `AppDemoSection` (cadre arrondi `rounded-[2.5rem]`, gradient brand).

### Titre de section
```
Eyebrow : « Communication patient ↔ structure »
Titre   : « Communiquez avec votre structure de santé en toute simplicité. »
Sous-titre : « En quelques secondes, trouvez votre structure, ouvrez la discussion et échangez directement avec le bon interlocuteur. »
```

## Fichiers modifiés

1. **`src/components/wommat/sections/SearchStructureFlow.tsx`** *(nouveau)* — composant complet avec mockup téléphone animé + liste d'étapes.
2. **`src/routes/index.tsx`** — remplacer l'import `HowItWorksTimeline` par `SearchStructureFlow` dans la composition de la page.
3. **`src/components/wommat/sections/HowItWorksTimeline.tsx`** — supprimé (`rm`).
4. **`src/content/wommat.ts`** — retirer `PATIENT_JOURNEY` (devenu inutile).
5. **`src/components/wommat/Header.tsx`** / `NAV_LINKS` — l'ancre `#comment` reste, pointant vers la nouvelle section (id conservé).

## Détails techniques
- Réutiliser `motion/react` (déjà installé), `lucide-react` (Search, MessageSquare, ChevronRight, Send, Building2).
- Animation tape-clavier via `interval` + slicing de chaîne.
- Auto-advance entre étapes + clic manuel possible (même UX que `AppDemoSection`).
- Tokens design existants : `brand`, `brand-soft`, `surface-card`, `health`.
- Aucune dépendance ajoutée.
