import {expect, test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {contrast} from '@/lib/color';
import {Button, buttonColors} from '@/components/ui/Button';
import {Stamps} from '@/components/product/Stamps';

test('contrast helper matches WCAG reference values', () => {
  expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 0);
  expect(contrast('#777777', '#FFFFFF')).toBeCloseTo(4.48, 1);
});

test.each(Object.entries(buttonColors))('%s button text is readable (>= 4.5:1)', (_v, c) => {
  expect(contrast(c.fg, c.bg)).toBeGreaterThanOrEqual(4.5);
});

test('button renders a link with a nested arrow circle', () => {
  const html = renderToStaticMarkup(<Button href="/en/pricing" variant="gold" arrow>Start</Button>);
  expect(html).toContain('href="/en/pricing"');
  expect(html).toContain('data-arrow');
});

test('stamps render filled and empty counts, last one is the gift', () => {
  const html = renderToStaticMarkup(<Stamps on={3} total={10} />);
  expect(html.match(/data-on="true"/g)?.length).toBe(3);
  expect(html.match(/data-stamp/g)?.length).toBe(10);
  expect(html).toContain('data-gift');
});
