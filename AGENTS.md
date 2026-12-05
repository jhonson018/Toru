# Toru · para agentes

Toru es una app de productividad con estética de cabina de mecha (línea YJ, 1993). Un solo piloto. Las misiones hacen avanzar al mecha. Se publica primero en Android y como demo web.

Antes de escribir código, lee en este orden:

1. `docs/DEFINICION_PROYECTO.md` (decisiones, reglas de juego, datos y las 9 fases).
2. `docs/FASES.md` (en qué fase estás).
3. `docs/diseno/` (spec v16.1 y SVG). Si un número de la spec y un SVG se contradicen, manda el número. Las decisiones v16.1 mandan sobre el SVG.

Trabaja **una fase a la vez**. No adelantes pantallas de una fase posterior.

## Reglas que no se negocian

- No hay pantalla de login, registro ni recuperación. La cuenta es una sesión anónima de Supabase, creada en silencio. Vincular un correo es opcional y vive en Ajustes.
- El tema nunca tiñe el mecha. Nada de `tintColor` sobre unidades, armas, piezas o calcas.
- No redibujes los assets. Usa los archivos de `assets/`.
- No quites animaciones ni piezas que ya existen. Si esta fase aún no las muestra, el código se queda.
- La barra es exactamente INICIO · MISIONES · HANGAR · PERFIL, más el botón central «+». No vuelvas a poner OBJETIVOS.
- i18n desde la fase 2. Español por defecto; los textos del diseño v16 se quedan en español. Inglés es la segunda lengua.
- Sin IP de Gundam ni fotos de gunpla. El modelo 3D, cuando exista, tiene que ser original.

Lo que la spec marca como «no definido en v16» se lista y se decide. No se inventa.
