import {ogImage, ogSize} from '@/lib/og';
import {sectionPages} from '@/content/pages';
import {resolve} from '@/lib/routes';
import type {Locale} from '@/lib/i18n';

type Params = {locale: Locale; section: string};

function titleFor({locale, section}: Params) {
  const r = resolve(locale, [section]);
  const p = r && sectionPages[r.key as keyof typeof sectionPages];
  return p ? p.h1[locale] : 'MyLoyalink';
}

export async function generateImageMetadata({params}: {params: Params | Promise<Params>}) {
  return [{id: 'og', alt: titleFor(await params), size: ogSize, contentType: 'image/png'}];
}

export default async function Image({params}: {params: Promise<Params>}) {
  return ogImage(titleFor(await params), 'MyLoyalink');
}
