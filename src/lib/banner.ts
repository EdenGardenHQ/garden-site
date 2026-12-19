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
