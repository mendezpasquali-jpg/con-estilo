// Catálogo de servicios. Cada categoría tiene su propia página
// (/servicios/<id>), como hacen los sitios de peluquería de Palermo: una
// página por búsqueda ("balayage en …", "peinados para eventos en …").
// Los precios no se publican: se consultan por WhatsApp.

export type Servicio = { nombre: string; detalle: string };
export type Pregunta = { pregunta: string; respuesta: string };
export type Categoria = {
  id: string; // también es la ruta: /servicios/<id>
  nombre: string; // en la carta y en el menú
  titulo: string; // H1 de la página
  tituloSeo: string; // <title> de la página, con el barrio
  descripcionSeo: string;
  resumen: string; // una línea, en la carta
  intro: string[]; // párrafos de presentación en la página
  servicios: Servicio[];
  preguntas: Pregunta[];
  mensaje: string; // mensaje de WhatsApp desde la página
};

export const pendienteServicios =
  'Borrador armado con el pedido original. Carla tiene que confirmar qué servicios hace, cómo los llama y las descripciones.';
export const pendientePaginaServicio =
  'Borrador: la presentación y las preguntas de esta página las tiene que confirmar Carla, sobre todo cómo trabaja y qué le pide a la clienta.';

export const categorias: Categoria[] = [
  {
    id: 'cortes',
    nombre: 'Cortes',
    titulo: 'Cortes de dama y caballero',
    tituloSeo: 'Cortes de pelo para mujer y hombre en Parque Horizonte, Córdoba · Con Estilo',
    descripcionSeo: 'Cortes de dama y de caballero en El Tirol 625, Parque Horizonte, Córdoba. Turnos por WhatsApp, de martes a sábado.',
    resumen: 'Para mujer y para hombre.',
    intro: [
      'Carla corta a mujeres y a hombres. Antes de empezar te pregunta cómo te peinás en el día a día y mira cómo cae tu pelo, para que el corte funcione también cuando te lo arreglás sola.',
      'Si tenés una foto de un corte que te guste, mandala por WhatsApp o llevala al turno.',
    ],
    servicios: [
      { nombre: 'Corte de dama', detalle: 'Según tu tipo de pelo, tu cara y cuánto tiempo le dedicás a peinarte a la mañana.' },
      { nombre: 'Corte de caballero', detalle: 'Clásico o con degradé, con la nuca y las patillas prolijas.' },
    ],
    preguntas: [
      { pregunta: '¿Atienden hombres?', respuesta: 'Sí. La mayoría de las clientas son mujeres, pero también se hacen cortes de caballero.' },
      { pregunta: '¿Qué llevo al turno?', respuesta: 'Si tenés una foto de un corte que te guste, llevala. Ayuda a que Carla entienda qué largo y qué forma buscás.' },
      { pregunta: '¿Cuánto sale?', respuesta: 'Se consulta por WhatsApp. Depende del largo y de la cantidad de pelo.' },
    ],
    mensaje: 'Hola Carla, quería un turno para cortarme el pelo.',
  },
  {
    id: 'color',
    nombre: 'Color',
    titulo: 'Balayage, mechas y color',
    tituloSeo: 'Balayage, babylights y cobertura de canas en Parque Horizonte, Córdoba · Con Estilo',
    descripcionSeo: 'Balayage, babylights, iluminación, tintura para cubrir canas y decoloración en El Tirol 625, Parque Horizonte, Córdoba. Turnos por WhatsApp.',
    resumen: 'Desde tapar canas hasta aclarar varios tonos.',
    intro: [
      'Balayage, babylights, iluminación, tintura para cubrir canas y decoloración.',
      'Antes de cualquier aclarado, Carla mira cómo está el pelo. Si viene de alisados o de mucha decoloración, a veces conviene llegar al color en más de una sesión.',
    ],
    servicios: [
      { nombre: 'Balayage', detalle: 'Aclarado pintado a mano, que arranca suave desde la raíz. Cuando crece no se nota la línea.' },
      { nombre: 'Babylights', detalle: 'Mechas muy finitas, como las que deja el sol en verano.' },
      { nombre: 'Iluminación', detalle: 'Reflejos suaves que suman luz sin cambiar tu color.' },
      { nombre: 'Tintura y cobertura de canas', detalle: 'Color parejo de raíz a puntas, tapando todas las canas.' },
      { nombre: 'Decoloración y matiz', detalle: 'Para llegar a rubios claros. Si el pelo lo pide se hace en más de una sesión, y se termina con matiz para sacar el amarillo o el naranja.' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué diferencia hay entre balayage, babylights e iluminación?',
        respuesta:
          'El balayage se pinta a mano y aclara más los largos y las puntas, con una transición suave desde la raíz. Las babylights son mechas muy finas de raíz a punta. La iluminación suma reflejos suaves sin cambiar tu color.',
      },
      {
        pregunta: '¿Se hace en una sola sesión?',
        respuesta: 'Depende de tu color de partida y de cómo está el pelo. Si hay que aclarar mucho o el pelo viene castigado, a veces conviene hacerlo en dos.',
      },
      {
        pregunta: '¿Cómo tengo que venir?',
        respuesta:
          'Para mechas o balayage, con el pelo limpio y sin productos. Para una decoloración completa, conviene no lavarlo el día anterior. Si te hiciste un alisado o una keratina, avisale a Carla antes del turno.',
      },
      { pregunta: '¿Cuánto sale?', respuesta: 'Depende del largo y de la cantidad de pelo. Mandá una foto por WhatsApp y Carla te pasa el precio.' },
    ],
    mensaje: 'Hola Carla, quería consultar por un color. Te mando una foto de mi pelo.',
  },
  {
    id: 'tratamientos',
    nombre: 'Tratamientos',
    titulo: 'Tratamientos para el pelo',
    tituloSeo: 'Alisado, nutrición y tratamientos capilares en Parque Horizonte, Córdoba · Con Estilo',
    descripcionSeo: 'Nutrición, cauterizado, alisado, botox capilar y reconstrucción en El Tirol 625, Parque Horizonte, Córdoba. Turnos por WhatsApp.',
    resumen: 'Para el pelo seco, con frizz o cansado de tanta plancha y decoloración.',
    intro: [
      'Para el pelo seco, con frizz o que se quiebra.',
      'Cuál conviene depende de cómo está tu pelo y de lo que te hiciste antes, por eso se empieza mirándolo. Si no sabés qué pedir, arrancá por el diagnóstico.',
    ],
    servicios: [
      { nombre: 'Nutrición profunda', detalle: 'Para el pelo reseco por el sol, el color o la plancha. Queda más suave y con brillo.' },
      { nombre: 'Cauterizado', detalle: 'Sella la fibra y baja el frizz y las puntas abiertas.' },
      { nombre: 'Alisado y botox capilar', detalle: 'Bajan el volumen y el frizz. Cuál te conviene se decide mirando tu pelo.' },
      { nombre: 'Reconstrucción de la fibra', detalle: 'Para el pelo que se quiebra después de decoloraciones o alisados.' },
      { nombre: 'Diagnóstico capilar', detalle: 'Carla mira el pelo y el cuero cabelludo y te dice qué se puede hacer y en cuántos pasos.' },
    ],
    preguntas: [
      { pregunta: '¿Cuál me conviene?', respuesta: 'Depende del estado del pelo y de lo que te hiciste antes. Mandá una foto por WhatsApp o pedí un diagnóstico.' },
      { pregunta: '¿Me puedo teñir después de un alisado?', respuesta: 'Conviene consultarlo antes: los alisados y la keratina cambian cómo toma el color.' },
      { pregunta: '¿Cuánto sale?', respuesta: 'Depende del largo, de la cantidad de pelo y del tratamiento. Se consulta por WhatsApp.' },
    ],
    mensaje: 'Hola Carla, quería consultar por un tratamiento para el pelo.',
  },
  {
    id: 'peinados',
    nombre: 'Peinados',
    titulo: 'Brushing y peinados para eventos',
    tituloSeo: 'Peinados para casamientos, fiestas y brushing en Parque Horizonte, Córdoba · Con Estilo',
    descripcionSeo: 'Brushing, ondas y peinados para casamientos, cumpleaños de 15 y fiestas de egresados en El Tirol 625, Parque Horizonte, Córdoba.',
    resumen: 'Brushing, ondas y peinados para un casamiento, un cumpleaños o la fiesta de egresados.',
    intro: [
      'Brushing para el día a día, ondas y rulos marcados, y peinados para casamientos, cumpleaños de 15 y fiestas de egresados.',
      'Para un evento, pedí el turno apenas tengas la fecha.',
    ],
    servicios: [
      { nombre: 'Brushing', detalle: 'Secado con cepillo: liso con movimiento o con volumen en las puntas.' },
      { nombre: 'Modelado', detalle: 'Ondas o rulos marcados, con planchita, buclera o difusor.' },
      { nombre: 'Peinados para eventos', detalle: 'Recogidos, semirrecogidos y ondas. Para casamientos y fiestas, pedí el turno con tiempo.' },
    ],
    preguntas: [
      { pregunta: '¿Con cuánta anticipación pido turno para un evento?', respuesta: 'Apenas tengas la fecha, sobre todo si cae en temporada de fiestas.' },
      { pregunta: '¿Qué llevo?', respuesta: 'Una foto del peinado que te gusta y, si podés, una del vestido o del escote. Ayuda a elegir entre recogido, semirrecogido o suelto.' },
      { pregunta: '¿Cuánto sale?', respuesta: 'Se consulta por WhatsApp. Depende del largo y del peinado.' },
    ],
    mensaje: 'Hola Carla, quería un turno para un peinado.',
  },
];

export const categoriaPorId = (id: string) => categorias.find((c) => c.id === id);
