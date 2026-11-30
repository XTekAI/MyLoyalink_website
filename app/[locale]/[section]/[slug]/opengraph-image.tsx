import {ogImage, ogSize} from '@/lib/og';
import {industryById} from '@/content/industries';
import {featureById} from '@/content/features';
import {resolve} from '@/lib/routes';
import type {Locale} from '@/lib/i18n';
import type {FeatureId, IndustryId} from '@/content/slugs';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'MyLoyalink';

export default async function Image({params}: {params: Promise<{locale: Locale; section: string; slug: string}>}) {
  const {locale, section, slug} = await params;
  const r = resolve(locale, [section, slug]);
  const item = r?.key === 'industry' ? industryById[r.itemId as IndustryId] : r?.key === 'feature' ? featureById[r.itemId as FeatureId] : null;
  return ogImage(item ? item.h1[locale] : 'MyLoyalink', item ? item.name[locale] : 'MyLoyalink');
}
