# Toru

Toru es una app de misiones para móvil y web, con pinta de cabina de un mecha. Llevas tareas (aquí se llaman misiones), ganas XP y ves la unidad en el hangar. El tema de las pantallas cambia la interfaz. No cambia los colores del mecha.

Está pensada para aprender: leerla, ejecutarla y modificarla con Cursor. El código comenta el porqué, no solo el qué.

No hay pantalla de acceso. Al abrir entras en la cabina con datos de práctica.

## Stack, y por qué

| Pieza                                   | Para qué                                        | Por qué esta                                                                     |
| --------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------- |
| Expo SDK 58 + React Native + TypeScript | La app en iOS, Android y web                    | Un solo código. Expo Go sirve para verla en el teléfono sin compilar.            |
| Expo Router                             | Las pantallas y la URL                          | Cada archivo de `app/` es una ruta. Se ve la navegación en el árbol de carpetas. |
| Zustand                                 | El estado de la cabina                          | Un objeto y funciones. Más fácil de seguir que una caché de servidor.            |
| React Three Fiber + drei                | Visor 3D de reserva, detrás de `HangarView`     | Sigue aislado para poder cambiarlo por Unity. Las pantallas ven la foto WebP.    |
| SVG + fase de 5 s                       | Fondo animado (rejilla, estrellas, túnel, LEDs) | La spec admite SVG o Skia. Los MP4 del paquete son solo vista previa.            |
| expo-image                              | Fotos del mecha, armas y ensamble               | Conservan el alfa. El tema no las tinta.                                         |
| expo-audio + expo-haptics               | Los 16 sonidos y la vibración                   | Los `.m4a` están en `assets/sounds`.                                             |
| Supabase (fase 2)                       | Guardar de verdad                               | Hoy solo hay un cliente vacío y un contrato. Los datos viven en memoria.         |

El fondo y el túnel se dibujan en `src/ui/FondoVivo.tsx` y `src/ui/Tunel.tsx`. El ensamble de 21 piezas usa los stills `C` y `P` en `src/ui/pantallas/Ensamble.tsx`. La spec completa está en `docs/diseno/`.

## Instalar y ejecutar

Hace falta Node.js 22.

```bash
npm install
npx expo start
```

### Web

```bash
npx expo start --web
```

Se abre en el navegador. La cabina queda en una columna de 480 px en el centro, para que se parezca al teléfono.

### Android e iOS con Expo Go

1. Instala **Expo Go** en el teléfono.
2. El teléfono y el ordenador, en la misma Wi-Fi.
3. `npx expo start` y escanea el QR (en iPhone, la cámara; en Android, desde Expo Go).
4. Si el QR no conecta: `npx expo start --tunnel`.

El visor 3D del hangar funciona en Expo Go: usa `expo-gl`, que ya viene en esa app.

`npm run android` y `npm run ios` abren un emulador. El simulador de iOS pide un Mac.

### Development build

Hace falta cuando quieras algo que Expo Go no trae. El caso previsto es la fase 4, el visor de Unity (`@azesmway/react-native-unity` no cabe en Expo Go).

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --profile development --platform android
```

Hasta entonces no hace falta. La fase 1 se ve con Expo Go y con la web.

### Comprobar el código

```bash
npm run typecheck
npm run lint
```

## Recorrido de las carpetas

```text
app/                 Rutas. Un archivo, una pantalla. Poca lógica.
  (cabina)/          Pestañas: inicio, misiones, nueva, hangar, perfil.
  mision/[id]/       Completada y editar. [id] es el hueco de la URL.
  unidad/[id]/       Ficha de una unidad.
  editor, arsenal, tema, ajustes
src/ui/              Lienzo 390×844, fondo, cromo y las 16 pantallas de la lámina v16.1.
src/components/      Piezas de la cabina anterior. Siguen en el repo; las pantallas nuevas no las usan.
src/features/        Una carpeta por zona: misiones, unidades, perfil, ajustes.
src/hangar/          El visor 3D. Las pantallas solo conocen HangarView.
src/theme/           Tokens, seis temas, fuentes.
src/data/            Formas, semilla, contrato y mock. El stub de Supabase.
src/store/           Zustand: lo que la cabina recuerda ahora mismo.
src/feedback/        Vibración y sonidos.
assets/              Iconos SVG, mecha WebP, sonidos, parámetros de fondo y capturas de referencia.
docs/diseno/         La spec v16 en 8 partes. Los números de ahí mandan.
legacy/              La app del 23 nov 2026. No se compila. Ver más abajo.
```

Cada carpeta tiene un `README.md` de unas líneas.

Los paréntesis de `(cabina)` agrupan rutas y no salen en la URL. `app/(cabina)/misiones.tsx` se abre en `/misiones`.

## Cómo fluyen los datos

1. `src/data/semilla.ts` describe la cabina de práctica: piloto, cinco misiones, diez unidades.
2. `src/data/mock.ts` guarda una copia en memoria. Cumple el contrato de `src/data/repositorio.ts`.
3. Al arrancar, `useCabina` (el store) llama a `repositorio.cargar()` y se queda con el resultado.
4. La pantalla lee con un selector: `useCabina((estado) => estado.misiones)`. Solo se redibuja si cambian las misiones.
5. Un botón llama a una función del store (`completarMision`, `desplegarMision`…). El store actualiza su objeto y avisa al mock para que guarde su copia.
6. El tema no va dentro del store hacia el mecha. `TemaProvider` reparte colores a la interfaz. `vistaHangar` arma las props del visor solo con los colores de la unidad.

El formulario de una misión nueva no usa el store mientras escribes. Su estado es local (`useState`). Entra en el store al pulsar Desplegar. Así las letras a medio escribir no despiertan al resto de la app.

Al recargar el navegador, el mock vuelve a nacer de la semilla. No hay base de datos todavía.

## Pantallas

| Ruta                      | Qué es                                                                     |
| ------------------------- | -------------------------------------------------------------------------- |
| `/`                       | Inicio. Visor de la unidad, una misión, completadas, racha y XP.           |
| `/misiones`               | Carrusel. Checks, completar y editar.                                      |
| `/nueva`                  | Formulario. La recompensa de XP se calcula, no se teclea.                  |
| `/hangar`                 | Diez bahías. La foto de la unidad, no una caja.                            |
| `/perfil`                 | Nivel, calendario de noviembre y insignias.                                |
| `/mision/[id]/completada` | Informe de cierre.                                                         |
| `/mision/[id]/editar`     | El mismo formulario, con datos ya guardados.                               |
| `/unidad/[id]`            | Ficha y los cuatro pasos de ensamble.                                      |
| `/editor`                 | Ranuras, variantes, comparar y aplicar.                                    |
| `/arsenal`                | Armas filtradas por unidad.                                                |
| `/tema`                   | Seis temas. Mantener pulsado abre la vista previa.                         |
| `/vista-previa`           | 09b. Inicio en tema ORO, con la barra INICIO · MISIONES · HANGAR · PERFIL. |
| `/ajustes`                | Texto, contraste, reducir efectos, vibración y sonido.                     |

El reloj de la demo está fijo en el 23 de noviembre de 2026, para que las cuentas atrás coincidan con las láminas. Está en `src/data/fechas.ts` (`AHORA_DEMO`).

## Añadir una pantalla

Ejemplo: una bitácora en `/bitacora`.

1. Crea `app/bitacora.tsx`. Exporta un componente por defecto. Expo Router ya la publica en `/bitacora`.
2. Envuelve el contenido en `MarcoPantalla` para heredar fondo y márgenes.
3. Lee datos con `useCabina((estado) => estado.algo)`. No importes `semilla.ts` desde la pantalla.
4. Si quieres un enlace, en Perfil (o donde toque) pon `router.push('/bitacora')`.
5. Si debe salir en la barra de pestañas, el archivo va dentro de `app/(cabina)/` y añades un `Tabs.Screen` en `app/(cabina)/_layout.tsx`. También una entrada en `src/components/BarraPestanas.tsx`.

No hace falta registrar la ruta en otro sitio. El archivo es la ruta.

## Añadir un campo a la misión

Ejemplo: un `sector` (texto corto, «Bahía» o «Taller»).

1. **Forma.** En `src/data/tipos.ts`, añade `sector: string` a `Mision` y a `BorradorMision`. TypeScript marcará en rojo todo lo que se quedó sin ese campo. Síguelo.
2. **Semilla.** En `src/data/semilla.ts`, pon un sector en cada misión de `misiones()`.
3. **Formulario.** En `src/features/misiones/FormularioMision.tsx`, un `Campo` más, y mételo en el objeto que ya guarda `useState`.
4. **Al guardar.** En `src/store/useCabina.ts`, `desplegarMision` y `actualizarMision` copian el borrador a la misión. Añade `sector: borrador.sector.trim()`.
5. **Al mostrar.** En `src/features/misiones/TarjetaMision.tsx`, una línea con `mision.sector`.

No toques el repositorio. `guardarMision` ya envía la misión entera. El mock no conoce los campos uno a uno.

El XP no se guarda tecleado: `estimarXp` lo calcula con la prioridad y el número de pasos. Si tu campo nuevo tiene que influir en el XP, la fórmula está en `src/features/misiones/logica.ts`.

## El visor 3D, y cómo cambiarlo por Unity

`HangarView` recibe `unitId`, `parts`, `themeColor` y los callbacks `onPartPress` y `onReady`. `themeColor` es el acento **de la unidad**. No le pases el color del tema: el tema no recolorea el mecha.

El paso a paso para un `.glb` o para Unity (`react-unity-webgl` en web, `@azesmway/react-native-unity` en nativo) está en `src/hangar/README.md`. Las pantallas no se enteran del cambio si las props se quedan.

## Roadmap

**Fase 1. Esta.** Interfaz v16.1 con datos de práctica, las 16 pantallas, fondo animado, ensamble de 21 piezas, temas y ajustes. El visor 3D queda detrás de `HangarView` (`motor: 'webgl'`) por si más adelante entra Unity.

**Fase 2. Supabase.** Implementar `src/data/supabase.ts` (hoy lanza un error claro si lo activas) y cambiar la línea de `src/data/index.ts` para usarlo. El SQL de la versión anterior, con tablas y reglas, está en `legacy/supabase` como mapa, no como contrato cerrado: aquella app tenía cuentas y equipos, y esta cabina no pide login. Copia `.env.example` a `.env`. No pongas la clave `service_role` en la app.

**Fase 3. Hangar 3D o Unity.** El mecha de las pantallas ya es la foto real. El visor de cajas sigue en `src/hangar` para sustituirlo por un GLB o por Unity sin mover las rutas.

**Fase 4. Unity, si hace falta.** Sustituir el lienzo por el puente descrito en `src/hangar/README.md`. Pide un development build. Expo Go se queda corto ahí.

## Camino para aprender, con Cursor

Haz un cambio, mira la pantalla, lee el diff. En ese orden.

1. Cambia `c1` del tema VISOR en `src/theme/temas.ts` y recarga. Bordes y anillos siguen el color. El mecha no. Pregúntale a Cursor por qué `HangarView` no recibe ese color.
2. Activa «Reducir efectos» en Ajustes y vuelve a Inicio. El barrido y el giro se paran. Pregunta qué es un `useSharedValue` y por qué el giro del mecha no está en un `useState`.
3. Añade el campo `sector` con los pasos de arriba. Pídele a Cursor que no cree una función nueva de guardado: el objeto misión ya viaja entero.
4. Crea la pantalla Bitácora del apartado anterior. Pídele que explique qué es una ruta y qué es un grupo `(cabina)`.
5. En `src/data/semilla.ts`, baja `xpRequerida` de Vencejo a `0` y mira el hangar: el candado es una cuenta, no un dibujo fijo.
6. En `src/hangar/Mecha.tsx`, añade una caja (una antena, un faro). No hace falta tocar las pantallas: `HangarView` ya la enseña.
7. Añade un sonido en `src/feedback/retro.ts` y llámalo desde un botón con la prop `sonido`. Lee antes `docs/especificaciones/HAPTICA_Y_SONIDO.md`.
8. Cuando el mock se quede corto, abre `src/data/supabase.ts` y `legacy/supabase` y pide ayuda para implementar `cargar` sin mover las pantallas.

## Glosario

| Palabra     | Qué es, aquí                                                                                                                                       |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Componente  | Una función que devuelve interfaz. `Panel`, `Boton`, una pantalla.                                                                                 |
| Prop        | Un dato que el padre le pasa al componente. `titulo` del botón. El componente no lo cambia.                                                        |
| Estado      | Un dato que puede cambiar y, al cambiar, vuelve a pintar. `useState` en el formulario. El store, para lo que comparten varias pantallas.           |
| Hook        | Una función de React que empieza por `use`. `useState`, `useEffect`, `useTema`, `useCabina`. Se llama arriba del componente, no dentro de un `if`. |
| Efecto      | `useEffect`. Código que corre después de pintar: cargar datos, suscribirse al sistema. Si devuelve una función, esa limpia al salir.               |
| Contexto    | Un valor que los hijos leen sin pasarlo prop por prop. El tema va así.                                                                             |
| Ruta        | La dirección de una pantalla. La define el archivo dentro de `app/`.                                                                               |
| Store       | El objeto compartido (Zustand). Las pantallas leen un trozo y llaman a sus funciones.                                                              |
| Repositorio | El contrato de cargar y guardar. Hoy lo cumple el mock. Mañana, Supabase. La pantalla no distingue.                                                |
| Token       | Un número o un color con nombre (`espacio.md`, `c1`) para no repetir `16` o un hex suelto.                                                         |
| Tema        | Un juego de tokens de color. Cambia la interfaz. No cambia la unidad.                                                                              |
| Selector    | `useCabina((estado) => estado.piloto)`. Te suscribes solo a ese trozo.                                                                             |

## La carpeta `legacy/`

El 23 de noviembre de 2026 este repositorio ya tenía una app Toru: mismas misiones y la misma cabina, pero otra arquitectura. Tenía login, Supabase como camino principal y TanStack Query. No tenía las pantallas de esta versión (hangar 3D, arsenal, editor, temas, ajustes) y el diseño era el de acceso de piloto.

Ese código no se ha borrado. Está en `legacy/` para leerlo. No entra en el typecheck ni en el lint, porque sus imports apuntan a carpetas que ahora son otras. Lo que sí se trajo a esta versión:

- la paleta de cabina y las fuentes Orbitron, Rajdhani y Share Tech Mono;
- la idea de misión (título, objetivo, prioridad, fecha, sub-objetivos);
- el icono, el splash y el fondo de cabina de aquella tanda (en `assets/`).

El detalle está en `legacy/README.md`.

## Referencias de diseño

Las láminas están en `docs/referencia/`. No hay que copiarlas al píxel: hay que reconocer la pantalla. Las specs de háptica y de fondos animados están en `docs/especificaciones/`.

Los nombres de las unidades (Halcón, Vencejo, Coral…) son de este proyecto. No uses nombres ni siluetas de una serie de mechas con licencia.
