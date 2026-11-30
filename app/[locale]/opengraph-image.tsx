import {ogImage, ogSize} from '@/lib/og';
import {homeSeo} from '@/content/pages';
import type {Locale} from '@/lib/i18n';

type P = {params: Promise<{locale: Locale}>};

export async function generateImageMetadata({params}: {params: {locale: Locale} | Promise<{locale: Locale}>}) {
  const {locale} = await params;
  return [{id: 'og', alt: homeSeo.h1[locale], size: ogSize, contentType: 'image/png'}];
}

export default async function Image({params}: P) {
  const {locale} = await params;
  return ogImage(homeSeo.h1[locale], 'Apple Wallet · Google Wallet');
}
