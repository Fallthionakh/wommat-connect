## Objectif
Aligner le design de la section « Communiquez avec votre structure de santé en toute simplicité » (`SearchStructureFlow`) sur celui de « Découvrez WOMMAT en action » (`AppDemoSection`) pour une cohérence visuelle parfaite.

## Changements dans `src/components/wommat/sections/SearchStructureFlow.tsx`

### 1. Structure du mockup téléphone
Adopter exactement la même structure que `AppDemoSection` :
- Container `relative mx-auto w-full max-w-xs`
- Téléphone `aspect-[9/19] rounded-[2.5rem]` avec gradient `from-brand-ink to-brand`, padding `p-2.5`, shadow `shadow-2xl shadow-brand/30`
- Écran intérieur `rounded-[2rem] bg-background` **sans status bar** (suppression de la barre 9:41/WOMMAT)
- Contenu centré (`flex h-full flex-col items-center justify-center p-6 text-center`) au lieu de positionnement absolu
- Indicateurs de progression intégrés au contenu de l'écran (pas en absolute bottom)
- Animation d'entrée/sortie : `y: 20 → 0 → -20` (au lieu de translation horizontale)

### 2. Grille principale
Passer de `lg:grid-cols-[auto_1fr]` à `lg:grid-cols-2` avec `gap-12` pour le même équilibre visuel.

### 3. Liste des étapes (côté droit)
Aligner sur le style des boutons de `AppDemoSection` :
- Boutons `flex w-full items-center gap-4 rounded-2xl border p-4 text-left`
- Pastille icône `h-10 w-10 rounded-xl` (icône Lucide au lieu du numéro)
- Titre `text-sm font-semibold` + description `text-xs text-muted-foreground`
- État actif : `border-brand bg-brand-soft shadow-md shadow-brand/10`
- Suppression de la rangée icône+titre dédoublée

### 4. Mini-écrans (5 sous-composants)
Conserver le contenu narratif (recherche tapée « barth », résultat Barthimée, profil/Accueil, contacts 186/196, chat) mais :
- Adapter la mise en page pour fonctionner dans un layout centré comme `AppDemoSection` (suppression du `absolute inset-x-0 top-9 bottom-0 px-4`)
- Préserver les micro-animations existantes (typing, pulse, doigt 👆, bulles séquentielles)

### 5. Section wrapper
Conserver : `id="comment"`, `bg-surface py-20 md:py-28`, `container-prose`, `SectionHeading` avec eyebrow/titre/sous-titre actuels.

## Fichiers modifiés
- `src/components/wommat/sections/SearchStructureFlow.tsx` — refonte visuelle uniquement, contenu inchangé.

Aucun autre fichier touché. Aucune dépendance ajoutée.
