// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [mdx()],

  // URLs antigas dos projetos
  redirects: {
    '/projetos/projeto-1': '/projetos/repositorio-digital',
    '/projetos/projeto-2': '/projetos/brutal-for-cnpj'
  }
});
