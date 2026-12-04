# src/feedback

Háptica y sonido. `tocar('lock')` es la única llamada que hacen los botones.

La tabla de eventos está en `docs/especificaciones/HAPTICA_Y_SONIDO.md`. Este archivo la cumple en corto: en web sintetiza tonos, en el teléfono vibra con `expo-haptics`.

El modo silencio del sistema no se puede leer desde la web. En un build nativo, un reproductor del sistema sí lo respetaría; el sintetizador de esta práctica no. La vibración, en cambio, tiene su propio interruptor en Ajustes y no depende del sonido.

«Reducir efectos» apaga whoosh, el bip de toque y el barrido de ensamble. No apaga el LOCK, la fanfarria, el despliegue ni el error.
