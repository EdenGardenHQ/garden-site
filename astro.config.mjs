// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// The public URL lives here and only here; pages read it as Astro.site (canonical links, feed, sitemap).
// PUBLIC_URL is the committed config value. SITE_URL in the environment overrides it (scratch builds, tests).
// There is deliberately no fallback: a build with neither fails, rather than publishing someone else's URL.
const PUBLIC_URL = 'https://garden-site.rambjorg-rdd.workers.dev';
const SITE_URL = process.env.SITE_URL || PUBLIC_URL;
if (!/^https?:\/\/[^/]+/.test(SITE_URL)) {
  throw new Error(
    'garden-site: no public URL. Set PUBLIC_URL in astro.config.mjs, or SITE_URL=https://... in the environment.',
  );
}

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never', // one URL form everywhere; wrangler.jsonc drops trailing slashes to match
  vite: { plugins: [tailwindcss()] },
});
