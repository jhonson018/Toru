# Toru · las 9 fases

El detalle está en [`DEFINICION_PROYECTO.md`](DEFINICION_PROYECTO.md). La spec visual está en [`diseno/`](diseno/). Se trabaja una fase a la vez.

Cada fase termina con algo que se abre en el teléfono. La web (`npx expo start` y la tecla `w`) acompaña, pero el cierre es el aparato.

La fase 7 depende de un modelo 3D original que hoy no existe. Si no llega, no bloquea la 8 ni la 9: se publica el hangar en 2D y el 3D queda para después. Ese es el riesgo a vigilar.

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
  f8 --> f9["9 · Play y demo web"]
```

## 1 · Base

Cascarón: proyecto Expo, 6 temas, fondo vivo en Skia, piezas con chaflán, sonido y háptica. Abre en INICIO. Catálogo en `/dev/catalogo`. Entregada en el PR #3.

**En el teléfono:** con Expo Go se abre INICIO, se cambia de pestaña y el fondo responde al tema. Siguen fuera la barra de estado, el emblema, los diales, el glitch y el tono de −3 semitonos (fases 3 y 8).

## 2 · Datos, Supabase e i18n

Sesión anónima al arrancar, sin pantalla de login. Esquema nuevo con RLS por `auth.uid()` en cada tabla. Caché local y sincronización. «Vincular correo» por enlace mágico, dejando hueco para Google. Motor de XP, niveles, racha y piezas, con pruebas. Idiomas `es` y `en`.

**En el teléfono:** abres la app, se crea tu sesión sin un login, escribes sin red y al reconectar el dato está en tu fila de Supabase. Otra cuenta no lo ve.

## 3 · Inicio, Misiones y la bienvenida

Bienvenida (nombre e indicativo; no es un login) y pantallas 01 a 04, con 02b/c/d. Carrusel, consola, marco fijado, glitch, barra de estado, emblema y diales. Estados vacío, vencida y error. Textos desde i18n.

**En el teléfono:** pasas la bienvenida, creas una misión, marcas sub-objetivos, la completas y el informe muestra el XP y las piezas. Cierras la app y los datos siguen.

## 4 · Notificaciones

Avisos de fecha límite y de racha con expo-notifications. El permiso se pide dentro de la app. Interruptores en Ajustes. El primer `eas.json` y un build de desarrollo: Expo Go no basta para los avisos. El horario exacto se propone en esta fase.

**En el teléfono:** el build de EAS está instalado. Una misión con fecha avisa, y el recordatorio de racha también, salvo que el interruptor esté apagado.

## 5 · Hangar 2D

Pantallas 05, 06, 07 (11 teclas; la 11.ª es ALAS), 08 y 08b. Ensamble de 21 piezas en 2D. `HangarView` aislado. Desbloqueos por NIVEL DE HANGAR. Los WebP no se tiñen. GIRAR alterna héroe y espalda. No depende del modelo 3D.

**En el teléfono:** completas misiones, ves entrar piezas y, con 21/21 y el nivel de hangar, equipas la unidad. CARMESÍ sigue bloqueada hasta el NIVEL DE HANGAR 7.

## 6 · Perfil y ajustes

Pantallas 10, 09, 09b y 11. Selector de idioma, vínculo de correo, interruptores de notificaciones, calendario de racha e insignias. Diseños de Inicio por tema si no entraron antes. Alto contraste = `#000000`. Puede ir en paralelo a las fases 4 y 5.

**En el teléfono:** cambias tema, idioma o ajustes, cierras la app y se mantienen. Un correo vinculado recupera los datos en otro aparato.

## 7 · Hangar 3D

Sustituir el visor 2D por un modelo glTF/GLB original dentro de `HangarView`: GIRAR 360°, arrastrar y pellizcar. El resto de la app no se reescribe.

**Riesgo:** el modelo no existe. Si no está, esta fase se aplaza y no frena la publicación.

**En el teléfono:** si hay modelo, giras y acercas el mecha en 06 y 07, o queda escrito un modo de ahorro. Si no hay modelo, el teléfono sigue con el hangar 2D de la fase 5.

## 8 · Calidad, CI y pulido

GitHub Actions con typecheck, lint y tests del motor de XP. Capturas a 390×844 frente a los SVG. Medidas, baselines y brillos. Etiquetas largas en español, inglés y una muestra en alemán. Medición de Skia en el teléfono más modesto. README de portafolio: capturas, GIF o vídeo, diagrama de arquitectura y stack. Perfiles de EAS Build, versión y changelog. Accesibilidad básica del flujo. Informes de fallo opt-in (por ejemplo Sentry). En Ajustes: exportar datos y borrar la cuenta.

**En el teléfono:** desde Ajustes exportas tus datos y borras una cuenta de prueba. El fondo aguanta en el aparato más sencillo, o entra el modo ahorro.

## 9 · Google Play y demo web

Cuenta personal de desarrollador. Ficha de la tienda, política de privacidad en español e inglés (página pública), formulario Data safety y clasificación de contenido. Prueba cerrada con 12 testers durante 14 días, y solo después el build de producción. Demo web pública para el portafolio. EAS Update para arreglos OTA. iOS no entra.

**En el teléfono:** un tester instala el build de la prueba cerrada y usa el bucle de misiones y el hangar. El tuyo recibe, si hace falta, una actualización OTA sin otra ficha de tienda.
