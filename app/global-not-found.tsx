import type {Metadata} from 'next';
import './globals.css';
import {fontVars} from './fonts';
import {NotFoundContent} from '@/components/layout/NotFoundContent';

export const metadata: Metadata = {title: 'Page not found | MyLoyalink', robots: {index: false, follow: true}};

export default function GlobalNotFound() {
  return <html lang="en" className={fontVars}><body><main><NotFoundContent standalone /></main></body></html>;
}
