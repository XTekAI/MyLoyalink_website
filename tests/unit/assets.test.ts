import {expect, test} from 'vitest';
import {readdirSync, readFileSync, statSync} from 'node:fs';
import path from 'node:path';

const dir = path.resolve(__dirname, '../../public/cartoon');
const files = readdirSync(dir).filter((f) => f.endsWith('.svg'));

test('cartoon set is present', () => {
  expect(files.length).toBeGreaterThanOrEqual(80);
});

test.each(files)('%s is under 40 KB and has no embedded raster', (f) => {
  const p = path.join(dir, f);
  expect(statSync(p).size).toBeLessThanOrEqual(40 * 1024);
  expect(readFileSync(p, 'utf8')).not.toContain('data:image/png;base64');
});
