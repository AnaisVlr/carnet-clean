# Carnet Clean

Un répertoire tout simple de marques engagées, en français et en anglais. Site statique fait avec [Astro](https://astro.build), sur le design system Aplure.

## Lancer le site

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # génère le site dans dist/
```

## Ajouter ou modifier une marque

Tout le contenu est dans `src/data/brands.ts`. Copier un bloc de marque, changer le `slug` (il sert dans l'adresse de la fiche) et remplir chaque texte en `fr` et en `en`.

- `tested: true` donne une carte « Testée » ; `false` une carte « À tester » (bordure en tirets).
- `favourite: true` ajoute la pastille « Coup de cœur » (aussi possible sur un produit).
- `plus` et `minus` s'affichent en alternance, pour qu'ils pèsent autant.
- `appScore` sur un produit : la note d'une application, toujours avec sa date.

Les textes de l'interface sont dans `src/i18n.ts`.

## Organisation

- `src/pages/` : accueil (`/`, `/en/`) et fiches (`/marques/<slug>/`, `/en/brands/<slug>/`)
- `src/components/` : carte de marque, page d'accueil, fiche, onboarding
- `src/styles/global.css` : tokens Aplure (clair et sombre), boutons, tags, pastilles

Le JavaScript est réduit au minimum : filtres, thème, partage et onboarding (affiché une seule fois, à la première visite).
