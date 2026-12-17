// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Site statique : aucune page rendue côté serveur.
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
