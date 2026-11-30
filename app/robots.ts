import type {MetadataRoute} from 'next';
import {SITE} from '@/lib/seo';

const AI_BOTS = ['GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{userAgent: '*', allow: '/'}, {userAgent: AI_BOTS, allow: '/'}],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
