import {ogImage, ogSize} from '@/lib/og';
import {industryById} from '@/content/industries';
import {featureById} from '@/content/features';
import {resolve} from '@/lib/routes';
import type {Locale} from '@/lib/i18n';
import type {FeatureId, IndustryId} from '@/content/slugs';

type Params = {locale: Locale; section: string; slug: string};

function itemFor({locale, section, slug}: Params) {
  const r = resolve(locale, [section, slug]);
  const item = r?.key === 'industry' ? industryById[r.itemId as IndustryId] : r?.key === 'feature' ? featureById[r.itemId as FeatureId] : null;
  return item ? {title: item.h1[locale], kicker: item.name[locale]} : {title: 'MyLoyalink', kicker: 'MyLoyalink'};
}

export async function generateImageMetadata({params}: {params: Params | Promise<Params>}) {
  return [{id: 'og', alt: itemFor(await params).title, size: ogSize, contentType: 'image/png'}];
}

export default async function Image({params}: {params: Promise<Params>}) {
  const {title, kicker} = itemFor(await params);
  return ogImage(title, kicker);
}
