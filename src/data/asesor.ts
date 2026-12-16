// El mensaje de la portada: la persona toca lo que quiere hacerse y el
// mensaje de WhatsApp a Carla se completa solo. Es como se piden los turnos
// en esta peluquería, así que es la portada.
import { categorias } from './servicios';

export type Necesidad = {
  id: string;
  texto: string; // lo que dice el botón
  frase: string; // completa "Quería …" en el mensaje a Carla
  servicios: string[]; // nombres exactos del catálogo (src/data/servicios.ts)
  pideFoto?: boolean; // conviene mandar una foto del pelo antes del turno
};

export const pendienteAsesor =
  'Borrador. Carla tiene que confirmar las opciones y cómo las nombra.';

export const necesidades: Necesidad[] = [
  { id: 'corte', texto: 'Cortarme', frase: 'cortarme el pelo', servicios: ['Corte de dama'] },
  { id: 'canas', texto: 'Cubrir canas', frase: 'cubrirme las canas', servicios: ['Tintura y cobertura de canas'], pideFoto: true },
  { id: 'rubio', texto: 'Aclararme', frase: 'aclararme el pelo', servicios: ['Balayage', 'Decoloración y matiz', 'Diagnóstico capilar'], pideFoto: true },
  { id: 'luz', texto: 'Mechas', frase: 'hacerme unas mechas', servicios: ['Iluminación', 'Babylights'], pideFoto: true },
  { id: 'frizz', texto: 'Frizz', frase: 'hacer algo con el frizz', servicios: ['Nutrición profunda', 'Cauterizado', 'Alisado y botox capilar'] },
  { id: 'castigado', texto: 'Pelo castigado', frase: 'recuperar el pelo, que lo tengo castigado', servicios: ['Reconstrucción de la fibra', 'Diagnóstico capilar'], pideFoto: true },
  { id: 'evento', texto: 'Un evento', frase: 'peinarme para un evento', servicios: ['Peinados para eventos', 'Modelado'] },
  { id: 'caballero', texto: 'Corte de hombre', frase: 'un turno para un corte de hombre', servicios: ['Corte de caballero'] },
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
