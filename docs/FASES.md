# Toru · las 5 fases

La app se reconstruye desde cero, fiel al diseño **v16.1** («MISIÓN // Línea YJ»). El lienzo es **390×844 pt**. Los textos van en español. No hay login: se abre en INICIO.

La spec completa está en `docs/diseno/`. Los SVG de referencia (no entran al bundle) están en `docs/diseno/svg/`. Los assets de producción están en `assets/`.

## 1 · Base (esta fase)

Lo que tiene que quedar de pie antes de dibujar pantallas:

- Proyecto Expo con Expo Router, TypeScript estricto, Zustand, Reanimated, Skia, `react-native-svg`, `expo-image`, `expo-haptics` y `expo-audio`.
- Tokens de los 6 temas (VISOR, HIELO, ÁMBAR, OLIVA, VIOLETA, ORO) y el ajuste «reducir efectos».
- Fondo vivo en Skia: espacio, rejilla, estrellas, planeta con nubes y terminador, colonia, rombos, matriz de puntos, polvo, barrido, las 71 líneas de código de cada pantalla, cinta derecha, trama del pie y el túnel donde la pantalla lo lleva.
- Piezas: panel, botón y tecla con chaflán; cabecera; barras de progreso y de energía; barra INICIO · MISIONES · HANGAR · PERFIL.
- Estados activo, pulsado y deshabilitado. Pulsado: +1,+1 pt, sin brillo, vuelve en 80 ms. Deshabilitado: opacidad 0,70, borde tenue, sin brillo, no se toca y no suena.
- Cuatro rutas de pestaña con el cascarón (fondo, cabecera y barra) y el catálogo en `/dev/catalogo`.

## 2 · Inicio y Misiones

Pantallas 01, 02 (y 02b, 02c, 02d), 03 Nueva misión y 04 Misión completada.

Entran el carrusel, los chips, el marco fijado, las señalizaciones, la consola que teclea y el glitch de 8 fotogramas al cambiar de pantalla. El botón central «NUEVA MISIÓN» abre la 03. Si el tema no es VISOR, Inicio usa el diseño de ese tema (v8–v12); el resto de pantallas conserva la estructura v7 con la paleta nueva.

## 3 · Hangar, Unidad y editor

Pantallas 05 Hangar, 06 Unidad completa, 07 Editor de 11 teclas (la 11.ª es ALAS) y 08 / 08b Arsenal.

El mecha es el WebP real (`assets/mecha/`). El tema no lo tiñe. El ensamble son las 21 piezas (P01–P21 y C00–C21), con la curva ease-back del diseño. El botón bloqueado de 08b usa el estado deshabilitado, con candado.

## 4 · Perfil, temas y el resto

Pantallas 10 Perfil, 09 Tema, 09b vista previa y 11 Ajustes.

Aquí se persisten los ajustes (texto grande, alto contraste, reducir efectos, háptica y volumen). La clave de almacenamiento no está definida en v16: se elige una y se documenta en ese momento. Alto contraste deja el fondo en `#000000`.

## 5 · Pulido al píxel

Comparar cada pantalla, a 390×844, contra el SVG de `docs/diseno/svg/`. Cerrar medidas, baselines y brillos. No se añaden pantallas nuevas. Lo que siga «no definido en v16» se lista, no se inventa.
