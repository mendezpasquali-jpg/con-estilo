// Servicios: una sola página (/servicios), con una sección por categoría.
// El color va primero porque es lo que más se pide.

export type Servicio = { nombre: string; detalle: string };
export type Categoria = {
  id: string; // ancla en /servicios#<id>
  nombre: string;
  resumen: string; // una línea, en la home
  servicios: Servicio[];
};

export const categorias: Categoria[] = [
  {
    id: 'color',
    nombre: 'Color',
    resumen: 'Balayage, babylights, iluminación, cobertura de canas y decoloración.',
    servicios: [
      { nombre: 'Balayage', detalle: 'Aclarado pintado a mano, con transición suave desde la raíz. Crece sin marcar línea.' },
      { nombre: 'Babylights', detalle: 'Mechas muy finas, de efecto natural.' },
      { nombre: 'Iluminación', detalle: 'Reflejos suaves que dan luz sin cambiar el color de base.' },
      { nombre: 'Tintura y cobertura de canas', detalle: 'Color parejo de raíz a puntas.' },
      { nombre: 'Decoloración y matiz', detalle: 'Para rubios claros. Se termina con matiz para neutralizar amarillos y naranjas.' },
    ],
  },
  {
    id: 'cortes',
    nombre: 'Cortes',
    resumen: 'Corte de mujer y de hombre.',
    servicios: [
      { nombre: 'Corte de mujer', detalle: 'Según el tipo de pelo, el largo y cómo lo peinás a diario.' },
      { nombre: 'Corte de hombre', detalle: 'Clásico o con degradé, con terminación en nuca y patillas.' },
    ],
  },
  {
    id: 'tratamientos',
    nombre: 'Tratamientos',
    resumen: 'Nutrición, cauterizado, alisado, botox capilar y reconstrucción.',
    servicios: [
      { nombre: 'Nutrición profunda', detalle: 'Para pelo reseco por sol, color o plancha.' },
      { nombre: 'Cauterizado', detalle: 'Sella la fibra y reduce el frizz y las puntas abiertas.' },
      { nombre: 'Alisado y botox capilar', detalle: 'Reducen el volumen y el frizz.' },
      { nombre: 'Reconstrucción de la fibra', detalle: 'Para pelo quebradizo después de decoloraciones o alisados.' },
      { nombre: 'Diagnóstico capilar', detalle: 'Evaluación del pelo y del cuero cabelludo antes de un color o un tratamiento.' },
    ],
  },
  {
    id: 'peinados',
    nombre: 'Peinados',
    resumen: 'Brushing, ondas y peinados para eventos.',
    servicios: [
      { nombre: 'Brushing', detalle: 'Liso con movimiento o con volumen en las puntas.' },
      { nombre: 'Modelado', detalle: 'Ondas o rulos con planchita, buclera o difusor.' },
      { nombre: 'Peinados para eventos', detalle: 'Recogidos, semirrecogidos y ondas para casamientos, cumpleaños y fiestas.' },
    ],
  },
];
