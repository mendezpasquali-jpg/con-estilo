# Con Estilo · brief de trabajo

Documento vivo. Lo confirmado va en "Datos"; lo que falta confirmar o redactar la clienta va en "Pendientes".
El pedido original completo está en [docs/pedido-original.md](docs/pedido-original.md). Donde se contradicen, manda este archivo.

## Datos confirmados (2026-09-27)

| Dato | Valor |
|---|---|
| Marca | **Con Estilo · Peluquería Unisex** (no "Carla Pasquali Hair Studio") |
| Quién atiende | Carla (estilista). Aparece como la profesional, no como la marca |
| Público | Unisex, predominantemente mujeres |
| Logo | No hay archivo original. El cartel (corona + manuscrita) es punto de partida para uno nuevo |
| Colores del local | Blanco y negro: paredes blancas, muebles negros |
| Dirección | El Tirol 625, Parque Horizonte, X5016 CWM, Córdoba |
| Teléfono y WhatsApp | 0351 387-4033 (tiene WhatsApp) |
| Horario | Mar a vie 10 a 18 · Sáb 9 a 17 · Dom y lun cerrado (el de Google) |
| Reservas | Solo por WhatsApp, por ahora |
| Precios | No se publican: "consultar por WhatsApp" |
| Redes | No tiene Instagram por ahora (el footer no lleva redes hasta que exista) |
| Reseñas | 4,7 en Google (29 opiniones). Se citan algunas y se enlaza al resto |
| Sitio web | Astro + Tailwind. Una página principal más legales. Rápido y con sensación premium |
| Fecha | Sin fecha límite |

## Pendientes de la clienta

El detalle, con archivo y línea, sale de `npm run pendientes`. En `npm run dev` se ven recuadrados en la página.

**Para publicar (bloquean):**
- [ ] Fotos: principal (Carla trabajando), retrato de Carla, 8 trabajos y 2 pares antes/después, con permiso de cada clienta
- [ ] Bio de Carla: trayectoria, formación, forma de trabajar (la redacta ella)
- [ ] Lista real de servicios, cómo los llama y marcas de productos que usa
- [ ] Probar el enlace de WhatsApp (`wa.me/5493513874033`): si el número es fijo con WhatsApp Business, va sin el 9
- [ ] Privacidad: nombre completo (o razón social) y CUIT de la responsable
- [x] Hosting: Cloudflare Pages, proyecto `con-estilo` en la cuenta personal, publica solo en cada push a `main` (2026-09-27). Vista previa en https://con-estilo.pages.dev
- [ ] Dominio propio (mientras tanto el sitio sale con `noindex`)

**A confirmar (hay borrador):**
- [ ] Frase principal y bajada de la portada
- [ ] Los 4 pasos de "Cómo es un turno" (sobre todo pedir foto antes del turno)
- [ ] Qué reseñas citar: Google muestra solo tres con nombre sin iniciar sesión
- [ ] Asesor "¿Qué necesita tu pelo?": qué servicio recomienda Carla para cada caso (`src/data/asesor.ts`)

**Decisiones de la clienta (hoy no se publican):**
- [ ] Marcas de productos con las que trabaja (`marcas` en `src/data/extras.ts`): con al menos una, aparece el bloque "Trabaja con"
- [ ] ¿Ofrece turnos de regalo? (`regalo.activo` en `src/data/extras.ts`)
- [ ] ¿Publicar precios "desde"? Todos los sitios de salones mejor armados los muestran; hoy se consultan por WhatsApp

**Más adelante:**
- [ ] Instagram, si lo abre
- [ ] Cargar la URL del sitio en la ficha de Google Business
