# Design — FanBase Studio Ghibli

Univers : **Kamishibaï**, le théâtre de papier des conteurs ambulants. Le site est le *butai* (cadre en bois laqué) ; chaque film, personnage et lieu est une planche peinte glissée dedans.

## Couleurs (tokens `@theme` dans `src/index.css`)

| Rôle | Token | Valeur |
|---|---|---|
| Fond bois | `wood-900` / `wood-950` | `#24160f` / `#1a0f0a` |
| Cadre bois | `wood-700`, `wood-500`, `wood-800` | `#553424`, `#8a5a3c`, `#3a2418` |
| Papier des planches | `paper` / `paper-dim` | `#f7f1e6` / `#ebe1cf` |
| Encre | `ink` / `ink-soft` | `#1d1410` / `#5e4a3d` |
| Filets | `rule` | `#cdbfa8` |
| Films | `kaki` / `kaki-deep` | `#b4442c` / `#8e3220` |
| Personnages | `indigo` / `indigo-deep` | `#26446c` / `#1a3152` |
| Lieux | `moss` / `moss-deep` | `#4a6630` / `#364b22` |
| État actif, focus, sélection | `mustard` | `#e2b13c` |

Règle de correspondance : une couleur par type d'entrée, partout (fond de scène de la rubrique, bandeau des cartes, étiquettes de liens). Le papier sur kaki, indigo ou mousse passe AA (≥ 4,9:1).

## Typographie

- Titres : **Dela Gothic One** (400), auto-hébergée dans `public/fonts/`.
- Texte : **Zen Kaku Gothic New** (400, 700).
- Titre original japonais en écriture verticale (`writing-mode: vertical-rl`) sur la fiche film, à partir de `lg`.
- Les chiffres (années, notes, durées) sont en `tabular-nums`.

## Composants (`@layer components`)

- `.lintel` : bandeau en bois du haut ; `.plaque` : liens de navigation en plaques de papier, la plaque active est moutarde.
- `.butai` + `data-section` : cadre en bois et scène peinte, couleur selon la rubrique.
- `.planche` : carte de papier, coins carrés, bord encre 2px, ombre portée douce. `.planche-lien` : toute la carte est cliquable via le lien du titre.
- `.bandeau-film|personnage|lieu` : bandeau peint en tête de carte et de fiche.
- `.credits` : lignes séparées par des filets. `.cases` : données d'une fiche dans des cases fixes.
- `.correspondances` + `.vers-film|vers-personnage` : étiquettes de liens colorées par type.
- `.retour`, `.champ`, `.etiquette`, `.porte` : lien retour, champs, libellés, grandes portes de l'accueil.

## Mouvement

- Geste signature : à chaque changement de page, la planche glisse dans le cadre (`planche-glisse`, 0,6 s, `--ease-pull`).
- Survol : les planches se soulèvent (−6px), les portes glissent vers la droite.
- `prefers-reduced-motion` coupe animations et transitions.

## Interdits

Pas de coins arrondis, pas de dégradé de texte, pas d'ombre dure décalée, pas de bandeau sur un seul côté d'une carte.
