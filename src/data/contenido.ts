// Textos de las secciones. Lo que es borrador lleva `pendiente`.
import { sitio, horarioAgrupado, direccionCompleta } from './sitio';

export const portada = {
  // El H1 lleva la búsqueda local; la frase grande es la propuesta.
  h1: `Peluquería unisex en ${sitio.direccion.barrio}, ${sitio.direccion.ciudad}`,
  // La frase va en primera persona, como la diría Carla en el sillón. Sale de
  // lo que repiten sus reseñas: "te dice lo que te va a quedar bien".
  frase: ['Contame qué querés.', 'Te digo qué te queda bien.'],
  firma: 'Carla, peluquera',
  bajada: 'Peluquería unisex en El Tirol 625. Cortes, color, tratamientos y peinados, con turno de martes a sábado.',
  pendiente: 'Confirmar con Carla la frase principal (está escrita en primera persona, como si la dijera ella) y la bajada.',
};

export const proceso = {
  pendiente: 'Borrador. Confirmar con Carla que así trabaja, sobre todo lo de pedir foto antes del turno.',
  titulo: 'Del WhatsApp al sillón',
  pasos: [
    { titulo: 'Escribís', texto: 'Contás qué te querés hacer. Si es color o un tratamiento, mandá una foto de tu pelo con luz de día.' },
    { titulo: 'Carla mira tu pelo', texto: 'Antes de empezar revisa cómo está y te dice qué se puede hacer y qué no.' },
    { titulo: 'Se hace', texto: 'Lo que acordaron, con el tiempo que lleve. Si es color, calculá que el turno es largo.' },
    { titulo: 'Te vas sabiendo', texto: 'Cómo lavarlo, qué productos usar y cuándo conviene volver.' },
  ],
};

export const sobreCarla = {
  titulo: 'Te atiende Carla',
  // Lo único que se afirma sale de las reseñas públicas de Google.
  destacado:
    'Muchas de sus clientas van hace años. Lo que más destacan es la atención y que les dice, sin vueltas, qué les va a quedar bien.',
  bio: [
    'Trayectoria de Carla: cuántos años lleva en el oficio y cómo empezó.',
    'Formación: cursos, especializaciones en color o tratamientos, marcas con las que se capacitó.',
    'Forma de trabajar: qué cuida en cada servicio y qué productos usa.',
  ],
  pendiente: 'Bio de Carla: la redacta ella. Los tres párrafos de abajo son solo la guía de qué contar.',
};

export const preguntas = [
  {
    pregunta: '¿Cómo pido turno?',
    respuesta: `Por WhatsApp al ${sitio.telefono.visible}. Decí qué te querés hacer y qué días podés.`,
  },
  {
    pregunta: '¿Cuánto sale cada servicio?',
    respuesta:
      'Depende del largo, de la cantidad de pelo y del servicio, por eso se consulta por WhatsApp. Si es color o un tratamiento, mandá una foto y Carla te pasa un precio más exacto.',
  },
  {
    pregunta: '¿Atienden hombres?',
    respuesta: 'Sí. La mayoría de las clientas son mujeres, pero también se hacen cortes de caballero.',
  },
  {
    pregunta: '¿Qué días y horarios atienden?',
    respuesta: `${horarioAgrupado()
      .map((h) => `${h.dias}, de ${h.horas}`)
      .join('. ')}. Domingos y lunes, cerrado.`,
  },
  {
    pregunta: '¿Dónde queda?',
    respuesta: `En ${direccionCompleta}.`,
  },
];
