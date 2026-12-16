# Marca · Con Estilo

Hoja de identidad visual: [identidad.html](identidad.html). Abrila en el navegador para ver el logo, la paleta, las tipografías y los botones.

## Logo

Archivos en `logo/`. El texto está convertido a trazos, así que no dependen de ninguna fuente instalada.

| Archivo | Uso |
|---|---|
| `logo-vertical.svg` | Principal: portada, redes, cartelería |
| `logo-horizontal.svg` | Espacios apaisados: footer, firma de mail |
| `logotipo.svg` | Solo el nombre: header del sitio |
| `isotipo.svg` | Solo la corona: favicon, avatar |

Cada uno tiene su versión `-negativo.svg` (color Papel) para usar sobre fondo Tinta.

### Regenerar

Cualquier cambio de forma o de proporción se hace en `generador/build_logo.py`, no a mano en los SVG.

```bash
cd marca/generador
python -m venv venv && ./venv/Scripts/pip install -r requirements.txt
mkdir fonts
curl -L -o fonts/EBGaramond.ttf "https://github.com/google/fonts/raw/main/ofl/ebgaramond/EBGaramond%5Bwght%5D.ttf"
curl -L -o fonts/Jost.ttf "https://github.com/google/fonts/raw/main/ofl/jost/Jost%5Bwght%5D.ttf"
./venv/Scripts/python build_logo.py ../logo
cd ../logo && for f in isotipo logotipo logo-vertical logo-horizontal; do sed 's/fill="#151413"/fill="#F5F3EF"/' $f.svg > $f-negativo.svg; done
```

## Paleta

Cambiada el 2026-12-16: los colores del local (blanco y negro) en tonos suaves, sin crema amarillento, que es la
señal más reconocible de sitio hecho con IA. El único color es el verde del botón de WhatsApp.

| Token | HEX | Uso |
|---|---|---|
| Carbón | `#262524` | Texto, botones, la carta de servicios y el pie |
| Grafito | `#3A3836` | Hover de botones, texto de respuestas |
| Gris | `#65625E` | Texto secundario (5,4:1 sobre hueso) |
| Ceniza | `#AAA7A2` | Texto secundario sobre carbón (6,4:1) |
| Piedra | `#E3E1DC` | Fondo de "Pedile turno" y de preguntas |
| Hueso | `#F3F2EF` | Fondo general |
| Claro | `#FBFBF9` | Fondo de la galería |
| WhatsApp | `#1FA855` | Solo el botón flotante. Un tono más profundo que el oficial para que el ícono blanco se lea (3,1:1) |

## Tipografías

Cambiadas el 2026-12-16, tomadas de los sitios de salones que se usaron de referencia:

- **EB Garamond** (variable, peso 400 a 800): títulos, logo y también el texto corrido. Es la versión libre de la Garamond que usa Taylor Taylor London.
- **Jost** (variable, peso 400 a 600): solo etiquetas, navegación y botones, en mayúsculas espaciadas. Es la versión libre de Futura (Andy LeCompte), de la misma familia que Brandon Grotesque (Duck & Dry) y Gotham (Taylor Taylor).

Antes eran Bodoni Moda y Hanken Grotesk. En el sitio se autoalojan con el subset latino. No se suma una tercera familia.
