# Toru · definición del proyecto

Documento de trabajo de Toru, actualizado con las decisiones del 4 de diciembre de 2026 (America/Indianapolis): cuenta en la nube sin pantalla de login, un solo piloto, Supabase desde el inicio, notificaciones en la v1, reglas de XP propuestas y un plan de 9 fases. El español es el idioma por defecto; la app se construye con varios idiomas.

Fuentes: spec de diseño v16.1 (`PROMPT_CURSOR_DISENO_v16`, partes 1 a 8); README_v16, ESPEC_HAPTICA_SONIDO, PROGRESO y LEEME_TORU_ASSETS; repo `jhonson018/Toru` (PR #3, rama `work/fase-1-base-6bfd`, y `main`).

## Lo esencial

Toru es para un solo piloto, con datos en la nube desde el primer día y sin pantalla de login: la cuenta anónima se crea en silencio y en Ajustes puedes vincular un correo. Quedan dos bloqueos reales: revisar el PR #3 antes del merge, y decidir de dónde sale el modelo 3D original del mecha (hoy solo hay imágenes 2D).

Las reglas de XP, piezas y niveles de más abajo son una propuesta ajustable, apoyada en las cifras de la maqueta v16 donde existen. Las cifras de la maqueta no forman una simulación coherente (12 misiones completadas, nivel de piloto 08 y 2.480 XP no cuadran con una sola fórmula); por eso se propone un sistema interno consistente, para afinarlo después.

## 1 · Visión

|                   |                                                                                                                                                                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Qué es            | App de productividad con estética de cabina de mecha de 1993: tus misiones y sub-objetivos hacen avanzar a tu mecha. Línea YJ de 10 unidades originales, sin propiedad intelectual de Gundam.                                                                                     |
| Para quién        | Un solo piloto: tú. No hay equipos, asignaciones ni «piloto del mes» entre varias personas.                                                                                                                                                                                       |
| Plataformas       | Se publica primero Android y una demo web. iOS se decide más adelante, junto con las cuentas de las tiendas.                                                                                                                                                                      |
| Cuenta, sin login | Los datos viven en Supabase. Al abrir la app por primera vez se crea una sesión anónima en silencio. Nunca hay pantalla de login, registro ni recuperación. En Ajustes, «Vincular correo» (enlace mágico) sube la cuenta para no perder los datos y sincronizar otro dispositivo. |
| Idioma            | Español por defecto. Los textos del diseño v16 se quedan en español. La app nace con i18n: inglés como segunda lengua, y los demás idiomas por definir. El selector está en Ajustes y sigue el idioma del dispositivo si hay traducción.                                          |
| Estilo            | Cabina 1993: paneles con chaflán, fondo espacial animado, consola que teclea, sonidos sintetizados y háptica. El tema cambia la interfaz, nunca los colores del mecha.                                                                                                            |
| Pestañas          | INICIO · MISIONES · HANGAR · PERFIL, más el botón central «+» para crear misión.                                                                                                                                                                                                  |

El bucle:

```mermaid
flowchart LR
  crear["Crear misión\n03 · con sub-objetivos"] --> avanzar["Marcar sub-objetivos\n02 · sube energía y armadura"]
  avanzar --> completar["Completar misión\n04 · XP y piezas"]
  completar --> piloto["NIVEL DE PILOTO\n10 · XP, rango, racha"]
  completar --> hangar["NIVEL DE HANGAR\n05 · desbloquea unidades"]
  hangar --> mecha["Mecha más completo\n06 · 21 piezas y poder"]
  piloto -.-> mecha
  mecha -.->|"motiva la siguiente"| crear
```

## Punto de partida: app vieja, PR #3 y spec

| Capacidad      | main (app vieja)                                             | PR #3 (fase 1)                          | Rumbo acordado                                                                        |
| -------------- | ------------------------------------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------- |
| Acceso         | Login, registro, recuperar contraseña y huella               | Sin login; abre en INICIO               | Sesión anónima silenciosa + «Vincular correo» en Ajustes; nunca una pantalla de login |
| Datos          | Supabase con TanStack Query, realtime y RLS por equipo       | Sin capa de datos ni persistencia       | Supabase desde la fase 2, con RLS por `auth.uid()` y caché local para usar sin red    |
| Misiones       | Crear, editar, completar; equipos y persona asignada         | Ninguna pantalla todavía                | Un solo piloto; sin equipos ni asignación                                             |
| XP y niveles   | Provisional: 100 + 50 por sub-objetivo; un nivel cada 500 XP | No                                      | Dos escalas: NIVEL DE PILOTO y NIVEL DE HANGAR; reglas propuestas más abajo           |
| Pestañas       | Misiones · Objetivos · Hangar · Perfil                       | INICIO · MISIONES · HANGAR · PERFIL     | Igual que el PR #3, más «+»                                                           |
| Mecha          | Bloques 3D de prueba                                         | WebP reales en `assets/`, sin pantallas | v1 del hangar en 2D; 3D real en su fase, con un modelo que aún no existe              |
| Temas y fondo  | Un tema                                                      | 6 temas y fondo vivo en Skia            | Se mantiene lo del PR #3                                                              |
| Idioma         | Textos en español, dentro de cada pantalla                   | Igual                                   | i18n desde la fase 2; español por defecto e inglés como segunda lengua                |
| Notificaciones | Solo una idea en el README                                   | No                                      | Fecha límite y racha en la v1, con un build de EAS                                    |
| Pruebas y CI   | Solo typecheck y lint; sin `.github`                         | Igual                                   | Entran en la fase 8, y las reglas de XP se prueban desde la fase 2                    |

El PR #3 está abierto y sin conflictos, pero espera revisión antes del merge. El PR #2 se queda abierto hasta entonces. `main` sigue siendo la app vieja.

## 2 · Alcance funcional

Pantallas en el orden de la spec, más la bienvenida acordada.

### Inicio y misiones

| Pantalla                                        | Qué hace                                                         | Datos que muestra                                                                                                                                                    | Acciones                                                                                                                           | Estados y huecos                                                                                                                                                                                                |
| ----------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01 · INICIO (pestaña, MFD-1)                    | Resumen de tu cabina: tu unidad equipada y tus misiones activas. | Piloto y unidad; tres diales RCT, SNS y LNK; fecha localizada; ensamblaje y poder; «MISIONES ACTIVAS»; COMPLETADAS, RACHA y XP PILOTO.                               | Tocar el hangar abre la unidad; filtros TODAS · ALTA · HOY · ESTA SEMANA; deslizar el carrusel; ABRIR MISIÓN ›; botón central «+». | Tarjeta activa y vecinas. Por definir: valores reales de RCT, SNS y LNK (la maqueta muestra 98, OK y 4ms); las misiones 04 y 05 del carrusel no están dibujadas; cómo se ve sin misiones (tras la bienvenida).  |
| 02 · MISIONES (pestaña, MFD-2) + 02b, 02c, 02d  | Detalle de la misión activa dentro de un carrusel.               | Unidad equipada con ARMADURA % (igual al % de energía); prioridad; título y descripción; fecha límite, restante y sub-objetivos; lista de objetivos; notas de campo. | Deslizar o usar ANTERIOR / SIGUIENTE; marcar o desmarcar un objetivo; COMPLETAR → 04; EDITAR.                                      | Prioridad ALTA magenta, MEDIA naranja, BAJA cian. Por definir: destino de EDITAR (propuesta: reutilizar el formulario de 03), animación al marcar un objetivo, origen de las notas, duración del deslizamiento. |
| 03 · NUEVA MISIÓN (botón «+», MFD-3)            | Formulario para crear una misión.                                | Nombre; objetivo; prioridad; fecha y hora límite; ruta de sub-objetivos; recompensa estimada de XP y piezas; carga de energía.                                       | Escribir; elegir prioridad; añadir o borrar sub-objetivos; DESPLEGAR MISIÓN crea y vuelve a 02; ✕ cierra.                          | La recompensa estimada sigue las reglas propuestas (ajustables). Por definir: máximo de sub-objetivos y si el borrador se guarda.                                                                               |
| 04 · MISIÓN COMPLETADA (MISIONES activo, MFD-4) | Informe de cierre con la recompensa.                             | ARMADURA 100 %; XP ganada; piezas ganadas; tiempo frente al plan; sub-objetivos; nivel de piloto y barra de XP; consola SYS.LOG.                                     | VOLVER AL HANGAR; SIGUIENTE › (propuesta: la siguiente misión activa).                                                             | Animaciones: el contador de XP sube, los medidores se llenan, los sellos se fijan con LOCK. Por definir: qué pasa en pantalla si subes de nivel. La spec prohíbe añadir confeti.                                |

### Hangar y unidad

| Pantalla                              | Qué hace                                                              | Datos que muestra                                                                                                                                | Acciones                                                                                                                     | Estados y huecos                                                                                                                                                                                    |
| ------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 05 · HANGAR (pestaña, MFD-5)          | Galería de la línea YJ: 10 unidades, una equipada.                    | PODER ACTUAL; bahía 01 equipada; barra XP HANGAR hacia el siguiente nivel; bahías 02–10 con estado de desbloqueo y piezas.                       | Filtros POR NIVEL · POR PODER · DESBLOQUEADAS; tocar una bahía desbloqueada abre la unidad; tocar una bloqueada suena error. | Estados: equipada, en ensamble, desbloqueada, siguiente (contorno ámbar desde el 90 %), bloqueada. CARMESÍ se desbloquea en NIVEL DE HANGAR 7.                                                      |
| 06 · UNIDAD COMPLETA (ruta `unidad`)  | Ficha de la unidad con el mecha y su ensamble.                        | «21/21 PIEZAS FIJADAS · ENSAMBLE 4/4»; 11 señalizaciones; secuencia ARMAZÓN → PIERNAS → TORSO → COMPLETO; PODER, BLINDAJE, MOVILIDAD, SINCRONÍA. | EDITOR → 07; ARSENAL → 08; GIRAR; TEMA → 09; tocar una pieza la fija (LOCK).                                                 | En v1 de esta pantalla el mecha es 2D (WebP). GIRAR y el zoom libres llegan en la fase 7, con un modelo 3D que aún no existe.                                                                       |
| 07 · EDITOR DE PIEZAS (ruta `editor`) | Cambia la variante de cada una de las 11 ranuras y compara el efecto. | Visor; pieza seleccionada; 11 ranuras (la 11.ª es ALAS); variantes (equipada, vista previa, bloqueada por NIVEL DE HANGAR); ANTES → DESPUÉS.     | Elegir ranura y variante; APLICAR (LOCK), COMPARAR, RESTABLECER. Arrastrar y pellizcar quedan como meta del visor 3D.        | Verde si mejora y rojo si empeora. En 2D, el visor usa las imágenes fijas; los gestos completos esperan a la fase 7.                                                                                |
| 08 · ARSENAL (ruta `arsenal`) + 08b   | Catálogo de armas y defensas, filtrable por unidad.                   | Tarjetas con código, unidad, nombre, ATQ y MOV, EQUIPADA o el nivel de hangar requerido.                                                         | Filtro por unidad y por categoría; EQUIPAR EN RANURA.                                                                        | El botón «SE DESBLOQUEA EN NIVEL 7» está deshabilitado: sin sonido ni háptica. Ese «NIVEL 7» es el NIVEL DE HANGAR. Por definir: lista completa (el diseño dibuja 8 armas y hay 24 piezas de arma). |

### Perfil y ajustes

| Pantalla                                   | Qué hace                                                                | Datos que muestra                                                                                                                                | Acciones                                                                                                   | Estados y huecos                                                                                                                                                          |
| ------------------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 09 · TEMA DE PANTALLAS (ruta `tema`) + 09b | Elegir el tema de la interfaz entre 6. No cambia al mecha.              | 6 tarjetas; nota CAMBIA / NO CAMBIA; botón «APLICAR TEMA · NOMBRE».                                                                              | Tocar selecciona; mantener pulsado abre 09b; APLICAR o CANCELAR.                                           | 09b muestra Inicio con el tema ORO, un banner «VUELVE EN 3 s» y una hoja con 6 muestras. Los temas no se bloquean por nivel (la spec no lo hace).                         |
| 10 · PERFIL (pestaña, MFD-10)              | Tu progreso como piloto único.                                          | NIVEL DE PILOTO, rango, XP; calendario de racha; récord del mes (el «piloto del mes» de la maqueta, adaptado a un solo usuario); insignias 1/10. | Engranaje o fila de accesibilidad → 11; fila de tema → 09.                                                 | El nombre y el indicativo salen de la bienvenida y se pueden editar en Ajustes.                                                                                           |
| 11 · AJUSTES (ruta `ajustes`)              | Accesibilidad, háptica, sonido, idioma y cuenta.                        | Vista previa de texto; los 9 ajustes de la spec; selector de idioma; «Vincular correo»; interruptores de notificaciones (fecha límite y racha).  | Toggles y sliders; GUARDAR AJUSTES persiste en el dispositivo y en Supabase.                               | Idioma y correo no están en la maqueta v16: se añaden aquí sin pantalla de login. Por definir: rango del tamaño de texto y el mapeo BAJA / MEDIA / ALTA de la intensidad. |
| Bienvenida (nueva, no está en v16)         | Al primer uso, una pantalla corta para crear tu piloto. No es un login. | Nombre e indicativo (por ejemplo YJ-07 HALCÓN). El idioma arranca con el del dispositivo si hay traducción; si no, español.                      | Confirmar crea el perfil y abre INICIO. En paralelo, la sesión anónima de Supabase ya se creó en silencio. | Textos y layout de esta pantalla: por definir, con el estilo de cabina.                                                                                                   |

Siguen haciendo falta estados que v16 no dibuja: lista vacía de misiones, editar y borrar, misión vencida (el repo viejo ya usaba «T+»), errores y carga, y el arsenal completo (24 armas). El primer uso ya no es un hueco: es la bienvenida para crear tu piloto.

## Reglas del juego (propuesta)

Todo lo de esta sección es propuesta ajustable. Donde la maqueta v16 trae una cifra, se usa como ancla.

Anclas de la maqueta: recompensa «+250 XP» al crear una misión MEDIA con 3 sub-objetivos (pantalla 03); «+350 XP» al completar una misión ALTA con 9 sub-objetivos (04); barras de 3.000 XP; racha de 5 días y mejor racha de 6; 10 unidades numeradas del 1 al 10; «SE DESBLOQUEA EN NIVEL 7» en CARMESÍ; ensamble de 21 piezas en 4 fases. No se usa como regla «12 completadas» junto a «nivel 08» y «2.480 XP», ni el 2.830/3.000 repetido en piloto (nivel 08) y hangar (hacia el nivel 2): parecen cifras de muestra reutilizadas.

### XP por misión

| Prioridad | XP base | Bonus por cada sub-objetivo completado | Ejemplo que ancla la maqueta               |
| --------- | ------- | -------------------------------------- | ------------------------------------------ |
| BAJA      | 180     | +10                                    | Propuesta, ajustable (40 menos que MEDIA)  |
| MEDIA     | 220     | +10                                    | 220 + 10 × 3 = 250, como en la pantalla 03 |
| ALTA      | 260     | +10                                    | 260 + 10 × 9 = 350, como en la pantalla 04 |

Fórmula: XP de la misión = base de la prioridad + 10 × sub-objetivos completados, y después se aplica el bonus de racha. La recompensa estimada de 03 se recalcula al añadir o quitar sub-objetivos. Si un sub-objetivo queda sin marcar al completar, no suma ese +10.

### Racha

| Regla            | Detalle                                                                                                                     | Estado                    |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| Cómo sube        | +1 día cuando completas al menos una misión en un día nuevo                                                                 | Propuesta, del repo viejo |
| Cómo se mantiene | Si hoy aún no has completado ninguna, cuenta la de ayer; si faltas un día entero, vuelve a 0                                | Propuesta, del repo viejo |
| Bonus de XP      | +5 % de la XP de la misión por cada día de racha, con tope de +25 % (5 días, la racha de la maqueta)                        | Propuesta, ajustable      |
| Mejor racha      | Se guarda el máximo; la maqueta muestra 6                                                                                   | Spec (cifra de muestra)   |
| Al subir         | Háptica de éxito y dos notas ascendentes (spec §7); notificación de recordatorio si a media tarde no has completado ninguna | Spec + decisión 4         |

### NIVEL DE PILOTO

| Pieza         | Propuesta                                                                                                                                             | Ancla                                                         |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Curva         | 3.000 XP por cada nivel de piloto. Empiezas en el nivel 1 con 0 XP.                                                                                   | Barras 2.480 / 3.000 y 2.830 / 3.000 de las pantallas 04 y 10 |
| Cálculo       | nivel = 1 + parte entera de (XP total ÷ 3.000); el progreso de la barra es el resto                                                                   | Propuesta, ajustable                                          |
| Qué lo sube   | La XP de las misiones (base + sub-objetivos + racha) y, si lo dejas, el bonus mensual de +500                                                         | La maqueta muestra +500 en «piloto del mes»                   |
| Bonus mensual | +500 XP si en un mes natural completas al menos 20 misiones o cierras el mes con racha ≥ 5. Sustituye al «piloto del mes», que pedía varios usuarios. | Propuesta, ajustable                                          |

| NIVEL DE PILOTO | Rango propuesto                                    |
| --------------- | -------------------------------------------------- |
| 1–3             | CADETE                                             |
| 4–7             | ALFÉREZ                                            |
| 8–12            | TENIENTE (la maqueta pone TENIENTE en el nivel 08) |
| 13–17           | CAPITÁN                                            |
| 18 o más        | COMANDANTE                                         |

### NIVEL DE HANGAR

| Pieza          | Propuesta                                                                                                                                                                                                                               | Ancla                                                     |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Qué desbloquea | La unidad de la bahía N se desbloquea al alcanzar el NIVEL DE HANGAR N. Las armas y variantes de esa unidad usan la misma escala («NIV 7», «NIV 9»).                                                                                    | Bahías 01–10 de la pantalla 05; CARMESÍ y el botón de 08b |
| Curva de XP    | También 3.000 XP de hangar por nivel, en una barra propia. La XP de hangar es el 40 % de la XP de cada misión (sin el bonus mensual). Así el hangar sube más despacio que el piloto y se evitan las dos barras idénticas de la maqueta. | Propuesta, ajustable                                      |
| Unidad inicial | YJ-07 HALCÓN empieza desbloqueada, equipada y con 21/21 piezas, en NIVEL DE HANGAR 1.                                                                                                                                                   | Bahía 01 de la spec                                       |

| NIVEL DE HANGAR | Unidad   | Código | Poder (maqueta) |
| --------------- | -------- | ------ | --------------- |
| 1               | HALCÓN   | YJ-07  | 1.240           |
| 2               | VENCEJO  | YJ-11  | 1.380           |
| 3               | CORAL    | YJ-12  | 1.520           |
| 4               | CÉFIRO   | YJ-13  | 1.650           |
| 5               | BALUARTE | YJ-14  | 1.810           |
| 6               | UMBRA    | YJ-15  | 1.960           |
| 7               | CARMESÍ  | YJ-16  | 2.120           |
| 8               | PRISMA   | YJ-17  | 2.280           |
| 9               | SOLARIS  | YJ-18  | 2.450           |
| 10              | ENJAMBRE | YJ-19  | 2.630           |

Ejemplo: con NIVEL DE PILOTO 08 aún puedes tener NIVEL DE HANGAR 1 o 2, y CARMESÍ sigue bloqueada hasta el NIVEL DE HANGAR 7. Eso resuelve la contradicción de la maqueta. La variante ALERÓN («NIV 9») pide NIVEL DE HANGAR 9.

### Piezas por misión y las 21 del ensamble

| Prioridad | Piezas que otorga al completar | Estado               |
| --------- | ------------------------------ | -------------------- |
| BAJA      | 1                              | Propuesta, ajustable |
| MEDIA     | 2                              | Propuesta, ajustable |
| ALTA      | 3                              | Propuesta, ajustable |

| Fase de ensamble (06) | Piezas (21 en total)                                                                                        | Cantidad |
| --------------------- | ----------------------------------------------------------------------------------------------------------- | -------- |
| 1 · ARMAZÓN           | Se revela solo, no se colecciona (el esqueleto interno de la unidad)                                        | —        |
| 2 · PIERNAS           | Pie izq., pie der., espinilla izq., espinilla der., muslo izq., muslo der., faldón / cadera                 | 7        |
| 3 · TORSO             | Cintura, pecho, mochila, hombrera izq., hombrera der., brazo izq., brazo der., mano izq., mano der., cabeza | 10       |
| 4 · COMPLETO          | Ala izq., ala der., escudo, rifle                                                                           | 4        |

- HALCÓN llega con las 21 piezas fijadas. Las piezas nuevas van a la siguiente unidad bloqueada, en orden de bahía. Si sobran, se guardan para la que viene después.
- Puedes ir fijando piezas de VENCEJO antes de llegar al NIVEL DE HANGAR 2; la bahía no se puede equipar hasta cumplir las dos condiciones: nivel de hangar suficiente y 21/21 piezas.
- Al completar una misión, la pantalla 04 muestra las piezas ganadas además del XP. El texto «PIEZAS = SUB-OBJ.» de 02 queda como metáfora visual de la armadura (el % sigue siendo hechos / total), no como un canje de 1 sub-objetivo = 1 pieza.

## 3 · Modelo de datos

Un piloto = un usuario de Supabase (`auth.uid()`), también si la sesión es anónima. No hay tablas de equipos. Al vincular el correo, el mismo `uid` se conserva: no se migran filas a otra cuenta.

| Tabla                                                  | Campos clave                                                                                                                                                                 | RLS                                                                                                      |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `profiles`                                             | `id` (igual a `auth.uid()`), `display_name`, `callsign`, `locale` (`es` por defecto), `email_linked_at`, fechas                                                              | Leer y actualizar solo la fila cuyo `id` es `auth.uid()`. El alta la hace un trigger al crear la sesión. |
| `pilot_progress`                                       | `user_id`, `xp_total`, `hangar_xp`, `equipped_unit_id`, `theme_id`, `streak_days`, `best_streak`, `last_activity_date`, `monthly_bonus_on`                                   | Todo por `user_id = auth.uid()`. El nivel y el rango se calculan, no se guardan.                         |
| `settings`                                             | `user_id` y los 9 ajustes de la pantalla 11, más `notify_deadlines`, `notify_streak` e idioma (si no se deja solo en `profiles.locale`)                                      | Solo `auth.uid()`. También se cachean en el teléfono.                                                    |
| `missions`                                             | `id`, `user_id`, `number`, `title` (1–120), `description` (≤ 2000), `status` (abierta o hecha), `priority`, `due_at`, `xp_awarded`, `pieces_awarded`, `completed_at`, fechas | CRUD solo si `user_id = auth.uid()`.                                                                     |
| `mission_subtasks`                                     | `id`, `mission_id`, `title` (1–160), `is_done`, `position`                                                                                                                   | Solo si la misión padre es tuya.                                                                         |
| `mission_notes`                                        | `id`, `mission_id`, `body` (≤ 1000), `created_at`                                                                                                                            | Solo si la misión padre es tuya.                                                                         |
| `hangar_units`                                         | `user_id`, `unit_id`, `status` (bloqueada, en ensamble, desbloqueada, equipada), `pieces_fixed` (0–21), `unlocked_at`                                                        | Solo `auth.uid()`.                                                                                       |
| `owned_pieces`                                         | `user_id`, `unit_id`, `slot_id` (las 21), `variant_id` (H-06, H-06B…), `acquired_at`                                                                                         | Solo `auth.uid()`.                                                                                       |
| `owned_weapons`                                        | `user_id`, `weapon_id`, `equipped`, `acquired_at`                                                                                                                            | Solo `auth.uid()`.                                                                                       |
| Catálogos (unidades, ranuras, variantes, armas, temas) | Datos fijos en el código de la app, no en Supabase                                                                                                                           | No aplica                                                                                                |

| Capa        | Dónde                                                                  | Nota                                                                                                                                                                          |
| ----------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Caché local | En el teléfono (Zustand persistido o SQLite, por decidir en la fase 2) | La app funciona sin red: lees y escribes en local y se sincroniza al volver la conexión. Los conflictos: gana la escritura más reciente, salvo que encontremos un caso mejor. |
| Nube        | Supabase (Postgres + Auth y, si hace falta, realtime)                  | La migración vieja (equipos, `assignee`, login) no se reutiliza tal cual; se parte de un esquema nuevo para un solo piloto.                                                   |
| Bienvenida  | Crea o actualiza `profiles` (nombre e indicativo)                      | La sesión anónima ya existe antes de que termines esa pantalla.                                                                                                               |

## 4 · Sistema de diseño

Los tokens, los 6 temas, los componentes C1–C20, las animaciones, la háptica y el «reducir efectos» no cambian respecto a la versión anterior de este documento: siguen la spec v16.1. Abajo solo lo que sí se mueve por las decisiones.

| Tema          | Descripción     | Fondo     | Acento    | Panel  | Navegación        |
| ------------- | --------------- | --------- | --------- | ------ | ----------------- |
| VISOR (v7)    | Cian · magenta  | `#02040A` | `#7FD8FF` | notch  | Barra con muescas |
| HIELO (v8)    | Cian-blanco     | `#040608` | `#9DE6F4` | round  | Píldora           |
| ÁMBAR (v9)    | Ámbar-rojo      | `#070504` | `#FFCB7F` | bevel4 | Barra con muescas |
| OLIVA (v10)   | Verde militar   | `#040704` | `#B9DF9F` | notch  | Barra con muescas |
| VIOLETA (v11) | Violeta-magenta | `#060309` | `#C89AF7` | round2 | Píldora           |
| ORO (v12)     | Oro y blanco    | `#050507` | `#F3DCAA` | cutR   | Barra con muescas |

| Tema de i18n en la interfaz       | Qué implica                                                                                                                                                                                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Textos de la spec                 | Los literales v16 se quedan en español en el diseño y en los archivos de idioma `es`. Las demás lenguas viven en archivos de locale, no dentro de cada pantalla.                                                                                        |
| Fechas, números y plurales        | Se formatean con el locale activo (por ejemplo 25 NOV frente a Nov 25; 2.480 frente a 2,480; «5 días» / «5 days»).                                                                                                                                      |
| Botones con chaflán de ancho fijo | El inglés y, más adelante, el alemán suelen ser más largos («DESPLEGAR MISIÓN», «SE DESBLOQUEA EN NIVEL 7»). Hay que reservar margen, permitir dos líneas o una talla de letra algo menor, y probarlo en la fase 8. No se ensancha el lienzo de 390 pt. |
| Selector                          | En Ajustes; al primer uso sigue el idioma del dispositivo si existe traducción, si no español.                                                                                                                                                          |

En el PR #3 ya están el fondo vivo, los 6 temas, el pulsado (+1, +1 pt, 80 ms), el deshabilitado (opacidad 0,70) y la barra INICIO · MISIONES · HANGAR · PERFIL. Siguen faltando, entre otros, la barra de estado, el emblema, los diales, el glitch de 8 fotogramas y el tono de −3 semitonos.

## 5 · Arquitectura técnica

| Carpeta                                                                                                 | Qué contiene                                                                                                           | Cuándo      |
| ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------- |
| `app/(pestanas)`, `src/tema`, `src/fondo`, `src/componentes`, `src/feedback`, `assets/`, `docs/diseno/` | Lo ya entregado en el PR #3                                                                                            | Fase 1      |
| `src/i18n` o `locales/`                                                                                 | Archivos `es` y `en` (y hueco para más), con i18next o expo-localization; ni un literal suelto en las pantallas nuevas | Fase 2      |
| `src/dominio`                                                                                           | Reglas puras y con pruebas: XP, niveles, racha, energía, piezas, desbloqueos                                           | Fase 2      |
| `src/datos`                                                                                             | Cliente de Supabase, caché local, cola de sincronización y sesión anónima / vínculo de correo                          | Fase 2      |
| `src/estado`                                                                                            | Stores Zustand de misiones, piloto, hangar y ajustes                                                                   | Fase 2      |
| `src/notificaciones`                                                                                    | expo-notifications: permiso, programación de fecha límite y racha                                                      | Fase 4      |
| `src/hangar/HangarView`                                                                                 | Visor del mecha aislado. Primero 2D (WebP); después se sustituye por el visor 3D sin tocar el resto                    | Fases 5 y 7 |

| Tema           | Web                                                              | Android                                                    | iOS                                              |
| -------------- | ---------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------ |
| Publicación    | Demo web en la fase 9                                            | Build de producción en la fase 9                           | Más adelante, con la cuenta de Apple             |
| Cómo probar    | Tecla `w` en Expo                                                | Emulador o tu teléfono más modesto (decisión 11)           | El simulador pide un Mac                         |
| Notificaciones | Limitadas o ausentes en el navegador; la demo web no las promete | Requieren un build de EAS, no solo Expo Go                 | Igual, cuando llegue iOS                         |
| Fondo Skia     | CanvasKit (WebAssembly); ya hay `FondoVivo.web`                  | Skia nativo; medir rendimiento en tu teléfono más sencillo | Skia nativo                                      |
| Háptica        | En general no hay                                                | EFFECT_TICK y EFFECT_HEAVY_CLICK, como la spec             | impact, selection y notification de expo-haptics |

El fondo sigue siendo un solo lienzo Skia detrás de la interfaz. Con reducir efectos queda quieto; con batería baja baja a 15 fps o se congela. El presupuesto concreto en Android de gama baja se mide en el teléfono más modesto, en la fase 8.

## 6 · Requisitos no funcionales

| Área              | Qué hace falta                                                                                   | Hoy                                                      | Cuándo                                         |
| ----------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------- | ---------------------------------------------- |
| Typecheck y lint  | `tsc`, ESLint y Prettier limpios en cada PR                                                      | Scripts ya existen                                       | Desde ahora; automatizado en la fase 8         |
| Pruebas unitarias | Reglas de XP, niveles, racha, energía, piezas y desbloqueos                                      | No hay tests                                             | Empiezan en la fase 2; CI en la fase 8         |
| Pruebas visuales  | Cada pantalla a 390×844 frente a su SVG, y botones con textos largos en en y (prueba) de         | Capturas manuales del PR #3                              | Fase 8                                         |
| CI                | Typecheck, lint y tests en cada PR                                                               | No hay carpeta `.github`                                 | Fase 8                                         |
| Builds EAS        | Perfil de desarrollo para notificaciones; luego producción Android                               | No hay `eas.json` ni identificadores                     | Dev en la fase 4; tienda en la fase 9          |
| Icono y splash    | Propios de Toru, por código, sin imágenes de IA                                                  | `app.json` apunta a assets de plantilla, fondo `#02040A` | Fase 9                                         |
| Privacidad        | Hay cuenta anónima y, si vinculas, un correo. Hace falta una política breve en español e inglés. | Por definir                                              | Fase 9                                         |
| Analítica         | Ninguna en la v1                                                                                 | Ninguna                                                  | Fuera de alcance                               |
| Uso sin conexión  | Leer y escribir misiones sin red; sincronizar después                                            | Hoy no hay datos                                         | Fase 2                                         |
| Idiomas           | Español e inglés en la v1; otros por definir                                                     | Literales en español dentro del código                   | Infraestructura en la fase 2; selector en la 6 |

## 7 · Plan de fases

```mermaid
flowchart LR
  f1["1 · Base\nEntregada (PR #3)"] --> f2["2 · Datos y Supabase\nAuth, RLS, caché, i18n, reglas"]
  f2 --> f3["3 · Inicio y Misiones\nBienvenida y piloto"]
  f3 --> f4["4 · Notificaciones"]
  f3 --> f5["5 · Hangar 2D"]
  f3 --> f6["6 · Perfil y ajustes"]
  f5 -.-> f7["7 · Hangar 3D"]
  f4 --> f8["8 · Calidad y pulido"]
  f5 --> f8
  f6 --> f8
  f7 -.-> f8
  f8 --> f9["9 · Android y web"]
```

La fase 7 depende de que exista un modelo 3D original (ver la pregunta que sigue abierta). Si ese modelo se retrasa, la fase 8 puede arrancar con el hangar en 2D y dejar el 3D para después de la v1.

| Fase                              | Objetivo                                                                                                      | Entregables                                                                                                                                                                                                                                                                | Listo cuando                                                                                                                                                                                                                                                                          | Depende de                                                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1 · Base (entregada en el PR #3)  | Dejar de pie el cascarón: proyecto, temas, fondo vivo, piezas base, sonido y háptica.                         | Proyecto Expo que abre en INICIO; 6 temas; fondo Skia; panel, botón, tecla, cabecera, barras y pestañas con estados; catálogo en `/dev/catalogo`.                                                                                                                          | El checklist de la fase 1 completo (typecheck, lint, sin login, temas, reducir efectos, alto contraste). Hoy las casillas siguen sin marcar en el repo, y faltan barra de estado, emblema, diales, glitch y el tono −3 semitonos: eso se cierra en las fases 3 y 8.                   | Spec v16.1. Revisión del PR #3 antes del merge; el PR #2 permanece abierto.                                                      |
| 2 · Datos y Supabase              | Que la app tenga cuenta, datos y reglas, sin pantalla de login, y que funcione sin red.                       | Sesión anónima al arrancar; esquema nuevo con RLS por `auth.uid()`; caché local y sincronización; «Vincular correo» (enlace mágico); motor de reglas de XP, niveles, racha y piezas, con pruebas; archivos de idioma `es` y `en` y la librería de i18n enganchada.         | Reinstalas la app, se crea una sesión sin que veas un login, creas datos en local sin red y aparecen en Supabase al reconectar; vinculas un correo y ves lo mismo en otro dispositivo; las pruebas del motor de reglas pasan; un texto nuevo se añade solo en los archivos de locale. | Merge o rama usable de la fase 1; un proyecto de Supabase.                                                                       |
| 3 · Inicio y Misiones             | Crear tu piloto y vivir el bucle de misiones con el diseño v16.1.                                             | Bienvenida (nombre e indicativo); pantallas 01 a 04 (con 02b/c/d); carrusel, consola, marco fijado, glitch; barra de estado, emblema y diales; estados vacío, vencida y error; textos desde i18n.                                                                          | Pasas la bienvenida, creas una misión, marcas sub-objetivos, la completas y 04 muestra el XP y las piezas según las reglas; cierras la app y los datos siguen ahí; en inglés se leen las pantallas nuevas (aunque algún botón aún quede justo de espacio).                            | Fase 2. Cabecera que faltaba de la fase 1.                                                                                       |
| 4 · Notificaciones                | Recordatorios de fecha límite y de racha en la v1.                                                            | expo-notifications; permiso pedido dentro de la app (no como login); programación al crear o editar una misión y recordatorio de racha; interruptores en Ajustes; `eas.json` y un build de desarrollo de EAS (Expo Go no basta).                                           | En un build de EAS, una misión con fecha límite te avisa y, si no has completado ninguna hoy, llega el aviso de racha; si apagas el interruptor, no llegan.                                                                                                                           | Fase 3 (hacen falta misiones reales). Horario exacto de los avisos: por definir, con una propuesta en esa fase.                  |
| 5 · Hangar, Unidad y editor (2D)  | El hangar jugable con las imágenes reales, el ensamble y las recompensas de piezas, sin esperar al modelo 3D. | Pantallas 05, 06, 07 (11 teclas, ALAS la 11.ª), 08 y 08b; ensamble de 21 piezas en 2D; `HangarView` aislado; desbloqueos por NIVEL DE HANGAR; WebP sin tinte del tema. GIRAR, de momento, alterna héroe y espalda.                                                         | Completas misiones, ves entrar piezas en la siguiente unidad, al llegar a 21/21 y al nivel de hangar requerido puedes equiparla; CARMESÍ y su botón siguen bloqueados hasta el NIVEL DE HANGAR 7; el tema no tiñe el mecha.                                                           | Fases 2 y 3. No depende del modelo 3D.                                                                                           |
| 6 · Perfil, temas y ajustes       | Cerrar el resto de pantallas, el idioma y la cuenta visible.                                                  | Pantallas 10, 09, 09b y 11; selector de idioma; «Vincular correo» acabado de pulir; interruptores de notificaciones; calendario de racha real; insignias; diseños de Inicio por tema (HIELO, ÁMBAR, OLIVA, VIOLETA, ORO) si no entraron antes.                             | Cambias tema, idioma o ajustes, cierras la app y se mantienen (local y nube); alto contraste = `#000000`; el calendario refleja tu racha; un correo vinculado recupera los datos en otro dispositivo.                                                                                 | Fases 2 y 3. Encaja bien en paralelo a las 4 y 5.                                                                                |
| 7 · Hangar 3D                     | Sustituir el visor 2D por un mecha 3D con giro y zoom libres.                                                 | Modelo glTF/GLB original dentro de `HangarView` (React Three Fiber u otra opción, aislada); GIRAR 360°, arrastrar y pellizcar; el resto de la app no se reescribe.                                                                                                         | En 06 y 07 giras y acercas el mecha con fluidez en el teléfono más modesto, o queda documentado un modo de ahorro; no hay piezas, logos ni nombres de Gundam.                                                                                                                         | Fase 5, y un modelo 3D original que hoy no existe (pregunta abierta). Si no está, esta fase se aplaza sin bloquear la 8 ni la 9. |
| 8 · Calidad, CI y pulido al píxel | Dejar la app medible, estable y fiel al diseño.                                                               | GitHub Actions (typecheck, lint, tests); capturas 390×844 frente a los SVG; cierre de medidas, baselines y brillos; prueba de etiquetas largas en es, en y una muestra en alemán; medición de Skia en el teléfono más modesto; lista de «no definido en v16» sin inventar. | Cada PR corre la CI en verde; cada pantalla tiene comparación lado a lado con su SVG; los botones de ancho fijo no recortan el inglés; el fondo aguanta en el teléfono más sencillo o activa un modo ahorro.                                                                          | Fases 3 a 6. La 7 si el modelo ya está; si no, se pulirá el 2D.                                                                  |
| 9 · Build de Android y demo web   | Empaquetar lo que se puede publicar ahora.                                                                    | Identificadores Android, `eas.json` de producción, icono y splash definitivos, ficha de Play (o al menos el build firmado), demo web, política de privacidad en español e inglés. Las cuentas de las tiendas se deciden al final.                                          | Hay un APK o AAB de producción instalable y una demo web usable; la política de privacidad explica la cuenta anónima y el correo opcional; no hay analítica.                                                                                                                          | Fase 8. iOS queda fuera hasta decidir la cuenta de Apple.                                                                        |

## 8 · Decisiones tomadas

| #   | Decisión                                                                                              | Consecuencia                                                                                                                                                                                                                                                                              |
| --- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Las misiones viven en la nube, con una cuenta.                                                        | Supabase entra en la fase 2. Sin red, trabajas contra la caché local y se sincroniza después.                                                                                                                                                                                             |
| 2   | Toru es solo para ti: un único piloto.                                                                | No hay equipos, invitaciones ni persona asignada. El «piloto del mes» pasa a ser un bonus mensual personal (propuesta, ajustable).                                                                                                                                                        |
| 3   | Supabase entra desde el inicio.                                                                       | Es el trabajo de la fase 2, no un añadido posterior a la v1.                                                                                                                                                                                                                              |
| 4   | Hay notificaciones de fecha límite y de racha en la v1.                                               | Fase 4 dedicada, con expo-notifications y un build de desarrollo de EAS. Interruptores en Ajustes. Horario exacto por definir.                                                                                                                                                            |
| 5   | Nosotros proponemos las reglas de XP y tú las ajustas.                                                | Están en Reglas del juego (propuesta). Hasta que las cambies, el código usa esas cifras.                                                                                                                                                                                                  |
| 6   | Hay dos escalas: NIVEL DE PILOTO y NIVEL DE HANGAR.                                                   | El piloto y el hangar suben aparte. CARMESÍ se desbloquea en NIVEL DE HANGAR 7, aunque el piloto ya sea 08.                                                                                                                                                                               |
| 7   | Cada misión completada otorga piezas del mecha.                                                       | 1, 2 o 3 piezas según prioridad (propuesta). Van a la siguiente unidad; para equiparla hacen falta 21/21 y el nivel de hangar.                                                                                                                                                            |
| 8   | El mecha es 3D de verdad, con giro y zoom libres.                                                     | El hangar jugable sale primero en 2D (fase 5), con `HangarView` aislado. El 3D es la fase 7 y necesita un modelo que todavía no existe.                                                                                                                                                   |
| 9   | Se publica primero Android y una demo web.                                                            | Es la fase 9. iOS espera.                                                                                                                                                                                                                                                                 |
| 10  | Las cuentas de las tiendas se deciden al final.                                                       | En la fase 9 lo vemos contigo; hasta entonces no hay alta ni pago de developer.                                                                                                                                                                                                           |
| 11  | El rendimiento se prueba en tu teléfono más modesto.                                                  | Medición en la fase 8; si hace falta, un modo ahorro de Skia.                                                                                                                                                                                                                             |
| 12  | El primer uso es una bienvenida corta en la que creas tu piloto.                                      | Pantalla nueva (no está en v16) en la fase 3: nombre e indicativo, sin login.                                                                                                                                                                                                             |
| 13  | Sin analítica en la v1.                                                                               | No se añade ningún SDK de medición. La política de privacidad lo deja explícito.                                                                                                                                                                                                          |
| 14  | Varios idiomas, no solo español. Español por defecto; los textos del diseño v16 se quedan en español. | i18n desde la fase 2 (archivos de locale, fechas, números y plurales). Inglés como segunda lengua. Los demás idiomas, por definir. Selector en Ajustes, que sigue el idioma del dispositivo. Hay que planificar etiquetas más largas en inglés y alemán dentro de los botones de chaflán. |
| 15  | El PR #3 espera revisión antes del merge; el PR #2 se queda abierto hasta entonces.                   | `main` no se toca todavía. La fase 2 puede empezar en una rama encima de la del PR #3, pero el merge lo haces tú cuando lo veas bien.                                                                                                                                                     |

Cómo conviven la cuenta en la nube y la regla «sin pantalla de login»: al primer arranque, Supabase inicia una sesión anónima en silencio; la bienvenida solo pide el nombre del piloto; «Vincular correo» es opcional y vive en Ajustes (enlace mágico). En ningún momento aparece una pantalla de acceso.

### El mecha 3D: pregunta que sigue abierta

Hoy no hay un modelo 3D. Los assets actuales son imágenes 2D (WebP del héroe, la espalda, el esquema y las 21 capas del ensamble). Un giro libre y un zoom de verdad necesitan un modelo 3D (glTF o GLB). Ese archivo no existe, y tiene que ser original: sin piezas, logos ni nombres de Gundam. Las fotos de gunpla solo valen como referencia de estilo.

| Opción                              | Qué implica                                                                                                                                        | Riesgo                                                                |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Modelarlo tú en Blender             | Control total y encaje con la línea YJ; puedes partir de las siluetas 2D. Curva de aprendizaje y tiempo.                                           | Retrasa la fase 7 si es tu primera vez con Blender.                   |
| Encargarlo a alguien                | Llega más rápido un modelo pulido, con brief de las 10 unidades y las 21 piezas.                                                                   | Coste y que el encargo respete el diseño y no copie kits comerciales. |
| Armar un low-poly (kit-bash propio) | Más rápido para probar giro y zoom en `HangarView`. Tiene que ser geometría original, no un kit de Bandai ni un modelo bajado con licencia dudosa. | Se verá más tosco que las ilustraciones 2D; puede servir como puente. |

Mientras se decide, la fase 5 sigue adelante en 2D. Si el modelo no está a tiempo, se publican Android y la demo web con el hangar 2D y el 3D queda para una entrega siguiente.

## 9 · Glosario

### Programación y herramientas

| Término             | Qué es                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| React Native y Expo | Un solo código de app para Android, iOS y web, con herramientas para probarla y construirla.            |
| Expo Router         | Cada archivo de la carpeta `app/` es una pantalla (una ruta).                                           |
| TypeScript          | JavaScript con tipos: el editor te avisa de errores antes de ejecutar.                                  |
| Zustand             | Librería pequeña para guardar el estado (tema, ajustes, misiones).                                      |
| Skia                | Motor de dibujo 2D que pinta el fondo animado.                                                          |
| Supabase            | Base de datos y cuentas en la nube. Auth puede crear una sesión anónima sin que escribas un correo.     |
| Sesión anónima      | Una cuenta invisible, creada al arrancar. Tiene un `uid`. Al vincular un correo, ese mismo `uid` sigue. |
| Enlace mágico       | Un correo con un enlace para entrar, sin contraseña. Así funciona «Vincular correo».                    |
| RLS                 | Reglas en la base de datos: aquí, cada fila solo la ves si es tuya (`auth.uid()`).                      |
| Caché local         | Copia de tus datos en el teléfono, para trabajar sin red y sincronizar después.                         |
| i18n                | Internacionalización: textos, fechas y plurales según el idioma, fuera del código de cada pantalla.     |
| Locale              | El idioma y la región activos, por ejemplo `es` o `en`.                                                 |
| expo-notifications  | Librería para programar avisos en el teléfono. En la práctica pide un build de EAS, no solo Expo Go.    |
| EAS Build           | Servicio de Expo que compila la app para Android o iOS.                                                 |
| glTF / GLB          | Formatos estándar de modelo 3D. El GLB lleva todo en un solo archivo.                                   |
| HangarView          | El módulo aislado que muestra el mecha, para poder pasar de 2D a 3D sin reescribir la app.              |
| CI                  | Un robot (GitHub Actions) que corre typecheck, lint y tests en cada PR.                                 |
| PR y merge          | Un PR es la petición de revisar los cambios de una rama; el merge los une a main.                       |

### Palabras de Toru

| Término               | Qué es                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------ |
| Piloto                | Tú dentro de la app: nombre, indicativo, XP, NIVEL DE PILOTO, rango y racha.               |
| NIVEL DE PILOTO       | Escala de progreso personal, con barras de 3.000 XP (propuesta).                           |
| NIVEL DE HANGAR       | Escala que desbloquea unidades, armas y algunas variantes. CARMESÍ pide el 7.              |
| Unidad y bahía        | Cada mecha de la línea YJ, y el hueco que ocupa en el Hangar.                              |
| Pieza y ranura        | Una pieza se fija en una ranura (cabeza, pecho… alas). El ensamble completo son 21 piezas. |
| Ensamble              | La animación en 4 fases, del armazón al mecha completo.                                    |
| Misión y sub-objetivo | Una tarea con prioridad y fecha, y los pasos que la componen.                              |
| Energía y armadura    | El % de avance de una misión (hechos / total). En 02 son el mismo número.                  |
| LOCK                  | El momento en que una pieza queda fijada, con sonido y vibración.                          |
| Chaflán               | Esquina cortada en diagonal, típica de los botones y paneles de Toru.                      |
| Reducir efectos       | Deja el fondo quieto: sin glitch, partículas ni túnel en marcha.                           |
| «No definido en v16»  | Un valor que el diseño no fija; se lista y se decide, no se inventa.                       |
