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

Cambiada el 2026-12-16 a blanco y negro puros, como el local (paredes blancas, muebles negros). El fondo crema
anterior era la señal más reconocible de sitio hecho con IA.

| Token | HEX | Uso |
|---|---|---|
| Negro | `#000000` | Texto, botones, la carta de servicios y el pie |
| Grafito | `#2B2B2B` | Hover de botones, texto de respuestas |
| Gris | `#666666` | Texto secundario sobre blanco (5,7:1) |
| Ceniza | `#A6A6A6` | Texto secundario sobre negro (8,6:1) |
| Niebla | `#E8E8E8` | Bordes de las opciones |
| Humo | `#F4F4F4` | Fondo de la sección de preguntas |
| Blanco | `#FFFFFF` | Fondo general |

## Tipografías

Cambiadas el 2026-12-16, tomadas de los sitios de salones que se usaron de referencia:

- **EB Garamond** (variable, peso 400 a 800): títulos, logo y también el texto corrido. Es la versión libre de la Garamond que usa Taylor Taylor London.
- **Jost** (variable, peso 400 a 600): solo etiquetas, navegación y botones, en mayúsculas espaciadas. Es la versión libre de Futura (Andy LeCompte), de la misma familia que Brandon Grotesque (Duck & Dry) y Gotham (Taylor Taylor).

Antes eran Bodoni Moda y Hanken Grotesk. En el sitio se autoalojan con el subset latino. No se suma una tercera familia.
