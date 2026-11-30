import {expect, test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {IndustryPage} from '@/components/templates/IndustryPage';
import {Configurator} from '@/components/home/Configurator';

test('detailing demo agrees with its five-stamp reward cycle', () => {
  const html = renderToStaticMarkup(<IndustryPage locale="en" id="detailing" />);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const card = doc.querySelector('[role="img"][aria-label*=" / "]')!;
  expect(card.getAttribute('aria-label')).toMatch(/^\d+ \/ 5$/);
  expect(card.querySelectorAll('[data-stamp]')).toHaveLength(5);
});

test('salon configurator starts with its eight-stamp cycle', () => {
  const html = renderToStaticMarkup(<Configurator locale="es" />);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  expect(doc.querySelector('[role="img"]')?.getAttribute('aria-label')).toMatch(/^\d+ \/ 8$/);
});
