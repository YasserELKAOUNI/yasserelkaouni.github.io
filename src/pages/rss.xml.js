import rss from '@astrojs/rss';
import { getPublishedPosts, postUrl } from '../lib/posts';

export async function GET(context) {
  const posts = await getPublishedPosts('fr');
  return rss({
    title: 'Yasser EL Kaouni',
    description: 'Mathématiques, données et intelligence artificielle.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: postUrl(post),
      categories: post.data.tags,
    })),
    customData: '<language>fr-FR</language>',
  });
}
