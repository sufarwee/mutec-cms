// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.mutec.ac.th',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (p) => !p.includes('/preview/') })],
  vite: { plugins: [tailwindcss()] },
});
