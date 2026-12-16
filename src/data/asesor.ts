// Asesor "¿Qué necesita tu pelo?": la persona marca lo que le pasa o lo que
// busca, y el sitio le sugiere qué servicios consultar y le arma el mensaje
// de WhatsApp. Reemplaza a un sistema de reservas: el turno sigue siendo por
// WhatsApp, pero la consulta llega ya ordenada.
import { categorias } from './servicios';

export type Necesidad = {
  id: string;
  texto: string; // lo que ve la persona en el botón
  enMensaje: string; // cómo aparece dentro del mensaje a Carla
  servicios: string[]; // nombres exactos del catálogo (src/data/servicios.ts)
  pideFoto?: boolean; // conviene mandar una foto del pelo antes del turno
};

export const pendienteAsesor =
  'Borrador. Carla tiene que confirmar qué servicio recomienda para cada caso.';

export const necesidades: Necesidad[] = [
  { id: 'canas', texto: 'Cubrir canas', enMensaje: 'cubrir canas', servicios: ['Tintura y cobertura de canas'], pideFoto: true },
  { id: 'rubio', texto: 'Aclarar o pasar a rubio', enMensaje: 'aclararme el pelo', servicios: ['Balayage', 'Decoloración y matiz', 'Diagnóstico capilar'], pideFoto: true },
  { id: 'luz', texto: 'Sumar luz sin cambiar tanto', enMensaje: 'sumar luz al color', servicios: ['Iluminación', 'Babylights'], pideFoto: true },
  { id: 'frizz', texto: 'Frizz o pelo seco', enMensaje: 'el pelo seco con frizz', servicios: ['Nutrición profunda', 'Cauterizado', 'Alisado y botox capilar'] },
  { id: 'castigado', texto: 'Pelo quebradizo o castigado', enMensaje: 'recuperar el pelo castigado', servicios: ['Reconstrucción de la fibra', 'Diagnóstico capilar'], pideFoto: true },
  { id: 'corte', texto: 'Un cambio de corte', enMensaje: 'un cambio de corte', servicios: ['Corte de dama'] },
  { id: 'evento', texto: 'Tengo un evento', enMensaje: 'un peinado para un evento', servicios: ['Peinados para eventos', 'Modelado'] },
  { id: 'caballero', texto: 'Corte de hombre', enMensaje: 'un corte de hombre', servicios: ['Corte de caballero'] },
];

// Falla el build si una recomendación apunta a un servicio que no está en el catálogo.
const catalogo = new Set(categorias.flatMap((c) => c.servicios.map((s) => s.nombre)));
for (const n of necesidades) {
  for (const s of n.servicios) {
    if (!catalogo.has(s)) throw new Error(`asesor.ts: "${s}" (en "${n.id}") no existe en servicios.ts`);
  }
}

/** Categoría a la que pertenece cada servicio, para enlazar a la lista. */
export const categoriaDe = Object.fromEntries(
  categorias.flatMap((c) => c.servicios.map((s) => [s.nombre, c.id])),
) as Record<string, string>;
