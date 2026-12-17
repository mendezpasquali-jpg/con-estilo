# Con Estilo · guardarraíles

Proyecto personal (no es de Agencia Veredicto). Repo privado `mendezpasquali-jpg/con-estilo`: los commits y el push usan
la cuenta personal, ya configurada en `.git/config` del repo. Nunca usar la cuenta ni la carpeta de la agencia.

Leer primero [BRIEF.md](BRIEF.md) (datos confirmados y pendientes) y [marca/README.md](marca/README.md).

## Estructura
- Cinco páginas: home, `/servicios`, `/trabajos`, `/turnos`, `/como-llegar`, más privacidad y 404. No se agregan
  páginas ni secciones fuera de ese plan. Las URLs viejas redirigen en `public/_redirects`.
- Menú de cuatro ítems como máximo. En el celular, barra fija abajo con un solo botón: "Pedir turno".
- Sin JavaScript propio: todo funciona con HTML y CSS (los desplegables son `<details>`). Sin CDN ajenos.
- Todos los botones de turno van a `wa.me/5493513874033` con el mensaje en `encodeURIComponent`.

## Datos y contenido
- Todo dato del negocio sale de `src/data/`. Nunca escribir teléfono, dirección u horarios a mano en un componente.
- **No inventar** datos, cifras, años, calles ni tiempos. Lo que falta va con `<Falta dato="…" />` (se ve como
  `[COMPLETAR: …]` y deja `<!-- FALTA DATO -->`) y se anota en `datos-pendientes.md`.
- Fotos: solo reales del local. Sin bancos de imágenes, ilustraciones ni íconos de relleno. Mientras falten, queda el
  hueco neutro del componente `<Foto>` (decisión del 2026-12-17). La lista de tomas está en `fotos-pendientes.md`.
- No marcar reseñas ni puntajes en el JSON-LD.

## Redacción
- Profesional y directa. Sin aclaraciones ni justificaciones ("las clientas me dejaron sacar la foto"), sin explicar
  cómo funciona la página ("tocá acá y…"), sin frases de folleto.
- Ninguna frase se repite en dos páginas. El precio se explica una sola vez (home).
- Preguntas frecuentes solo en `/turnos`, cuatro como máximo. Nada de "Consultar precio" al lado de cada ítem.
- Lista negra: experiencia, asesoramiento personalizado, cada detalle, tu mejor versión, realzá, potenciá, descubrí,
  viví, pasión por, único, exclusivo, premium, boutique, spa capilar, arte capilar, unisex. Sin emojis ni rayas largas.

## Marca
- Tipografía: Archivo 400, 500 y 600 y Archivo Narrow 500 (datos y horarios), autoalojadas en `public/fonts/`,
  latin y latin-ext. Solo se precarga la 600. Escala en `src/styles/global.css` (de `04-tipografia.md`).
- Paleta suave del local: carbón, piedra y hueso. Un solo color: el verde de WhatsApp, en la barra del celular.
- Sin bordes redondeados grandes, sombras difusas ni degradados. Sin animaciones de scroll ni transiciones de más de 200 ms.
- El logo (corona + nombre en Archivo 600) se cambia en `marca/generador/build_logo.py`. Después: `npm run imagenes`.

## CSS
- Los `<style>` de componente no van en capa y **le ganan a las utilidades de Tailwind**.
- Cada `:hover` escrito a mano va dentro de `@media (hover: hover) and (pointer: fine)`, con su `:active` para táctil.
- `aspect-ratio` con un alto mínimo fuerza el ancho y desborda el celular: no combinarlos sin un `width` explícito.

## Verificar antes de dar algo por terminado
- `npx astro check` sin errores y `npm run build` sin errores.
- Revisar a 1440 px y a 390 px: el documento tiene que medir lo mismo que la pantalla (sin scroll horizontal).
- No hacer push sin pedido explícito: cada push a `main` publica solo en Cloudflare Pages.
