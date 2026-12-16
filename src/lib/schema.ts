// Datos estructurados (schema.org) generados desde src/data. No se marca
// AggregateRating ni Review: Google no admite reseñas propias de un negocio
// local en su propio sitio y puede penalizarlo.
import { sitio } from '../data/sitio';
import { categorias } from '../data/servicios';
import type { Pregunta } from '../data/servicios';

const dias = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function schemaNegocio(base: URL) {
  const id = new URL('/#peluqueria', base).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HairSalon',
        '@id': id,
        name: sitio.nombre,
        alternateName: `${sitio.nombre} ${sitio.bajada}`,
        description:
          'Peluquería unisex en Parque Horizonte, Córdoba. Corte, color, balayage, tratamientos capilares y peinados para eventos. Turnos por WhatsApp.',
        url: new URL('/', base).href,
        logo: new URL('/logo.png', base).href,
        image: new URL('/og.png', base).href,
        telephone: sitio.telefono.internacional,
        address: {
          '@type': 'PostalAddress',
          streetAddress: sitio.direccion.calle,
          addressLocality: sitio.direccion.ciudad,
          addressRegion: sitio.direccion.provincia,
          postalCode: sitio.direccion.codigoPostal,
          addressCountry: sitio.direccion.pais,
        },
        geo: { '@type': 'GeoCoordinates', latitude: sitio.geo.lat, longitude: sitio.geo.lng },
        hasMap: sitio.google.ficha,
        areaServed: [
          { '@type': 'Place', name: `${sitio.direccion.barrio}, ${sitio.direccion.ciudad}` },
          { '@type': 'City', name: sitio.direccion.ciudad },
        ],
        openingHoursSpecification: sitio.horarios.map((h) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: `https://schema.org/${dias[h.dia]}`,
          opens: h.abre,
          closes: h.cierra,
        })),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'reservations',
          telephone: sitio.telefono.internacional,
          url: `https://wa.me/${sitio.whatsapp.numero}`,
          availableLanguage: 'es',
        },
        sameAs: [sitio.google.ficha],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Servicios de peluquería',
          itemListElement: categorias.map((c) => ({
            '@type': 'OfferCatalog',
            name: c.titulo,
            url: new URL(`/servicios/${c.id}`, base).href,
            itemListElement: c.servicios.map((s) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: s.nombre, description: s.detalle },
            })),
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': new URL('/#sitio', base).href,
        url: new URL('/', base).href,
        name: sitio.nombre,
        inLanguage: 'es-AR',
        publisher: { '@id': id },
      }
    ],
  };
}

/** Preguntas frecuentes de una página. */
export function schemaPreguntas(base: URL, ruta: string, lista: Pregunta[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': new URL(`${ruta}#preguntas`, base).href,
    mainEntity: lista.map((p) => ({
      '@type': 'Question',
      name: p.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: p.respuesta },
    })),
  };
}

/** Migas de pan: [['Servicios', '/servicios'], ['Color', '/servicios/color']]. */
export function schemaMigas(base: URL, migas: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Inicio', '/'] as [string, string], ...migas].map(([nombre, ruta], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: nombre,
      item: new URL(ruta, base).href,
    })),
  };
}

/** Un servicio de la peluquería, para las páginas de cada categoría. */
export function schemaServicio(base: URL, ruta: string, nombre: string, descripcion: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: nombre,
    description: descripcion,
    url: new URL(ruta, base).href,
    areaServed: { '@type': 'Place', name: `${sitio.direccion.barrio}, ${sitio.direccion.ciudad}` },
    provider: { '@id': new URL('/#peluqueria', base).href },
  };
}
