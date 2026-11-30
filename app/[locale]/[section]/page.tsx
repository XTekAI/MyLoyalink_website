import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {locales, type Locale} from '@/lib/i18n';
import {allPages, pathFor, resolve} from '@/lib/routes';
import {sectionTemplates} from '@/components/templates/registry';

type P = {params: Promise<{locale: Locale; section: string}>};

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    allPages()
      .filter((p) => !p.itemId && p.key !== 'home' && p.key in sectionTemplates)
      .map((p) => ({locale, section: pathFor(locale, p.key).split('/')[2]})),
  );
}

export async function generateMetadata({params}: P): Promise<Metadata> {
  const {locale, section} = await params;
  const r = resolve(locale, [section]);
  const tpl = r && sectionTemplates[r.key as keyof typeof sectionTemplates];
  return tpl ? tpl.metadata(locale) : {};
}

export default async function SectionPage({params}: P) {
  const {locale, section} = await params;
  const r = resolve(locale, [section]);
  const tpl = r && sectionTemplates[r.key as keyof typeof sectionTemplates];
  if (!tpl) notFound();
  return tpl.render(locale);
}
