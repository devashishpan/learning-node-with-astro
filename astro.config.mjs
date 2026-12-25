import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://`base`.github.io',
  // Only add `base` if your repo is NOT named `<your-username>.github.io`
  base: '/learning-node-with-astro',
});
