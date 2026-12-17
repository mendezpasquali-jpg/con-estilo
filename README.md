# Con Estilo · sitio web

Sitio de **Con Estilo**, la peluquería de Carla en El Tirol 625, Parque Horizonte, Córdoba. Astro 7 + Tailwind 4, estático y sin JavaScript propio.

- Reglas del proyecto: [CLAUDE.md](CLAUDE.md)
- Datos que faltan: [datos-pendientes.md](datos-pendientes.md)
- Fotos que faltan: [fotos-pendientes.md](fotos-pendientes.md)
- Marca (logo, paleta, tipografía): [marca/README.md](marca/README.md)

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias (Node 22.12 o superior) |
| `npm run dev` | Servidor de desarrollo. Donde falta una foto se lee "FOTO PENDIENTE: …" |
| `npm run build` | Genera el sitio en `dist/` |
| `npx astro check` | Revisa tipos y errores |
| `npm run imagenes` | Regenera favicons, íconos, `logo.png` y `og.png` desde `marca/logo/` |

## Estructura

```
src/
  data/       sitio.ts (datos del negocio), servicios.ts, turnos.ts, fotos.ts
  components/ Header, Footer, BarraTurno, Foto, Falta, Horario, Mapa, Logo, Icono
  layouts/    Base.astro (head, JSON-LD, encabezado, pie, barra)
  pages/      index, servicios, trabajos, turnos, como-llegar, privacidad, 404,
              robots.txt, sitemap.xml, llms.txt
public/       fuentes Archivo, íconos, og.png, _headers, _redirects
```

## Publicar

Cloudflare Pages publica solo con cada push a `main`. No hacer push sin decidirlo.
