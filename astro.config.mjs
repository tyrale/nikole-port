import { defineConfig } from 'astro/config';

// Served from the custom domain nikolediane.com (see public/CNAME).
const site = process.env.SITE_URL ?? 'https://nikolediane.com';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
