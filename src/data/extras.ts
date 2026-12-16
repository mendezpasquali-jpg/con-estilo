// Bloques que dependen de una decisión de la clienta. Mientras no estén
// confirmados se ven solo en desarrollo (recuadrados como pendientes); en el
// sitio publicado no aparecen.

/** Marcas de productos con las que trabaja Carla. Vacío = no se muestra el bloque. */
export const marcas: string[] = [];
export const pendienteMarcas =
  'Marcas de productos que usa Carla (color, tratamientos, styling). Mostrarlas suma confianza: los sitios de salones mejor armados las ponen arriba.';

/** Turnos de regalo: se ofrece solo si Carla quiere hacerlo. */
export const regalo = {
  activo: false,
  titulo: 'Regalá un turno',
  texto:
    'Un corte, un color o un tratamiento para alguien que quieras. Escribile a Carla, elegís el servicio y coordinan cómo entregarlo.',
  mensaje: 'Hola Carla, quería regalar un turno.',
  pendiente: 'Confirmar si Carla quiere ofrecer turnos de regalo y cómo los entrega (tarjeta impresa, mensaje, etc.).',
};
