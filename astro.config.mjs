// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.keatonwall.com',
  integrations: [sitemap()],
  // Recipes to Try moved under the Recipes tab.
  redirects: {
    '/to-try': '/recipes/to-try',
    '/blog/best-salmon-traeger': '/blog/best-salmon-searwood',
    '/blog/tried-and-true-sourdough': '/blog/sourdough',
  },
  markdown: {
    shikiConfig: {
      // Light + dark code themes; CSS in global.css toggles between them.
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
