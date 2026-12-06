import { defineConfig } from 'astro/config';

// SITE_BASE is only set for a temporary GitHub address (e.g. /retreatech); on retreatech.com it is "/".
export default defineConfig({
  site: 'https://retreatech.com',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
