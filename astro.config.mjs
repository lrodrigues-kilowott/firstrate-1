import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Old firstrate.no URLs -> new structure (SOW: "redirects from current URLs").
const people = ['mats', 'linda', 'lee', 'christopher', 'martine', 'wendy', 'anne-may', 'monica'];
const redirects = {
  '/kontaktoss': '/kontakt/',
  '/personvernerklring': '/personvern/',
  '/nyheter/rekruttering-en-strategisk-nkkel-i-gode-og-drlige-tider': '/nyheter/rekruttering/',
  ...Object.fromEntries(people.map(p => [`/${p}`, `/om-firstrate/${p}/`])),
};

export default defineConfig({
  site: (process.env.SITE_URL || 'https://www.firstrate.no').replace(/\/+$/, ''),
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
  integrations: [sitemap({ i18n: { defaultLocale: 'nb', locales: { nb: 'nb-NO', en: 'en-GB' } } })],
  server: { port: 4321, host: true },
});
