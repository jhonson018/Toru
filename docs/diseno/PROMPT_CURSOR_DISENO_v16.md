# PROMPT PARA CURSOR · DISEÑO v16 DE TORU · ÍNDICE (léeme primero)

Hola. Este es el prompt para que Cursor deje la app **Toru** idéntica al diseño **v16**, con las correcciones marcadas como **decisiones de diseño v16.1**. Es muy largo (≈ 103 mil caracteres), así que está **dividido en 8 partes** de menos de 25.000 caracteres cada una (ningún chat de Cursor las aguanta enteras en un solo mensaje).

## Cómo usarlo (paso a paso)

1. Abre el repo **Toru** en Cursor y entra al chat del Agente (modo Agent). Adjunta, como apoyo, las imágenes de `docs/` (01 inicio, 02 misiones, 03 nueva misión, 04 misión completada, 05 hangar, 07 editor, 10 perfil, 11 ajustes). Son **solo apoyo visual**: si una imagen y un número se contradicen, gana el número del prompt. Las decisiones v16.1 también mandan sobre el SVG y sobre esas imágenes.
2. Pega este primer mensaje: «Voy a pasarte un prompt en 8 partes. No escribas código ni cambies archivos hasta que recibas la PARTE 8. Después de cada parte responde solo "OK n/8".»
3. Pega **una parte por mensaje, en orden**: PARTE 1, PARTE 2, PARTE 3, PARTE 4, PARTE 5, PARTE 6, PARTE 7, PARTE 8.
4. Al recibir la última, Cursor responderá «RECIBIDAS 8/8» y empezará solo: (0) inventario del código, (1) tabla de diferencias en `docs/DIFERENCIAS_v16.md`, (2) corrección, (3) verificación con el checklist.
5. Cuando termine, pídele el checklist marcado, la confirmación de que aplicó las decisiones v16.1 y la lista de valores que siguen «no definido en v16».

## Partes

| Parte | Archivo                                    | Contenido                                                                                                                              | Caracteres |
| ----- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1     | `PROMPT_CURSOR_DISENO_v16_PARTE_1_de_8.md` | Reglas, flujo de trabajo, tokens (colores, 6 temas, tipografías, degradados, brillos, formas, espaciado) y nota sobre decisiones v16.1 | 17.177     |
| 2     | `PROMPT_CURSOR_DISENO_v16_PARTE_2_de_8.md` | Navegación, 22 componentes reutilizables (estados pulsado y deshabilitado v16.1), háptica y sonido, accesibilidad y «reducir efectos»  | 17.318     |
| 3     | `PROMPT_CURSOR_DISENO_v16_PARTE_3_de_8.md` | Fondos animados (capas, túnel de anillos por pantalla, modos)                                                                          | 8.579      |
| 4     | `PROMPT_CURSOR_DISENO_v16_PARTE_4_de_8.md` | Pantallas 01 Inicio, 02 Misiones (+02b/c/d), 03 Nueva misión, 04 Misión completada, 05 Hangar                                          | 20.101     |
| 5     | `PROMPT_CURSOR_DISENO_v16_PARTE_5_de_8.md` | Pantallas 06 Unidad completa, 07 Editor de piezas (11 ranuras), 08 Arsenal (+08b deshabilitado)                                        | 10.805     |
| 6     | `PROMPT_CURSOR_DISENO_v16_PARTE_6_de_8.md` | Pantallas 09 Tema, 09b Vista previa (nav con INICIO), 10 Perfil, 11 Ajustes                                                            | 10.795     |
| 7     | `PROMPT_CURSOR_DISENO_v16_PARTE_7_de_8.md` | Diseños de Inicio por tema (v8–v12), animaciones (ensamble de 21 piezas), decisiones v16.1 y valores «no definido»                     | 11.793     |
| 8     | `PROMPT_CURSOR_DISENO_v16_PARTE_8_de_8.md` | Checklist final de verificación por pantalla (incluye v16.1)                                                                           | 7.003      |

## Qué cubre

Todas las pantallas v16 (01, 02, 02b, 02c, 02d, 03, 04, 05, 06, 07, 08, 08b, 09, 09b, 10, 11), los 5 diseños de Inicio de tema, las 5 rutas apiladas y las 5 pestañas. Medidas en pt (1170×2532 px de referencia ÷ 3, lienzo de 390×844). Las decisiones de diseño v16.1 (recuento de 21 piezas, 11.ª ranura ALAS, tab INICIO en todas las navs, botón deshabilitado de 08b, y estados pulsado/deshabilitado genéricos) mandan sobre el SVG original. Donde el diseño no define un valor, el prompt dice «no definido en v16» y Cursor debe dejarlo como está y avisarte en vez de inventar.
