# PROMPT PARA CURSOR · DISEÑO v16 DE TORU · PARTE 2 de 8
(Componentes reutilizables, navegación, estados, háptica y sonido, accesibilidad. Mismas reglas de la PARTE 1; sigue sin escribir código hasta la última parte.)

## 4. NAVEGACIÓN (Expo Router)
**Tabs (barra inferior fija en 01, 02, 03, 04, 05, 10 y en la vista previa 09b):** `INICIO` (01) · `MISIONES` (02) · `NUEVA MISIÓN` (botón central en rombo = «alta», abre 03) · `HANGAR` (05) · `PERFIL` (10). Tab activo = icono, texto y trazo en `cian`, más una línea de 28×2 pt en y=746 centrada sobre el icono; inactivos en `tenue` (#5A6C8E). El botón «+» central **nunca cambia de color** (naranja/degradado) y en 03 no hay ningún tab activo.
**Rutas apiladas (sin barra inferior, con botón Volver arriba-izquierda):**
| Ruta | Pantalla | Botón volver (texto) | Se llega desde |
|---|---|---|---|
| `unidad` | 06 Unidad completa | HANGAR | tarjeta de unidad del Hangar / Inicio («tocar para ver la unidad») |
| `editor` | 07 Editor de piezas | UNIDAD | tecla EDITOR de 06 |
| `arsenal` | 08 / 08b Arsenal | UNIDAD | tecla ARSENAL de 06 |
| `tema` | 09 Tema de pantallas (+ 09b vista previa en vivo) | PERFIL | fila «TEMA DE LAS PANTALLAS» de 10 y tecla TEMA de 06 |
| `ajustes` | 11 Ajustes | PERFIL | icono de engranaje de 10 y fila «ACCESIBILIDAD Y SONIDO / AJUSTES ›» de 10 |
| `mision-completada` | 04 Misión completada | (botones VOLVER AL HANGAR / SIGUIENTE ›) | botón COMPLETAR de 02 |
Otros accesos: «ABRIR MISIÓN ›» (tarjeta de 01) y tarjeta activa de 02 → detalle = la propia 02 con la tarjeta activa. 03 se abre con «+»; su botón ✕ (36..48, 62..74) la cierra; DESPLEGAR MISIÓN crea y vuelve a 02.
**Transición de pantalla:** efecto glitch de **8 fotogramas a 30 fps (≈ 267 ms)** con sonido `whoosh` (180 ms) + chasquido: hasta 14 tiras horizontales desplazadas (±60 px de ref ≈ ±20 pt), canal rojo/azul desfasado ±8 px ref (≈ ±2,7 pt), línea de barrido `cian` de 6 px ref de alto que baja de arriba abajo y scanlines negras cada 4 px ref. **Con «Reducir efectos» no hay glitch ni barrido** (la animación alternativa no está definida en v16: usa corte directo). Carrusel de 02: desliza con paso lateral entre tarjetas, desenfoque horizontal máx. 5–6 px ref durante el movimiento y curva ease-in-out; duración de producción no definida en v16 (el video demo usa ≈1 s).
**«Reducir efectos»** (ajuste de la pantalla 11) debe leerse en un contexto global (`useReduceEffects`) y respetar también `AccessibilityInfo.isReduceMotionEnabled`. Efectos: ver PARTE de fondos y §8.

## 5. COMPONENTES REUTILIZABLES
Crea cada uno en `components/` con **props tipadas** y estilos desde tokens. Variantes y estados entre paréntesis. **Estados:** *activo* y *inactivo* están definidos visualmente donde se indica. *Pulsado* y *deshabilitado* son **decisiones de diseño v16.1** (cierran lo que v16 no dibujaba):
- **Pulsado:** el componente se desplaza +1,+1 pt (se hunde en el relieve), la sombra pasa de (+3,+3) a (+1,+1) y el glow se apaga mientras dura el toque. Los colores no cambian. Se mantiene la háptica y el sonido de §7. Al soltar, vuelve en 80 ms (ease-out). No aplica a elementos deshabilitados.
- **Deshabilitado:** opacidad del conjunto 0,70; relleno chip-fondo opacidad 0,85; borde y texto `tenue`; sin barra accentH, sin glow, sin filo blanco ni contorno `#FFE3A8`; sin háptica y no responde al toque. Si el bloqueo es por nivel, se añade el candado (C19) y el texto explica el requisito.

**C1 · BarraEstado.** Reloj `09:41` M 15 `texto` en (28, 33); `LNK` M 9,5 `apagado` en (296, 33); 4 barras de señal `cian` x=316,320,324,328 (ancho 2,5; altos 4, 6, 8, 10; y = 31, 29, 27, 25 → base en y=35); batería: rect (338,23) 26×12 r2 trazo `ámbar` 1, relleno (340,25) 19×8 `ámbar`, punta (365,27) 2×4. En la maqueta los valores son fijos (09:41, 4 barras, relleno completo); el comportamiento real (hora/batería reales) no está definido en v16 → conserva el diseño y usa hora real HH:mm.

**C2 · CabeceraPantalla.** Título T 15/800 ls 1,5 `texto` en (34, 74) (alineado a la derecha en 07/08/09/11 en x=377); subtítulo M 7 `tenue` ls 1 en y=90. Contador opcional a la derecha en (376, 74) T 13/700 `cian` end («02 / 05»).

**C3 · BotonVolver.** Caja `M41 52 H130 V75 L123 82 H34 V59 Z` relleno chip-fondo, trazo `linea2` 1 pt; chevrón `M49 61 l-5 6 l5 6` trazo `cian` 1,6; texto B 12/700 ls 1 `cian` en (58, 72). Texto según ruta (HANGAR, UNIDAD, PERFIL).

**C4 · PanelVidrio.** Orden de capas: sombra (+3,+3) negro 0,55 → relieve (−2,−2) `linea2` 0,5 op 0,45 → forma con `glassG` y borde 1 pt (color según estado) → `scanP` → filo blanco 0,10 → barra `hi` (opcional). Borde: inactivo `linea` #1E2F52; activo/seleccionado `cian2` #3A6FC4 (carrusel y tarjetas de piloto/ajustes) o `cian` (unidad seleccionada, tema seleccionado) o `ámbar` (selección del editor, piloto del mes, arma de unidad filtrada) o `verde` (arma equipada).

**C5 · MFD (marco con título).** Caja con corte c=10 sin pestaña, `glassG` + borde `linea2` 1 (o `line2` configurable) + scanP + sombra (+3,+3) 0,5. Barra de título: `M x+c y+0,5 H x+w−0,5 V y+16 H x+0,5 V y+c Z` color cab-MFD opacidad 0,92, línea inferior en y+16 (`linea2` 0,8). Marca: rect (x+c+2, y+5) 2×7 accentD. Título M 7,5 `cian` ls 1,4 en (x+c+8, y+11,5); código a la derecha M 7,5 `tenue` ls 1,2 en (x+w−8). Esquinas HUD `cian` 1,2 op 0,85: `M x+w−8 y−2 H x+w+2 V y+8 M x−2 y+h−8 V y+h+2 H x+8`. «Teclas» laterales: rects 3×10 `linea2` en x−3 y x+w, cada 26 pt desde y+26, n = ⌊(h−34)/26⌋. Variantes: con/sin título, con/sin teclas, con/sin esquinas.

**C6 · Chip.** Ancho = ancho del texto (B 700, ls 1) + 16; alto 18 (o el indicado); forma chip c=5; texto centrado con baseline = y + h/2 + size·0,36. Variantes: **relleno** (fondo = color, opacidad 0,95, texto `marino`; estado activo) y **contorno** (fondo chip-fondo opacidad 0,85, trazo y texto del color, estado inactivo: trazo y texto `tenue`). Tamaños en uso: 9,5 (filtros de Inicio, h 19: y 427..446), 8,5 (Hangar), 8 (Arsenal unidad), 7,5 (Arsenal categoría), 9 (PRIORIDAD), 8,5 (EQUIPADA verde, RANGO ámbar). Prioridad: ALTA `magenta` **rellena**; MEDIA `prio MEDIA` y BAJA `cian` **contorno**.

**C7 · MedidorSegmentado.** `n` rects con hueco 2 pt: ancho de segmento = (W − (n−1)·2)/n; encendidos = round(pct/100·n) con color lerp_grad(i/(n−1)); apagados `track`; **el último encendido lleva glow**. Variantes: misión 20 seg × alto 7–8 (ancho 220–222); energía de tarjeta de Inicio 20 × 7 (W 220); XP 10 × 6; nivel de piloto 30 × 10 (W 332); armadura 10 × 4; poder del Hangar = round(poder/2630 × n); armas ATQ/MOV 12 × 5 (ancho de segmento 8,5, paso 10,5).

**C8 · Dial.** Círculo relleno nav-fondo (#03060E) opacidad 0,6, trazo `track` de grosor `sw`; arcos de 24 segmentos (salvo indicado) desde −90°, cada uno de (360/24 − 2)° con +1° de margen; encendidos = round(pct/100·segs); color `col` o lerp_grad. Valor T 800 centrado con baseline cy+vsize·0,36; etiqueta M 7 debajo. Variantes: mini (r 12, sw 2,5, 16 seg), perfil (r 34, sw 5, 30 seg aprox.), sub-obj (r 24, sw 4, 18 seg), reactor de ORO (r 20, sw 3,5, 20 seg), energía de ORO (r 34, sw 5, 20 seg).

**C9 · Botones.** *Primario (ancho completo)*: forma c=10; relleno accentH; contorno interior `borde-botón` #FFE3A8 0,8 con glow; filo blanco 0,35 desde (x+12, y+1,5) a (x+w−2); sombra (+3,+3) 0,5; texto T 13–15/800 ls 2 `marino` centrado, baseline = y + h/2 + size·0,36. *Secundario (contorno)*: forma c=10 (o 8), relleno chip-fondo 0,85 (o `cian` 0,10 para ABRIR MISIÓN), trazo `cian` 1, texto T 10–12,5/700 `cian` ls 1–1,5. *Tecla de icono (06, 4 acciones)*: 81×64 pt con corte c=8: **EDITOR activa** (relleno `cian` con opacidad 0,16, trazo `cian` 1) y las otras 3 con relleno chip-fondo opacidad 0,85 y trazo `cian`; icono 1,6 `cian`; texto T 10/700 ls 1 en baseline y=758 (ver 06). *Tecla COMPARAR*: relleno `ámbar` 0,12, trazo `ámbar`, icono de dos rect 6×10 (el segundo con trazo discontinuo 2/1,5) y texto T 7,2/700 ls 0,4. *RESTABLECER*: chip-fondo, trazo `cian`, texto T 8,5/700 ls 0,8. *Primario deshabilitado por nivel* (08b, decisión de diseño v16.1): misma caja y corte c=10 que el primario; relleno chip-fondo opacidad 0,85; borde `tenue` 1 pt; **sin** accentH, **sin** glow, **sin** filo blanco ni `#FFE3A8`; texto T 11,5/800 ls 2 `tenue` «SE DESBLOQUEA EN NIVEL 7»; candado (C19) de 10×8 a la izquierda del texto, trazo `tenue`; opacidad del conjunto 0,70; no responde al toque y no dispara háptica ni sonido.

**C10 · Toggle y Slider (11).** Toggle 34×18 r9 en (330, y): ON relleno `verde` opacidad 0,8 + trazo `verde`, pulgar r6,5 `marino` a la derecha (cx 355); OFF relleno día-vacío #0A1224 + trazo `linea2`, pulgar r6,5 `tenue` a la izquierda (cx 339). Slider: pista (46..364, alto 4, r2) `track`; relleno `cian` hasta el valor; pulgar r7 relleno chip-fondo + trazo `cian` 2; valor a la derecha T 800 11 (o 10 «MEDIA») `cian`.

**C11 · BarraNavegacion.** Forma: `M0 756 L20 744 H146 L162 756 H228 L244 744 H370 L390 756 V844 H0 Z` con `glassG`, borde `linea`, scanP; línea superior `M20 744 H146 L162 756 H228 L244 744 H370` `cian` 0,8 op 0,55. Items (icono centrado en y=778; etiqueta B 9/700 ls 1 baseline 808): INICIO x=44,5 · MISIONES x=114,5 · HANGAR x=276,5 · PERFIL x=346,5. Iconos 1,6 trazo, sin relleno: casa (`M33 777 L44 767 L55 777 M36 775 V788 H52 V775 M41 788 V781 H47 V788`), mira (círculos r9 y r3,5 + 4 marcas: `M114 765V771 M114 785V791 M101 778H107 M121 778H127`), hangar (`M264 788V775L276 767L288 775V788M269 788V779H283V788M269 783H283`), perfil (`M337 768H355L357 776L352 781H340L335 776Z M334 790Q346 781 358 790` + `M340 773H352`). Línea activa: rect 28×2 en y=746, x = centro del icono − 14,5 (Inicio x=30). Relleno de la barra: nav-fondo opacidad 0,88 y encima `glassG`. **Botón NUEVA MISIÓN:** rombo r30 centrado (195, 758) relleno nav-fondo y trazo `naranja` 1; rombo interior r23 relleno accentD con glow; «+» `M195 750V766 M187 758H203` trazo `marino` 2,6; etiqueta B 9/700 ls 1 `naranja` en (195,5; 808). Indicador de inicio (home) debajo: opacidad 0,85.

**C12 · Reglas y escalas.** `Escala_tarjeta`: línea `linea` 0,8 + ticks `tenue` cada 8 pt (altura 3; cada 4.º de 5). `Escala_trama` (título «MISIONES ACTIVAS»): 12 trazos oblicuos `l4 −6` desde x=232, paso 5…, los primeros magenta y el resto `linea2` 1,2.

**C13 · MarcoFijado.** Esquinas en L de 14 pt, trazo `cian` 1,4, a 6 pt del objeto (en la fijación: distancia 6 + (1−k)·18; opacidad 0,35 + 0,65·k, con k de 0 a 1 al «fijar»); rombos r3 a izquierda/derecha centrados; marcas verticales de 6 pt en el centro superior e inferior (1 pt). Se aplica a la tarjeta activa de 01/02.

**C14 · Señalización (callout «LOCK»).** Corchete de 12×(12) con ticks de 3,5 pt trazo `cian` 1,1 sobre el punto-ancla; línea guía `cian` 0,7 op 0,85 que sale en horizontal; subrayado `cian` 0,6 op 0,6; fondo del rótulo `#02040A` opacidad 0,6–0,7 (alto 16,7); texto M 7,2 `cian` ls 0,6 «NOMBRE // LOCK» y debajo M 5,6 `tenue` «K-10 · OK» (códigos: cabeza K-10, hombro izq H-05, hombro der H-06, pecho T-04, brazo der B-08, brazo B-07, cintura C-03, piernas P-02, mochila/alas A-09, escudo E-13, arma der W-11, arma izq W-12). Las anclas salen de `unidades/*_heroe.json` (`@cabeza`, `@piernas`, `@pies`, `@cintura`, `@torso`, `@hombroL`, `@brazoL`, `@hombroR`, `@brazoR`, `@alas`).

**C15 · Consola (SYS.LOG / código asignado).** Marco MFD + líneas M 8,5 con numeración M 7,82 `código-gris` (0520, 0521…) en x=44 y texto en x=72; colores por tipo: verde (éxito), ámbar (XP), cian (info). Cursor: rect `cian` de ancho de un carácter que **parpadea con periodo 0,8 s** (visible 0,4 s). Tipeo a **34 caracteres/s**, máx. 3 líneas visibles.

**C16 · EmblemaMini + OrbeReactor.** Emblema = rombo `M0 −36 L36 0 L0 36 L−36 0 Z` (relleno #04081280, trazo `cian` 1,2) + rombo interior r29 trazo `linea2` 0,8 + dos alas (`M−5 3 L−46 −14 L−34 −5 L−50 −3 L−31 5 L−44 9 L−8 10 Z` y su espejo) con accentD + trazo magenta 1 + antena en V amarilla (`M0 −6 L−15 −27 L−12 −28 L0 −13 L12 −28 L15 −27 Z`) + quilla `cian` (`M−5 13 L0 26 L5 13 Z`) + 4 rombos r2,4 en los vértices; escala 0,34 (Inicio, centro 52,76), 0,3 (03, centro 358,68), 0,4 (09b, centro 205,66). Núcleo = orbe magenta r 6,5×escala con pulso y brillo. Al entrar, el emblema se dibuja con `stroke-dashoffset` (trazo continuo, duración no definida en v16).

**C17 · HojaInferior (09b).** Ver pantalla 09b.

**C18 · Insignia hexagonal (10).** Caja 63,6×62 con corte (path `M x+6 y H x+w V y+h−6 L x+w−6 y+h H x V y+6 Z`) + hexágono apuntado r~13 en el centro, número T 9,5/800, nombre B 7/700; desbloqueada: borde y relleno `ámbar`; bloqueada: borde `linea`, hexágono/ número/nombre `tenue` + candado 7×5,5 arriba-derecha.

**C19 · Candado.** Cuerpo rect 10×8 + arco `M−3 0 V−3 a3 3 0 0 1 6 0 V0`, trazo 1–1,2 `tenue`/#93A3BE; sobre fondo rect 18×18 `#02050C` op 0,7.

**C20 · Fila de objetivo (02).** Alto 26,5; número M 6,8 `tenue`; casilla 14×14 r2: **hecho** (relleno `cian` 0,8 + check `marino` 2 pt, texto `apagado` 0,85 tachado con línea 0,8 `apagado`, estado «OK» M 7 `verde` a la derecha); **actual** (casilla con trazo `ámbar` 1,2 + corchetes de enfoque, texto `texto`, marca «>>» `ámbar`); **pendiente** (trazo `tenue`, texto `texto`, «--» `tenue`).

## 6. MATERIAL GRÁFICO (assets)
PNG con transparencia, **nunca recoloreados por el tema**: `unidades/NN_nombre_heroe.png` (1100×1500), `_espalda.png` (800×1100), `_esquema.png` (1500×1100) para las 10 unidades; `armas/*.png` (640×400, 24 piezas); `_ensamble/C00…`/`P01…` (pasos de ensamble); calcas (`_calcas`). Si faltan en el repo, **pídemelos** y no los sustituyas.

## 7. HÁPTICA Y SONIDO (expo-haptics + expo-audio)
Todo el sonido es sintético (numpy); no uses audio con derechos. Respeta los ajustes de la pantalla 11 («Vibración al tocar» + «Intensidad», «Sonidos de interfaz» + «Volumen»). Mapea así (iOS → expo-haptics; en Android el diseño indica EFFECT_TICK para toques/deslizar y EFFECT_HEAVY_CLICK para crear misión; fijar pieza = 30 ms):
| Evento | Dónde | Háptica | Sonido | Duración |
|---|---|---|---|---|
| Toque en botón o chip | todas | `impactAsync(Light)` · 10 ms | bip seno 1,2 kHz envolvente rápida | 40 ms |
| Deslizar tarjeta | 02 | `selectionAsync` | whoosh ruido filtrado 300→2.000 Hz | 160 ms |
| Cambio de pantalla | todas | ninguna | whoosh suave + chasquido digital | 180 ms |
| Crear misión (DESPLEGAR) | 03 | `notificationAsync(Success)` | dos bips ascendentes 880→1.320 Hz | 220 ms |
| Misión completada (+XP) | 04 | patrón 3 pulsos 30-60-30 ms | arpegio mayor C-E-G-C + fanfarria 3 notas + tic de contador | 1,6 s |
| Fijar pieza (LOCK) | 06 / 07 | `impactAsync(Heavy)` · 30 ms | golpe grave 60 Hz + clic metálico + ping 2,4 kHz | 350 ms |
| Ensamble | 06 | 4 pulsos suaves, uno por etapa | servo ascendente (sierra filtrada 120→480 Hz) + LOCK final | 1,4 s |
| COMPARAR | 07 | `selectionAsync` | bip doble neutro | 120 ms |
| Valor sube / baja | 07 | ninguna | sube: tono +3 semitonos; baja: −3 | 90 ms |
| Desbloqueo cerca (≥ 90 %) | 05 | pulso lento cada 2 s mientras visible (opcional) | ninguno | — |
| Unidad desbloqueada | 05 | patrón success | LOCK invertido (clic + acorde abierto) | 900 ms |
| Probar tema (mantener pulsado) | 09 | `selectionAsync` al entrar en la vista previa | campanita seno 1.568 Hz + armónico | 300 ms |
| Racha diaria +1 | 10 | `notificationAsync(Success)` | dos notas ascendentes brillantes | 400 ms |
| Error / bloqueado | todas | `notificationAsync(Error)` | zumbido grave doble 110 Hz | 250 ms |
Reglas: ningún sonido supera 1,6 s; volumen máx. −14 LUFS; con el modo silencio del sistema no suena nada (la háptica sigue si está activa). Con «Reducir efectos» **no** suenan whoosh, glitch ni chasquidos; **siguen** LOCK, fanfarria y errores. Con «Etiquetas para lector de pantalla» cada sonido tiene equivalente hablado («Pieza fijada», «Misión completada, más 350 XP»). Los archivos de audio no están en el repo si no los ves: genéralos con `vsrc_v16/sfx16.py` o pídemelos.

## 8. ACCESIBILIDAD Y «REDUCIR EFECTOS»
Ajustes de la pantalla 11 (todos con persistencia local; la clave de almacenamiento no está definida en v16, elige una coherente y documéntala): Texto grande (activo por defecto en la maqueta: ON), Tamaño del texto (120 %), Alto contraste (OFF), Reducir efectos (ON en la maqueta), Etiquetas para lector de pantalla (ON), Vibración al tocar (ON), Intensidad de vibración (MEDIA), Sonidos de interfaz (ON), Volumen (70 %).
- **Reducir efectos:** apaga glitch de transición, barrido de escaneo, destello diagonal, paralaje, deriva/titileo de estrellas, partículas, desplazamiento del código, LEDs, y en el túnel el avance/persecución/pulso. Queda solo la rejilla respirando entre 1,5 % y 4,5 % de opacidad con periodo de 5 s (en modo estricto puede quedar fija). Mantiene los sonidos de confirmación.
- **Alto contraste:** oculta toda la capa de fondo animada → fondo plano **#000000**, texto **#FFFFFF** sobre #000000 (relación 21:1), bordes y texto blancos, fondos negros puros (texto del ajuste: «Fondos negros puros, bordes y texto blancos»).
- **Texto grande / tamaño del texto:** escala los textos de la interfaz; valor de la maqueta 120 % (relleno del slider 60 % de la pista). Rango mín./máx. no definido en v16: no inventes otros valores.
- Batería baja: bajar el fondo a 15 fps o congelarlo en φ=0.
