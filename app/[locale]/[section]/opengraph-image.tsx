import {ogImage, ogSize} from '@/lib/og';
import {sectionPages} from '@/content/pages';
import {resolve} from '@/lib/routes';
import type {Locale} from '@/lib/i18n';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'MyLoyalink';

export default async function Image({params}: {params: Promise<{locale: Locale; section: string}>}) {
  const {locale, section} = await params;
  const r = resolve(locale, [section]);
  const p = r && sectionPages[r.key as keyof typeof sectionPages];
  return ogImage(p ? p.h1[locale] : 'MyLoyalink', 'MyLoyalink');
}
