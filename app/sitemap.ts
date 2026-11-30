import type {MetadataRoute} from 'next';
import {locales} from '@/lib/i18n';
import {allPages, alternatesFor, pathFor} from '@/lib/routes';
import {CONTENT_UPDATED, SITE} from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages().flatMap((p) => {
    const alts = alternatesFor(p.key, p.itemId);
    const languages = {en: SITE + alts.en, es: SITE + alts.es, 'x-default': SITE + alts['x-default']};
    const priority = p.key === 'home' ? 1 : p.key === 'industry' || p.key === 'feature' || p.key === 'pricing' ? 0.8 : 0.5;
    return locales.map((l) => ({
      url: SITE + pathFor(l, p.key, p.itemId),
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly' as const,
      priority,
      alternates: {languages},
    }));
  });
}
