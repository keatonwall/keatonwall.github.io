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
    '/blog/best-salmon-traeger': '/recipes/best-salmon-searwood',
    '/blog/tried-and-true-sourdough': '/recipes/sourdough',
    // Recipe posts moved from /blog/<slug> to /recipes/<slug> (2026-12-06).
    '/blog/banana-sour-cream-bread': '/recipes/banana-sour-cream-bread',
    '/blog/best-chicken-marinade': '/recipes/best-chicken-marinade',
    '/blog/best-chili': '/recipes/best-chili',
    '/blog/best-salmon-searwood': '/recipes/best-salmon-searwood',
    '/blog/blistered-shishito-peppers': '/recipes/blistered-shishito-peppers',
    '/blog/buttermilk-waffles': '/recipes/buttermilk-waffles',
    '/blog/deep-dish-chocolate-chip-cookie': '/recipes/deep-dish-chocolate-chip-cookie',
    '/blog/easiest-chocolate-chip-cookies': '/recipes/easiest-chocolate-chip-cookies',
    '/blog/family-favorite-spaghetti': '/recipes/family-favorite-spaghetti',
    '/blog/grandmas-buttermilk-syrup': '/recipes/grandmas-buttermilk-syrup',
    '/blog/grilled-parmesan-asparagus': '/recipes/grilled-parmesan-asparagus',
    '/blog/moms-zucchini-bread': '/recipes/moms-zucchini-bread',
    '/blog/rice-pilaf': '/recipes/rice-pilaf',
    '/blog/sourdough': '/recipes/sourdough',
    '/blog/sweet-dinner-rolls': '/recipes/sweet-dinner-rolls',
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
