# Con Estilo · guardarraíles

Proyecto personal (no es de Agencia Veredicto). Repo privado `mendezpasquali-jpg/con-estilo`: los commits y el push usan
la cuenta personal, ya configurada en `.git/config` del repo. Nunca usar la cuenta ni la carpeta de la agencia.

Leer primero [BRIEF.md](BRIEF.md) (datos confirmados y pendientes) y [marca/README.md](marca/README.md).

## Datos y contenido
- Todo dato del negocio sale de `src/data/`. Nunca escribir teléfono, dirección, horarios o enlaces a mano en un componente.
- **No inventar** datos, cifras, trayectoria ni reseñas. Lo que no confirmó la clienta lleva `pendiente` o `<Pendiente>`.
- Las reseñas se citan textuales, con su ortografía original.
- No marcar AggregateRating ni Review en el JSON-LD (reseñas propias de un negocio local: Google no las admite).

## Marca
- Paleta suave del local: carbón, piedra y hueso (`src/styles/global.css`). Nada de crema amarillento.
- Un solo color: el verde del botón flotante de WhatsApp. Sin resaltados de color, itálicas ni palabras en otro tono dentro de un texto.
- Dos familias: EB Garamond (títulos y texto) y Jost (botones, navegación y notas chicas). Nada más.
- Esquinas rectas, salvo el "espejo" (arco) para fotos de personas y el botón redondo de WhatsApp.
- Texto visible: sin rayas largas (em-dash), sin emojis, sin frases infladas, sin itálicas decorativas en títulos. Voseo.
- El logo se cambia en `marca/generador/build_logo.py`, nunca a mano en los SVG. Después: `npm run imagenes`.

## Señales de sitio hecho con IA (prohibidas)
Fuentes: guía `frontend-design` de Anthropic (sep. 2026), Paralect y Falia. Revisadas el 2026-12-16.
- Etiquetas en MAYÚSCULAS espaciadas arriba de los títulos, o etiquetas que solo nombran la sección.
- Numeración 01 / 02 / 03 en cosas que no son una secuencia.
- Filetes finos de 1 px separando todo ("diseño de diario"). Agrupar con espacio.
- Datos unidos con puntos medios ("A · B · C") en texto visible. Flechas pegadas a botones y enlaces.
- Número grande con etiqueta chica (tipo "4,7 en Google" gigante).
- Animaciones de aparición en cada sección al hacer scroll; efecto hover en cada tarjeta o fila.
- Movimiento que no dice nada: cintas que corren, puntos que laten, cursores que parpadean.
- (Excepción decidida por la clienta, 2026-12-16: los recuadros con la corona donde irán las fotos se publican igual.)
- Una sola palabra destacada en el título con otro color o itálica.
- "No es X, es Y", enumeraciones de a tres por costumbre, frases redondas tipo eslogan.

## CSS
- Los `<style>` de componente no van en capa y **le ganan a las utilidades de Tailwind**. Si un componente fija
  `display` en su CSS, el `lg:hidden` de Tailwind no aplica: resolverlo en el CSS del componente.
- Los estilos de componente no alcanzan a elementos creados por JS ni a hijos de otro componente: usar `:global()`.
- Cada `:hover` escrito a mano va dentro de `@media (hover: hover) and (pointer: fine)`, con su `:active` para táctil.

## Movimiento
- Un solo momento propio: la entrada del mensaje de la portada al cargar. El resto del movimiento responde a una
  acción de la persona (tocar una opción, abrir el menú, el visor o el mapa).
- Nada arranca desde `opacity: 0` al cargar. Curvas y duraciones desde los tokens. Todo respeta `prefers-reduced-motion`.

## Verificar antes de dar algo por terminado
- `npm run build` sin errores y `grep -ci pendiente dist/index.html` en 0.
- Revisar a 1440 px y a 390 px (sin scroll horizontal).
