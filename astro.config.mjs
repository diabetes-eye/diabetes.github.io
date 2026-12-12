// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Project site: https://diabetes-eye.github.io/diabetes.github.io/
// If the repo is renamed to diabetes-eye.github.io (or a custom domain is added), set base to '/'.
export default defineConfig({
  site: 'https://diabetes-eye.github.io',
  base: '/diabetes.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
