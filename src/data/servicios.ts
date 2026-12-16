// Catálogo de servicios. Los precios no se publican: se consultan por WhatsApp.

export type Servicio = { nombre: string; detalle: string };
export type Categoria = { id: string; nombre: string; resumen: string; servicios: Servicio[] };

export const pendienteServicios =
  'Borrador armado con el pedido original. Carla tiene que confirmar qué servicios hace, cómo los llama y las descripciones.';

export const categorias: Categoria[] = [
  {
    id: 'corte',
    nombre: 'Corte y peinado',
    resumen: 'Para mujer y para hombre. También peinados para un casamiento, un cumpleaños o la fiesta de egresados.',
    servicios: [
      { nombre: 'Corte de dama', detalle: 'Según tu tipo de pelo, tu cara y cuánto tiempo le dedicás a peinarte a la mañana.' },
      { nombre: 'Corte de caballero', detalle: 'Clásico o con degradé, con la nuca y las patillas prolijas.' },
      { nombre: 'Brushing', detalle: 'Secado con cepillo: liso con movimiento o con volumen en las puntas.' },
      { nombre: 'Modelado', detalle: 'Ondas o rulos marcados, con planchita, buclera o difusor.' },
      { nombre: 'Peinados para eventos', detalle: 'Recogidos, semirrecogidos y ondas. Para casamientos y fiestas, pedí el turno con tiempo.' },
    ],
  },
  {
    id: 'color',
    nombre: 'Color',
    resumen: 'Desde tapar canas hasta aclarar varios tonos.',
    servicios: [
      { nombre: 'Balayage', detalle: 'Aclarado pintado a mano, que arranca suave desde la raíz. Cuando crece no se nota la línea.' },
      { nombre: 'Babylights', detalle: 'Mechas muy finitas, como las que deja el sol en verano.' },
      { nombre: 'Iluminación', detalle: 'Reflejos suaves que suman luz sin cambiar tu color.' },
      { nombre: 'Tintura y cobertura de canas', detalle: 'Color parejo de raíz a puntas, tapando todas las canas.' },
      { nombre: 'Decoloración y matiz', detalle: 'Para llegar a rubios claros. Si el pelo lo pide se hace en más de una sesión, y se termina con matiz para sacar el amarillo o el naranja.' },
    ],
  },
  {
    id: 'tratamientos',
    nombre: 'Tratamientos',
    resumen: 'Para el pelo seco, con frizz o cansado de tanta plancha y decoloración.',
    servicios: [
      { nombre: 'Nutrición profunda', detalle: 'Para el pelo reseco por el sol, el color o la plancha. Queda más suave y con brillo.' },
      { nombre: 'Cauterizado', detalle: 'Sella la fibra y baja el frizz y las puntas abiertas.' },
      { nombre: 'Alisado y botox capilar', detalle: 'Bajan el volumen y el frizz. Cuál te conviene se decide mirando tu pelo.' },
      { nombre: 'Reconstrucción de la fibra', detalle: 'Para el pelo que se quiebra después de decoloraciones o alisados.' },
    ],
  },
  {
    id: 'asesoramiento',
    nombre: 'Asesoramiento',
    resumen: 'Para cuando no sabés qué hacerte, o venís de un color que salió mal.',
    servicios: [
      { nombre: 'Diagnóstico capilar', detalle: 'Carla mira el pelo y el cuero cabelludo y te dice qué se puede hacer y en cuántos pasos.' },
    ],
  },
];
