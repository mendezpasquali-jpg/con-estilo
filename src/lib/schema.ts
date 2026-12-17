// Datos del negocio para Google (schema.org): nombre, dirección, teléfono,
// horarios y coordenadas. No se marcan reseñas ni puntajes.
import { sitio } from '../data/sitio';

const dias = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function schemaNegocio(base: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    '@id': new URL('/#peluqueria', base).href,
    name: sitio.nombre,
    url: new URL('/', base).href,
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
    openingHoursSpecification: sitio.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${dias[h.dia]}`,
      opens: h.abre,
      closes: h.cierra,
    })),
  };
}
