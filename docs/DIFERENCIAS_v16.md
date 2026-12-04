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

## Qué no está al píxel, y por qué

Estos valores la spec manda sacarlos de SVG que no venían en el paquete, o los marca como no definidos. No los inventé como si fueran de la lámina:

- Máscara exacta de `Matriz_puntos` y forma interna de `Colonia_espacial`. Hay una retícula de paso 12 pt y una silueta de módulos. Comentario en `FondoVivo.tsx`.
- Las 12 líneas hexadecimales de `Flujo_codigo` (el SVG no está). El desplazamiento de 108·φ y la fuente sí.
- Ratio de ascenso de cada fuente (`Linea.tsx`). El `line-height` de la spec no existe: solo hay baselines.
- Rango mínimo y máximo del slider de texto. Se conserva el tope 0,85–1,45 que ya tenía el proyecto.
- Cuenta atrás de M-01: la lámina dice `T-05D 21H` y también «28 NOV · 12:00». Con el reloj de práctica (23 NOV, 15:00) esas dos cifras no cuadran. Se muestra el texto de la lámina (`misionVista.ts`).
- Arranque de Ajustes: la lámina 11 pinta «Texto grande» y «Reducir efectos» en ON. Encenderlos al abrir ocultaría las animaciones del resto de láminas. El arranque deja los efectos visibles y la escala del slider en 120 %. Los interruptores guardan el valor de verdad.
- Las pantallas de tema v8–v12 enseñan su paleta, su túnel y la barra correcta, con menos detalle de grúas, rayos y mosaico que el SVG.
- El editor y el arsenal usan las medidas y los textos de la lámina. Algunas teclas se dibujan con un rectángulo en lugar del path de chaflán exacto de cada tecla.

## Decisiones v16.1

1. 06 dice `21/21 PIEZAS FIJADAS · ENSAMBLE 4/4`.
2. 07 tiene la tecla 11 ALAS y el bloque de variantes bajado.
3. Todas las barras dicen INICIO · MISIONES · HANGAR · PERFIL.
4. 08b no se puede pulsar: relleno de chip, borde y texto `tenue`, sin glow.
5. Pulsado y deshabilitado están en los botones y los chips.
