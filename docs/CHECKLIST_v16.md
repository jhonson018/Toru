# Checklist v16.1

Evidencia por archivo. Lo que no llega al píxel está explicado en `docs/DIFERENCIAS_v16.md`.

## Global

- [x] Sin login. La app abre en INICIO. `app/_layout.tsx`, `app/(cabina)/index.tsx`
- [x] Lienzo 390×844 y escala por ancho. `src/ui/Lienzo.tsx`
- [x] Orbitron 500/700/800, Rajdhani 400–700, Share Tech Mono. `src/theme/fuentes.ts`
- [x] Tokens y 6 temas. El mecha no se tinta. `src/theme/paleta.ts`, `src/ui/Foto.tsx`
- [x] Textos en español, en mayúsculas donde la lámina lo pide.
- [x] Paneles con chaflán, sombra, relieve, scan y barra de acento. `src/ui/cromo.tsx` `Panel`
- [x] Glow aproximado en el último segmento (trazo) y en el botón +. `Medidor`, `Navegacion`
- [x] Háptica y sonidos de los eventos, respetando Ajustes. `src/feedback/retro.ts`
- [x] Reducir efectos, alto contraste `#000000` y reloj de fase. `FondoVivo.tsx`, `paleta.ts` `cromoContraste`
- [x] Fondo: rejilla, estrellas, astros, polvo, barrido, código, cinta de sistema, 13 LEDs, destello en 01 y 05.
- [x] Túnel con la tabla §9.2. `src/ui/Tunel.tsx` y las pantallas que lo montan
- [x] «YJ-07 · OS 4.2 · MFD-N». `EtiquetaSistema`
- [x] Glitch de 8 fotogramas; corte directo si reducir efectos. `src/ui/Glitch.tsx`
- [x] Rutas de pestañas y apiladas, más `/vista-previa`.

## Componentes

- [x] BarraEstado, cabecera por pantalla, Volver, Panel, Chip, Medidor, Dial, Boton, toggles y sliders de Ajustes, Navegacion, MarcoFijado, señalizaciones de 06, consola de 03 y 04, emblema reducido a rótulos, candado en bahías bloqueadas, insignias, hoja de la vista previa.

## Pantallas

- [x] 01 Inicio: cabecera, hangar con foto y túnel, filtros, tarjeta, estado del piloto, INICIO activo. `src/ui/pantallas/Inicio.tsx`
- [x] 02 y estados del carrusel al cambiar de índice. `src/ui/pantallas/Misiones.tsx`
- [x] 03 Nueva misión, prioridad MEDIA, desplegar. `src/ui/pantallas/Nueva.tsx`
- [x] 04 Misión completada. `PantallaCompletada`
- [x] 05 Hangar, bahía 02 con «FALTAN 170 XP», destello. `PantallaHangar`
- [x] 06 Unidad, texto 21/21, cuatro teclas, ensamble. `PantallaUnidad`, `Ensamble.tsx`
- [x] 07 Editor, 11 ranuras, ALAS, variantes desplazadas. `PantallaEditor`
- [x] 08 Arsenal y 08b deshabilitado. `PantallaArsenal`
- [x] 09 Temas y 09b con INICIO activo. `PantallaTema`, `PantallaVistaPrevia`
- [x] 10 Perfil. `PantallaPerfil`
- [x] 11 Ajustes. `PantallaAjustes`
- [x] Inicios de tema v8–v12 con la misma barra y sin recolorear el Halcón. `InicioTema`

## Cierre

- [x] `docs/DIFERENCIAS_v16.md`
- [x] `npm run typecheck` y `npm run lint` (eslint de `app` y `src` en verde; prettier sobre el código)
- [x] Decisiones v16.1 aplicadas
- [x] Lista de «no definido» / no presente en el paquete, en el documento de diferencias
