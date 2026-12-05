# Toru

Cabina de misiones. React Native + Expo + TypeScript. Corre en iOS, Android y web.

Esta rama es la **fase 1**: la base del diseño v16.1. Todavía no están las pantallas completas. Se abre en **INICIO**, con el fondo vivo, la cabecera y la barra INICIO · MISIONES · HANGAR · PERFIL.

El plan de las 5 fases está en [`docs/FASES.md`](docs/FASES.md). La spec está en [`docs/diseno/`](docs/diseno/).

## Cómo correrla

```bash
git pull
npm install
npx expo start -c
```

En la terminal de Expo pulsa `w` para abrir la web. La primera vez descarga el motor de dibujo (Skia).

El catálogo de piezas, con los 6 temas, está en [http://localhost:8081/dev/catalogo](http://localhost:8081/dev/catalogo) cuando el servidor ya está levantado.

## Dónde está cada cosa

| Carpeta            | Qué es                                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------- |
| `app/`             | Rutas. `(pestanas)` son INICIO, MISIONES, HANGAR y PERFIL. `dev/catalogo` es el catálogo. |
| `src/tema/`        | Colores de los 6 temas y la tienda (Zustand) del tema activo.                             |
| `src/fondo/`       | Fondo animado en Skia. Los números salen de los SVG.                                      |
| `src/componentes/` | Panel, botón, tecla, cabecera, barras y la barra de pestañas.                             |
| `src/feedback/`    | Háptica y sonidos, según `assets/sounds/MAPA.md`.                                         |
| `assets/`          | Iconos, sonidos, mecha y parámetros del fondo. No se redibujan.                           |
| `docs/diseno/svg/` | Los SVG del diseño, solo para comparar. No los importa la app.                            |

## Reglas cortas

El tema cambia la interfaz, nunca el mecha. No hay login. No se inventan valores que la spec deja como «no definido en v16». El detalle está en `.cursor/rules/diseno-v16.mdc`.
