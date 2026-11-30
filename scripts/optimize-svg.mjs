// Replaces embedded PNG logos with a reference to /brand/icon.png, runs SVGO, and enforces the 40 KB budget.
import {readdirSync, readFileSync, writeFileSync, statSync} from 'node:fs';
import path from 'node:path';
import {optimize} from 'svgo';

const dir = path.resolve('public/cartoon');
const LIMIT = 40 * 1024;
let failed = 0;

for (const f of readdirSync(dir).filter((x) => x.endsWith('.svg'))) {
  const p = path.join(dir, f);
  // Large embedded logos are swapped for the 96 px icon (an SVG used as <img> cannot load external files).
  const ICON = 'data:image/png;base64,' + readFileSync('public/brand/icon-96.png').toString('base64');
  let svg = readFileSync(p, 'utf8').replace(/data:image\/png;base64,[A-Za-z0-9+/=]{12000,}/g, ICON);
  svg = optimize(svg, {path: p, multipass: true, plugins: ['preset-default']}).data;
  writeFileSync(p, svg);
  const size = statSync(p).size;
  if (size > LIMIT) {
    console.error(`over budget: ${f} ${size} bytes`);
    failed++;
  }
}
if (failed) process.exit(1);
console.log('svg ok');
