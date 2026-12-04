# Diferencias v16.1

Partí de la rama del PR #1 (`work/toru-starter-cabina-409c`, commit `49ca276`), que es el trabajo más reciente. `main` es la app de noviembre (login y Supabase) y ya estaba archivada en `legacy/` dentro de esa rama. No se borró.

Esa cabina tenía rutas, store, seis temas a medias y un mecha de cajas. La lámina v16.1 (medidas, fotos, fondo, ensamble, sonidos) no estaba puesta. Esto es lo que faltaba y cómo quedó.

| Elemento    | Spec                                                                  | Código del PR #1                         | Cómo quedó                                                                                                        |
| ----------- | --------------------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Lienzo      | 390×844 pt, escala por ancho                                          | Columna flexible, márgenes sueltos       | `src/ui/Lienzo.tsx` escala el lienzo con `ancho / 390`                                                            |
| Tokens      | Paleta §3.1 y los 6 temas §3.2                                        | Unos pocos hex por tema                  | `src/theme/paleta.ts`                                                                                             |
| Mecha       | WebP con alfa, sin tinte                                              | Cajas de Three.js en todas las pantallas | Fotos de `assets/mecha/`. El visor 3D sigue en `HangarView` con `motor: 'webgl'`                                  |
| Fondo       | Rejilla, estrellas, astros, polvo, barrido, código, 13 LEDs, destello | Rejilla simple                           | `src/ui/FondoVivo.tsx`, fase de 5 s                                                                               |
| Túnel       | 10 anillos, q=1,25, 36 dientes, luces y pulso                         | Componente vacío de comentario           | `src/ui/Tunel.tsx` en 01, 04, 06, 07 (dos), 09b y temas v8/v9/v11/v12. No en v10 ni en 02, 03, 05, 08, 09, 10, 11 |
| Ensamble    | 21 piezas, 237 fotogramas, ease-back 1,06                             | No existía                               | `src/ui/pantallas/Ensamble.tsx` con stills C/P. Se dispara al tocar la secuencia                                  |
| Nav         | INICIO · MISIONES · HANGAR · PERFIL                                   | Barra propia, sin la forma de la lámina  | `Navegacion` en `src/ui/cromo.tsx`. Nunca dice OBJETIVOS                                                          |
| 07 ALAS     | Tecla 11 y bloque de variantes +40 pt                                 | 10 ranuras                               | 11 teclas; la última es ALAS                                                                                      |
| 08b         | Botón deshabilitado, candado, sin glow                                | Botón normal                             | `deshabilitado` en `Boton` cuando el filtro es CARMESÍ                                                            |
| 06 recuento | 21/21 PIEZAS FIJADAS · ENSAMBLE 4/4                                   | No estaba                                | Texto literal en la ficha                                                                                         |
| Sonido      | 16 `.m4a`                                                             | Tonos sintetizados solo en web           | `src/feedback/retro.ts` reproduce los archivos. Si fallan, queda el sintetizador                                  |
| Háptica     | 14 eventos                                                            | Una parte                                | Los mismos eventos, con expo-haptics en el teléfono                                                               |
| Glitch      | 8 fotogramas / 30 fps                                                 | Fundido de Expo                          | `src/ui/Glitch.tsx`. Con reducir efectos, corte directo                                                           |
| Estados     | Pulsado +1 pt; deshabilitado 0,70                                     | Solo activo                              | `Boton` y `Chip`                                                                                                  |
| Ajustes     | Reducir efectos, alto contraste, texto                                | Interruptores sin el fondo de la spec    | Pantalla 11. Alto contraste deja el fondo en `#000000`                                                            |
| Login       | No hay                                                                | Ya no había (estaba en `legacy/`)        | Sigue sin haber                                                                                                   |

## Sacado de los SVG (segunda pasada)

Los SVG de `v16/pantallas` y `v16/temas/svg` llegaron después. De ahí salió:

- La máscara `Matriz_puntos`: un solo path, el mismo en las 22 láminas. Está en `src/ui/extraido/matriz.json`. La opacidad sigue siendo 0,18 / 0,20 / 0,12 según la pantalla.
- `Colonia_espacial`: cápsula, tapas, alas y faro naranja, con el `transform` de 01 y de 03.
- `Flujo_codigo`: las 71 líneas de 4 caracteres de cada lámina, con su color. Al cambiar de tema se remapea el rol (tenue, flujo, ámbar, magenta). El desplazamiento sigue siendo 108·φ.
- Estrellas: el grupo `Estrellas` de cada SVG, escrito de nuevo en `assets/backgrounds/estrellas/`. Ya no entran el orbe ni los cráteres que se habían colado en el JSON.
- Marcos de rombo, cinta derecha y trama del pie, con los trazos del SVG de 01.
- v8: los 30 rayos de `Rayos`. v10: las dos grúas y el travesaño de `Bahia_gruas`, más la tabla de cinco misiones. v11: el mosaico 2×2.

## Qué sigue sin estar al píxel

- Ratio de ascenso de cada fuente (`Linea.tsx`). La spec no da `line-height`, solo baselines.
- Rango mínimo y máximo del slider de texto. Se conserva el tope 0,85–1,45 que ya tenía el proyecto.
- Cuenta atrás de M-01: la lámina dice `T-05D 21H` y también «28 NOV · 12:00». Con el reloj de práctica (23 NOV, 15:00) esas dos cifras no cuadran. Se muestra el texto de la lámina.
- Arranque de Ajustes: la lámina 11 pinta «Texto grande» y «Reducir efectos» en ON. El arranque deja los efectos visibles para que la cabina no abra quieta. La escala del slider es 120 %.
- Los inicios v8–v12 tienen rayos, grúas, tabla y mosaico, pero no cada rótulo, corchete y píldora de navegación del SVG. La barra sigue siendo INICIO · MISIONES · HANGAR · PERFIL.
- La franja de peligro de la bahía oliva es un rectángulo naranja. El patrón `hazP` del SVG no está repetido diente a diente.
- El planeta es un degradado simplificado, no el grupo `Planeta` completo (nubes y terminador).
- Algunas teclas del editor son rectángulos, no el path de chaflán de cada tecla. «RESTABLECER» cabe justo en su caja.

## Decisiones v16.1

1. 06 dice `21/21 PIEZAS FIJADAS · ENSAMBLE 4/4`.
2. 07 tiene la tecla 11 ALAS y el bloque de variantes bajado.
3. Todas las barras dicen INICIO · MISIONES · HANGAR · PERFIL.
4. 08b no se puede pulsar: relleno de chip, borde y texto `tenue`, sin glow.
5. Pulsado y deshabilitado están en los botones y los chips.
