import type {Locale} from '@/lib/i18n';
import {homeSeo} from '@/content/pages';

// Placeholder until Task 8 builds the home sections.
export default async function Home({params}: {params: Promise<{locale: Locale}>}) {
  const {locale} = await params;
  return <h1 style={{paddingTop: 160}} className="wrap">{homeSeo.h1[locale]}</h1>;
}
