import {expect, test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {FaqPage} from '@/components/templates/SectionTemplates';
import {getFaq} from '@/content/faq';
import {buildLlms} from '@/lib/llms';

test.each(['en', 'es'] as const)('FAQ schema matches the complete readable question headings and answers (%s)', locale => {
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(<FaqPage locale={locale} />), 'text/html');
  const schemas = Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).map(el => JSON.parse(el.textContent!)).filter(x => x['@type'] === 'FAQPage');
  expect(schemas).toHaveLength(1);
  const headings = Array.from(doc.querySelectorAll('details summary h3'));
  expect(headings.length).toBeGreaterThan(0);
  const visible = headings.map(h => ({q: h.textContent, a: h.closest('details')!.querySelector('[data-faq-answer]')?.textContent}));
  expect(schemas[0].mainEntity.map((x: {name: string; acceptedAnswer: {text: string}}) => ({q: x.name, a: x.acceptedAnswer.text}))).toEqual(visible);
  const ids = Array.from(doc.querySelectorAll('[id]')).map(el => el.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test('unknown FAQ references fail instead of rendering an empty answer', () => {
  expect(() => getFaq('not-a-question', 'en')).toThrow('Unknown FAQ');
});

test('full content index includes answers from the complete FAQ in both languages', () => {
  const full = buildLlms(true);
  expect(full).toContain('How can I tell whether my loyalty program is working?');
  expect(full).toContain('¿Cómo sé si mi programa de fidelización está funcionando?');
});
