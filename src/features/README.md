# src/features

La interfaz que ya es de una zona, no un botón genérico.

- `misiones`: filtro, tarjeta, formulario y la cuenta del XP.
- `unidades`: traducir una unidad a las props del visor, y sumar blindaje.
- `perfil`: el calendario de la racha.
- `ajustes`: la pantalla vive en `app/ajustes.tsx`. El sonido está en `src/feedback`, porque lo usan todas las zonas.

Una feature puede leer el store. Un componente genérico de `src/components`, no.
