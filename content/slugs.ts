import type {L} from '@/lib/i18n';

/** Single source of truth for localized item slugs (consumed by routes and content). */
export const industrySlugs = {
  barber: {en: 'barbershops', es: 'barberias'},
  salon: {en: 'beauty-salons', es: 'salones-de-belleza'},
  nails: {en: 'nail-salons', es: 'salones-de-unas'},
  restaurant: {en: 'restaurants', es: 'restaurantes'},
  coffee: {en: 'coffee-shops', es: 'cafeterias'},
  detailing: {en: 'mobile-detailing', es: 'detailing-movil'},
  retail: {en: 'retail-stores', es: 'tiendas'},
} satisfies Record<string, L<string>>;

export const featureSlugs = {
  wallet: {en: 'digital-wallet-loyalty-cards', es: 'tarjetas-de-fidelidad-digitales'},
  automated: {en: 'automated-notifications', es: 'notificaciones-automaticas'},
  scheduled: {en: 'scheduled-announcements', es: 'anuncios-programados'},
  geopush: {en: 'geopush', es: 'geopush'},
  stamps: {en: 'stamps-and-rewards', es: 'sellos-y-recompensas'},
  analytics: {en: 'dashboard-analytics', es: 'panel-y-analitica'},
  multilocation: {en: 'multi-location', es: 'multi-sucursal'},
} satisfies Record<string, L<string>>;

export type IndustryId = keyof typeof industrySlugs;
export type FeatureId = keyof typeof featureSlugs;
export const industryIds = Object.keys(industrySlugs) as IndustryId[];
export const featureIds = Object.keys(featureSlugs) as FeatureId[];
