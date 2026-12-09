import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// TODO: set to the real production domain once confirmed (also update src/config/site.ts).
const SITE = process.env.PUBLIC_SITE_URL || 'https://hilitessalon.com';

export default defineConfig({
  site: SITE,
  output: 'server',
  adapter: cloudflare({ imageService: 'compile' }),
  vite: { plugins: [tailwindcss()] },
  prefetch: { prefetchAll: false },
});
