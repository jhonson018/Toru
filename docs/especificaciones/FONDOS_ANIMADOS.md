# MISIÓN · v16 · Fondos animados (especificación para desarrollo)

## Principios

- **Bucle perfecto de 5 s.** Todas las curvas usan la fase φ = t/5 s (de 0 a 1). Cada animación es periódica en φ, así el último fotograma empalma con el primero.
- **Todo va bajo la interfaz.** Tarjetas, textos, botones y unidades no se mueven ni cambian de color. El único efecto encima de la UI es un destello diagonal muy suave en los paneles del hangar (01 y 05), y solo dentro de los paneles.
- **El tema colorea los efectos, no la unidad.** El acento primario (c1) y el secundario (c2) salen del tema activo:

  | Tema        | c1      | c2      |
  | ----------- | ------- | ------- |
  | v7 VISOR    | #7FD8FF | #FF2E88 |
  | v8 HIELO    | #BFEFFF | #7FD8FF |
  | v9 ÁMBAR    | #FFB547 | #FF5A3C |
  | v10 OLIVA   | #9BC46A | #E8D27A |
  | v11 VIOLETA | #B48CFF | #FF2E88 |
  | v12 ORO     | #FFD36B | #FFFFFF |

  Los mechas son imágenes fijas en una capa superior y nunca pasan por el color del tema.

- **Legibilidad.** Ningún efecto supera el 16 % de opacidad detrás de un texto. El contraste del texto de la UI no cambia porque los paneles van encima.

## Capas (de abajo arriba)

Los ids son los grupos del SVG. Para cada capa se indica la animación, su curva y su opacidad o amplitud.

1. **`Fondo` base** (degradado, brumas, viñeta): estática.
2. **Rejilla procedural** de 36 px, 1,2 px de grosor, color c1:
   - opacidad base 3,5 %
   - una onda luminosa que baja de arriba a abajo una vez por bucle
   - perfil gaussiano de σ ≈ 150 px y +7,5 % de opacidad en el pico
   - movimiento lineal
3. **`Estrellas`**:
   - deriva circular de 3 px en x y 2 px en y (x = 3·sin 2πφ, y = 2·cos 2πφ)
   - titileo por celdas de 26 px: α × (0,6 + 0,4·sin(4πφ + fase))
4. **`Planeta` / `Luna` / `Colonia_espacial`**, paralaje:
   - x = 6·sin 2πφ px, y = 3·sin(2πφ + 1) px
   - en el dispositivo se puede ligar al giroscopio (máx. ±8 px)
5. **`Marcos_rombo` + `Matriz_puntos`**: pulso de opacidad α × (0,72 + 0,28·sin 2πφ).
6. **Partículas de polvo**:
   - 56 puntos de 0,8 a 2,4 px; 70 % en c1 y 30 % en c2
   - cada una sube de 80 a 220 px por ciclo, con un vaivén horizontal de ±10 px
   - opacidad máxima 0,55 × sin(π·vida), así aparecen y desaparecen solas
7. **Barrido de escaneo**:
   - una banda horizontal c1 con σ 70 px y 7 % de opacidad, más una línea de 1,5 px al 16 %
   - recorre la pantalla de arriba a abajo una vez cada 5 s, de forma lineal
8. **`Flujo_codigo`** (columna hexadecimal), desplazamiento **continuo**, sin fundido ni texto doble:
   - se dibuja en vivo con Share Tech Mono a 5,8 u, con 9 u entre líneas
   - el contenido es un ciclo de 12 líneas y baja exactamente 12 líneas (108 u) por bucle, de forma lineal
   - offset = 108·φ, y cada línea vuelve a entrar por arriba cuando sale por abajo
   - aparece y desaparece en 4 líneas (36 u) arriba y abajo del recorte
   - en la app, un `ListView`/`Canvas` con offset = (t mod 5 s)/5 s × 12 líneas
9. **`Sistema_lateral`** (cinta derecha, trama del pie) estático, más 13 LEDs de estado:
   - cuadrados de 4 px con resplandor de 1,6 px, en color c2 (c1 en el tema ORO)
   - encendido cuando sin(2π(k·φ + fase)) > 0,35, con k ∈ {1, 2, 3, 5}
   - parpadeo a saltos (step), sin transiciones
10. **UI**: estática. En 01, 04, 06, 07, 09b y los temas, la UI se corta en capas alrededor del túnel. Así el túnel queda encima del panel que lo contiene y debajo del mecha y los textos.
    10b. **Túnel de anillos `Tunel_anillos`** (01, 04, 06, 07 y su visor, 09b, temas v7, v8, v9, v11 y v12; v10 no tiene túnel):

- **Geometría:** 10 anillos dentados (36 dientes) en progresión geométrica q = 1,25. Cada anillo es una corona entre el borde exterior (radios R y 0,9R) y el interior (0,80R y 0,735R). El relleno es el degradado radial `tunelG` del tema y el trazo, el color del tema.
- **Movimiento hacia la cámara:** cada anillo tiene posición s = i + φ y radio R = R0·q^s. En un bucle cada anillo ocupa exactamente el lugar del siguiente, así el bucle es perfecto. Giro suave de 0,11 rad por anillo.
- **Aparición en el centro y salida en el borde:** α = smoothstep((s+1)/1,3) × (1 − smoothstep((s − 8,3)/1,7)).
- **Luces en persecución:** 3 segmentos luminosos por anillo sobre el borde interior. Ángulo = 2π(φ + h/3) + 2π·0,37·s: una vuelta por bucle, cada anillo desfasado. Ancho ±0,28 rad con caída lineal. Color = mezcla 45 % trazo + 55 % blanco. Opacidad = min(1, 3,2·op_grupo) × 0,8.
- **Pulso de energía:** una onda que viaja del centro hacia fuera una vez por bucle. Centro p = −2,5 + 14φ (en unidades de anillo), gaussiana σ = 0,75, que sube el trazo exterior hasta el 100 %. Sale del rango en φ = 0 y φ = 1, por eso no se nota el empalme.
- **Opacidad del grupo:** la del SVG (0,22 en 06, 0,18 / 0,16 en 07, 0,3 en el hangar de v7, 1 en 09b). Siempre recortado por su clip (pantalla, visor o vista del hangar).
- **Reducir efectos:** anillos quietos en φ = 0, sin persecución ni pulso.
- **Flutter / Rive:** dibujar los anillos en un `CustomPainter` con el mismo φ, o en Rive un anillo con 10 instancias y una animación de escala q^φ más opacidad. Las luces son un trazo con `dashArray` animado.

11. **Solo 01 y 05, destello diagonal** sobre los paneles:
    - banda a unos 60° con σ 60 px y 9 % de opacidad
    - limitada por la máscara de los paneles
    - cruza la pantalla una vez por bucle, de forma lineal

## «Reducir efectos» (pantalla 11) y accesibilidad

Con «Reducir efectos» activo, o con la opción del sistema (iOS `UIAccessibility.isReduceMotionEnabled`, Android `ANIMATOR_DURATION_SCALE = 0`):

- **Se desactivan:** partículas, barrido, destello, paralaje, deriva y titileo de estrellas, desplazamiento del código, LEDs, y en el túnel el avance, la persecución y el pulso.
- **Queda:** solo la rejilla, que respira entre el 1,5 % y el 4,5 % de opacidad con un periodo de 5 s. En el modo más estricto también puede quedar fija.

Ejemplo: `pantallas/11_ajustes_reducido.mp4`.

**Alto contraste:** se oculta toda la capa de fondo animada y queda el fondo plano #000000.

**Batería:** con el modo de bajo consumo, bajar a 15 fps o congelar en φ = 0.

## Implementación sugerida

- **Flutter:** un `AnimationController` de 5 s en `repeat()` y un `CustomPainter` por capa procedural (rejilla, partículas, barrido, LEDs). Las capas raster (estrellas, astros, código) van como imágenes con `Transform.translate`. Envolver todo en `RepaintBoundary` y poner la UI en otro `RepaintBoundary`.
- **Rive:** un artboard «Fondo» con una timeline de 5 s en loop y las mismas curvas (lineal para el barrido y la onda, seno para los pulsos). Un input booleano `reducir` cambia a un estado «Calma».
- **Rendimiento:** un solo pase de fondo a 30 fps, sin desenfoques en tiempo real (los resplandores van precalculados como sprites). Objetivo: menos de 2 ms por fotograma en un teléfono de gama media.

## Codificación de los bucles

H.264 CRF 18, `keyint=150:min-keyint=150:scenecut=0`: un solo fotograma clave, al inicio de cada bucle de 150 fotogramas. Así el empalme no salta de calidad. En la app real no se usa vídeo: se dibuja en vivo.

## Archivos

| Ruta                                | Contenido                                                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------------------- |
| `pantallas/*.mp4`                   | Bucles de 5 s, 720×1560, 30 fps, de cada pantalla 01–11 y sus estados (02b–02d, 08b, 09b) |
| `pantallas/11_ajustes_reducido.mp4` | Ejemplo con «Reducir efectos» activo                                                      |
| `gif/*.gif`                         | 01, 02, 05 y 10 (360 px, 15 fps)                                                          |
| `temas/fondo_tema_v7…v12.mp4`       | Solo la capa de fondo animada de cada tema, sin UI                                        |
| `muestra_fondos.mp4`                | Montaje de unos 15 s con 5 pantallas                                                      |
