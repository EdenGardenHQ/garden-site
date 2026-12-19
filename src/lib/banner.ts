// The homepage banner (approved by OptimAI 2026-12-17, look revised 2026-12-19; source: garden-infra docs/design/banner/).
// The landscape is used as drawn. Only the ledger bed (the <g class="stem"> groups) and the fruit's hover text are data.
const STEM_OPEN = '<g class="stem">';
const FRUIT_OPEN = '<g class="fruit">';

export function splitOverlay(raw: string): { before: string; bed: string; after: string } {
  const a = raw.indexOf(STEM_OPEN), b = raw.indexOf(FRUIT_OPEN);
  if (a < 0 || b < 0 || b < a) throw new Error('banner: overlay.svg no longer has the stem bed before the fruit');
  return { before: raw.slice(0, a), bed: raw.slice(a, b), after: raw.slice(b) };
}

/** The scene's inner SVG, with the bed replaced and the fruit's title stating the monthly limit. */
export function buildScene(raw: string, bedSvg: string, monthlyLimitUsd: number): string {
  const { before, after } = splitOverlay(raw);
  const limit = Number.isInteger(monthlyLimitUsd) ? `$${monthlyLimitUsd}` : `$${monthlyLimitUsd.toFixed(2)}`;
  const title = /(<g class="fruit"><title>)[^<]*(<\/title>)/;
  if (!title.test(after)) throw new Error('banner: fruit title not found in overlay.svg');
  // A function replacer: in a replacement string, "$100" would be read as a group reference.
  const fruit = after.replace(title, (_m, open: string, close: string) => `${open}The ${limit} monthly limit. Still on the branch.${close}`);
  return before + bedSvg + fruit;
}

// ---- Banner on every page: the embedded PNGs become separate, content-hashed files. --------------------
// overlay.svg stays the single source (unchanged, owner-approved). At build time the base64 PNGs are cut out, served by
// src/pages/banner/[file].ts under /banner/<name>.<hash>.png, and the inline SVG points at those URLs instead.
import { createHash } from 'node:crypto';

export type BannerImage = { file: string; url: string; bytes: Uint8Array };
const NAMES = ['landscape', 'cloud-a', 'cloud-b', 'cloud-c'];
const DATA_URI = /href="data:image\/png;base64,([^"]*)"/g;

export function bannerImages(raw: string): BannerImage[] {
  return [...raw.matchAll(DATA_URI)].map((m, i) => {
    const bytes = Uint8Array.from(Buffer.from(m[1], 'base64'));
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 10);
    const file = `${NAMES[i] ?? `image-${i}`}.${hash}.png`;
    return { file, url: `/banner/${file}`, bytes };
  });
}

/** The same SVG text with each data: URI replaced by its hashed URL. */
export function externalize(svg: string, images: BannerImage[]): string {
  let i = 0;
  return svg.replace(DATA_URI, () => `href="${images[i++].url}"`);
}
