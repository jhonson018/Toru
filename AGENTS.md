# Toru · para agentes

Toru es una app de productividad con estética de cabina de mecha (línea YJ, 1993). Es una app de portafolio: tiene que poder terminarse y publicarse para que otras personas la usen. Cada cuenta es un piloto y solo ve sus datos. Las misiones hacen avanzar al mecha. El primer canal es Google Play; también hay una demo web pública. iOS es posterior y opcional.

Antes de escribir código, lee en este orden:

1. `docs/DEFINICION_PROYECTO.md` (decisiones, reglas de juego, datos y las 9 fases). La decisión del 6 de diciembre de 2026 sustituye a «un solo usuario».
2. `docs/FASES.md` (en qué fase estás y qué tiene que verse en el teléfono al cerrarla).
3. `docs/diseno/` (spec v16.1 y SVG). Si un número de la spec y un SVG se contradicen, manda el número. Las decisiones v16.1 mandan sobre el SVG.

Trabaja **una fase a la vez**. No adelantes pantallas de una fase posterior. No empieces la fase 2 mientras el encargo sea solo de documentación.

## Reglas que no se negocian

- No hay pantalla de login, registro ni recuperación. El primer uso crea una sesión anónima de Supabase. Vincular un correo (enlace mágico) es opcional y vive en Ajustes; deja hueco para Google. Cada tabla lleva RLS por `auth.uid()`.
- Dentro de la app se puede exportar los datos y borrar la cuenta. Play lo exige.
- El tema nunca tiñe el mecha. Nada de `tintColor` sobre unidades, armas, piezas o calcas.
- No redibujes los assets. Usa los archivos de `assets/`.
- No quites animaciones ni piezas que ya existen. Si esta fase aún no las muestra, el código se queda.
- La barra es exactamente INICIO · MISIONES · HANGAR · PERFIL, más el botón central «+». No vuelvas a poner OBJETIVOS.
- i18n desde la fase 2. Español por defecto; los textos del diseño v16 se quedan en español. Inglés es la segunda lengua.
- Sin IP de Gundam ni fotos de gunpla. El modelo 3D, cuando exista, tiene que ser original. Si no existe, la fase 7 se aplaza y no bloquea la publicación.
- Sin analítica de producto. Los informes de fallo son opt-in.

Lo que la spec marca como «no definido en v16» se lista y se decide. No se inventa.
