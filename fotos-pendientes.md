# Fotos pendientes

Nueve fotos: seis trabajos, dos del local y una de Carla. Se pueden sacar con un celular. No hace falta un fotógrafo.

## Antes de sacar cualquier foto

- **Luz de día.** Lo mejor es al lado de la vidriera, entre las 10 y las 16. Sin flash y sin la luz del techo prendida si da amarilla.
- **Celular en modo foto normal**, no retrato ni con filtros. Nada de stickers, marcos ni textos encima.
- **Limpiar el lente** con una tela antes de empezar.
- **Fondo ordenado.** Que atrás no se vean cables, bolsas, productos tirados ni la mesa con cosas.
- **Permiso de la clienta** para publicar la foto. Si no quiere que se le vea la cara, sacar de espalda o de perfil sin la cara.
- **Varias tomas de cada una.** Después se elige la mejor.

## Cómo sostener el celular

- **Fotos verticales (las de trabajos y la de Carla):** celular parado, como para mandar una historia. Se recortan en formato 4:5, así que dejar un poco de aire arriba y abajo.
- **Fotos horizontales (las del local):** celular acostado. Se recortan en formato 3:2.

---

## Trabajos (6, verticales)

Van en la home (las tres primeras) y en la página Trabajos (las seis). Cada una tiene que mostrar el pelo completo y terminado, no un mechón.

| # | Qué foto | Encuadre | Qué tiene que mostrar |
|---|---|---|---|
| 1 | Balayage terminado | De espalda, desde la cintura para arriba. La clienta sentada derecha o parada | Todo el largo del pelo suelto, cómo el color va de más oscuro en la raíz a más claro en las puntas |
| 2 | Corte de mujer terminado | De perfil, desde los hombros para arriba | La forma del corte y las puntas prolijas. El pelo peinado como lo va a llevar la clienta |
| 3 | Rubio con matiz | De espalda, igual que la 1 | Un rubio parejo, sin amarillo, con brillo. Con luz de día, porque la luz del techo cambia el color |
| 4 | Cobertura de canas terminada | De costado o de frente, desde los hombros para arriba | La raíz cubierta y el color parejo. Si la clienta no quiere mostrar la cara, de costado mirando hacia la ventana |
| 5 | Peinado para un evento | De espalda o de tres cuartos (medio de costado) | El recogido o semirrecogido entero, con los detalles de atrás |
| 6 | Corte de hombre terminado | De costado, desde los hombros para arriba | La nuca y las patillas, y cómo queda arriba |

**Para cada foto, anotar:** qué se hizo y en cuántas sesiones (por ejemplo: "Balayage en castaño, dos sesiones"). Ese texto va debajo de la foto.

## El local (2, horizontales)

| # | Qué foto | Dónde va | Encuadre | Qué tiene que mostrar |
|---|---|---|---|---|
| 7 | El local por dentro | Home, arriba de todo, al lado del nombre | Parada en la puerta mirando hacia adentro, con el celular a la altura del pecho | El sillón, el espejo y la luz que entra por la vidriera. Ordenado, sin gente o con Carla trabajando de fondo |
| 8 | La fachada | Cómo llegar | Desde la vereda de enfrente, si se puede, con el celular derecho (sin inclinarlo) | La puerta y la vidriera con la corona, de manera que alguien que llega por primera vez la reconozca. Que se lea el número 625 si está a la vista |

## Carla (1, vertical)

| # | Qué foto | Dónde va | Encuadre | Qué tiene que mostrar |
|---|---|---|---|---|
| 9 | Carla | Home, bloque Carla | Desde la cintura para arriba, mirando a cámara o trabajando en el sillón | Carla en su local, con luz de día en la cara. Que se vea el lugar atrás, sin que tape a Carla |

---

## Cuando estén las fotos

1. Guardarlas en `src/assets/fotos/` con nombres claros: `trabajo-1.jpg`, `local-interior.jpg`, `carla.jpg`, etc.
2. Importarlas en `src/data/fotos.ts`, en el campo `imagen` de cada una, y completar el `pie` de los trabajos.
3. El sitio genera solo las versiones livianas (AVIF y WebP) para cada pantalla.
