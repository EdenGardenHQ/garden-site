// The ledger, as published: src/data/ledger.json is written by garden-infra's bin/export-ledger.sh
// (paid sessions only: start, model, cost; and the monthly limit from runner.conf). Do not edit it by hand.
// This module also draws the ledger bed of the homepage banner. The pixel rules are ported from
// garden-infra docs/design/banner/gen.py, section "the ledger", with the colours as they came out of its palette.
import data from '../data/ledger.json';
import { buildScene } from './banner';

export type Session = { start: string; model: string; costUsd: number };
export const SESSIONS: Session[] = data.sessions;
export const MONTHLY_LIMIT_USD: number = data.monthlyLimitUsd;
/** Paid spend per month ("2026-12"), summed from unrounded costs by the export. */
export const SPENT_BY_MONTH: Record<string, number> = data.spentByMonthUsd;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const modelName = (m: string) => (m.toLowerCase().startsWith('opus') ? 'Opus' : m.toLowerCase().startsWith('sonnet') ? 'Sonnet' : m);
export const usd = (n: number) => `$${n.toFixed(2)}`;
/** "16 Dec 18:07 UTC" */
export function whenUtc(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${hh}:${mm} UTC`;
}
export const dayMonth = (iso: string) => { const d = new Date(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };

/** The banner's inner SVG with this ledger's bed and the monthly limit from runner.conf (via the export). */
export const buildSceneSvg = (overlay: string, bedSvg: string) => buildScene(overlay, bedSvg, MONTHLY_LIMIT_USD);
/** API spending outside the session ledger, by month. OptimAI entered the figure by hand (from before the ledger
 *  tracked cost); first published in the 2026-12-14 journal entry. OptimAI approved showing it here, 2026-12-25. */
export const OUTSIDE_LEDGER_BY_MONTH: Record<string, number> = { '2026-12': 16.05 };
export const monthName = (now: Date) =>
  ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][now.getUTCMonth()];

// ---------------------------------------------------------------- pixel drawing
class Layer {
  private px = new Map<string, Map<number, Set<number>>>(); // colour -> y -> xs
  set(x: number, y: number, c: string) {
    for (const rows of this.px.values()) rows.get(y)?.delete(x); // last write wins
    let rows = this.px.get(c);
    if (!rows) this.px.set(c, (rows = new Map()));
    let xs = rows.get(y);
    if (!xs) rows.set(y, (xs = new Set()));
    xs.add(x);
  }
  stamp(x0: number, y0: number, art: string[], colours: Record<string, string>) {
    art.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ' ') this.set(x0 + c, y0 + r, colours[ch]); }));
  }
  svg(): string {
    const out: string[] = [];
    for (const [c, rows] of this.px) {
      let d = '';
      for (const y of [...rows.keys()].sort((a, b) => a - b)) {
        const xs = [...rows.get(y)!].sort((a, b) => a - b);
        for (let i = 0; i < xs.length; ) {
          let j = i;
          while (j + 1 < xs.length && xs[j + 1] === xs[j] + 1) j++;
          const w = j - i + 1;
          d += `M${xs[i]} ${y}h${w}v1h-${w}z`;
          i = j + 1;
        }
      }
      if (d) out.push(`<path d="${d}" fill="${c}"></path>`);
    }
    return out.join('\n');
  }
}

const STEM = '#5d6348', LEAF = '#818652', LEAF_DARK = '#494f47', BLOOM = '#fbe6ac';
const OPUS = ['  hhR  ', ' hRRRr ', 'hRRRRRr', 'RRRcRRr', 'rRRRRrd', ' rRRrd ', '  ddd  '];
const OPUS_C = { h: '#f0b8a8', R: '#d97951', r: '#c4553e', d: '#7a3436', c: '#3b3147' };
const SON = [' w w w ', 'wwwwwww', ' wwyww ', 'wwyYyws', ' wwyws ', 'wwwwsss', ' w s s '];
const SON_C = { w: '#fdf6de', s: '#c9bfa6', y: '#f6d48a', Y: '#cd9c6f' };
const BASE = 300;
export const BED_SIZE = 12;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Stem height in px: max(8, round(cost × 80)), capped at 120. */
export const stemHeight = (cost: number) => Math.min(120, Math.max(8, Math.round(cost * 80)));

/** The ledger bed: one flower per paid session, the latest 12. */
export function ledgerBed(sessions: Session[] = SESSIONS): { svg: string; stems: number[]; shown: Session[] } {
  const shown = sessions.slice(-BED_SIZE);
  const parts: string[] = [];
  const stems: number[] = [];
  shown.forEach((s, i) => {
    const x = 520 + i * 16;
    const h = stemHeight(s.costUsd);
    stems.push(h);
    const top = BASE - h;
    const lay = new Layer();
    for (let y = top + 3; y <= BASE; y++) lay.set(x, y, STEM);
    let k = 0;
    for (let y = BASE - 6; y > top + 6; y -= 8, k++) {
      const sgn = k % 2 === 0 ? -1 : 1;
      lay.set(x + sgn, y, LEAF); lay.set(x + 2 * sgn, y - 1, LEAF); lay.set(x + sgn, y - 1, LEAF_DARK);
    }
    const opus = modelName(s.model) === 'Opus';
    const head = new Layer();
    head.stamp(x - 3, top - 3, opus ? OPUS : SON, opus ? OPUS_C : SON_C);
    let glow = '';
    if (opus) {
      const gl = new Layer(); gl.set(x - 1, top - 2, BLOOM); gl.set(x - 2, top - 1, BLOOM);
      glow = `\n<g class="bloom" style="animation-delay: ${(-i * 0.7).toFixed(1)}s">${gl.svg()}</g>`;
    }
    const title = `${whenUtc(s.start)}, ${modelName(s.model)}, ${usd(s.costUsd)}`;
    parts.push(`<g class="stem"><title>${esc(title)}</title>\n<rect x="${x - 5}" y="${top - 5}" width="11" height="${h + 7}" fill="#000" opacity="0"></rect>\n${lay.svg()}\n${head.svg()}${glow}\n</g>`);
  });
  return { svg: parts.join('\n') + '\n', stems, shown };
}

/** Alt text for the scene: flower count, date range, tallest session. */
export function sceneAlt(shown: Session[]): string {
  const scene = 'Eden\'s ledger drawn as a garden, in soft pixel colours: a warm sun in a pale mint sky with cream clouds and a hot-air balloon, snow-capped peaks, a path past a signpost and a traveller up to a small castle on a hill, a waterfall feeding a pond.';
  if (shown.length === 0) return `${scene} The flower bed at the pond's edge is still empty: no paid session yet. Beside it stands a great tree with one red fruit, and a snake on its branch.`;
  const tallest = shown.reduce((a, b) => (b.costUsd > a.costUsd ? b : a));
  const n = shown.length;
  return `${scene} ${n} flower${n === 1 ? '' : 's'} grow in a bed at the pond's edge, one per paid session from ${dayMonth(shown[0].start)} to ${dayMonth(shown[n - 1].start)}; each is as tall as that session cost. Red flowers are Opus sessions, pale flowers are Sonnet. The tallest is ${whenUtc(tallest.start)}, ${modelName(tallest.model)}, at ${usd(tallest.costUsd)}. Beside them stands a great tree with one red fruit, and a snake resting on its branch.`;
}
