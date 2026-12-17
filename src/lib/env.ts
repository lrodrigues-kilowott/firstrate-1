/**
 * Environment-dependent settings. Nothing here is hard-coded per deployment:
 *  - SITE_URL     absolute origin used for canonical, hreflang, og:*, sitemap and schema (default: the production domain)
 *  - IS_PRODUCTION  true only when VERCEL_ENV (or SITE_ENV) is "production" AND SITE_URL is set explicitly.
 *    Vercel also marks the *.vercel.app alias of the production branch as "production", so the explicit SITE_URL
 *    is what tells a real launch apart from a test site: set SITE_URL=https://www.firstrate.no on the live project only.
 */
export const SITE_URL = (process.env.SITE_URL || 'https://www.firstrate.no').replace(/\/+$/, '');
const envName = process.env.SITE_ENV ?? process.env.VERCEL_ENV;
export const IS_PRODUCTION = envName === 'production' && !!process.env.SITE_URL && !/vercel\.app/.test(process.env.SITE_URL);
export const abs = (path: string) => SITE_URL + (path.startsWith('/') ? path : '/' + path);
