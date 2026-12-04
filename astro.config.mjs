import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://oraralabs.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
