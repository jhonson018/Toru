# src/theme

Colores, fuentes y espacios.

- `tokens.ts` no cambia con el tema: márgenes, radios, fuentes y los colores de la prioridad.
- `temas.ts` son los seis temas (VISOR, HIELO, ÁMBAR, OLIVA, VIOLETA, ORO). c1 y c2 pintan la interfaz.
- `TemaProvider.tsx` reparte el tema con contexto. `useTema()` lo lee.
- `fuentes.ts` carga Orbitron, Rajdhani y Share Tech Mono.
- `sistema.ts` escucha si el teléfono pide reducir el movimiento.

El mecha no pasa por aquí. Sus colores están en la unidad (`src/data/semilla.ts`).
