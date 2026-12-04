# src/components

Piezas de interfaz que sirven en más de una pantalla: texto, botón, panel, campos, barras, fondo.

No leen misiones ni unidades. Si una pieza necesita un dato, le llega por props. El tema lo leen con `useTema()`.

`TunelAnillos` no dibuja nada. Es el hueco para Rive o Skia. `FondoCabina` es la versión corta del fondo (rejilla y barrido con Reanimated) y respeta «reducir efectos» y el alto contraste.
