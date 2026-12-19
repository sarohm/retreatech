import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_BASE is only set for a temporary GitHub address (e.g. /retreatech); on retreatech.com it is "/".
export default defineConfig({
  site: 'https://retreatech.com',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // sitemap-index.xml with English/Hebrew alternates for every page (the 404 page is left out).
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', he: 'he' } },
    }),
  ],
});
