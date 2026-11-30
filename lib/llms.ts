import {SITE} from './seo';
import {LOGIN_URL} from './links';
import {pathFor} from './routes';
import {plans} from '@/content/plans';
import {industries} from '@/content/industries';
import {features} from '@/content/features';
import {getAllFaqs} from '@/content/faq';

/** llms.txt (full=false) or llms-full.txt (full=true), generated from site content. */
export function buildLlms(full: boolean): string {
  const L: string[] = [];
  L.push('# MyLoyalink', '');
  L.push('> Digital loyalty program for local businesses. Branded loyalty cards that customers save in Apple Wallet and Google Wallet, with stamps, rewards and notifications. No app to download. Available in English and Spanish, worldwide wherever Apple Wallet and Google Wallet work.', '');
  L.push('## Notifications', '');
  L.push('- Automatic: Birthday, Loyalty anniversary (one year in the program), Inactivity (win-back), Reward almost there (8 or 9 of 10 stamps). Availability depends on the plan.');
  L.push('- GeoPush: location-based notifications when a cardholder is near the business.');
  L.push('- Your own, scheduled: announcements the business writes and schedules for a day and time (4, 8 or 16 per program by plan).', '');
  L.push('## Plans (USD per month, 14-day free trial)', '');
  for (const p of plans) L.push(`- ${p.name}: ${p.price}${p.popular ? ' (most popular)' : ''}: ${p.bullets.join('; ')}`);
  L.push('', '## Pages', '');
  L.push(`- [Home (EN)](${SITE}/en)`, `- [Inicio (ES)](${SITE}/es)`);
  for (const key of ['pricing', 'how', 'faq', 'features', 'industries'] as const) {
    L.push(`- [${key} (EN)](${SITE}${pathFor('en', key)})`, `- [${key} (ES)](${SITE}${pathFor('es', key)})`);
  }
  L.push('', '## Industries', '');
  for (const i of industries) {
    L.push(`- [${i.name.en} (EN)](${SITE}${pathFor('en', 'industry', i.id)}): ${i.description.en}`);
    if (full) L.push(`  ${i.intro.en}`, ...i.faqs.en.map((f) => `  Q: ${f.q} A: ${f.a}`));
    L.push(`- [${i.name.es} (ES)](${SITE}${pathFor('es', 'industry', i.id)}): ${i.description.es}`);
    if (full) L.push(`  ${i.intro.es}`, ...i.faqs.es.map((f) => `  P: ${f.q} R: ${f.a}`));
  }
  L.push('', '## Features', '');
  for (const f of features) {
    L.push(`- [${f.name.en} (EN)](${SITE}${pathFor('en', 'feature', f.id)}): ${f.description.en}`);
    if (full) L.push(...f.bullets.en.map((b) => `  - ${b}`), ...f.faqs.en.map((q) => `  Q: ${q.q} A: ${q.a}`));
    L.push(`- [${f.name.es} (ES)](${SITE}${pathFor('es', 'feature', f.id)}): ${f.description.es}`);
    if (full) L.push(...f.bullets.es.map((b) => `  - ${b}`), ...f.faqs.es.map((q) => `  P: ${q.q} R: ${q.a}`));
  }
  if (full) {
    L.push('', '## FAQ (English)', '');
    for (const f of getAllFaqs('en')) L.push(`- Q: ${f.q} A: ${f.a}`);
    L.push('', '## Preguntas frecuentes (Español)', '');
    for (const f of getAllFaqs('es')) L.push(`- P: ${f.q} R: ${f.a}`);
  }
  L.push('', '## Contact', '', '- Email: info@myloyalink.com', '- Phone: +1 609-912-6800', `- [App and login](${LOGIN_URL})`, '');
  return L.join('\n');
}
