# Toru · las 9 fases

El detalle, las reglas de juego y el modelo de datos están en [`DEFINICION_PROYECTO.md`](DEFINICION_PROYECTO.md). La spec visual está en [`diseno/`](diseno/). Se trabaja una fase a la vez.

La fase 7 depende de un modelo 3D original que hoy no existe. Si se retrasa, la fase 8 puede pulir el hangar 2D y la 9 puede publicarse sin el 3D.

```mermaid
flowchart LR
  f1["1 · Base"] --> f2["2 · Datos, Supabase e i18n"]
  f2 --> f3["3 · Inicio, Misiones y bienvenida"]
  f3 --> f4["4 · Notificaciones"]
  f3 --> f5["5 · Hangar 2D"]
  f3 --> f6["6 · Perfil y ajustes"]
  f5 -.-> f7["7 · Hangar 3D"]
  f4 --> f8["8 · Calidad, CI y pulido"]
  f5 --> f8
  f6 --> f8
  f7 -.-> f8
  f8 --> f9["9 · Android y demo web"]
```

## 1 · Base

Cascarón: proyecto Expo, 6 temas, fondo vivo en Skia, piezas con chaflán, sonido y háptica. Abre en INICIO. Catálogo en `/dev/catalogo`. Entregada en el PR #3. Siguen fuera de esta fase la barra de estado, el emblema, los diales, el glitch y el tono de −3 semitonos: se cierran en las fases 3 y 8.

## 2 · Datos, Supabase e i18n

Sesión anónima al arrancar, sin pantalla de login. Esquema nuevo con RLS por `auth.uid()`, caché local y sincronización, «Vincular correo» (enlace mágico). Motor de reglas de XP, niveles, racha y piezas, con pruebas. Archivos de idioma `es` y `en`.

Listo cuando reinstalas, se crea la sesión sin un login, los datos escritos sin red llegan a Supabase al reconectar, un correo vinculado se ve en otro dispositivo y un texto nuevo solo se añade en los archivos de locale.

## 3 · Inicio, Misiones y la bienvenida

Bienvenida (nombre e indicativo; no es un login) y pantallas 01 a 04, con 02b/c/d. Carrusel, consola, marco fijado, glitch, barra de estado, emblema y diales. Estados vacío, vencida y error. Textos desde i18n.

## 4 · Notificaciones

Avisos de fecha límite y de racha con expo-notifications. El permiso se pide dentro de la app. Interruptores en Ajustes. Hace falta un build de desarrollo de EAS: Expo Go no basta. El horario exacto se propone en esta fase.

## 5 · Hangar 2D

Pantallas 05, 06, 07 (11 teclas; la 11.ª es ALAS), 08 y 08b. Ensamble de 21 piezas en 2D. `HangarView` aislado. Desbloqueos por NIVEL DE HANGAR. Los WebP no se tiñen. GIRAR, de momento, alterna héroe y espalda. No depende del modelo 3D.

## 6 · Perfil y ajustes

Pantallas 10, 09, 09b y 11. Selector de idioma, «Vincular correo», interruptores de notificaciones, calendario de racha e insignias. Diseños de Inicio por tema (HIELO, ÁMBAR, OLIVA, VIOLETA, ORO) si no entraron antes. Alto contraste = `#000000`. Puede ir en paralelo a las fases 4 y 5.

## 7 · Hangar 3D

Sustituir el visor 2D por un modelo glTF/GLB original dentro de `HangarView`: GIRAR 360°, arrastrar y pellizcar. El resto de la app no se reescribe. Si el modelo no está, esta fase se aplaza y no bloquea la 8 ni la 9.

## 8 · Calidad, CI y pulido

GitHub Actions (typecheck, lint, tests). Capturas a 390×844 frente a los SVG. Medidas, baselines y brillos. Etiquetas largas en español, inglés y una muestra en alemán. Medición de Skia en el teléfono más modesto. Lista de «no definido en v16», sin inventar.

## 9 · Build de Android y demo web

Identificadores Android, `eas.json` de producción, icono y splash, build firmado, demo web y política de privacidad en español e inglés. Las cuentas de las tiendas se deciden al final. iOS espera a la cuenta de Apple. Sin analítica.
