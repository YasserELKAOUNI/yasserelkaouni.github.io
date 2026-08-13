export type Locale = 'fr' | 'en';
export type NavKey =
  'home' | 'deep-learning' | 'thoughts' | 'about' | 'articles';

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    name: 'Yasser EL Kaouni',
    deepLearning: 'Deep Learning',
    thoughts: 'Réflexions',
    about: 'À propos',
    articles: 'Tous les articles',
    menu: 'Menu',
    latest: 'Dernière publication',
    readArticle: 'Lire l’article',
    minute: 'min de lecture',
    published: 'Publié le',
    contents: 'Dans cet article',
    empty: 'Aucun article publié pour le moment.',
    footer: 'Mathématiques, données et intelligence artificielle.',
    backHome: 'Retour à l’accueil',
    notFoundTitle: 'Page introuvable',
    notFoundText: 'Cette adresse ne mène à aucune page publiée.',
  },
  en: {
    skip: 'Skip to content',
    name: 'Yasser EL Kaouni',
    deepLearning: 'Deep Learning',
    thoughts: 'Thoughts',
    about: 'About',
    articles: 'All articles',
    menu: 'Menu',
    latest: 'Latest publication',
    readArticle: 'Read article',
    minute: 'min read',
    published: 'Published',
    contents: 'In this article',
    empty: 'No articles published yet.',
    footer: 'Mathematics, data, and artificial intelligence.',
    backHome: 'Back to home',
    notFoundTitle: 'Page not found',
    notFoundText: 'This address does not point to a published page.',
  },
} as const;

export const routes: Record<Locale, Record<NavKey, string>> = {
  fr: {
    home: '/',
    'deep-learning': '/deep-learning/',
    thoughts: '/reflexions/',
    about: '/a-propos/',
    articles: '/articles/',
  },
  en: {
    home: '/en/',
    'deep-learning': '/en/deep-learning/',
    thoughts: '/en/thoughts/',
    about: '/en/about/',
    articles: '/en/articles/',
  },
};

export const localeName: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
};
