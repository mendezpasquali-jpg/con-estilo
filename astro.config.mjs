// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Dirección pública del sitio: alimenta canónicas, sitemap.xml e imagen para
// compartir. Cambiar por el dominio propio cuando exista.
const SITIO_URL = 'https://con-estilo.pages.dev';

export default defineConfig({
  site: SITIO_URL,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  server: { port: Number(process.env.PORT) || 4321 },
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
