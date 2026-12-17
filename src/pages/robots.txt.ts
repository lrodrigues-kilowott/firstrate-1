import type { APIRoute } from 'astro';
import { IS_PRODUCTION, SITE_URL } from '../lib/env';

const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'ClaudeBot', 'Claude-SearchBot', 'Applebot-Extended', 'bingbot'];

export const GET: APIRoute = () => {
  const body = IS_PRODUCTION
    ? ['# Firstrate – AI crawlers and search engines are explicitly welcome', 'User-agent: *', 'Allow: /', '',
       ...AI_BOTS.flatMap(b => [`User-agent: ${b}`, 'Allow: /']), '', `Sitemap: ${SITE_URL}/sitemap-index.xml`].join('\n')
    : ['# Test deployment – not for indexing', 'User-agent: *', 'Disallow: /'].join('\n');
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
