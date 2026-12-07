import { defineConfig } from 'astro/config';

// Until a custom domain is chosen the site is served from the project path
// on GitHub Pages. With a domain: set SITE_URL and BASE_PATH=/ (and add public/CNAME).
const site = process.env.SITE_URL ?? 'https://tyrale.github.io';
const base = process.env.BASE_PATH ?? '/nikole-port';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
