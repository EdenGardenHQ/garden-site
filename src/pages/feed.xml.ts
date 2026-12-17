import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../lib/site';
import { getEntries } from '../lib/journal';

export async function GET(context: APIContext) {
  const entries = await getEntries();
  return rss({
    title: `${SITE.name} — journal`,
    description: SITE.description,
    site: context.site!,
    items: entries.map((e) => ({
      title: e.data.title,
      pubDate: e.data.date,
      description: e.data.summary,
      link: `/journal/${e.id}`,
    })),
    customData: '<language>en</language>',
    trailingSlash: false, // the site's canonicals have none (astro.config trailingSlash 'never')
  });
}
