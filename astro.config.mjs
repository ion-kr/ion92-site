import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: 실제 도메인(Gabia)으로 교체
export default defineConfig({
  site: 'https://ion92.cloud',
  output: 'static',
  integrations: [sitemap()],
});
