// Le contenu du carnet. Pour ajouter une marque : copier un bloc et l'adapter.
// Chaque texte existe en français (fr) et en anglais (en).

export type Lang = 'fr' | 'en';
export type Text = Record<Lang, string>;

export type CategoryId = 'vetements' | 'hygiene' | 'maison' | 'alimentation';

export const categories: { id: CategoryId; label: Text }[] = [
  { id: 'vetements', label: { fr: 'Vêtements', en: 'Clothing' } },
  { id: 'hygiene', label: { fr: 'Hygiène', en: 'Personal care' } },
  { id: 'maison', label: { fr: 'Maison', en: 'Home' } },
  { id: 'alimentation', label: { fr: 'Alimentation', en: 'Food' } },
];

export interface Product {
  name: Text;
  since: Text;
  comment: Text;
  favourite?: boolean;
  /** Note d'une application (Yuka, Clear Fashion…), toujours datée. */
  appScore?: { app: string; value: string; date: Text };
  url?: string;
}

export interface Brand {
  slug: string;
  name: string;
  category: CategoryId;
  /** true : testée. false : à tester. */
  tested: boolean;
  /** Année depuis laquelle la marque est testée. */
  since?: number;
  favourite?: boolean;
  price: '€' | '€€' | '€€€';
  url: string;
  tags: Text[];
  summary: Text;
  recommendation: Text;
  plus: Text[];
  minus: Text[];
  products: Product[];
}

// Marques fictives, en attendant les vraies adresses.
export const brands: Brand[] = [
  {
    slug: 'atelier-lin',
    name: 'Atelier Lin',
    category: 'vetements',
    tested: true,
    since: 2024,
    price: '€€',
    url: 'https://example.com',
    tags: [
      { fr: 'Made in France', en: 'Made in France' },
      { fr: 'Lin', en: 'Linen' },
      { fr: 'Réparable', en: 'Repairable' },
    ],
    summary: {
      fr: 'Je porte leurs t-shirts depuis deux ans. Simple, solide, fabriqué près de chez moi.',
      en: "I've worn their t-shirts for two years. Simple, sturdy, made close to home.",
    },
    recommendation: {
      fr: 'Je porte leurs t-shirts depuis deux ans. Simple, solide, fabriqué près de chez moi. Je les ai lavés une centaine de fois, ils tiennent.',
      en: "I've worn their t-shirts for two years. Simple, sturdy, made close to home. They've been through a hundred washes and still hold up.",
    },
    plus: [
      { fr: 'Fabriqué dans les Vosges', en: 'Made in the Vosges' },
      { fr: "Lin français, peu d'eau à la culture", en: 'French linen, grown with little water' },
      { fr: 'Atelier de réparation gratuit', en: 'Free repair workshop' },
    ],
    minus: [
      { fr: 'Prix élevé : 45 € le t-shirt', en: 'Pricey: €45 a t-shirt' },
      { fr: 'Peu de tailles au-delà du XL', en: 'Few sizes above XL' },
    ],
    products: [
      {
        name: { fr: 'Le t-shirt basique', en: 'The basic t-shirt' },
        since: { fr: 'Testé depuis 2024', en: 'Tried since 2024' },
        comment: {
          fr: 'Je porte le mien depuis deux ans, il a gardé sa forme.',
          en: "I've worn mine for two years, it kept its shape.",
        },
        favourite: true,
        url: 'https://example.com',
      },
      {
        name: { fr: 'La chemise en lin', en: 'The linen shirt' },
        since: { fr: 'Testée depuis 2025', en: 'Tried since 2025' },
        comment: { fr: "Fraîche l'été, un peu raide au début.", en: 'Cool in summer, a bit stiff at first.' },
        url: 'https://example.com',
      },
      {
        name: { fr: 'Le pull en laine', en: 'The wool jumper' },
        since: { fr: 'Testé depuis 2025', en: 'Tried since 2025' },
        comment: { fr: 'Chaud sans gratter. Je le recouds au coude.', en: "Warm and not itchy. I've mended the elbow." },
        url: 'https://example.com',
      },
    ],
  },
  {
    slug: 'savonnerie-du-coin',
    name: 'Savonnerie du Coin',
    category: 'hygiene',
    tested: true,
    since: 2023,
    favourite: true,
    price: '€',
    url: 'https://example.com',
    tags: [
      { fr: 'Sans emballage', en: 'Packaging-free' },
      { fr: 'Artisanal', en: 'Handmade' },
    ],
    summary: {
      fr: 'Le savon qui a remplacé tous mes flacons. Dure trois mois.',
      en: 'The soap that replaced all my bottles. Lasts three months.',
    },
    recommendation: {
      fr: 'Le savon qui a remplacé tous mes flacons : corps, mains, et même shampoing. Un pain dure trois mois.',
      en: 'The soap that replaced all my bottles: body, hands, even shampoo. One bar lasts three months.',
    },
    plus: [
      { fr: 'Saponifié à froid', en: 'Cold-process soap' },
      { fr: 'Aucun emballage plastique', en: 'No plastic packaging' },
    ],
    minus: [{ fr: 'Fond vite sans porte-savon', en: 'Melts fast without a soap dish' }],
    products: [],
  },
  {
    slug: 'bocal-et-co',
    name: 'Bocal & Co',
    category: 'alimentation',
    tested: false,
    price: '€€',
    url: 'https://example.com',
    tags: [
      { fr: 'Vrac', en: 'Bulk' },
      { fr: 'Consigne', en: 'Returnable' },
    ],
    summary: {
      fr: "Une épicerie en vrac qui livre en consigne. On me l'a conseillée.",
      en: 'A bulk grocer that delivers in returnable jars. A friend recommended it.',
    },
    recommendation: {
      fr: "Une épicerie en vrac qui livre dans des bocaux consignés. On me l'a conseillée, je ne l'ai pas encore essayée.",
      en: "A bulk grocer that delivers in returnable jars. It was recommended to me, I haven't tried it yet.",
    },
    plus: [{ fr: 'Bocaux consignés', en: 'Returnable jars' }],
    minus: [{ fr: 'Livraison seulement en Île-de-France', en: 'Delivers only around Paris' }],
    products: [],
  },
  {
    slug: 'les-chaussettes-tetues',
    name: 'Les Chaussettes Têtues',
    category: 'vetements',
    tested: true,
    since: 2022,
    favourite: true,
    price: '€€€',
    url: 'https://example.com',
    tags: [
      { fr: 'Garantie à vie', en: 'Lifetime guarantee' },
      { fr: 'Laine', en: 'Wool' },
    ],
    summary: {
      fr: 'Garanties à vie : on renvoie la paire trouée, ils la reprisent.',
      en: 'Lifetime guarantee: send back a worn pair, they darn it.',
    },
    recommendation: {
      fr: "Garanties à vie : on renvoie la paire trouée, ils la reprisent. J'en ai renvoyé deux, revenues en dix jours.",
      en: 'Lifetime guarantee: send back a worn pair, they darn it. I sent two back, they came home in ten days.',
    },
    plus: [
      { fr: 'Reprisage gratuit à vie', en: 'Free darning for life' },
      { fr: 'Laine mérinos non mulesée', en: 'Mulesing-free merino' },
    ],
    minus: [{ fr: 'Chères à l\'achat', en: 'Expensive up front' }],
    products: [],
  },
  {
    slug: 'maison-brindille',
    name: 'Maison Brindille',
    category: 'maison',
    tested: false,
    price: '€',
    url: 'https://example.com',
    tags: [
      { fr: 'Compostable', en: 'Compostable' },
      { fr: 'Made in France', en: 'Made in France' },
    ],
    summary: {
      fr: 'Des éponges et brosses en fibres végétales. Vue chez une amie.',
      en: "Sponges and brushes made of plant fibres. Spotted at a friend's.",
    },
    recommendation: {
      fr: "Des éponges et brosses en fibres végétales. Je l'ai vue chez une amie, je ne l'ai pas encore essayée.",
      en: "Sponges and brushes made of plant fibres. I spotted it at a friend's, I haven't tried it yet.",
    },
    plus: [{ fr: 'Compostables en fin de vie', en: 'Compostable at end of life' }],
    minus: [],
    products: [],
  },
  {
    slug: 'le-drap-sage',
    name: 'Le Drap Sage',
    category: 'maison',
    tested: true,
    since: 2021,
    price: '€€€',
    url: 'https://example.com',
    tags: [
      { fr: 'Lin', en: 'Linen' },
      { fr: 'Made in France', en: 'Made in France' },
    ],
    summary: {
      fr: 'Des draps en lin lavé qui durent. Les miens ont cinq ans.',
      en: 'Washed linen sheets that last. Mine are five years old.',
    },
    recommendation: {
      fr: 'Des draps en lin lavé qui durent. Les miens ont cinq ans et sont plus doux qu\'au premier jour.',
      en: 'Washed linen sheets that last. Mine are five years old and softer than on day one.',
    },
    plus: [
      { fr: 'Tissés en France', en: 'Woven in France' },
      { fr: 'Très durables', en: 'Very long-lasting' },
    ],
    minus: [{ fr: 'Prix élevé', en: 'High price' }],
    products: [],
  },
];
