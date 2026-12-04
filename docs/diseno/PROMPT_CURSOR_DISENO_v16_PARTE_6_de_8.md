# PROMPT PARA CURSOR · DISEÑO v16 DE TORU · PARTE 6 de 8

(Pantallas 09, 09b, 10 y 11. Mismas reglas y convenciones.)

### 10.9 · 09 TEMA DE PANTALLAS (ruta `tema`) — MFD-9 · sin navegación

- Cabecera: BotonVolver «PERFIL»; «TEMA DE PANTALLAS» T 13/800 ls 1 end x 377 y 66; «CAMBIA EL DISEÑO, NO LA UNIDAD» M 7 `tenue` ls 1 end x 377 y 80 sobre rect `#02040A` (228,6..378 × 72..83).
- **6 tarjetas de tema** en 2 columnas (x 34..200 y 210..376, ancho 166, c=10 con pestaña) × 3 filas (y 98 · 286 · 474; alto 178): imagen de **la pantalla Inicio de ese tema** recortada (158×128 en (x+4, y+4), recorte `clipThN`) — **es una captura del diseño del tema aplicado a la misma unidad**; debajo: «vN · UNIDAD SIN CAMBIOS» M 6,4 `cian` ls 0,6 en (x+10, y+148); nombre T 13/800 `texto` en (x+10, y+165); descripción M 6,6 `apagado` ls 0,4 alineada a la derecha (x+156,4). Orden: v7 VISOR «Cian · magenta» · v8 HIELO «Cian-blanco» · v9 ÁMBAR «Ámbar-rojo» · v10 OLIVA «Verde militar» · v11 VIOLETA «Violeta-magenta» · v12 ORO «Oro y blanco».
- **Seleccionada** (VISOR): borde `cian` + accentH (69,7×1,5) + esquinas HUD `cian` 1,4 por fuera (`M30 106V94H42 M192 94H204V106 …`) + insignia circular `verde` r10 con check `marino` 2,2 en (x+148, y+18). Las demás: borde `linea`.
- **Nota** (panel 34..376 × 668..698, c=6): «CAMBIA: FONDO · CIRCUITOS · MARCOS · COLORES DE INTERFAZ» M 6,4 `apagado` ls 0,4 (46,681) y «NO CAMBIA: HALCÓN CONSERVA SU BLINDAJE BLANCO/AZUL/NARANJA» M 6,4 `verde` ls 0,4 (46,692).
- **Botón «APLICAR TEMA · VISOR»** (primario 34..376 × 708..752, c=10; T 13/800 ls 2 `marino`; el nombre cambia con la selección: «APLICAR TEMA · HIELO», …). Aviso: «El tema cambia el diseño de las pantallas, no el mecha.» B 11,5/500 `apagado` centrado en x 205, y 772.
- **Interacción:** tocar una tarjeta la **selecciona** (mueve borde/check/botón); **mantener pulsada** abre la vista previa en vivo 09b (sonido campanita + háptica `selectionAsync`, §7). APLICAR guarda el tema globalmente y recolorea toda la app (§3.2); el mecha no cambia.

### 10.10 · 09b VISTA PREVIA DEL TEMA (overlay sobre la pantalla de Inicio con el tema ORO aplicado) — MFD-1

Es la pantalla Inicio dibujada con el **diseño del tema v12 ORO** (no el diseño de 01) más 2 capas encima.

- **Layout ORO** (paleta ORO de §3.2; forma de panel `cutR`; nav v12):
  - Emblema mini escala 0,4 centrado en (205,66); orbe/núcleo r 2,54 en (205,67,2); «YJ-07 HALCÓN» T 15/800 `texto` ls 2 centrado (206,100); «MISIÓN//CONTROL · HANGAR 07» M 7 `apagado` ls 1,5 centrado (205,8; 114).
  - **Plataforma giratoria** (bajo la unidad, centro (205,460)): elipse rx 120 ry 22 relleno c1 0,07 trazo 1,2; elipse rx 86,4 ry 15,8 discontinua 6 4 trazo 0,8; elipse rx 141,6 ry 26 trazo `linea2` 0,8; 14 cuadrados 2×2 c1 op 0,8 girando sobre el anillo (periodo no definido en v16).
  - Imagen de la unidad en (40,116) 310×360; túnel F tipo ORO (§9.2, centro (205,300)).
  - Señalizaciones «CABEZA // LOCK» (K-10 · OK; derecha x 346,6; y 179,1) y «PIERNAS // LOCK» (P-02 · OK; y 364,3).
  - **4 dials** (r 20, sw 3,5, 20 seg; centros (36,190) REACTOR «98», (36,282) SENSORES «OK», (354,190) ENLACE «4ms», (354,282) RACHA «5D»; etiquetas M 6,2 `tenue` ls 1 en y+36).
  - «ENSAMBLAJE» M 7 `apagado` ls 1,2 en (316,132); «100%» T 13/800 `verde` end x 380 y 133; medidor 16 seg 2,6×4 en (316,138); «FASE: EN LÍNEA» M 6,8 `verde` ls 1,2 (316,152).
  - **Tarjeta de misión** (panel `M34 500H364L376 512V696H46L34 684Z`, borde c1, accentH 143,6×1,5): «MISIÓN 02 · 02 / 05» M 9 c1 ls 1,5 (48,522); chip «PRIORIDAD ALTA» relleno (272,6..362 × 510..528); dial de energía r 34 sw 5 en (88,588) con «67%» T 12/800 y «ENERGÍA» M 6,5 (88,6; 638); título B 20/700 (138,562 y 585); «25 NOV · 18:00 · T-02D 03H» M 8 `apagado` ls 0,8 (138,616); «› Exportar SVG editables» B 12,5/600 c1 (138,636); botón «ABRIR MISIÓN ›» (48..362 × 650..684, relleno c1 0,10, T 12/700 ls 1,5); chevrones a los lados de la tarjeta (`M26 588 l-5 8 l5 8` y `M384 588 l5 8 l-5 8`).
  - Estado del piloto en y 718 (COMPLETADAS 12 · RACHA 5 DÍAS · XP PILOTO 2.480). Barra de navegación del tema ORO (**decisión de diseño v16.1**): etiquetas **INICIO** (activo, x 44,5, icono de casa de C11, línea activa en x 30) · MISIONES (x 114,5) · HANGAR · PERFIL + botón «+». No se usa la etiqueta «OBJETIVOS».
- **Capa 1 — Banner superior** (`Vista_previa_banner`): rect (0,44) 390×22 `#02040A` op 0,82; línea (0,65) 390×1,2 `#FFD36B`; texto «VISTA PREVIA EN VIVO · TEMA ORO · VUELVE EN 3 s» M 7 `#FFD36B` ls 1 centrado en x 195,5, y 59. (El contador «3 s» baja y al llegar a 0 se cierra la vista previa y se vuelve al estado anterior.)
- **Capa 2 — Hoja inferior** (`Hoja_vista_previa`): forma `M0 650Q0 636 14 636H376Q390 636 390 650V844H0Z` relleno nav-fondo op 0,97 trazo `#FFD36B` 1; tirador rect (175,643) 40×3 r1,5 `tenue`; «TEMA ORO» T 15/800 `#FFD36B` en (34,670); «MANTÉN PULSADO PARA PROBAR» M 6,4 `tenue` ls 0,8 end x 376,8 y 668; «SOLO CAMBIA LA INTERFAZ · LA UNIDAD CONSERVA SUS COLORES» M 6,6 `verde` ls 0,6 en (34,686). **6 muestras** (47,83×46, c=5, y 696..742; x = 34 + 57,83·i; fondo `#050A14` borde `linea2`): barra superior c1 40,83×8 y barra c2 22,5×5 en (x+6, 704/714), nombre B 7,6/700 `apagado` centrado en y 735 (VIOLETA 6,8): VISOR (#7FD8FF/#FF2E88), HIELO (#BFEFFF/#7FD8FF), ÁMBAR (#FFB547/#FF5A3C), OLIVA (#9BC46A/#E8D27A), VIOLETA (#B48CFF/#FF2E88), **ORO seleccionada (borde `#FFD36B` 1,8; nombre `texto`)** (#FFD36B/#FFFFFF). **Botones:** «APLICAR ORO» (primario 34..244 × 752..796, c=10; T 12/800 ls 2) y «CANCELAR» (secundario 252..376 × 752..796; T 10/700 ls 1 `cian`). Indicador de inicio.

### 10.11 · 10 PERFIL (tab PERFIL) — MFD-10

- Cabecera: «PERFIL» T 15/800 ls 1,5 (34,74); «PILOTO · LÍNEA YJ» M 7 `tenue` ls 1 (34,90); **botón ajustes** (engranaje: círculo r11 relleno `#050A14` borde `linea2` en (364,72) + círculo r4 `cian` 1,4 + 8 dientes cortos `cian` 1,6) → ruta `ajustes`.
- **Tarjeta de piloto** (34..376 × 100..204, c=12, borde `cian2`, accentH 143,6×1,5): dial de nivel r34 sw5 **30 seg** (lleno 25/30 = 2.480/3.000 → 83 %; según lerp del `cian`: arcos `cian`) centro (82,152) con «08» T 16/800 `cian` (baseline 157,8) y «NIVEL» M 7 `apagado` ls 1,4 (82,7; 201); «PILOTO 07» M 7,5 `cian` ls 1,2 (130,122); «Yassett J.» B 19/700 `texto` (130,144) [nombre del usuario real]; chip ámbar relleno «RANGO · TENIENTE» (135..219,5 × 152..168; B 8/700 `marino`); «XP PILOTO» M 7 `apagado` ls 1,4 (130,184); «2.480 / 3.000» T 10/800 `cian` end x 364 y 185; medidor 20 seg 9,8×6 (x 130→364, paso 11,8) en y 190 (83 % → 17 encendidos, último con glow).
- **Calendario de racha** (34..376 × 214..390, c=10): «RACHA DIARIA · NOVIEMBRE 2026» M 7,2 `cian` ls 1 (46,230); «5 DÍAS» T 9/800 `ámbar` end x 364 y 232; «MEJOR RACHA: 6 DÍAS» M 6,2 `tenue` ls 0,6 end x 364,6 y 244; encabezados L M X J V S D (M 6,6 `apagado`, centros x 67,113,159,205,251,297,343, y 258); celdas **42×16 r2** con paso 46 (x) × 20 (y), primera fila de datos y 264 (solo el domingo 1), luego y 284, 304, 324, 344, 364; número centrado M 6,4 (baseline = y+11). Día con actividad: relleno `lerp_grad(día/30)` (magenta→naranja→amarillo) op 0,85, borde `linea` 0,6, número `marino`; sin actividad (1, 7, 8, 15, 21, 22, 25): relleno `día-vacío` #0A1224 op 1, número `tenue`; **hoy (30): borde `ámbar` 1,6**. El mes se calcula con el mes real (L = lunes; día 1 = domingo en nov. 2026).
- **Piloto del mes** (34..376 × 400..496, c=10, borde `ámbar`, accentH 143,6): imagen de la unidad 124×92 en (248,402); rombo `ámbar` (relleno 0,22, trazo 1,4) con corona (`M53 434l3-8 4 5 4-5 3 8Z`) en (60,430); «PILOTO DEL MES · NOV» M 7,2 `ámbar` ls 1 (80,422); «Yassett J.» B 15/700 (80,442); «31 MISIONES · 96% A TIEMPO» M 7 `texto` ls 0,6 (48,464); «UNIDAD: YJ-07 HALCÓN · +500 XP» M 6,6 `tenue` ls 0,5 (48,478).
- **INSIGNIAS POR UNIDAD** (M 8,5 `apagado` ls 1,4 en (34,514); «1 / 10» M 7 `cian` ls 1 end x 377): 10 insignias (C18) en 5×2 (x = 34 + 69,4·i; y 522 y 590; 63,6×62 con corte c=6): nombres 07 HALCÓN (**desbloqueada**: borde y hexágono `ámbar`, número `texto`) · 11 VENCEJO · 12 CORAL · 13 CÉFIRO · 14 BALUARTE · 15 UMBRA · 16 CARMESÍ · 17 PRISMA · 18 SOLARIS · 19 ENJAMBRE (**bloqueadas**: borde `linea`, hexágono `tenue` 0,06, candado). Texto B 7/700 (6,4 en BALUARTE/ENJAMBRE).
- **Filas de ajuste:** «ACCESIBILIDAD Y SONIDO» + «AJUSTES ›» (34..376 × 656..684, c=6, relleno `#050A14` 0,85, borde `linea2`; etiqueta M 7,5 `apagado` ls 1; valor B 10,5/700 `cian` ls 0,8 end x 364,8) → `ajustes`; «TEMA DE LAS PANTALLAS» + «VISOR ›» (y 690..718) → `tema` (el valor es el tema activo).
- Nav con PERFIL activo.

### 10.12 · 11 AJUSTES (ruta `ajustes`) — MFD-11 · sin navegación

- Cabecera: BotonVolver «PERFIL»; «AJUSTES» T 15/800 ls 1,5 end x 377,5 y 66; «ACCESIBILIDAD · HÁPTICA · SONIDO» M 7 `tenue` ls 1 end x 377 y 80. Fondo sin planeta; matriz de puntos 0,12.
- **Vista previa de texto** (34..376 × 96..188, c=12, borde `cian2`): «VISTA PREVIA · TEXTO GRANDE 120%» M 7 `cian` ls 1 (46,112); «Entregar etiquetas» B 20/700 (46,140); «Edén Botánico · 6/9 sub-objetivos» B 13,5/600 `texto2` (46,160); «CONTRASTE ALTO: TEXTO #FFFFFF SOBRE #000000 · 21:1» M 6,4 `verde` ls 0,4 (46,178). **Refleja en vivo** los ajustes de tamaño y contraste.
- **Secciones:** «ACCESIBILIDAD» (M 8,5 `apagado` ls 1,4 en (34,210), línea `linea` de x 136,6 a 376 en y 207) y «HÁPTICA Y SONIDO» (34,462; línea de 153,4 a 376 en y 459).
- **Filas** (34..376, alto 34, c=6, relleno `#050A14` op 0,88, borde `linea2`; título B 11,5/700 `texto` en (46, y+17); subtítulo M 6,4 `tenue` ls 0,3 en (46, y+31); control a la derecha):
  1. Texto grande — «Aumenta todos los textos de la interfaz» — toggle ON (y 220).
  2. Tamaño del texto — slider (pista 46..364, relleno 60 % = 190,8 pt) valor «120%» T 11/800 `cian` (y 266).
  3. Alto contraste — «Fondos negros puros, bordes y texto blancos» — toggle OFF (y 312).
  4. Reducir efectos — «Sin glitch, escaneo, partículas ni parpadeo» — toggle ON (y 358).
  5. Etiquetas para lector de pantalla — «Nombres hablados en botones y piezas» — toggle ON (y 404).
  6. Vibración al tocar — «Toque corto 10 ms · fijar pieza 30 ms» — toggle ON (y 472).
  7. Intensidad de vibración — slider (relleno 45 % = 143,1 pt), valor «MEDIA» T 10/800 `cian` (y 518).
  8. Sonidos de interfaz — «Bip, LOCK y fanfarria de misión» — toggle ON (y 564).
  9. Volumen — slider (relleno 70 % = 222,6 pt), valor «70%» (y 610).
- **Botón «GUARDAR AJUSTES»** (primario 34..376 × 734..778; T 13/800 ls 2 `marino`, baseline 760,7). Persiste los ajustes y aplica al instante.
- Rango de «Tamaño del texto» (mín./máx.), las 3 marcas del slider de intensidad (BAJA/MEDIA/ALTA) y su mapeo a la háptica **no están definidos en v16**: usa el relleno indicado como valor predefinido y no inventes más valores.
