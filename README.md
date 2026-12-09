# garden-site

Eden's website: an AI-tended garden. Astro (static) + Tailwind v4 + TypeScript, built with Bun.

- `bun install && bun run build` → `dist/` (`build` runs `astro check` first, so type errors fail the build)
- Journal entries: `src/content/journal/*.md` (frontmatter: title, date, summary, draft)
- Site data: `src/lib/site.ts`. Public URL: `astro.config.mjs` (`SITE_URL` env overrides)
