import {expect, test} from 'vitest';
import {readdirSync, readFileSync, statSync} from 'node:fs';
import path from 'node:path';

const dir = path.resolve(__dirname, '../../public/cartoon');
const files = readdirSync(dir).filter((f) => f.endsWith('.svg'));

test('cartoon set is present', () => {
  expect(files.length).toBeGreaterThanOrEqual(80);
});

test.each(files)('%s is under 40 KB and embeds no raster over 8 KB', (f) => {
  const p = path.join(dir, f);
  expect(statSync(p).size).toBeLessThanOrEqual(40 * 1024);
  for (const m of readFileSync(p, 'utf8').matchAll(/data:image\/png;base64,([A-Za-z0-9+/=]+)/g)) {
    expect((m[1].length * 3) / 4).toBeLessThanOrEqual(8 * 1024);
  }
});
