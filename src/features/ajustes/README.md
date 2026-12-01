# src/features/ajustes

Los ajustes no tienen componentes propios: la pantalla está en `app/ajustes.tsx` y el sonido en `src/feedback/retro.ts`.

El borrador de la pantalla es estado local. Hasta que pulsas Guardar, el resto de la app sigue con los ajustes anteriores. La vista previa sí cambia, porque la pantalla se envuelve en su propio `TemaProvider`.
