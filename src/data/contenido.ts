// Textos de las secciones. Lo que es borrador lleva `pendiente`.
import { sitio, horarioAgrupado, direccionCompleta } from './sitio';

export const portada = {
  // Primera línea: qué es y dónde (es también el H1 para la búsqueda local).
  h1: `Corte, color y peinado en ${sitio.direccion.barrio}.`,
  bajada: `Con Estilo es la peluquería de Carla, en ${sitio.direccion.calle}, ${sitio.direccion.ciudad}. Atiende a mujeres y hombres, con turno, de martes a sábado.`,
  pendiente: 'Confirmar con Carla el título y la presentación.',
};

export const turno = {
  titulo: 'Pedile turno a Carla',
  bajada: 'Tocá lo que te querés hacer y el mensaje sale escrito. Lo mandás por WhatsApp.',
  pendiente: 'Confirmar con Carla las opciones del mensaje y cómo las nombra.',
};

export const sobreCarla = {
  titulo: 'Carla',
  // Lo único que se afirma sale de las reseñas públicas de Google.
  texto:
    'Muchas de sus clientas van hace años. En las reseñas lo que más se repite es la atención, y que les dice sin vueltas qué les va a quedar bien.',
  bio: [
    'Trayectoria de Carla: cuántos años lleva en el oficio y cómo empezó.',
    'Formación: cursos, especializaciones en color o tratamientos, marcas con las que se capacitó.',
    'Forma de trabajar: qué cuida en cada servicio y qué productos usa.',
  ],
  pendiente: 'Bio de Carla: la redacta ella. Los tres párrafos de abajo son solo la guía de qué contar.',
};

export const pendientePreguntas = 'Confirmar con Carla cómo es el turno, sobre todo lo de pedir foto antes.';

export const preguntas = [
  {
    pregunta: '¿Cómo es el turno?',
    respuesta:
      'Le escribís a Carla por WhatsApp y arreglan día y hora. Si es color o un tratamiento, mandale antes una foto de tu pelo con luz de día. En el sillón, antes de empezar, mira cómo está el pelo y te dice qué se puede hacer.',
  },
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
