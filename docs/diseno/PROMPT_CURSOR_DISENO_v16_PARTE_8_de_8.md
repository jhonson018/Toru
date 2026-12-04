# PROMPT PARA CURSOR · DISEÑO v16 DE TORU · PARTE 8 de 8

(Última parte: checklist. Cuando termines de leerla, responde «RECIBIDAS 8/8» y empieza el PASO 0 de la PARTE 1. Al final entrega este checklist marcado con evidencia `archivo:línea`.)

## 15. CHECKLIST FINAL DE VERIFICACIÓN (marca cada casilla; si no puedes, explica por qué)

### Global

- [ ] Sin login ni registro; la app abre en INICIO.
- [ ] Lienzo 390×844 pt con escala uniforme por ancho; todas las medidas en pt (px_ref ÷ 3).
- [ ] Fuentes cargadas: Orbitron 500/700/800, Rajdhani 400–700, Share Tech Mono 400; ninguna otra.
- [ ] Tokens de §3.1 en `theme/` con nombres; los 6 temas de §3.2 con todos los valores; el mecha jamás se recolorea.
- [ ] Todos los textos en español, literales, en mayúsculas donde se indica.
- [ ] Paneles con esquinas cortadas (nunca redondeadas, salvo toggles, slider, hoja inferior y los temas v8/v11) + sombra (+3,+3) 0,55 + relieve (−2,−2) 0,45 + scanP 0,06 + filo 0,10 + barra accentH.
- [ ] Glow en: último segmento encendido, indicador de página activo, botón «+», contorno de botones primarios, prioridad seleccionada.
- [ ] Hápticos y sonidos de §7 conectados (14 eventos) y respetan los ajustes de la pantalla 11.
- [ ] «Reducir efectos», «Alto contraste» (fondo #000000) y batería baja (15 fps) implementados según §9.3.
- [ ] Fondo animado: 5 s en bucle, rejilla, estrellas (deriva/titileo), astros con paralaje, marcos de rombo, polvo (56), barrido, flujo de código continuo (12 líneas × 9 pt), cinta y trama, 13 LEDs, destello diagonal solo en 01 y 05.
- [ ] Túnel de anillos con los parámetros de la tabla de §9.2 en 01, 04, 06, 07 (dos), 09b y temas v7/v8/v9/v11/v12 (no en 02, 03, 05, 08, 09, 10, 11 ni v10).
- [ ] «YJ-07 · OS 4.2 · MFD-N» con el N correcto en cada pantalla.
- [ ] Transición glitch 8 f/30 fps con whoosh (y corte directo con «reducir efectos»).
- [ ] Rutas: tabs inicio, misiones, alta, hangar, perfil; apiladas unidad, editor, arsenal, tema, ajustes (+ misión completada).

### Componentes

- [ ] BarraEstado · CabeceraPantalla · BotonVolver (forma y textos) · PanelVidrio · MFD (barra 16 pt, marca 2×7, esquinas, teclas) · Chip (relleno/contorno, 3 prioridades) · MedidorSegmentado (hueco 2, lerp, glow) · Dial · Botón primario/secundario/tecla · Toggle · Slider · BarraNavegación (+ botón «+» y línea activa) · MarcoFijado · Señalización (12 códigos) · Consola (34 cps, cursor 0,8 s) · Emblema + núcleo · Candado · Insignia · Escalas · HojaInferior.

### 01 Inicio

- [ ] Cabecera: emblema, «PILOTO // UNIDAD 07», «YJ-07 HALCÓN», 3 mini-diales (RCT 98 / SNS OK / LNK 4ms), fecha, «SISTEMAS EN LÍNEA», línea y barra.
- [ ] MFD hangar «HANGAR · UNIDAD EQUIPADA» con túnel, piso, unidad, 4 señalizaciones, lectura de ensamblaje, pie verde, chip EQUIPADA y «TOCA PARA VER LA UNIDAD ›» (abre `unidad`).
- [ ] «MISIONES ACTIVAS» + trama + «02 / 05» + 4 filtros (TODAS activo).
- [ ] Carrusel (3 tarjetas: 01 y 03 a escala 0,8/op 0,5; 02 activa 262×238) con todos sus textos, medidor 20 seg, botón ABRIR MISIÓN, Marco_fijado y 5 indicadores.
- [ ] Estado del piloto (12 · 5 DÍAS · 2.480) y nav con INICIO activo.

### 02 Misiones (+ 02b, 02c, 02d)

- [ ] Cabecera con «DESLIZA PARA CAMBIAR DE MISIÓN», contador y 5 puntos con posiciones de §10.2.
- [ ] Vecinas izquierda/derecha (op 0,88), flechas y ANTERIOR/SIGUIENTE.
- [ ] Tarjeta activa: imagen, ARMADURA, prioridad, título, descripción, PIEZAS = SUB-OBJ., 3 columnas, LISTA DE OBJETIVOS (9 filas, 3 estados), NOTAS DE CAMPO (consola), COMPLETAR, EDITAR, Marco_fijado.
- [ ] Datos correctos de las 5 misiones y de los estados 02b/02c/02d.

### 03 Nueva misión

- [ ] ✕, título, emblema, BORRADOR, YJ-07/M06, consola tipeando, MFD PARÁMETROS (01–04 con cursor y selector ALTA/MEDIA/BAJA con MEDIA seleccionada), MFD RUTA (3 sub-objetivos, ✕, «+ AÑADIR SUB-OBJETIVO»), RECOMPENSA +250 XP + medidor 14, DESPLEGAR MISIÓN, nav sin tab activo.

### 04 Misión completada

- [ ] Halo, imagen, 4 señalizaciones, sello 100 %, mensaje de 3 líneas, 3 MFD (+350 · 4D 06H / PLAN 7D · dial 9/9), nivel de piloto 08 con medidor 30, SYS.LOG de 3 líneas con cursor, VOLVER AL HANGAR y SIGUIENTE ›, nav MISIONES activa.

### 05 Hangar

- [ ] Cabecera con PODER ACTUAL 1.240 y 3 chips (POR NIVEL activo); Bahía 01 grande (EQUIPADA, 16 seg, XP HANGAR 2.830/3.000); 9 bahías 3×3 con candado, medidor de 10 seg y poder correcto; Bahía 02 con anillo de desbloqueo 94 % «FALTAN 170 XP»; nav HANGAR activo; destello diagonal.

### 06 Unidad completa

- [ ] Túnel + piso + imagen ×2; BotonVolver HANGAR; título, chip EQUIPADA, «21/21 PIEZAS FIJADAS · ENSAMBLE 4/4» (decisión v16.1); 11 señalizaciones de §10.6 con sus códigos; SECUENCIA DE ENSAMBLE (4 miniaturas, la 4.ª verde); 4 estadísticas; 4 teclas (EDITOR activa) con rutas.

### 07 Editor de piezas

- [ ] Visor con título, imagen, 2 túneles, pie; pieza seleccionada H-06 con caja de datos (MASA en rojo, BLINDAJE en verde); RANURAS 04 / 11 con **11 teclas** (la 04 en ámbar; la 11.ª es ALAS en y 534, decisión v16.1); VARIANTES / ANTES → DESPUÉS / botones desplazados +40 pt (VARIANTES en y 592; acciones en y 752..798); 3 tarjetas (EQUIPADA / VISTA PREVIA / NIV 9); APLICAR, COMPARAR, RESTABLECER.

### 08 Arsenal (+ 08b)

- [ ] Filtro de unidad (11 chips, TODAS en ámbar, chevrón) y de categoría (4 chips, TODO activo); 8 tarjetas con ATQ/MOV correctos, equipada con borde verde, bloqueadas con candado y «NIV N»; botón EQUIPAR EN RANURA; 08b con tarjeta de unidad CARMESÍ, 3 armas (W-71, W-72, E-73) y botón deshabilitado «SE DESBLOQUEA EN NIVEL 7» (chip-fondo, borde y texto `tenue`, candado, sin glow, no tappable; decisión v16.1).

### 09 Tema y 09b Vista previa

- [ ] 6 tarjetas con imagen de tema, nombre y descripción; VISOR seleccionada (check verde); nota CAMBIA / NO CAMBIA; botón «APLICAR TEMA · VISOR»; mantener pulsado abre 09b.
- [ ] 09b: layout ORO completo, nav con **INICIO** activo (sin «OBJETIVOS»; decisión v16.1), banner «VISTA PREVIA EN VIVO · TEMA ORO · VUELVE EN 3 s», hoja inferior con 6 muestras (ORO seleccionada), APLICAR ORO y CANCELAR.

### 10 Perfil

- [ ] Engranaje → ajustes; tarjeta de piloto (dial nivel 08 de 30 seg, nombre, RANGO · TENIENTE, XP 2.480/3.000 + medidor 20); calendario noviembre 2026 con 30 celdas, colores lerp, vacíos y hoy; PILOTO DEL MES; INSIGNIAS 1/10 (5×2); filas AJUSTES › y TEMA ›; nav PERFIL activo.

### 11 Ajustes

- [ ] Vista previa de texto en vivo; 5 filas de ACCESIBILIDAD y 4 de HÁPTICA Y SONIDO (3 sliders: 60 %, 45 %, 70 %; 6 toggles: Texto grande ON, Alto contraste OFF, el resto ON); GUARDAR AJUSTES.

### Temas

- [ ] Diseños de Inicio de v8, v9, v10, v11 y v12 según §11; nav **INICIO · MISIONES · HANGAR · PERFIL** (INICIO activo; sin «OBJETIVOS»; decisión v16.1).

### Cierre

- [ ] `docs/DIFERENCIAS_v16.md` creado; `tsc` y lint sin errores; decisiones de diseño v16.1 (§13) aplicadas; lista de valores que siguen «no definido en v16» (§14) entregada.
- [ ] Estados pulsado y deshabilitado (v16.1) aplicados a botones, chips, teclas y filas.
