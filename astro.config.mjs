import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: (process.env.SITE_URL || 'https://www.firstrate.no').replace(/\/+$/, ''),
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: page => !/\/404\/?$/.test(page), i18n: { defaultLocale: 'nb', locales: { nb: 'nb-NO', en: 'en' } } })],
  server: { port: 4321, host: true },
});
