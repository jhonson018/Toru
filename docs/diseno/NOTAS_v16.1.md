# Referencias de pantalla y decisiones v16.1

Las fotos de `screens_ref/` salen de los SVG/PNG v16 (JPEG del paquete ligero, 1170×2532 px).
Tres de ellas **aún muestran el estado v16 original**. En la app aplica las decisiones v16.1 del prompt de diseño; no copies esos detalles al pie de la letra.

| Archivo                                                      | Qué se actualizó o qué debes ignorar                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `06_unidad_completa.jpg`                                     | **Parcheado.** El rótulo de estado dice `21/21 PIEZAS FIJADAS · ENSAMBLE 4/4` (antes 11/11). Ver recorte `06_unidad_completa_v16.1_detalle.jpg`.                                                                                                                                                |
| `07_editor_piezas.jpg`                                       | **No parcheado.** El SVG original trae 10 teclas. v16.1 añade la 11.ª tecla **ALAS** en (34…99,2 × 534…568) pt, 65,2×34, c=6, path `M40 534 H99,2 V562 L93,2 568 H34 V540 Z`, y desplaza VARIANTES / ANTES / botones **+40 pt** en Y. Usa `icons/ranura_alas.svg` y `mecha/armas/09_alas.webp`. |
| `08b_arsenal_filtro_carmesi.jpg`                             | **No parcheado.** El botón «SE DESBLOQUEA EN NIVEL 7» en el JPEG parece habilitado (relleno accentH + glow). v16.1: chip-fondo 0,85, borde y texto `tenue`, icono `icons/candado.svg`, sin accentH ni glow, opacity 0,70, sin háptica, no se puede pulsar.                                      |
| `09b_tema_vista_previa.jpg` y `temas/inicio_tema_v7…v12.jpg` | **No parcheado.** Algunas refs aún dicen OBJETIVOS o un orden distinto. v16.1: todas las barras son **INICIO · MISIONES · HANGAR · PERFIL**. En inicio de tema y en 09b, **INICIO** queda activo. Iconos C11 en `icons/nav_*.svg`.                                                              |

El resto de JPEGs coincide con v16 y no choca con v16.1.
No se incluyen fotos de gunpla ni IP de Gundam.
