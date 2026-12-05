# PROMPT PARA CURSOR · DISEÑO v16 DE TORU · PARTE 3 de 8
(Fondos animados y sistema lateral. Mismas reglas de la PARTE 1.)

## 9. FONDOS ANIMADOS (capa «Fondo» + «Sistema_lateral»)
El fondo se **dibuja en vivo** (Skia o `react-native-svg` + `react-native-reanimated`; sin vídeo), en una capa **debajo** de toda la interfaz, y la UI va en otro contenedor estático. Un solo bucle de **5 s**, fase **φ = (t mod 5 s)/5**, todas las curvas periódicas en φ. 30 fps máx.; objetivo < 2 ms/fotograma; sin desenfoques en tiempo real (glows como sprites precalculados).
**Conversión de unidades:** la especificación original da los píxeles de un vídeo de 720 px de ancho; en pt del lienzo 390 se multiplican por **0,5417**. Todo abajo ya está en pt salvo nota. c1 y c2 = colores de acento del tema activo (§3.2, «Colores de acento para animaciones»). **El mecha nunca pasa por el color del tema.**

### 9.1 Capas, de abajo arriba
1. **Base estática:** `espacio` radial (cx .5 cy .4 r .85) + `hazeM` + `hazeC` + `vineta` + `shadeTop` (valores en §3.4).
2. **Rejilla** (c1): líneas de 0,65 pt cada **19,5 pt** (horizontales y verticales). Opacidad = 0,035 + 0,075·onda, onda = exp(−((y − (φ·1,3 − 0,15)·844)/81)²) (banda gaussiana σ≈81 pt que baja una vez por bucle, lineal; pico +7,5 %). Con «reducir efectos»: 0,03 + 0,015·sin(2πφ) (respira 1,5 %–4,5 %).
3. **Estrellas** (3 capas: 150 + 55 + 14–17 puntos; blancas y algunas #FFD9C2; radios 0,28–0,45 / 0,55–0,72 / ~1,0–1,1 pt con cruz de 8 pt en la capa 3; opacidad por estrella 0,2–0,8): usa **las coordenadas de los SVG** (`Estrellas_capa1..3` en cada `pantallas/*.svg`; no hay fórmula) → exporta esos arrays a `assets/fondo/estrellas_<pantalla>.json`. Deriva circular: x = 1,6·sin(2πφ), y = 1,1·cos(2πφ) pt; titileo por celdas de 14 pt: α × (0,6 + 0,4·sin(4πφ + fase_celda)).
4. **Planeta / Luna / Colonia_espacial** (paralaje): x = 3,25·sin(2πφ), y = 1,6·sin(2πφ + 1) pt (en dispositivo se puede ligar al giroscopio con tope ±4,3 pt). Posiciones por pantalla (cx, cy, r, en pt):
| Pantalla | Planeta | Luna | Colonia (transform · opacidad) |
|---|---|---|---|
| 01 y tema v7 | 404, 250, 150 | 58, 150, 10 | translate(340 664) rotate(−24) scale(0,5) · 0,4 |
| 02 | 430, 760, 140 | — | — |
| 03 | −120, 900, 270 | — | translate(338 470) rotate(−32) scale(0,55) · 0,4 |
| 04 | 205, 650, 300 | 340, 128, 11 | — |
| 05 | 404, 120, 90 | — | — |
| 06 | 404, 200, 120 | — | — |
| 07, 09, 11, v10, v12 | sin planeta | — | — |
| 08 | 404, 150, 100 | — | — |
| 10 | 404, 160, 110 | — | — |
| tema v8 | 60, 210, 120 | — | — |
| tema v9 | 420, 120, 110 | — | — |
| tema v11 | 40, 140, 90 | — | — |
Estilo del planeta/luna: §3.4 (`pg_Planeta`, `pt_Planeta`, aros, bandas; `lunaG`). Forma interna de la colonia espacial: no definido aquí (usa el grupo `Colonia_espacial` del SVG de 01).
5. **Marcos de rombo + matriz de puntos:** 4 rombos concéntricos centrados en (10, 830), semidiagonales 70 · 50 · 32 · 13,44; rellenos #070F22, #0A162E, #0E1E3C y `accentD`; trazo #1C3360 0,8. Matriz: 666 cuadrados blancos de 1,6×1,6 pt, retícula de paso 12 pt con desplazamiento 8,2 (x e y), opacidad del grupo 0,18 (0,2 en 05–10 y temas, **0,12 en 11**); la máscara de cuáles puntos van no está definida (sácala de `Matriz_puntos` en el SVG). Pulso de opacidad: α × (0,72 + 0,28·sin 2πφ).
6. **Polvo:** 56 partículas, círculos de radio 0,43–1,3 pt (difuminado 0,4), 70 % c1 / 30 % c2; cada una sube entre 43 y 119 pt por ciclo con vaivén horizontal de ±5,4 pt; opacidad = 0,55 × sin(π·vida); posición inicial aleatoria con semilla fija.
7. **Barrido de escaneo:** banda c1 con σ 38 pt y opacidad 0,07 + línea de 0,8 pt al 0,16; centro y = (φ·1,25 − 0,12)·844, lineal.
8. **Flujo_codigo** (columna hexadecimal en el borde izquierdo): recorte x 5, y 98, ancho 24, alto 638; texto **Share Tech Mono 5,8** letterSpacing 0,4, x = 7, primera línea baseline y = 105,8 (el SVG las coloca desde 105,8 con paso **9 pt**), colores #5A7BB0 (pantallas claras/v7), #2F4572 (04, 07, 08, 09, 10, 11), #6B9BAC (v8), #B0965A (v9), #7C9B70 (v10), #9369AE (v11), #ADA172 (v12 y 09b); líneas de 4 caracteres hex. **Desplazamiento continuo**: ciclo de 12 líneas, offset = 108·φ (12 líneas × 9 pt) en lineal, cada línea reentra por arriba; desvanecer 4 líneas (36 pt) arriba y abajo del recorte. Sin fundido cruzado ni texto doble. Contenido: 12 líneas hex fijas por pantalla (sácalas del SVG `Flujo_codigo`).
9. **Sistema lateral estático:** `Cinta_der` (trazos `trama` #4E6C9E, 0,8 pt, op 0,7: en x=388 una marca cada 8 pt desde y=134,4; larga de 7 pt cada 5.ª, corta de 3 pt las demás), `Trama_pie` (7 trazos oblicuos 1,5 pt, desde (330+4i, 821) a (+3,5, 816), colores lerp magenta→amarillo) y la etiqueta «YJ-07 · OS 4.2 · MFD-N» (M 6,5 `tenue` ls 1 en (34, 822); N según pantalla: 01=1, 02/02b/02c/02d=2, 03=3, 04=4, 05=5, 06=6, 07=7, 08/08b=8, 09=9, 10=10, 11=11, 09b=1).
10. **13 LEDs de estado** (cuadrados de 2,2 pt con halo de 0,9 pt, color c2; c1 en tema ORO): 9 a la derecha en x=382,4, y = 162,5 + 24,9·i (i = 0…8) y 4 a la izquierda en x=5,4, y = 704 + 16,3·i (i = 0…3). Cada LED tiene k = (1, 2, 3, 5)[i mod 4] (derecha) o (2, 3)[i mod 2] (izquierda) y una fase propia aleatoria fija; **encendido** cuando sin(2π(k·φ + fase)) > 0,35. Parpadeo a saltos (sin transición), opacidad 0,8.
11. **UI** estática encima. Solo en **01, 04, 06, 07, 09b y los temas con túnel** la UI se corta en capas alrededor del túnel (ver 9.2).
12. **Destello diagonal (solo 01 y 05):** banda diagonal (≈60° respecto a la horizontal), d = 0,55·x + y − (φ·1,6 − 0,3)·(844 + 0,55·390) en pt, perfil gaussiano σ 32 pt, opacidad 0,09, color c1, **limitada por la máscara de los paneles** (hangar y tarjetas), lineal una vez por bucle.

### 9.2 Túnel de anillos `Tunel_anillos` (anillo rojo en los SVG; el tema lo recolorea)
**Geometría.** 10 anillos (índice i = 9…−1) con 36 dientes (72 vértices alternando radio 1,0 / 0,9 en el borde exterior y 0,80 / 0,735 en el interior, el interior girado medio diente). Posición s = i + φ; radio R = R0·q^s con **q = 1,25**. Rotación 0,11·s rad. Corona = área entre borde exterior e interior. Relleno = degradado radial `tunelG` del tema (radio del degradado = radio del túnel, centrado en el centro del túnel) × opacidad del grupo; trazo exterior 0,5·op·(0,55 + 0,45·pulso) y trazo interior 0,95·op·(0,9 + 0,1·pulso), grosor 1 pt en pantalla; color del trazo = color del tema (#FF3347 en VISOR).
**Aparición/salida:** α = smoothstep((s+1)/1,3) × (1 − smoothstep((s − 8,3)/1,7)).
**Luces en persecución:** 3 segmentos por anillo sobre el borde interior; ángulo = 2π(φ + h/3) + 2π·0,37·s (h = 0,1,2), ancho ±0,28 rad con caída lineal, grosor 2,5 pt; color = 45 % trazo + 55 % blanco; opacidad = min(1, 3,2·op) × 0,8 × α.
**Pulso de energía:** centro p = −2,5 + 14·φ (en unidades de anillo), gaussiana exp(−((s − p)/0,75)²), sube el trazo exterior al 100 %.
**Recorte (clip) y orden:** el túnel se recorta a la caja indicada; tipo **U** = se dibuja *sobre el panel y bajo el mecha y los textos* (la UI se parte en capas ui0/ui1…); tipo **F** = sobre el fondo y bajo toda la UI.
| Pantalla | Centro (x, y) | R0 | Opac. grupo | Recorte x0,y0 → x1,y1 | Tipo |
|---|---|---|---|---|---|
| 01 y tema v7 | 205, 263,5 | 30,9 | 0,3 | 34,7·151,7 → 375,4·395,4 | U |
| 04 | 205, 222 | 20,2 | 1 | 54,2·72 → 355,9·372,1 | F |
| 06 | 205, 400 | 34,9 | 0,22 | 0·139,8 → 390·660,3 | U |
| 07 (túnel 1) | 205, 260 | 26,9 | 0,18 | 4,9·59,6 → 390·460,4 | U |
| 07 (túnel 2, visor) | 205, 270 | 26,9 | 0,16 | 34,7·113,8 → 375,4·425,2 | U |
| 09b y tema v12 | 205, 300 | 28,2 | 1 | 0·90,5 → 390·509,7 | F |
| tema v8 | 205, 300 | 34,9 | 1 | 0·40,6 → 390·559,5 | F |
| tema v9 | 290, 380 | 34,9 | 1 | 29,2·120,8 → 390·639,2 | F |
| tema v11 | 260, 220 | 29,6 | 1 | 39,5·0,5 → 390·439,8 | F |
Sin túnel: 02, 03, 05, 08, 09, 10, 11 y el tema v10 (OLIVA). Color del trazo por tema: v7 #FF3347 · v8 #3375FF · v9 #FF5133 · v10 — · v11 #FF33AB · v12 #FAD347.
**Reducir efectos:** anillos quietos en φ = 0, sin persecución ni pulso.

### 9.3 Modos
- **Reducir efectos / `isReduceMotionEnabled`:** se desactivan partículas, barrido, destello, paralaje, deriva y titileo de estrellas, desplazamiento del código, LEDs y en el túnel el avance, persecución y pulso. Queda solo la rejilla respirando 1,5–4,5 % (5 s). Estrellas y astros fijos en φ = 0; marcos de rombo a opacidad plena.
- **Alto contraste:** se oculta toda la capa de fondo animada → fondo plano **#000000**.
- **Batería baja:** reduce a 15 fps o congela en φ = 0.
- Ningún efecto supera el 16 % de opacidad detrás de un texto.
