import {expect, test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {Markdown} from '@/lib/md';

test('renders headings, paragraphs and grouped list items', () => {
  const html = renderToStaticMarkup(<Markdown source={'Intro text.\n\n## Title\n\n- one\n\n- two\n\n### Sub\n\nEnd.'} />);
  expect(html).toBe('<p>Intro text.</p><h2 id="title">Title</h2><ul><li>one</li><li>two</li></ul><h3 id="sub">Sub</h3><p>End.</p>');
});

test('escapes markup in the source', () => {
  const html = renderToStaticMarkup(<Markdown source={'<script>x</script>'} />);
  expect(html).toBe('<p>&lt;script&gt;x&lt;/script&gt;</p>');
});

test('demotes a level-1 heading so the page keeps one h1', () => {
  expect(renderToStaticMarkup(<Markdown source={'# Big'} />)).toBe('<h2 id="big">Big</h2>');
});

test('keeps original emphasis and policy links without allowing executable URLs', () => {
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Markdown source={'**Business Owners**: [Cookies](/en/cookie-policy). [Unsafe](javascript:alert)'} />), 'text/html');
  expect(doc.querySelector('strong')?.textContent).toBe('Business Owners');
  expect(doc.querySelectorAll('a')).toHaveLength(1);
  expect(doc.querySelector('a')?.getAttribute('href')).toBe('/en/cookie-policy');
});
