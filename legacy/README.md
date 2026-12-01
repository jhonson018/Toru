# legacy

La app Toru tal como estaba el 23 de noviembre de 2026.

Es el mismo producto (misiones, cabina, español) con otra arquitectura:

- pantallas de acceso, registro y recuperación, y desbloqueo con biometría;
- Supabase como camino real, con SQL en `legacy/supabase`;
- TanStack Query para la caché;
- pestañas distintas: misiones, objetivos, un hangar sin 3D y perfil.

Esta carpeta no se compila. El `tsconfig` y el lint la ignoran, porque sus imports `@/` apuntan a un `src/` que ya no está en la raíz.

Se conserva para leerla, no para seguirla. La cabina de práctica vive en la raíz. El SQL de aquí sirve de mapa cuando llegue la fase 2: mira las tablas antes de escribir `src/data/supabase.ts`, y ten en cuenta que aquella versión pedía cuentas y esta no.

Lo que sí pasó a la app nueva está contado en el README de la raíz: paleta, fuentes, la forma de una misión, y los archivos de `assets/`.
