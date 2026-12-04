# MISIÓN · v16 · Especificación de háptica y sonido

Todo el sonido es sintetizado por código (numpy). No se usa audio con derechos.
Cada evento se puede desactivar en **11 · Ajustes**:

- «Vibración al tocar» e «Intensidad» para la háptica.
- «Sonidos de interfaz» y «Volumen» para el audio.
- «Reducir efectos» quita los barridos y los glitch, pero mantiene los sonidos de confirmación.

## Eventos

| Evento                         | Dónde   | Háptica (iOS / Android)                                 | Sonido (síntesis)                                               | Duración |
| ------------------------------ | ------- | ------------------------------------------------------- | --------------------------------------------------------------- | -------- |
| Toque en botón o chip          | todas   | `impactOccurred(.light)` / `EFFECT_TICK` · 10 ms        | bip seno 1,2 kHz con envolvente rápida                          | 40 ms    |
| Deslizar tarjeta (carrusel)    | 02      | `selectionChanged` / `EFFECT_TICK`                      | ruido filtrado en barrido 300 → 2.000 Hz («whoosh»)             | 160 ms   |
| Cambio de pantalla             | todas   | ninguna                                                 | whoosh suave + chasquido digital corto                          | 180 ms   |
| Crear misión (DESPLEGAR)       | 03      | `notificationOccurred(.success)` / `EFFECT_HEAVY_CLICK` | dos bips ascendentes (880 → 1.320 Hz)                           | 220 ms   |
| Misión completada (+XP)        | 04      | patrón 3 pulsos (30-60-30 ms)                           | arpegio mayor C-E-G-C + fanfarria de 3 notas + tic del contador | 1,6 s    |
| Fijar pieza (LOCK)             | 06 / 07 | `impactOccurred(.heavy)` / 30 ms                        | golpe grave 60 Hz + clic metálico + ping 2,4 kHz                | 350 ms   |
| Ensamble (armazón → blindaje)  | 06      | 4 pulsos suaves, uno por etapa                          | servo ascendente (sierra filtrada 120 → 480 Hz) + LOCK final    | 1,4 s    |
| COMPARAR antes/después         | 07      | `selectionChanged`                                      | bip doble neutro                                                | 120 ms   |
| Valor sube / baja              | 07      | ninguna                                                 | sube: tono +3 semitonos; baja: tono −3 semitonos                | 90 ms    |
| Desbloqueo cerca (≥ 90 %)      | 05      | pulso lento cada 2 s mientras está visible (opcional)   | ninguno (solo visual)                                           | —        |
| Unidad desbloqueada            | 05      | patrón «success»                                        | LOCK invertido (clic + acorde abierto)                          | 900 ms   |
| Probar tema (mantener pulsado) | 09      | `selectionChanged` al entrar en la vista previa         | campanita (seno 1.568 Hz + armónico)                            | 300 ms   |
| Racha diaria +1                | 10      | `notificationOccurred(.success)`                        | dos notas ascendentes brillantes                                | 400 ms   |
| Error / bloqueado              | todas   | `notificationOccurred(.error)`                          | zumbido grave doble (110 Hz)                                    | 250 ms   |

## Reglas

- Volumen máximo de la interfaz: −14 LUFS. Ningún sonido supera 1,6 s.
- Con el modo silencio del sistema no suena nada; la háptica sigue si está activa.
- Con «Reducir efectos» no se reproducen whoosh, glitch ni chasquidos. Siguen activos el LOCK, la fanfarria y los errores.
- Con «Etiquetas para lector de pantalla» activas, cada sonido tiene un equivalente hablado («Pieza fijada», «Misión completada, más 350 XP»).
