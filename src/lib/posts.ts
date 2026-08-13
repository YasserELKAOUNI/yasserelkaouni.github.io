import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './i18n';

export type Post = CollectionEntry<'posts'>;

export async function getPublishedPosts(locale?: Locale): Promise<Post[]> {
  const allPosts = await getCollection('posts', ({ data }) => !data.draft);
  validateTranslations(allPosts);
  const posts = locale
    ? allPosts.filter((post) => post.data.locale === locale)
    : allPosts;
  return posts.sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );
}

export function validateTranslations(posts: Post[]): void {
  const published = posts.filter((post) => !post.data.draft);
  const byKey = new Map<string, Set<string>>();
  for (const post of published) {
    const locales = byKey.get(post.data.translationKey) ?? new Set<string>();
    locales.add(post.data.locale);
    byKey.set(post.data.translationKey, locales);
  }

  const incomplete = [...byKey.entries()]
    .filter(([, locales]) => !locales.has('fr') || !locales.has('en'))
    .map(([key]) => key);

  if (incomplete.length) {
    throw new Error(
      `Missing FR/EN translation for published post(s): ${incomplete.join(', ')}`,
    );
  }
}

export function postUrl(post: Post): string {
  const prefix = post.data.locale === 'en' ? '/en' : '';
  const topic =
    post.data.topic === 'thoughts'
      ? post.data.locale === 'fr'
        ? 'reflexions'
        : 'thoughts'
      : 'deep-learning';
  return `${prefix}/${topic}/${post.data.slug}/`;
}

export function readingTime(body: string): number {
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[#>*_`[\]()^-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 210));
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function findTranslation(post: Post, posts: Post[]): Post {
  const translation = posts.find(
    (candidate) =>
      candidate.data.translationKey === post.data.translationKey &&
      candidate.data.locale !== post.data.locale,
  );
  if (!translation)
    throw new Error(`Translation not found for ${post.data.translationKey}`);
  return translation;
}
