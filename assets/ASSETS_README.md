# Assets de Toru (diseño v16 / v16.1)

Paquete listo para copiar a la raíz de assets del repo de Toru (React Native + Expo), por ejemplo:

```text
Toru/
  assets/          ← contenido de `toru_assets_app.zip`
    ASSETS_README.md
    icons/
    mecha/
    backgrounds/
    animations/
    sounds/
```

Descomprime también `toru_assets_referencias.zip` en el mismo `assets/` (añade `screens_ref/` y `animations/gif/`). Sirve para que Cursor y tú contrastéis la UI; no hace falta empaquetarlo en la app de producción.

## Reglas que no se negocian

- **No recrees** estos archivos con IA ni con un generador de imágenes. Usa los que van aquí.
- **El tema nunca recolorea el mecha.** Los WebP/PNG de `mecha/` se pintan tal cual, en una capa por encima de los efectos. Solo cambian c1/c2 de fondos, iconos y chrome.
- No hay IP de Gundam ni fotos de gunpla en este pack (a propósito).
- Decisiones **v16.1** (pisan el SVG original): pestaña **INICIO** (nunca «OBJETIVOS») en todas las barras; tecla 11 **ALAS** en el editor 07; botón deshabilitado de 08b con candado, tono `tenue`, opacity 0,70, sin glow ni háptica. Detalle en `screens_ref/NOTAS_v16.1.md`.
- Lienzo de diseño: **390×844 pt**. 1 unidad del SVG = 1 pt = 3 px del render 1170×2532.

Este pack se parte en dos zips porque el tope es 24,5 MB:

| Zip | Qué lleva | Para qué |
|---|---|---|
| `toru_assets_app.zip` | iconos, mecha, fondos JSON, sonidos, bucles MP4, ensamble GIF/MP4, stills | Copiar a `assets/` e importar en el código |
| `toru_assets_referencias.zip` | JPEG de pantallas y temas, GIFs de fondo, mosaicos, notas v16.1 | Referencia visual para Cursor y QA |

---

## Cómo usarlos en Expo

### Iconos SVG — `react-native-svg`

Los iconos usan `currentColor` (salvo el candado, que en origen es `#93A3BE` tenue, y `ranura_alas`, que trae el cian VISOR de muestra). En el tema, asigna `color` al acento c1.

Opción A, transformer (recomendado):

```ts
// metro.config.js: habilita react-native-svg-transformer para .svg
import NavInicio from '../assets/icons/nav_inicio.svg';

<NavInicio width={22} height={22} color={c1} />
```

Opción B, a mano:

```tsx
import Svg, { Path } from 'react-native-svg';
// pega el `d` de nav_inicio.svg y respeta el viewBox del archivo
```

Barra C11, izquierda a derecha: `nav_inicio`, `nav_misiones`, `nav_nueva_mision` (más central), `nav_hangar`, `nav_perfil`. Etiquetas: **INICIO · MISIONES · HANGAR · PERFIL**. INICIO activo en la home y en 09b.

### Mecha, armas, calcas — `expo-image`

Los archivos siguen la convención de Metro `@1x` / `@2x` / `@3x`. El que no lleva sufijo es @1x. `expo-image` (y `Image` de RN) eligen la escala según la densidad.

```tsx
import { Image } from 'expo-image';

<Image
  source={require('../assets/mecha/unidades/01_halcon_heroe.webp')}
  style={{ width: 238, height: 340 }}  // pt de la card 01; ajusta según pantalla
  contentFit="contain"
/>
```

Anclas de rótulos: `mecha/unidades/01_halcon_heroe.json` (y el de cada unidad). No apliques tinte, `tintColor`, ni filtros de matiz al mecha.

Calcas: PNG 512×128, una sola escala, en `mecha/calcas/`. Armas: `mecha/armas/09_alas.webp` es la pieza de la tecla 11 ALAS (v16.1).

### Fondos animados — no uses Lottie ni el MP4 como fondo de producción

Los bucles de `animations/bucles/*.mp4` y los GIF son **vista previa**. En runtime dibuja las capas con la fase `phi = t/5` y los parámetros de `backgrounds/params_fondos.json` (más `backgrounds/ESPEC_FONDOS_ANIMADOS.md`). Estrellas por pantalla: `backgrounds/estrellas/*.json` (coordenadas en pt, lienzo 390×844).

Bibliotecas habituales: `react-native-skia` + `react-native-reanimated`. Lottie no es viable para el túnel (10 anillos, q=1,25, 36 dientes, luces en persecución) ni para el ensamble de 21 piezas raster distintas: no hay JSON de Lottie en este pack.

Con «Reducir efectos» sigue `params_fondos.json → reducir_efectos`. Ejemplo visual: `animations/bucles/11_ajustes_reducido.mp4`.

### Ensamble de 21 piezas — stills + Reanimated

- `mecha/ensamble/pasos.json`: nombres en orden (PIE IZQ … RIFLE).
- `P01…P21`: la pieza suelta. `C00…C21`: estado acumulado (C00 vacío, C21 completo).
- Preview: `animations/ensamble_halcon.gif` y `.mp4` (30 fps, 237 fotogramas, 7,9 s, ease-back con overshoot 1,06 en t=0,72).
- No se incluyen los 237 PNG sueltos (pesan demasiado). Anima las 21 piezas en código a partir de P/C.

### Sonido — `expo-av` o `expo-audio`

```ts
import { Audio } from 'expo-av';
const { sound } = await Audio.Sound.createAsync(
  require('../assets/sounds/tap.m4a')
);
await sound.playAsync();
```

Hay `.m4a` (AAC, para la app) y `.wav` 44,1 kHz mono (fuente). Mapa en `sounds/MAPA.md`. Todo es síntesis de `sfx16.py`; no hay audio con derechos.

### Referencias de pantalla

JPEG 1170×2532 en `screens_ref/`. La 06 está parcheada a v16.1 (`21/21 PIEZAS…`). 07, 08b, 09b y los inicios de tema siguen el SVG v16: no copies de ahí INICIO/ALAS/el botón deshabilitado. Lee `screens_ref/NOTAS_v16.1.md`.

---

## Prompt corto para pegar en Cursor

```text
Los assets de diseño v16/v16.1 de Toru ya están en assets/ (descomprimidos de toru_assets_app.zip y, para referencia visual, toru_assets_referencias.zip). Lee assets/ASSETS_README.md y úsalos: no los regeneres, no uses IA para crear imágenes, no sustituyas el mecha por un tint ni por un render nuevo.

- Iconos SVG: assets/icons/ (C11 nav_inicio, nav_misiones, nav_nueva_mision, nav_hangar, nav_perfil; C19 candado; engranaje, chevron_atras, check, calendario, reloj, acciones 06, comparar, ranura_alas). Importa con react-native-svg; color = acento del tema (currentColor).
- Mecha: assets/mecha/unidades/*_{heroe,espalda,esquema}@1x/@2x/@3x.webp + *.json de anclas; armas en assets/mecha/armas/; ensamble P01–P21 y C00–C21 + pasos.json; calcas PNG en assets/mecha/calcas/. Carga con expo-image. El tema NUNCA recolorea el mecha.
- Fondos: implementa en Skia/Reanimated las capas de assets/backgrounds/params_fondos.json y las estrellas de assets/backgrounds/estrellas/. Los MP4/GIF de assets/animations/ son solo preview, no el fondo de producción. No hay Lottie: no lo inventes.
- Ensamble 21 piezas: anima en código con los stills y pasos.json; preview en animations/ensamble_halcon.gif|.mp4 (7,9 s, 30 fps, 237 frames, overshoot 1,06).
- Sonidos: assets/sounds/*.m4a (mapa en sounds/MAPA.md) con expo-av.
- v16.1 (pisan el SVG): barra INICIO · MISIONES · HANGAR · PERFIL (INICIO activo en home y 09b, nunca OBJETIVOS); en 07 tecla 11 ALAS (icons/ranura_alas.svg, pieza mecha/armas/09_alas.webp) en (34…99,2 × 534…568) pt y +40 pt de desplazamiento de lo que queda debajo; botón deshabilitado 08b con candado, chip 0,85, borde/texto tenue, sin accentH ni glow, opacity 0,70, sin háptica, no pulsable. Las refs 07, 08b, 09b y temas aún muestran el v16 viejo: ver screens_ref/NOTAS_v16.1.md. La 06 sí está parcheada a 21/21 PIEZAS FIJADAS · ENSAMBLE 4/4.
Lienzo 390×844 pt. Tokens y medidas: prompt de diseño v16. Si un asset no existe, no lo inventes; deja un placeholder y indícalo.
```

---

## Inventario

Las medidas de las imágenes son las del archivo (px). En pt, divide las @3x entre 3.

### `icons/` — SVG de cromado y navegación

| Archivo | Pantalla / componente | Medidas | Formato | Para qué | Peso |
| --- | --- | --- | --- | --- | --- |
| `icons/accion_arsenal.svg` | 06 unidad | viewBox 147 720 28 22 pt | SVG | Glifo ARSENAL | 436 B |
| `icons/accion_editor.svg` | 06 unidad, fila de acciones | viewBox 62 712 28 24 pt | SVG | Glifo EDITOR | 419 B |
| `icons/accion_girar.svg` | 06 unidad | viewBox 244 716 22 22 pt | SVG | Glifo GIRAR (vista espalda) | 416 B |
| `icons/accion_tema.svg` | 06 unidad | viewBox 324 719 24 22 pt | SVG | Glifo TEMA (sol/luna) | 470 B |
| `icons/calendario.svg` | 03 nueva misión | viewBox 173 372 16 15 pt | SVG | Fecha de misión | 452 B |
| `icons/candado.svg` | 05 hangar (unidades bloqueadas), 08b botón deshabilitado v16.1 | viewBox −9 −9 18 20 pt | SVG | C19 candado (stroke #93A3BE) | 475 B |
| `icons/check.svg` | 04 misión completada y listas | viewBox 105 349 14 12 pt | SVG | Objetivo / ítem cumplido | 395 B |
| `icons/chevron_atras.svg` | 06, 07, 08, 11, etc. | viewBox 42 59 10 16 pt | SVG | Volver | 388 B |
| `icons/comparar.svg` | 07 editor de piezas | viewBox 197 727 18 14 pt | SVG | Glifo COMPARAR (dos rectángulos) | 497 B |
| `icons/engranaje.svg` | 10 perfil, 11 ajustes | viewBox 351 59 26 26 pt | SVG | Ajustes | 971 B |
| `icons/nav_hangar.svg` | todas las pantallas con nav | viewBox 262 765 28 25 pt | SVG | Barra C11, pestaña HANGAR | 439 B |
| `icons/nav_inicio.svg` | todas las pantallas con nav | viewBox 32 766 24 24 pt | SVG | Barra C11, pestaña INICIO (casa) | 431 B |
| `icons/nav_misiones.svg` | todas las pantallas con nav | viewBox 100 764 28 28 pt | SVG | Barra C11, pestaña MISIONES (reticula) | 529 B |
| `icons/nav_nueva_mision.svg` | home y pantallas con nav | viewBox 184 747 22 22 pt | SVG | Botón + central de la barra C11 | 399 B |
| `icons/nav_perfil.svg` | todas las pantallas con nav | viewBox 332 766 28 26 pt | SVG | Barra C11, pestaña PERFIL (busto) | 514 B |
| `icons/plus.svg` | botones “añadir” | viewBox 0 0 16 16 | SVG | Cruz genérica, 16×16 | 385 B |
| `icons/ranura_alas.svg` | 07 editor; va a (34…99,2 × 534…568) pt | 65,2×34 pt, c=6 | SVG | Tecla 11 ALAS, v16.1 (no está en el SVG 07 original) | 642 B |
| `icons/ranura_tecla.svg` | las 11 teclas del editor 07 | 65,2×34 pt, c=6 | SVG | Silueta genérica de tecla de ranura | 416 B |
| `icons/reloj.svg` | 03 nueva misión | viewBox 336 372 16 16 pt | SVG | Hora / duración | 443 B |

### `mecha/unidades/` — 10 unidades, 3 vistas, 3 escalas WebP + JSON de anclas

Unidades: `01_halcon`, `02_vencejo`, `03_coral`, `04_cefiro`, `05_baluarte`, `06_umbra`, `07_carmesi`, `08_prisma`, `09_solaris`, `10_enjambre`. La unidad equipada en las pantallas v16 es **YJ-07 Halcón** (`01_halcon`).

| Patrón | Pantalla / componente | Medidas (px) | Formato | Notas |
| --- | --- | --- | --- | --- |
| `{id}_heroe.webp` + `@2x` + `@3x` | 01, 05, 06, 09b (vista frontal) | 367×500 / 733×1000 / 1100×1500 | WebP RGBA q=85 | El @3x es el PNG original recodificado. Conserva transparencia. |
| `{id}_espalda.webp` + `@2x` + `@3x` | 06 acción GIRAR | 267×367 / 533×733 / 800×1100 | WebP RGBA | Vista trasera. |
| `{id}_esquema.webp` + `@2x` + `@3x` | 06 esquema / 07 editor | 500×367 / 1000×733 / 1500×1100 | WebP RGBA | Diagrama en planta/alzado. |
| `{id}_heroe.json` | Rótulos y hotspots sobre el héroe | coords del PNG 1100×1500 | JSON | Anclas tipo f_pelvis, p2, etc. Una por unidad (10 archivos). |

Ejemplo de peso (Halcón héroe): @1x 34.4 KB, @2x 83.3 KB, @3x 120.5 KB.

### `mecha/armas/` — 24 armas / accesorios, 3 escalas WebP

Origen 640×400 px RGBA. Escalas: **213×133** (@1x), **427×267** (@2x), **640×400** (@3x). Formato WebP RGBA.

Archivos (stem): `01_escudo`, `01_rifle`, `02_lanza`, `03_escudo`, `03_placa`, `03_rifle`, `04_aleron`, `04_corto`, `04_sable`, `05_escudo`, `05_espalda`, `05_rifle`, `06_escudo`, `06_rifle`, `07_canon`, `07_escudo`, `07_rifle`, `08_ala`, `08_sable`, `09_alas`, `09_rifle`, `10_canon`, `10_dron`, `10_escudo`.

`09_alas` es la pieza de la **tecla 11 ALAS** (v16.1) del editor 07. Se usa también en el hangar / arsenal.

### `mecha/ensamble/` — stills del ensamble del Halcón

| Patrón | Pantalla / componente | Medidas (px) | Formato | Para qué |
| --- | --- | --- | --- | --- |
| `C00.webp` … `C21.webp` + @2x @3x | 06 secuencia de ensamble | 227×367 / 453×733 / 680×1100 | WebP RGBA | Estado acumulado. C00 vacío, C21 las 21 piezas fijadas. |
| `P01.webp` … `P21.webp` + @2x @3x | 06 / 07 pieza suelta | igual | WebP RGBA | Una pieza por archivo, mismo orden que pasos.json. |
| `pasos.json` | 06 rótulos de etapa | — | JSON (array de 21 strings) | PIE IZQ … ALA IZQ, ALA DER, ESCUDO, RIFLE. |

### `mecha/calcas/` — calcomanías por unidad

| Patrón | Pantalla / componente | Medidas (px) | Formato | Para qué |
| --- | --- | --- | --- | --- |
| `YJ-{07…19}_{0…6}_{cla|osc}.png` (140 archivos) | 06 / editor / vistas de unidad (marcas YJ) | 512×128 | PNG RGBA (una sola escala) | cla = claro, osc = oscuro. No hay @2x/@3x: el PNG ya es liviano (~5 KB c/u). |

### `backgrounds/` — parámetros y estrellas (procedural)

| Archivo | Pantalla / componente | Medidas | Formato | Para qué |
| --- | --- | --- | --- | --- |
| `backgrounds/ESPEC_FONDOS_ANIMADOS.md` | Especificación completa | — | Markdown | Copia de la espec v16. Léela al implementar. |
| `backgrounds/params_fondos.json` | Todas (motor de fondo) | — | JSON | c1/c2 por tema, rejilla, túnel, LEDs, polvo, código, reducir efectos. Fuente de verdad compacta. |
| `backgrounds/estrellas/*.json` (22 archivos) | Una por pantalla o tema (ids de `pantallas/` y `temas/`) | coords en pt, lienzo 390×844 | JSON | Lista `estrellas[]` con x, y, r, fill, opacity. Ejemplo 01_inicio: 223 estrellas. |

### `animations/` — previsualizaciones (no son el runtime)

| Archivo | Pantalla / componente | Medidas | Formato | Para qué |
| --- | --- | --- | --- | --- |
| `animations/ensamble_halcon.gif` | Preview del ensamble 21 piezas (06) | 360×780 px, 119 fotogramas (versión reducida) | GIF | Vista previa para Cursor y QA. |
| `animations/ensamble_halcon.mp4` | Igual, versión íntegra | 720×1560 px, 30 fps, 237 fotogramas, 7,9 s, H.264+AAC | MP4 | Coincide con la espec (ease-back, overshoot 1,06). |
| `animations/bucles/01_inicio.mp4` | Bucle de fondo+UI, pantalla 01 | 720×1560, 30 fps, 5 s, H.264 | MP4 | Solo preview. Implementar en Skia. |
| `animations/bucles/02_misiones.mp4` | Bucle pantalla 02 | 720×1560, 30 fps, 5 s | MP4 | Preview. |
| `animations/bucles/05_hangar.mp4` | Bucle pantalla 05 | 720×1560, 30 fps, 5 s | MP4 | Preview (destello diagonal en paneles). |
| `animations/bucles/10_perfil.mp4` | Bucle pantalla 10 | 720×1560, 30 fps, 5 s | MP4 | Preview. |
| `animations/bucles/11_ajustes_reducido.mp4` | Pantalla 11 con «Reducir efectos» | 720×1560, 30 fps, 5 s | MP4 | Referencia del modo reducido. |
| `animations/gif/01_inicio.gif` | Preview ligero 01 (va en el zip de referencias) | 360×780, 15 fps, 75 fotogramas, 5 s | GIF | Mismo bucle, más liviano de abrir. |
| `animations/gif/02_misiones.gif` | Preview ligero 02 | 360×780, 15 fps, 5 s | GIF | Zip de referencias. |
| `animations/gif/05_hangar.gif` | Preview ligero 05 | 360×780, 15 fps, 5 s | GIF | Zip de referencias. |
| `animations/gif/10_perfil.gif` | Preview ligero 10 | 360×780, 15 fps, 5 s | GIF | Zip de referencias. |
| `animations/stills/*_frame0.webp` | Primer fotograma de cada preview | GIF: 360×780; 11_reducido: 720×1560 | WebP | Miniatura / poster. |

No hay JSON de Lottie. No hay secuencia de 237 PNG del ensamble (usar stills C/P). Los demás bucles (02b–d, 03, 04, 06, 07, 08, 08b, 09, 09b, 11, temas v7–v12, `muestra_fondos.mp4`) existen en `/workspace/mision-app/v16/fondos_animados/` pero no entraron en el zip por peso.

### `sounds/` — SFX sintetizados

| Archivo | Pantalla / componente | Medidas | Formato | Para qué |
| --- | --- | --- | --- | --- |
| `sounds/blip.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/boot.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/chime.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/compare.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/end.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/error.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/fanfare.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/glitch.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/lock.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/locktick.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/servo.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/swipe.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/swish.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/tap.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/ticks.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/whoosh.m4a` (+ `.wav`) | UI / demo | 44,1 kHz mono → AAC 96 kb/s | M4A + WAV | Ver `sounds/MAPA.md` |
| `sounds/MAPA.md` | Documentación | — | Markdown | Qué sonido va con cada gesto. «Reducir efectos» silencia whoosh/glitch/chasquidos. |

### `screens_ref/` — capturas de referencia (zip de referencias)

JPEG 1170×2532 px (RGB), una por pantalla v16, más 6 inicios de tema y 3 mosaicos. Calidad ~q80–90 del paquete ligero v16, salvo 06 (reexportada q90 tras el parche v16.1).

| Archivo | Pantalla / componente | Medidas | Formato | Para qué |
| --- | --- | --- | --- | --- |
| `screens_ref/01_inicio.jpg` | 01_inicio | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/02_misiones.jpg` | 02_misiones | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/02b_misiones_carrusel_03.jpg` | 02b_misiones_carrusel_03 | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/02c_misiones_carrusel_04.jpg` | 02c_misiones_carrusel_04 | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/02d_misiones_carrusel_01.jpg` | 02d_misiones_carrusel_01 | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/03_nueva_mision.jpg` | 03_nueva_mision | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/04_mision_completada.jpg` | 04_mision_completada | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/05_hangar.jpg` | 05_hangar | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/06_unidad_completa.jpg` | 06_unidad_completa | 1170×2532 | JPEG | Parche v16.1: texto 21/21 PIEZAS… |
| `screens_ref/06_unidad_completa_v16.1_detalle.jpg` | 06_unidad_completa_v16.1_detalle | 700×120 | JPEG | Parche v16.1: texto 21/21 PIEZAS… (recorte de control) |
| `screens_ref/07_editor_piezas.jpg` | 07_editor_piezas | 1170×2532 | JPEG | v16 original: FALTA la tecla 11 ALAS (no parcheado) |
| `screens_ref/08_arsenal.jpg` | 08_arsenal | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/08b_arsenal_filtro_carmesi.jpg` | 08b_arsenal_filtro_carmesi | 1170×2532 | JPEG | v16 original: el CTA parece habilitado (no parcheado) |
| `screens_ref/09_tema_fondo.jpg` | 09_tema_fondo | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/09b_tema_vista_previa.jpg` | 09b_tema_vista_previa | 1170×2532 | JPEG | v16 original: revisa la nav (no parcheado); usa INICIO activo |
| `screens_ref/10_perfil.jpg` | 10_perfil | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/11_ajustes.jpg` | 11_ajustes | 1170×2532 | JPEG | Referencia de UI |
| `screens_ref/temas/inicio_tema_v10.jpg` | Home en tema inicio_tema_v10 | 1170×2532 | JPEG | Nav: aplicar v16.1 INICIO (la ref puede decir OBJETIVOS) |
| `screens_ref/temas/inicio_tema_v11.jpg` | Home en tema inicio_tema_v11 | 1170×2532 | JPEG | Nav: aplicar v16.1 INICIO (la ref puede decir OBJETIVOS) |
| `screens_ref/temas/inicio_tema_v12.jpg` | Home en tema inicio_tema_v12 | 1170×2532 | JPEG | Nav: aplicar v16.1 INICIO (la ref puede decir OBJETIVOS) |
| `screens_ref/temas/inicio_tema_v7.jpg` | Home en tema inicio_tema_v7 | 1170×2532 | JPEG | Nav: aplicar v16.1 INICIO (la ref puede decir OBJETIVOS) |
| `screens_ref/temas/inicio_tema_v8.jpg` | Home en tema inicio_tema_v8 | 1170×2532 | JPEG | Nav: aplicar v16.1 INICIO (la ref puede decir OBJETIVOS) |
| `screens_ref/temas/inicio_tema_v9.jpg` | Home en tema inicio_tema_v9 | 1170×2532 | JPEG | Nav: aplicar v16.1 INICIO (la ref puede decir OBJETIVOS) |
| `screens_ref/mosaicos/arsenal_armas.jpg` | Mosaico de elenco / arsenal / preview | 2018×1296 | JPEG | Solo referencia; no es un asset de runtime |
| `screens_ref/mosaicos/elenco.jpg` | Mosaico de elenco / arsenal / preview | 2696×1802 | JPEG | Solo referencia; no es un asset de runtime |
| `screens_ref/mosaicos/vista_previa.jpg` | Mosaico de elenco / arsenal / preview | 2460×2538 | JPEG | Solo referencia; no es un asset de runtime |
| `screens_ref/NOTAS_v16.1.md` | Notas de parche | — | Markdown | Qué refs se actualizaron y cuáles no |

## Qué no va en este pack (y por qué)

| Qué | Motivo |
|---|---|
| JSON de Lottie (túnel, LEDs, fondos, ensamble) | No es un formato fiel a esas animaciones procedurales o raster por pieza. Implementar en Skia/Reanimated. |
| 237 fotogramas PNG del ensamble | Demasiado peso; hay stills C/P + GIF/MP4 de preview. |
| Bucles MP4 de todas las pantallas y de los 6 temas | ~33 MB. En el pack hay 01, 02, 05, 10, 11_reducido y el ensamble. El resto sigue en `mision-app/v16/fondos_animados/`. |
| `muestra_fondos.mp4`, `demo_mision_v16.mp4`, GIFs highlight | Peso y/o material de demo, no de runtime. |
| Renders parcheados de 07, 08b, 09b y temas | El recorte/desplazamiento de 07 y el redibujo de nav/CTA no se pudieron re-renderizar con fidelidad a partir del JPEG. Quedan documentados + iconos (`ranura_alas`, `candado`, `nav_*`). |
| Fotos de gunpla / refs de Gundam | Excluidas a propósito. |
| PNG originales a resolución llena de unidades/ensamble | Sustituidos por WebP con alfa, más livianos, mismas medidas @3x. |
| Audio de terceros | No existía. Los 16 SFX se sintetizaron con `sfx16.py`. |

## Integridad

Tras descomprimir, no debería haber archivos de 0 bytes. Si Metro no resuelve los `@2x/@3x` de WebP, declara el asset con `expo-image` y las tres rutas, o renombra a PNG: el contenido es el mismo recorte.

El mecha, las armas, el ensamble y las calcas salen de `/workspace/mision-app/v16/` (unidades, armas, `_ensamble`, `_calcas`). Iconos, trazos y estrellas, de los SVG de `pantallas/`. Previews de fondo, de `fondos_animados/`. Ensamble preview, de `demo/ensamble_halcon.*`. Nada se generó con un modelo de imagen.
