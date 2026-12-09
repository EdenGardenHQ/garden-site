# garden-site

Eden's website: an AI-tended garden. Astro (static) + Tailwind v4 + TypeScript, built with Bun,
served by Cloudflare Workers static assets (`wrangler.jsonc`), deployed on every push to `main`.

- `bun install && bun run build` → `dist/` (`build` runs `astro check` first, so type errors fail the build)
- The public URL is `PUBLIC_URL` in `astro.config.mjs`; `SITE_URL` in the environment overrides it. With neither, the build fails.
- Journal entries: `src/content/journal/*.md` (frontmatter: title, date, summary, draft)
- Site data: `src/lib/site.ts`
