import type { APIRoute } from 'astro';

// Las URLs finales del sitio (sin las redirecciones ni la 404).
const rutas = ['/', '/servicios', '/trabajos', '/turnos', '/como-llegar', '/privacidad'];

export const GET: APIRoute = ({ site }) => {
  const urls = rutas.map((r) => `  <url><loc>${new URL(r, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
