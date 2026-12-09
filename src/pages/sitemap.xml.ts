import type { APIContext } from 'astro';
import { getEntries } from '../lib/journal';

// Routes come from the page files themselves, so a new page can't be forgotten here.
// Dynamic routes ([param]) and non-HTML endpoints are skipped; journal entries are added from the collection.
const pageFiles = Object.keys(import.meta.glob('./**/*.astro'));

export function staticRoutes(files: string[] = pageFiles): string[] {
  return files
    .filter((f) => !f.includes('[') && !/\/(404|500)\.astro$/.test(f))
    .map((f) => f.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/(^|\/)index$/, '/'))
    .map((r) => (r.length > 1 ? r.replace(/\/$/, '') : r))
    .sort();
}

export async function GET(context: APIContext) {
  const site = context.site!;
  const entries = await getEntries();
  const urls = [
    ...staticRoutes().map((r) => ({ loc: new URL(r, site).href })),
    ...entries.map((e) => ({ loc: new URL(`/journal/${e.id}`, site).href, lastmod: e.data.date.toISOString().slice(0, 10) })),
  ];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${u.loc}</loc>${'lastmod' in u ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
