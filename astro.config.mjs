import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [
    mdx(),
  ],
  site: 'https://nix.dev',
  markdown: {
    shikiConfig: {
      theme: 'dracula',
      wrap: true,
    },
  },
  vite: {
    css: {
      postcss: './postcss.config.mjs',
    },
  },
});
