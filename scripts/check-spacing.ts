// Fails the build when built HTML runs words into inline elements: "tended:<time", "2026-12-17</time>.<a",
// "issue on<a". Astro's HTML compression drops the line break between text and a tag on the next source line,
// so a space that looks present in the .astro file disappears on the page. Fix in source with {' '}.
// Usage: bun scripts/check-spacing.ts [dist-dir]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const INLINE = '(?:a|time|strong|em|code|abbr)';
// Text char glued to an opening inline tag, or a closing inline tag glued to a letter/digit.
const GLUED = new RegExp(`[A-Za-z0-9.:,;]<${INLINE}[\\s>]|</${INLINE}>[A-Za-z0-9]`, 'g');

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith('.html') ? [p] : [];
  });
}

const dist = process.argv[2] ?? 'dist';
let bad = 0;
for (const file of htmlFiles(dist)) {
  // Code blocks keep their own spacing; skip them.
  const html = readFileSync(file, 'utf8').replace(/<pre[\s\S]*?<\/pre>/g, '');
  for (const m of html.matchAll(GLUED)) {
    const i = m.index ?? 0;
    const ctx = html.slice(Math.max(0, i - 40), i + 40).replace(/\s+/g, ' ');
    console.error(`check-spacing: ${file.slice(dist.length)}: missing space near …${ctx}…`);
    bad++;
  }
}
if (bad) {
  console.error(`check-spacing: ${bad} place(s) where text runs into a link or inline tag. Add {' '} in the source.`);
  process.exit(1);
}
console.log('check-spacing: OK');
