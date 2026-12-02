import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { LAUNCHED, CLIENT_DOMAIN } from './src/config/site.ts';

const launched = LAUNCHED && CLIENT_DOMAIN;

export default defineConfig({
  site: launched ? `https://${CLIENT_DOMAIN}` : undefined,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: launched ? [sitemap()] : [],
  image: { layout: 'constrained' },
});
