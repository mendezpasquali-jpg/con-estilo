// Página de turnos: los cinco mensajes de WhatsApp, qué tener en cuenta antes
// de venir y las preguntas frecuentes (las únicas del sitio).

export type Boton = { texto: string; mensaje: string };

// Cada botón abre WhatsApp con el mensaje ya escrito. "[fecha]" queda para que
// la persona la complete en el chat.
export const botones: Boton[] = [
  { texto: 'Cortarme', mensaje: 'Hola Carla, quería cortarme el pelo. ¿Qué días tenés?' },
  { texto: 'Cubrir canas', mensaje: 'Hola Carla, quería cubrir las canas. Te mando una foto de mi pelo.' },
  { texto: 'Mechas o balayage', mensaje: 'Hola Carla, quería hacerme mechas. Te mando una foto de mi pelo con luz de día.' },
  { texto: 'Un tratamiento', mensaje: 'Hola Carla, tengo el pelo seco y quería un tratamiento. ¿Qué me recomendás?' },
  { texto: 'Un peinado para un evento', mensaje: 'Hola Carla, necesito un peinado para un evento el [fecha]. ¿Tenés lugar?' },
];

export const antesDeVenir = [
  { caso: 'Mechas o balayage', indicacion: 'Pelo limpio, sin cremas ni aceites.' },
  { caso: 'Decoloración completa', indicacion: 'Sin lavar el día anterior.' },
  { caso: 'Alisado o keratina previos', indicacion: 'Avisar antes del turno: cambian cómo toma el color.' },
  { caso: 'Tintura o canas', indicacion: 'No requiere preparación.' },
  { caso: 'Referencia', indicacion: 'Una foto del corte o del color buscado.' },
];
