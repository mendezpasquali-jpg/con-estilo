import type { APIRoute } from 'astro';
import { sitio, direccionCompleta, horarioAgrupado } from '../data/sitio';
import { categorias } from '../data/servicios';

// Resumen en texto plano para asistentes de IA (ChatGPT, Perplexity, Gemini),
// generado desde los mismos datos que el sitio.
export const GET: APIRoute = ({ site }) => {
  const url = (r: string) => new URL(r, site).href;
  const lineas = [
    `# ${sitio.nombre}`,
    '',
    `> Peluquería en ${direccionCompleta}, Argentina. Cortes, color, tratamientos y peinados para mujeres y hombres. Atiende Carla, con turno por WhatsApp.`,
    '',
    '## Datos',
    `- Dirección: ${direccionCompleta} (${sitio.direccion.codigoPostal})`,
    `- Teléfono y WhatsApp: ${sitio.telefono.visible}`,
    `- Turnos: por WhatsApp, https://wa.me/${sitio.whatsapp.numero}`,
    `- Horario: ${horarioAgrupado().map((h) => `${h.dias}, ${h.horas}`).join('; ')}. Domingo y lunes, cerrado.`,
    '- Precios: dependen del largo y de la cantidad de pelo; se consultan por WhatsApp.',
    '',
    '## Páginas',
    `- Servicios: ${url('/servicios')}`,
    `- Trabajos: ${url('/trabajos')}`,
    `- Pedir turno: ${url('/turnos')}`,
    `- Cómo llegar: ${url('/como-llegar')}`,
    '',
    '## Servicios',
    ...categorias.flatMap((c) => [`### ${c.nombre}`, ...c.servicios.map((s) => `- ${s.nombre}: ${s.detalle}`), '']),
  ];
  return new Response(lineas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
