# Mapa de sonidos UI (v16)

Todos son síntesis de `vsrc_v16/sfx16.py`. No hay audio con derechos.

| Archivo | Uso típico (ver también ESPEC_HAPTICA_SONIDO.md) |
|---|---|
| tap.m4a | Pulsar botón / tecla |
| locktick.m4a | Tick de fijar pieza |
| lock.m4a | Confirmación LOCK (pieza o ensamble final) |
| swish.m4a | Whoosh corto (gesto breve) |
| whoosh.m4a | Deslizar tarjeta / cambio |
| swipe.m4a | Desliz más largo |
| glitch.m4a | Error menor / interferencia (se silencia con «Reducir efectos») |
| servo.m4a | Ensamble (sierra 120→480 Hz) |
| fanfare.m4a | Misión completada |
| chime.m4a | Aviso suave / logro menor |
| blip.m4a | Feedback corto ascendente |
| ticks.m4a | Contador / pasos |
| compare.m4a | Tecla COMPARAR (doble tap) |
| error.m4a | Acción inválida / deshabilitado |
| boot.m4a | Arranque (hum 3,5 s; no es UI corta) |
| end.m4a | Cierre / acorde final |

Con «Reducir efectos» no se reproducen whoosh, glitch ni chasquidos. Siguen LOCK, fanfarria y errores.
Los `.wav` son la fuente PCM 44,1 kHz mono; usa los `.m4a` en Expo (`expo-av` / `expo-audio`).
