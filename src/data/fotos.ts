// Fotos del sitio. Cada lugar tiene su descripción, que sirve de guía para
// sacarla (ver fotos-pendientes.md). Para cargar una foto: guardarla en
// src/assets/fotos/ e importarla en `imagen`. Astro genera AVIF y WebP.
import type { ImageMetadata } from 'astro';

export type Foto = {
  id: string;
  proporcion: '4:5' | '3:2';
  descripcion: string; // qué tiene que mostrar (se ve en desarrollo mientras falta)
  alt: string; // texto alternativo cuando esté la foto
  pie?: string; // qué se hizo y en cuántas sesiones (solo trabajos)
  imagen?: ImageMetadata;
};

export const local: Record<'interior' | 'fachada', Foto> = {
  interior: {
    id: 'local-interior',
    proporcion: '3:2',
    descripcion: 'El local por dentro: el sillón, el espejo y la luz de la vidriera',
    alt: 'El local de Con Estilo por dentro, en El Tirol 625',
  },
  fachada: {
    id: 'local-fachada',
    proporcion: '3:2',
    descripcion: 'La fachada desde la vereda, con la puerta y la vidriera con la corona',
    alt: 'La vidriera de Con Estilo con la corona, en El Tirol 625',
  },
};

export const carla: Foto = {
  id: 'carla',
  proporcion: '4:5',
  descripcion: 'Carla en el local, de frente o trabajando en el sillón',
  alt: 'Carla en el local de Con Estilo',
};

export const trabajos: Foto[] = [
  { id: 'trabajo-1', proporcion: '4:5', descripcion: 'Balayage terminado, de espalda', alt: 'Balayage en castaño terminado, en el local de El Tirol 625' },
  { id: 'trabajo-2', proporcion: '4:5', descripcion: 'Corte de mujer terminado, de perfil', alt: 'Corte de mujer terminado, de perfil' },
  { id: 'trabajo-3', proporcion: '4:5', descripcion: 'Rubio con matiz, de espalda', alt: 'Rubio con matiz terminado, de espalda' },
  { id: 'trabajo-4', proporcion: '4:5', descripcion: 'Cobertura de canas terminada, de frente o de costado', alt: 'Cobertura de canas terminada' },
  { id: 'trabajo-5', proporcion: '4:5', descripcion: 'Peinado para evento: recogido o semirrecogido', alt: 'Recogido para un evento, terminado' },
  { id: 'trabajo-6', proporcion: '4:5', descripcion: 'Corte de hombre terminado, de costado', alt: 'Corte de hombre terminado, de costado' },
];
