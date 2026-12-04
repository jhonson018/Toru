# PROMPT PARA CURSOR · DISEÑO v16 DE TORU · PARTE 1 de 8

> Pega las 8 partes en este orden, una por mensaje. **No escribas código hasta recibir la PARTE 8.** Al terminar de leer la última parte responde solo: «RECIBIDAS 8/8» y empieza por el PASO 0.

## 0. QUÉ ES ESTO Y QUÉ QUIERO

Toru (React Native + Expo SDK actual + TypeScript + Expo Router; repo `jhonson018/Toru`, PR #1) ya tiene una implementación del diseño **v16** («MISIÓN // Línea YJ»), pero se rompió parte del diseño y se dejaron cosas fuera. Quiero que el código quede **idéntico al diseño v16, al pie de la letra**. Esta spec contiene los valores exactos extraídos de los SVG y de los generadores del diseño. **Los números de este prompt mandan.** Las imágenes de referencia que adjunto (carpeta `docs/`) son solo apoyo visual: si una imagen y un número se contradicen, gana el número.

## 1. REGLAS NO NEGOCIABLES

1. Sigue los valores exactos de este prompt. **No inventes** colores, medidas, textos, iconos ni animaciones. Si algo no está definido, déjalo como está en el código actual y añade un comentario `// no definido en v16` (y lístalo en tu informe final); no improvises un diseño nuevo.
2. **No omitas ningún elemento** de ninguna pantalla (hay checklist al final: debes poder marcar cada casilla).
3. **No hay login, registro ni pantalla de inicio de sesión.** La app abre directo en Inicio.
4. **El tema NUNCA recolorea el mecha** (las imágenes de unidades, armas y piezas son PNG fijos). El tema solo cambia: fondo, circuitos/anillos, marcos, formas de panel, navegación y colores de interfaz.
5. **Todos los textos en español**, literales, con sus tildes y mayúsculas tal como aparecen aquí (las etiquetas en mayúsculas se escriben en mayúsculas en el código, no con `textTransform`).
6. Medidas de referencia: el diseño se entregó a **1170×2532 px**. **Factor de escala: 1170/390 = 3.** Todas las medidas de este prompt ya están en **pt (= px_referencia ÷ 3)**, sobre un lienzo de diseño de **390×844 pt**. Si ves un número en px de referencia, divide entre 3. 1 pt del diseño = 1 pt de React Native.
7. Tipografías: solo **Orbitron**, **Rajdhani** y **Share Tech Mono** (ver §3). Ninguna otra.
8. No cambies la arquitectura de rutas existente sin necesidad; adapta el código actual a la spec. Haz commits pequeños: uno por pantalla/componente.
9. Respeta los ids/nombres de grupo del diseño (por ejemplo `Tarjeta_mision_02`) como `testID`/`accessibilityLabel` donde ayude a verificar.
10. **Decisiones de diseño v16.1.** Donde este prompt marca una «decisión de diseño v16.1», esa corrección **manda sobre el SVG original** (el SVG no se actualizó). No implementes las incoherencias antiguas del diseño.

## 2. FLUJO DE TRABAJO (OBLIGATORIO)

- **PASO 0 · Inventario.** Lee el código actual completo (`app/`, `components/`, `theme/`, `assets/`, `constants/`, `hooks/`). Lista rutas, componentes, tokens y assets que existen.
- **PASO 1 · Diferencias.** Para cada pantalla y componente de esta spec, escribe una tabla `elemento | spec | código actual | diferencia`. Guárdala en `docs/DIFERENCIAS_v16.md`. Incluye lo que **falta**, lo que está **mal** (color, medida, texto, orden, estado) y lo que **sobra**.
- **PASO 2 · Corrección.** Corrige todas las diferencias, primero tokens y componentes, luego pantallas en el orden: Inicio → Misiones → Nueva misión → Misión completada → Hangar → Unidad → Editor → Arsenal → Tema → Perfil → Ajustes. No toques lo que ya cumple la spec.
- **PASO 3 · Verificación.** Recorre la CHECKLIST FINAL (última parte), marcando cada casilla con evidencia (archivo:línea). Corre `npx tsc --noEmit` y el linter. Entrega un informe con: casillas marcadas, valores «no definido en v16» que encontraste y cualquier desviación justificada.
- **Imágenes de referencia:** compara tu resultado con las imágenes de `docs/` (01 inicio, 02 misiones, 03 nueva misión, 04 misión completada, 05 hangar, 07 editor, 10 perfil, 11 ajustes). Para 06, 08, 09 y 09b no hay imagen: guíate por los números.

## 3. TOKENS GLOBALES

### 3.1 Paleta base (tema VISOR = tema por defecto)

| Token        | Hex                                              | Uso                                                            |
| ------------ | ------------------------------------------------ | -------------------------------------------------------------- |
| fondo        | #02040A                                          | fondo de pantalla, etiquetas sobre mecha                       |
| espacio0/1   | #081024 → #010207                                | degradado radial del espacio                                   |
| panel        | #070D1A                                          | panel base                                                     |
| glass        | #0D1A34 / #081022 / #040811                      | degradado vidrio (ver 3.4)                                     |
| linea        | #1E2F52                                          | borde de paneles inactivos, separadores                        |
| linea2       | #2E4A7C                                          | borde de MFD, filas, marcos                                    |
| texto        | #EDF2FA                                          | texto principal                                                |
| texto2       | #C9D5E6                                          | texto secundario / descripción                                 |
| apagado      | #93A3BE                                          | etiquetas mono, subtítulos                                     |
| tenue        | #5A6C8E                                          | etiquetas inactivas, códigos, estado «--»                      |
| cian         | #7FD8FF                                          | acento primario, activo, enlaces                               |
| cian2        | #3A6FC4                                          | borde de tarjeta activa (carrusel, tarjetas de piloto/ajustes) |
| magenta      | #FF2E88                                          | inicio del degradado, prioridad ALTA                           |
| naranja      | #FF7A2B                                          | medio del degradado, botón «Nueva misión»                      |
| amarillo     | #FFC83D                                          | fin del degradado                                              |
| verde        | #3DF2A6                                          | éxito, EQUIPADA, 100 %, OK                                     |
| rojo         | #FF3347                                          | empeora (editor), anillos del túnel                            |
| ámbar        | #FF9A3C                                          | energía %, batería, piloto del mes, selección del editor       |
| marino       | #04060D (también #04060D en texto sobre relleno) | texto sobre chips/botones rellenos                             |
| prio MEDIA   | #FF8A2B                                          | prioridad media                                                |
| prio BAJA    | #7FD8FF                                          | prioridad baja                                                 |
| track        | #15213A                                          | segmento apagado, pista de slider, aro de dial                 |
| cab-MFD      | #0B1A36                                          | barra de título de MFD (opacidad 0,92)                         |
| chip-fondo   | #050A14                                          | fondo de chip/tecla inactiva                                   |
| nav-fondo    | #03060E                                          | barra de navegación, hoja inferior                             |
| velo         | #02050C / #02040A                                | fondo detrás de textos sobre imagen                            |
| código-gris  | #3E5072                                          | numeración de consolas (0601…)                                 |
| día-vacío    | #0A1224                                          | celda de calendario sin actividad                              |
| borde-botón  | #FFE3A8                                          | contorno interior de botones primarios                         |
| trama        | #4E6C9E                                          | cinta derecha (ticks)                                          |
| flujo código | #2F4572 / #5A7BB0 (+ acentos #FF9A3C, #FF2E88)   | columna hexadecimal del fondo                                  |

Tinte de estrellas #FFD9C2 (algunas). Orbes: cian #36D6FF, magenta #FF2E88, verde #3DF2A6, naranja #FF7A2B (ver 3.4).

### 3.2 Los 6 temas (cambia la interfaz, NUNCA el mecha)

Cada tema es un **remapeo de la paleta base**. Implementa `theme/themes.ts` con estos valores exactos (columna por tema):

| Token               | v7 VISOR | v8 HIELO | v9 ÁMBAR | v10 OLIVA | v11 VIOLETA | v12 ORO |
| ------------------- | -------- | -------- | -------- | --------- | ----------- | ------- |
| fondo               | #02040A  | #040608  | #070504  | #040704   | #060309     | #050507 |
| panel               | #070D1A  | #0B1016  | #130E0B  | #0B130B   | #110918     | #0E0E12 |
| linea               | #1E2F52  | #2A3646  | #3D3028  | #283D28   | #39234D     | #30323B |
| linea2              | #2E4A7C  | #38687A  | #7C662E  | #4D6842   | #61367C     | #7B703C |
| texto               | #EDF2FA  | #F4F9FB  | #FAF6ED  | #F2F7F0   | #F8F4FB     | #FBF9F4 |
| texto2              | #C9D5E6  | #DAE6EB  | #E6DDC9  | #D5DFD0   | #E4D9EB     | #EFECE3 |
| apagado             | #93A3BE  | #A1B8C0  | #BEB193  | #A4B39E   | #B4A0C1     | #C4BEA8 |
| tenue               | #5A6C8E  | #648390  | #8E7F5A  | #6E8167   | #7F6391     | #928B68 |
| cian (acento1)      | #7FD8FF  | #9DE6F4  | #FFCB7F  | #B9DF9F   | #C89AF7     | #F3DCAA |
| cian2               | #3A6FC4  | #509EBA  | #C49B3A  | #71A25D   | #914DBE     | #B9A659 |
| magenta (degr. 0)   | #FF2E88  | #2E8AFF  | #FF342E  | #FF5E2E   | #FF2EC1     | #FABC42 |
| naranja (degr. 0,6) | #FF7A2B  | #A2D1D2  | #FF702B  | #FF7B2B   | #FA3F91     | #F1C756 |
| amarillo (degr. 1)  | #FFC83D  | #B1D4DA  | #FF943D  | #FF9D3D   | #FB5187     | #F3DE69 |
| verde               | #3DF2A6  | #46E9C8  | #AEE946  | #4FE053   | #46E9CD     | #61CE9B |
| rojo                | #FF3347  | #3375FF  | #FF5133  | #FF7933   | #FF33AB     | #FAD347 |
| ámbar               | #FF9A3C  | #B1D7D9  | #FF833C  | #FF8D3C   | #FB5095     | #F3D268 |
| marino              | #04060D  | #06080B  | #090706  | #060906   | #09050C     | #070709 |
| prio MEDIA          | #FF8A2B  | #A2D0D2  | #FF762B  | #FF802B   | #FA3F8C     | #F1CB56 |
| track               | #15213A  | #1D2632  | #2B221C  | #1C2B1C   | #281936     | #222329 |
| cab-MFD             | #0B1A36  | #151F2C  | #261B15  | #152615   | #210F32     | #1A1C23 |
| chip-fondo          | #050A14  | #080C11  | #0E0B08  | #080E08   | #0D0712     | #0A0B0D |
| nav-fondo           | #03060E  | #05080C  | #0A0705  | #050A06   | #09040D     | #070709 |
| código-gris         | #3E5072  | #476672  | #72633E  | #52654B   | #624574     | #746C4A |
| glass0              | #0D1A34  | #161F2B  | #251B15  | #152515   | #211130     | #1B1C23 |
| espacio0            | #081024  | #0E151E  | #19130E  | #0E190E   | #170B21     | #121318 |

Degradado de acento por tema (accentH/accentD/traceG, stops 0 · 0,6 · 1): v7 #FF2E88 #FF7A2B #FFC83D · v8 #2E8AFF #A2D1D2 #B1D4DA · v9 #FF342E #FF702B #FF943D · v10 #FF5E2E #FF7B2B #FF9D3D · v11 #FF2EC1 #FA3F91 #FB5187 · v12 #FABC42 #F1C756 #F3DE69. (traceG usa stops 0 · 0,55 · 1.)
Degradado `tunelG` por tema (0 · 0,5 · 1): v7 #060406 #17121A #2A2430 · v8 #040506 #141418 #27282D · v9 #060404 #151512 #282723 · v10 #060404 #121513 #232825 · v11 #060406 #181319 #2D252F · v12 #060504 #141416 #272729. `espacio` (0 → 1): v7 #081024→#010207 · v8 #0E151E→#020406 · v9 #19130E→#050302 · v10 #0E190E→#020503 · v11 #170B21→#040206 · v12 #121318→#030304.
`glassG` por tema (0 · 0,35 · 1; opacidad 0,95 · 0,95 · 0,97): v7 #0D1A34 #081022 #040811 · v8 #161F2B #0E141C #070A0E · v9 #251B15 #18120E #0C0907 · v10 #152515 #0E180E #070C07 · v11 #211130 #160B1F #0B0510 · v12 #1B1C23 #111217 #09090B.
Colores de acento para animaciones (c1 / c2): v7 #7FD8FF/#FF2E88 · v8 #BFEFFF/#7FD8FF · v9 #FFB547/#FF5A3C · v10 #9BC46A/#E8D27A · v11 #B48CFF/#FF2E88 · v12 #FFD36B/#FFFFFF.
Nombre y descripción en la pantalla Tema: VISOR «Cian · magenta» · HIELO «Cian-blanco» · ÁMBAR «Ámbar-rojo» · OLIVA «Verde militar» · VIOLETA «Violeta-magenta» · ORO «Oro y blanco».
**Forma de panel y navegación por tema** (de los generadores): v7 y v10 `notch` (corte esquina; ver 3.5) · v8 `round` (esquinas redondeadas, r = max(6, c×1,1)) · v9 `bevel4` (4 esquinas cortadas) · v11 `round2` (r = max(10, c×1,7)) · v12 `cutR` (corte arriba-derecha y abajo-izquierda). Navegación: v8 y v11 `pill` (píldora); v7, v9, v10, v12 barra con muescas (la del §4). **En la app, las pantallas principales usan la forma v7/notch; la forma y la nav alternativas aplican al diseño de Inicio de cada tema (ver PARTE de Tema).** La interpolación exacta de cada tema fuera de esta tabla: no definido en v16.

### 3.3 Tipografías (familia · peso · tamaño · interlineado)

Carga con `expo-font`/`@expo-google-fonts`: **Orbitron** (500, 700, 800), **Rajdhani** (400, 500, 600, 700), **Share Tech Mono** (400). Abreviaturas: **T**=Orbitron, **B**=Rajdhani, **M**=Share Tech Mono. `ls` = letterSpacing en pt (RN `letterSpacing`).
El diseño **no define `line-height`**: cada línea está posicionada por su baseline. Usa `lineHeight` = incremento real entre baselines indicado en cada pantalla (por ejemplo título de tarjeta 21 pt → 24; 17 pt → 20; cuerpo 11,5–12 pt → 15; consola 8,5 pt → 11,5 o 12). Para texto en posición fija usa `react-native-svg <Text x y>` (el `y` del diseño es la baseline) o calcula `top = y − fontSize·ascent` (ratio de ascenso por fuente: no definido en v16; mídelo una vez por fuente y úsalo en todo).
Escala usada (tamaño pt / peso / ls típico → rol):

- **T 800**: 15 (ls 1–1,5) título de pantalla y nombre de unidad · 13 (ls 1) título secundario / valores · 16, 17, 18, 20, 21 (ls 2,5 solo en «MISIÓN COMPLETADA») números y titulares grandes · 11–12,5 valores en tarjetas · 9–9,5 números en insignias/dials · 7–7,2 valores dentro de mini-dials.
- **T 700**: 14 (ls 1,5) «MISIONES ACTIVAS» · 13 («02 / 05») · 12 y 12,5 botones secundarios («ABRIR MISIÓN ›», ls 1,5) · 10–11,5 nombres de arma/unidad · 10 teclas (EDITAR, ls 1) · 8,5 RESTABLECER (ls 0,8) · 7,2 COMPARAR (ls 0,4).
- **B 700**: 6,4–9,5 chips (ls 1 o 0,3) · 9 chip de prioridad · 8,5 «EQUIPADA» · 9 etiquetas de navegación (ls 1) · 10 «SISTEMAS EN LÍNEA» (ls 1) · 12 «HANGAR»/«UNIDAD»/«PERFIL» del botón Volver (ls 1) · 11,5 nombre de ajuste · 12,5–15 fechas y valores · 13 títulos de tarjeta pequeña · 17, 19, 20, 21 títulos grandes.
- **B 600**: 11,5–15 filas de lista (12,5 objetivos; 14,5 sub-objetivos; 13,5 vista previa) · 17 «Entregar etiquetas Edén Botánico» (pantalla 04).
- **B 500**: 10,5–12 descripciones (color #C9D5E6) · 14 mensaje de 04.
- **M 400**: 15 reloj · 9,5 «LNK» · 9 consola de 03 · 8,5 etiquetas (ls 1,4) y consola · 8, 7,5, 7,2, 7, 6,8, 6,6, 6,5, 6,4, 6,2, 6, 5,6, 5,3 microetiquetas (ls 0,3–1,5, ver cada pantalla) · **5,8 (ls 0,4) columna de código hexadecimal del fondo**.

### 3.4 Degradados, brillos, sombras, trama

- **accentH** (horizontal x1 0 → x2 1) y **accentD** (diagonal x1 0,y1 1 → x2 1,y2 0): stops 0 · 0,6 · 1 con los 3 colores del acento del tema. **traceG**: userSpace de (0,844) a (390,0), stops 0 · 0,55 · 1.
- **lerp_grad(u)** (medidores y calendario): interpola magenta→naranja en u∈[0 ; 0,55] y naranja→amarillo en [0,55 ; 1].
- **glassG** (vidrio de paneles): vertical, stops 0 · 0,35 · 1 con opacidad 0,95 · 0,95 · 0,97 (colores en 3.2).
- **scanP** (líneas de escaneo sobre paneles): patrón 8×3 pt, un rect de 8×1 de #9FD3FF a opacidad 0,06, repetido encima de todo panel.
- **orbes** (`orb_cian|magenta|verde|naranja`): radial cx .5 cy .5 r .5 foco (0,38 ; 0,34); stops 0 #FFFFFF@0,95 · 0,3 color · 0,8 color@0,55 · 1 color@0,08. Pulso: radio × (1 + 0,06·sin(2πt/3 s)). Brillo: elipse blanca opacidad 0,75 (rotada −30°) + aro blanco 0,5 pt.
- **Fondo**: `espacio` radial cx .5 cy .4 r .85; `hazeM` radial (0,1) r 1 magenta@0,16→0; `hazeC` radial (1,0) r 1 #36D6FF@0,12→0; `vineta` radial cx .5 cy .45 r .75 stops 0,6 #000@0 → 1 #000@0,6; `shadeTop` lineal #010207@0,95→0 en 390×96 arriba; planeta `pg_Planeta` radial foco (0,05 ; 0,35) stops 0 #4A8EDB · 0,35 #1D4F96 · 0,75 #0A2250 · 1 #040B1E + terminador `pt_Planeta` #010207@0→0,9 (0,35→0,72) + aro #36D6FF (r+22, grosor 30, op 0,05) y (r+6, grosor 8, op 0,10) + bandas de nubes #9FD3FF (grupo op 0,13, bandas 0,40–0,88); luna `lunaG` foco (0,3;0,3) stops 0 #8A97AE · 0,6 #3A4459 · 1 #0C1019 con cráteres negros a 0,1 y sombra #010207 a 0,5.
- **Brillo (glow)**: filtro gaussiano `stdDeviation 1,2` + fusión (región −50 % … 200 %). **glowL**: `stdDeviation 3`. Se aplica a: último segmento encendido de todo medidor, indicador de página activo, botón «+» de Nueva misión, borde de botones primarios, opción seleccionada de prioridad. En RN: `react-native-svg` con `<Filter><FeGaussianBlur/>` o `@shopify/react-native-skia` (BlurMask); método final no definido en v16, pero el aspecto (halo suave del mismo color) sí.
- **Sombra de panel**: copia del contorno desplazada (+3, +3) pt, negro, opacidad **0,55**. **Contorno de relieve**: copia desplazada (−2, −2), trazo `linea2` 0,5 pt, opacidad **0,45**. **Filo de luz**: línea de 1 pt blanca con opacidad **0,10** desde (x+c+2, y+1) hasta (x+w−38, y+1).
- **Barra de acento superior** (`hi`): rect (x+c, y−0,75) de ancho w×0,42 y alto 1,5 con accentH.

### 3.5 Formas, bordes y radios (no se usan radios salvo los indicados)

Todo panel tiene **esquinas cortadas** (chaflán), no redondeadas. Para una caja (x,y,w,h) y corte c:

- **notch sin pestaña**: `M x+c y H x+w V y+h−c L x+w−c y+h H x V y+c Z` (corta arriba-izquierda y abajo-derecha).
- **notch con pestaña** (solo si w > 90 y `tab`): `M x+c y H x+w−36 L x+w−32 y+3 H x+w V y+h−c L x+w−c y+h H x V y+c Z` (escalón de 4×3 a 36 pt del borde derecho).
- **chip**: `M x+5 y H x+w V y+h−5 L x+w−5 y+h H x V y+5 Z`.
  Cortes por componente: tarjetas de misión c=12 · paneles generales c=8 · MFD c=10 · botones primarios c=10 · chips c=5 · teclas c=8 · teclas de acción del Hangar c=8 · hoja inferior: esquinas superiores redondeadas r=14 (`M0 650Q0 636 14 636H376Q390 636 390 650V844H0Z`).
  Radios redondeados existentes: toggles r=9 (34×18), pistas de slider r=2 (alto 4), indicador de inicio r=2,5, batería r=2, casillas de objetivos r=2, celdas de calendario r=2, rect de pulgar circular r=7.
  Grosores de trazo: 0,4 · 0,5 (relieve, ticks finos) · 0,6 (anillos túnel, trama) · 0,7 (guías de señalización) · 0,8 (separadores, teclas laterales) · 1 (borde estándar) · 1,1 (corchetes de señalización) · 1,2 (casillas, esquinas de MFD, arcos) · 1,4 (marco de fijación) · 1,6 (iconos de navegación, selección de unidad) · 2,5 (arcos de mini-dial) · 4–5 (dials grandes).
  Opacidades frecuentes: sombra 0,55 · relieve 0,45 · chip relleno 0,95 · chip contorno 0,85 · fila de ajuste 0,88 · panel de vidrio vía glassG · velo de etiquetas 0,6–0,7 · scanP 0,06 · matriz de puntos 0,18 · cinta derecha 0,7 · nav línea superior 0,55 · tarjetas vecinas del carrusel de Inicio 0,5 (escala 0,8).

### 3.6 Espaciado y rejilla

- Lienzo 390×844. **Márgenes de contenido: x = 34 (izquierda) y 376 (derecha)** → ancho útil 342. Paneles y botones a x=34..376 (los recortes dejan el borde visible en 34 y 376); texto interior a x=44–46.
- Zona segura: superior 47, inferior 810. Barra de estado en y≈33. Indicador de inicio: rect (128, 831) 134×5, r 2,5, `texto` opacidad 0,8.
- Título de pantalla: baseline y=74 (T 15/800 ls 1,5), subtítulo y=90 (M 6,8–7 `tenue` ls 1). Botón «Volver»: caja (34..130, 52..82) con corte c=7 (`M41 52 H130 V75 L123 82 H34 V59 Z`).
- Botón primario de acción inferior: (34..376) × alto 34–36 (ver pantallas), texto T 13–15/800 ls 2 en `marino`.
- Rejilla de fondo (UI): ver PARTE de fondos.
- Separación entre paneles: 10–12 pt en listas (ej. MFD 03: y 118, 434, 612; tarjetas 142→290→438→586 con alto 140 y hueco 8).
