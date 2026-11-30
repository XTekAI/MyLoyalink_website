import {ogImage, ogSize} from '@/lib/og';
import {homeSeo} from '@/content/pages';
import type {Locale} from '@/lib/i18n';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'MyLoyalink';

export default async function Image({params}: {params: Promise<{locale: Locale}>}) {
  const {locale} = await params;
  return ogImage(homeSeo.h1[locale], 'Apple Wallet · Google Wallet');
}
