import type { Lang } from './data/brands';

export const ui = {
  fr: {
    htmlLang: 'fr',
    siteTitle: 'Carnet Clean by Anaïs',
    description: "Un répertoire de marques engagées, souvent peu connues, avec ce qui est bien et ce qui l'est moins.",
    intro:
      "Bienvenue dans mon carnet d'alternatives aux grandes enseignes. Aucune marque n'est parfaite, mais toutes essaient de faire mieux. Pour chacune, je dis ce qui est bien et ce qui l'est moins.",
    skip: 'Aller au contenu',
    categories: 'Catégories',
    filterLabel: 'Filtrer par catégorie',
    all: 'Tout',
    count: (n: number) => `${n} ${n > 1 ? 'adresses' : 'adresse'}`,
    tested: 'Testée',
    toTry: 'À tester',
    testedSince: (y: number) => `Testée depuis ${y}`,
    favourite: 'Coup de cœur',
    seeDetails: 'Voir la fiche',
    price: 'Prix',
    share: 'Partager',
    shareLong: 'Partager le carnet',
    shared: 'Lien copié',
    themeToDark: 'Activer le thème sombre',
    themeToLight: 'Activer le thème clair',
    otherLang: 'EN',
    otherLangName: 'English',
    backToAll: 'Toutes les adresses',
    verdictTitle: "Ce qui est bien, ce qui l'est moins",
    plus: 'Plus : ',
    minus: 'Moins : ',
    triedTitle: "Ce que j'ai testé",
    productPhoto: 'Photo du produit',
    seeOnSite: 'Voir sur le site',
    goToSite: 'Aller sur le site de la marque',
    newTab: '(nouvel onglet)',
    appScore: (app: string, value: string, date: string) =>
      `${app} : ${value}, consultée le ${date}. C'est la note de l'application, pas la mienne.`,
    footer: 'Une création d’Aplure Studio 💜',
    copyright: '© Carnet Clean 2026',
    onboarding: {
      step: (i: number, n: number) => `Étape ${i} sur ${n}`,
      skip: 'Passer',
      next: 'Suivant',
      done: "C'est parti",
      steps: [
        {
          title: 'Filtrer par catégorie',
          text: 'Choisis un domaine : vêtements, hygiène, maison ou alimentation. « Tout » affiche de nouveau toute la liste.',
        },
        {
          title: 'Testée ou à tester',
          text: "Bordure pleine : je l'utilise depuis un moment. Bordure en tirets et pastille « À tester » : on me l'a conseillée, je ne l'ai pas encore essayée.",
        },
        {
          title: 'La fiche de la marque',
          text: "Ce qui est bien, ce qui l'est moins, les produits que j'ai testés et le lien vers son site.",
        },
      ],
    },
  },
  en: {
    htmlLang: 'en',
    siteTitle: 'Carnet Clean by Anaïs',
    description: "A directory of committed, often little-known brands, with what's good and what's less so.",
    intro:
      "Welcome to my notebook of alternatives to the big names. No brand is perfect, but all of these are trying to do better. For each one, I share what's good and what's less so.",
    skip: 'Skip to content',
    categories: 'Categories',
    filterLabel: 'Filter by category',
    all: 'All',
    count: (n: number) => `${n} ${n > 1 ? 'brands' : 'brand'}`,
    tested: 'Tried',
    toTry: 'To try',
    testedSince: (y: number) => `Tried since ${y}`,
    favourite: 'Favourite',
    seeDetails: 'See details',
    price: 'Price',
    share: 'Share',
    shareLong: 'Share the notebook',
    shared: 'Link copied',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    otherLang: 'FR',
    otherLangName: 'Français',
    backToAll: 'All brands',
    verdictTitle: "What's good, what's less so",
    plus: 'Plus: ',
    minus: 'Minus: ',
    triedTitle: "What I've tried",
    productPhoto: 'Product photo',
    seeOnSite: 'See on their website',
    goToSite: "Go to the brand's website",
    newTab: '(new tab)',
    appScore: (app: string, value: string, date: string) =>
      `${app}: ${value}, checked on ${date}. That's the app's score, not mine.`,
    footer: 'Made by Aplure Studio 💜',
    copyright: '© Carnet Clean 2026',
    onboarding: {
      step: (i: number, n: number) => `Step ${i} of ${n}`,
      skip: 'Skip',
      next: 'Next',
      done: "Let's go",
      steps: [
        {
          title: 'Filter by category',
          text: 'Pick an area: clothing, personal care, home or food. “All” shows the whole list again.',
        },
        {
          title: 'Tried or to try',
          text: "Solid border: I've used it for a while. Dashed border and “To try” label: it was recommended to me, I haven't tried it yet.",
        },
        {
          title: "The brand's page",
          text: "What's good, what's less so, the products I've tried and a link to their website.",
        },
      ],
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/** Adresse de l'accueil et d'une fiche, dans chaque langue. */
export const homePath = (lang: Lang) => (lang === 'fr' ? '/' : '/en/');
export const brandPath = (lang: Lang, slug: string) =>
  lang === 'fr' ? `/marques/${slug}/` : `/en/brands/${slug}/`;
