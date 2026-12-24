import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Full public URL of the live site. Update this after you connect your
// Netlify domain (see README) so the sitemap and SEO tags are correct.
const SITE_URL = 'https://www.noverapackaging.com';

export default defineConfig({
  site: SITE_URL,
  integrations: [tailwind({ applyBaseStyles: false }), sitemap({ filter: (page) => !page.includes('/thanks/') && !/\/(fr|it|es)\/usa\//.test(page) })],
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'it', 'es'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  // This is a static site (no server), so the "/" -> "/fr/" redirect is
  // generated as a static HTML page at build time rather than handled
  // by server logic.
  redirects: {
    '/': '/fr/',
    // Market pages: USA in English, Latin America in Spanish
    '/fr/usa': '/en/usa/',
    '/it/usa': '/en/usa/',
    '/es/usa': '/es/latinoamerica/',
  },
});
