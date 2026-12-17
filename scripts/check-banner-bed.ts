// Check: the ledger bed drawn by src/lib/ledger.ts, fed the 11 sessions in the approved banner, is identical
// to the bed in src/assets/banner/overlay.svg (OptimAI approved it 2026-12-17). Run: bun scripts/check-banner-bed.ts
// Exits 1 on any difference. Pass --bad to feed a known-bad case (one cost changed) and see it fail.
import { readFileSync } from 'node:fs';
import { ledgerBed, type Session } from '../src/lib/ledger';
import { splitOverlay } from '../src/lib/banner';

const approved: Session[] = [
  ['2026-12-11T12:33:00Z', 'sonnet', 0.1], ['2026-12-12T09:07:00Z', 'opus', 0.51], ['2026-12-12T18:07:00Z', 'sonnet', 0.23],
  ['2026-12-13T09:07:00Z', 'opus', 0.88], ['2026-12-13T18:07:00Z', 'sonnet', 0.13], ['2026-12-14T09:07:00Z', 'opus', 0.52],
  ['2026-12-14T18:07:00Z', 'sonnet', 0.21], ['2026-12-15T09:07:00Z', 'opus', 0.5], ['2026-12-15T18:07:00Z', 'sonnet', 0.15],
  ['2026-12-16T09:07:00Z', 'opus', 0.38], ['2026-12-16T18:07:00Z', 'sonnet', 0.17],
].map(([start, model, costUsd]) => ({ start, model, costUsd }) as Session);
if (process.argv.includes('--bad')) approved[3].costUsd = 0.9;

const raw = readFileSync(new URL('../src/assets/banner/overlay.svg', import.meta.url), 'utf8');
const { bed } = splitOverlay(raw);
const mine = ledgerBed(approved).svg;
if (mine.trim() === bed.trim()) { console.log('check-banner-bed: OK (11 flowers identical to the approved overlay)'); process.exit(0); }
const a = mine.trim().split('\n'), b = bed.trim().split('\n');
const i = a.findIndex((l, k) => l !== b[k]);
console.log(`check-banner-bed: DIFFERS at line ${i + 1}\n mine: ${a[i]?.slice(0, 160)}\n  svg: ${b[i]?.slice(0, 160)}`);
process.exit(1);
