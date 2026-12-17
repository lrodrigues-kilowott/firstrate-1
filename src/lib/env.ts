/**
 * Environment-dependent settings. Nothing here is hard-coded per deployment:
 *  - SITE_URL           absolute origin used for canonical, hreflang, og:*, sitemap and schema (default: production domain)
 *  - VERCEL_ENV / SITE_ENV  "production" only on the live deployment; everything else is treated as a test site
 */
export const SITE_URL = (process.env.SITE_URL || 'https://www.firstrate.no').replace(/\/+$/, '');
export const IS_PRODUCTION = (process.env.VERCEL_ENV ?? process.env.SITE_ENV) === 'production';
export const abs = (path: string) => SITE_URL + (path.startsWith('/') ? path : '/' + path);
