import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {locales, type Locale} from '@/lib/i18n';
import {allPages, pathFor, resolve} from '@/lib/routes';
import {itemTemplates} from '@/components/templates/registry';

type P = {params: Promise<{locale: Locale; section: string; slug: string}>};

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    allPages()
      .filter((p) => p.itemId && p.key in itemTemplates)
      .map((p) => {
        const [, , section, slug] = pathFor(locale, p.key, p.itemId).split('/');
        return {locale, section, slug};
      }),
  );
}

export async function generateMetadata({params}: P): Promise<Metadata> {
  const {locale, section, slug} = await params;
  const r = resolve(locale, [section, slug]);
  const tpl = r?.itemId && itemTemplates[r.key as keyof typeof itemTemplates];
  return tpl ? tpl.metadata(locale, r.itemId!) : {};
}

export default async function ItemPage({params}: P) {
  const {locale, section, slug} = await params;
  const r = resolve(locale, [section, slug]);
  const tpl = r?.itemId && itemTemplates[r.key as keyof typeof itemTemplates];
  if (!tpl) notFound();
  return tpl.render(locale, r.itemId!);
}
