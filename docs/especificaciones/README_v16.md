# MISIÓN · v16 · Línea YJ

Esta versión aplica las 10 mejoras aprobadas. Todo está hecho por código: modelado 3D, render Blender Cycles, pantallas SVG con texto vivo y sonido sintetizado con numpy. No hay imágenes de IA, no se usa Figma y no hay pantallas de inicio de sesión. Los diseños son originales y las referencias se usaron solo para el estilo. El tema cambia la interfaz, nunca los colores de la unidad.

## Qué cambió

1. **Detalle de kit.**
   - Placas con esquinas redondeadas y bisel.
   - Hombreras en 3 capas con rejilla y remaches.
   - Mangueras y pernos en codos y rodillas.
   - Calcas con texto: código YJ, PELIGRO, NO PISAR, ALTA TENSIÓN, código de barras y número de unidad.
   - Faldones de CÉFIRO en capas.
   - Caparazón hexagonal en ENJAMBRE.
2. **Armas con silueta propia por unidad:**
   - CORAL: bullpup
   - BALUARTE: carabina escudada
   - UMBRA: rifle de precisión
   - CARMESÍ: doble cañón con tambor
   - SOLARIS: rifle de lente solar
   - ENJAMBRE: cañón de haz

   Pantalla 08: arsenal filtrable por unidad. 08b muestra el filtro CARMESÍ.

3. **Armazón interno por unidad.** PESADO, con pistones dobles, en CARMESÍ y BALUARTE. LIGERO, con rieles finos, en VENCEJO y CÉFIRO. Se ve en `unidades/*_esquema.png`. La pantalla 06 incluye la secuencia de ensamble en 4 pasos.
4. **Carrusel real de misiones.** 02 (2/05), 02b (3/05), 02c (4/05) y 02d (1/05). La armadura de la unidad refleja el % de la misión.
5. **Hangar (05).** Barra de XP hacia el NIVEL 2 y estado «desbloqueo 94 %» en VENCEJO, con anillo de progreso.
6. **Editor (07).** Antes → después: verde si mejora, rojo si empeora. Botón COMPARAR.
7. **Vista previa del tema en vivo (09b).** Hoja inferior con los 6 temas y APLICAR/CANCELAR.
8. **Háptica y sonido.** Ver `ESPEC_HAPTICA_SONIDO.md`. El video demo lleva sonido sintetizado.
9. **Perfil (10).** Calendario de racha de noviembre 2026, piloto del mes e insignias por unidad (1/10).
10. **Ajustes de accesibilidad (11, pantalla nueva).** Texto grande, tamaño del texto, alto contraste, reducir efectos, lector de pantalla, vibración y sonido.

## Carpetas

- `unidades/`: héroe, espalda y esquema (armazón + despiece) de las 10 unidades.
- `armas/`: 24 piezas. `arsenal_armas.jpg` es la hoja con todas.
- `pantallas/`: 01–11 más los estados 02b, 02c, 02d, 08b y 09b, en PNG 1170×2532 y SVG con texto editable.
- `temas/`: inicio con los temas v7–v12, en PNG y en `svg/`.
- `elenco.jpg`, `vista_previa.jpg`.
- `demo/`: video MP4 con sonido, GIF y fotogramas.
- `fuente/` (dentro de los zip): scripts para regenerarlo todo.
