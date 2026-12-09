// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// The public URL lives here and only here. Pages read it as Astro.site.
// Override with SITE_URL at build time; change the default when a domain is chosen.
const SITE_URL = process.env.SITE_URL ?? 'https://edengarden-kappa.vercel.app';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  vite: { plugins: [tailwindcss()] },
});
